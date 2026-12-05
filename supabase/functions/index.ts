// Supabase Edge Function: manage-accounts
// Hanya PEMILIK yang boleh: list | create | delete | reset_password
// Kunci service_role hanya ada di sini (server), TIDAK PERNAH di frontend.
import { createClient } from "npm:@supabase/supabase-js@2";

const EMAIL_DOMAIN = "@pos.local";
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

function checkPassword(pw: string, confirm?: string): string | null {
  if (pw.length < 8) return "Password minimal 8 karakter";
  if (pw.length > 72) return "Password maksimal 72 karakter";
  if (!/[A-Za-z]/.test(pw) || !/[0-9]/.test(pw)) return "Password harus mengandung huruf dan angka";
  if (confirm !== undefined && pw !== confirm) return "Konfirmasi password tidak sama";
  return null;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Metode tidak diizinkan" }, 405);

  const url = Deno.env.get("SUPABASE_URL")!;
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });

  // 1) Siapa pemanggilnya? (dari token login, diverifikasi server Supabase)
  const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!token) return json({ error: "Belum login" }, 401);
  const { data: who, error: whoErr } = await admin.auth.getUser(token);
  if (whoErr || !who?.user) return json({ error: "Sesi tidak valid, silakan login ulang" }, 401);
  const callerId = who.user.id;

  // 2) Perannya dibaca dari database (bukan dari klien) -> harus pemilik
  const { data: me } = await admin.from("profiles").select("role").eq("id", callerId).maybeSingle();
  if (me?.role !== "pemilik") return json({ error: "Hanya pemilik yang dapat mengelola akun" }, 403);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return json({ error: "Permintaan tidak valid" }, 400); }

  try {
    switch (body.action) {
      // ------------------------------------------------------------ LIST
      case "list": {
        const { data: profs, error } = await admin.from("profiles")
          .select("id,name,username,role,created_at").in("role", ["kasir", "dapur"]).order("created_at");
        if (error) throw error;
        const { data: ul, error: ue } = await admin.auth.admin.listUsers({ page: 1, perPage: 1000 });
        if (ue) throw ue;
        const byId = new Map<string, any>(ul.users.map((u: any) => [u.id, u]));
        const now = new Date();
        const employees = (profs ?? []).map((p: any) => {
          const u = byId.get(p.id);
          const banned = u?.banned_until && new Date(u.banned_until) > now;
          return {
            id: p.id, name: p.name, username: p.username, role: p.role, created_at: p.created_at,
            status: banned ? "Nonaktif" : u?.email_confirmed_at ? "Aktif" : "Belum dikonfirmasi",
            last_sign_in_at: u?.last_sign_in_at ?? null,
          };
        });
        return json({ employees });
      }

      // ---------------------------------------------------------- CREATE
      case "create": {
        const name = String(body.name ?? "").trim();
        const username = String(body.username ?? "").trim().toLowerCase();
        const password = String(body.password ?? "");
        const role = String(body.role ?? "");

        if (name.length < 2 || name.length > 60) return json({ error: "Nama karyawan 2-60 karakter" }, 400);
        if (!/^[a-z0-9._-]{3,20}$/.test(username))
          return json({ error: "Username 3-20 karakter: huruf kecil, angka, titik, strip, atau underscore" }, 400);
        if (!["kasir", "dapur"].includes(role)) return json({ error: "Jabatan harus Kasir atau Dapur" }, 400);
        const pwErr = checkPassword(password, String(body.confirm ?? ""));
        if (pwErr) return json({ error: pwErr }, 400);

        const { data: dup } = await admin.from("profiles").select("id").eq("username", username).maybeSingle();
        if (dup) return json({ error: "Username sudah dipakai" }, 409);

        const { data: created, error } = await admin.auth.admin.createUser({
          email: username + EMAIL_DOMAIN,
          password,
          email_confirm: true,
          user_metadata: { name, username },
          app_metadata: { role },
        });
        if (error || !created?.user) {
          const m = error?.message ?? "Gagal membuat akun";
          return json({ error: /already|registered|exists/i.test(m) ? "Username sudah dipakai" : m }, /already|registered|exists/i.test(m) ? 409 : 500);
        }
        // pastikan profil ada & benar (trigger sudah membuatnya)
        const { error: pe } = await admin.from("profiles").upsert({ id: created.user.id, name, username, role });
        if (pe) {
          await admin.auth.admin.deleteUser(created.user.id);   // batalkan agar tidak ada akun tanpa profil
          return json({ error: "Gagal menyimpan profil: " + pe.message }, 500);
        }
        return json({ ok: true, id: created.user.id });
      }

      // ---------------------------------------------------------- DELETE
      case "delete": {
        const id = String(body.id ?? "");
        if (!id) return json({ error: "ID akun wajib diisi" }, 400);
        if (id === callerId) return json({ error: "Anda tidak dapat menghapus akun sendiri" }, 400);
        const { data: target } = await admin.from("profiles").select("role").eq("id", id).maybeSingle();
        if (!target) return json({ error: "Akun tidak ditemukan" }, 404);
        if (target.role === "pemilik") return json({ error: "Akun pemilik tidak dapat dihapus" }, 403);
        // profil ikut terhapus (ON DELETE CASCADE); riwayat pesanan tetap ada (cashier_name tersimpan)
        const { error } = await admin.auth.admin.deleteUser(id);
        if (error) throw error;
        return json({ ok: true });
      }

      // -------------------------------------------------- RESET PASSWORD
      case "reset_password": {
        const id = String(body.id ?? "");
        const password = String(body.password ?? "");
        if (!id) return json({ error: "ID akun wajib diisi" }, 400);
        const pwErr = checkPassword(password, String(body.confirm ?? ""));
        if (pwErr) return json({ error: pwErr }, 400);
        const { data: target } = await admin.from("profiles").select("role").eq("id", id).maybeSingle();
        if (!target) return json({ error: "Akun tidak ditemukan" }, 404);
        if (!["kasir", "dapur"].includes(target.role)) return json({ error: "Hanya akun karyawan yang dapat direset" }, 403);
        const { error } = await admin.auth.admin.updateUserById(id, { password });
        if (error) throw error;
        return json({ ok: true });
      }

      default:
        return json({ error: "Aksi tidak dikenal" }, 400);
    }
  } catch (e) {
    return json({ error: (e as Error).message ?? "Terjadi kesalahan di server" }, 500);
  }
});
