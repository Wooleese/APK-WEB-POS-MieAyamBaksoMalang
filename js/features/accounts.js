/**
 * js/features/accounts.js
 * Manajemen Akun (khusus Pemilik): tambah, daftar, hapus, reset password.
 * Semua operasi lewat Supabase Edge Function "manage-accounts" (server memverifikasi
 * bahwa pemanggil adalah pemilik). Browser TIDAK memegang service_role key.
 * Bergantung pada: supabase.js (sb), utils.js (showToast), owner-view.js
 */

const ACCOUNT_ROLE_LABEL = { kasir: 'Kasir', dapur: 'Dapur' };

function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => (
        { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Panggil Edge Function; kembalikan { data } atau { error: 'pesan' }
async function callAccounts(action, payload) {
    const { data, error } = await sb.functions.invoke('manage-accounts', { body: { action, ...(payload || {}) } });
    if (error) {
        let msg = error.message || 'Gagal menghubungi server';
        try {
            const b = await error.context.json();
            if (b && b.error) msg = b.error;
        } catch (_) { /* abaikan */ }
        return { error: msg };
    }
    if (data && data.error) return { error: data.error };
    return { data };
}

// Validasi password (sama dengan aturan di server)
function validatePasswordInput(pw, confirm) {
    if (pw.length < 8) return 'Password minimal 8 karakter';
    if (!/[A-Za-z]/.test(pw) || !/[0-9]/.test(pw)) return 'Password harus mengandung huruf dan angka';
    if (pw !== confirm) return 'Konfirmasi password tidak sama';
    return '';
}

async function loadEmployees() {
    state.accountsLoading = true;
    state.accountsError = '';
    renderAccountsPanel();
    const r = await callAccounts('list');
    state.accountsLoading = false;
    if (r.error) { state.accountsError = r.error; state.employees = []; }
    else { state.employees = r.data.employees || []; }
    renderAccountsPanel();
}

function renderAccountsPanel() {
    const listEl = document.getElementById('accounts-list');
    const countEl = document.getElementById('accounts-count');
    if (!listEl) return;
    const rows = Array.isArray(state.employees) ? state.employees : [];
    if (countEl) countEl.textContent = `${rows.length} Akun`;

    if (state.accountsLoading) {
        listEl.innerHTML = '<div class="p-4 text-center text-xs text-slate-500">Memuat daftar akun...</div>';
        return;
    }
    if (state.accountsError) {
        listEl.innerHTML = `<div class="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">⚠️ ${escapeHtml(state.accountsError)}</div>`;
        return;
    }
    if (rows.length === 0) {
        listEl.innerHTML = '<div class="p-4 text-center text-xs text-slate-500">Belum ada akun karyawan. Tambahkan lewat formulir di atas.</div>';
        return;
    }

    const statusClass = { 'Aktif': 'bg-emerald-50 text-emerald-800 border-emerald-200', 'Nonaktif': 'bg-rose-50 text-rose-800 border-rose-200' };
    listEl.innerHTML = rows.map(a => {
        const roleBadge = a.role === 'dapur' ? 'bg-red-50 text-red-800 border-red-200' : 'bg-amber-50 text-amber-800 border-amber-200';
        const stCls = statusClass[a.status] || 'bg-amber-50 text-amber-800 border-amber-200';
        const last = a.last_sign_in_at
            ? new Date(a.last_sign_in_at).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Makassar' })
            : 'Belum pernah login';
        return `
        <div class="rounded-2xl bg-slate-50/70 border border-slate-200/90 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="min-w-0">
                <div class="font-extrabold text-sm text-slate-800 truncate">${escapeHtml(a.name)}</div>
                <div class="text-[11px] text-slate-500 mt-0.5">@${escapeHtml(a.username)} &bull; login terakhir: ${escapeHtml(last)}</div>
                <div class="flex flex-wrap items-center gap-1.5 mt-1.5">
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded-md border ${roleBadge}">${escapeHtml(ACCOUNT_ROLE_LABEL[a.role] || a.role)}</span>
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded-md border ${stCls}">${escapeHtml(a.status)}</span>
                </div>
            </div>
            <div class="flex gap-2 flex-shrink-0">
                <button type="button" onclick="openResetPasswordModal('${escapeHtml(a.id)}')" class="px-3 py-2 rounded-xl bg-white hover:bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold transition">🔑 Reset Password</button>
                <button type="button" onclick="openDeleteAccountModal('${escapeHtml(a.id)}')" class="px-3 py-2 rounded-xl bg-white hover:bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold transition">🗑️ Hapus</button>
            </div>
        </div>`;
    }).join('');
}

// ---------------- Tambah akun ----------------
async function createEmployeeAccount() {
    if (state.accountsBusy) return;
    const val = id => (document.getElementById(id) || {}).value || '';
    const name = val('acc-name').trim();
    const username = val('acc-username').trim().toLowerCase();
    const password = val('acc-password');
    const confirm = val('acc-confirm');
    const role = val('acc-role');

    if (name.length < 2) { showToast('Nama karyawan minimal 2 karakter!', '⚠️'); return; }
    if (!/^[a-z0-9._-]{3,20}$/.test(username)) {
        showToast('Username 3-20 karakter: huruf kecil, angka, titik, strip, underscore!', '⚠️'); return;
    }
    if (!['kasir', 'dapur'].includes(role)) { showToast('Pilih jabatan Kasir atau Dapur!', '⚠️'); return; }
    const pwErr = validatePasswordInput(password, confirm);
    if (pwErr) { showToast(pwErr + '!', '⚠️'); return; }

    state.accountsBusy = true;
    const btn = document.getElementById('acc-create-btn');
    if (btn) btn.disabled = true;
    const r = await callAccounts('create', { name, username, password, confirm, role });
    state.accountsBusy = false;
    if (btn) btn.disabled = false;
    if (r.error) { showToast(r.error, '⚠️'); return; }

    ['acc-name', 'acc-username', 'acc-password', 'acc-confirm'].forEach(id => {
        const el = document.getElementById(id); if (el) { el.value = ''; if (el.type === 'text') el.type = 'text'; }
    });
    showToast(`Akun ${name} (${ACCOUNT_ROLE_LABEL[role]}) berhasil dibuat!`, '✅');
    loadEmployees();
}

// ---------------- Hapus akun ----------------
function openDeleteAccountModal(id) {
    const acc = state.employees.find(a => a.id === id);
    if (!acc) return;
    state.pendingAccountId = id;
    document.getElementById('account-delete-name').textContent = `${acc.name} (@${acc.username})`;
    const m = document.getElementById('account-delete-modal');
    m.classList.remove('hidden'); m.classList.add('flex');
}
function closeDeleteAccountModal() {
    state.pendingAccountId = null;
    const m = document.getElementById('account-delete-modal');
    m.classList.add('hidden'); m.classList.remove('flex');
}
async function confirmDeleteAccount() {
    const id = state.pendingAccountId;
    if (!id || state.accountsBusy) return;
    const acc = state.employees.find(a => a.id === id);
    state.accountsBusy = true;
    const r = await callAccounts('delete', { id });
    state.accountsBusy = false;
    closeDeleteAccountModal();
    if (r.error) { showToast(r.error, '⚠️'); return; }
    showToast(`Akun ${acc ? acc.name : ''} berhasil dihapus.`, '🗑️');
    loadEmployees();
}

// ---------------- Reset password ----------------
function openResetPasswordModal(id) {
    const acc = state.employees.find(a => a.id === id);
    if (!acc) return;
    state.pendingAccountId = id;
    document.getElementById('account-reset-name').textContent = `${acc.name} (@${acc.username})`;
    document.getElementById('account-reset-password').value = '';
    document.getElementById('account-reset-confirm').value = '';
    const m = document.getElementById('account-reset-modal');
    m.classList.remove('hidden'); m.classList.add('flex');
    setTimeout(() => document.getElementById('account-reset-password').focus(), 50);
}
function closeResetPasswordModal() {
    state.pendingAccountId = null;
    const m = document.getElementById('account-reset-modal');
    m.classList.add('hidden'); m.classList.remove('flex');
}
async function submitResetPassword() {
    const id = state.pendingAccountId;
    if (!id || state.accountsBusy) return;
    const password = document.getElementById('account-reset-password').value;
    const confirm = document.getElementById('account-reset-confirm').value;
    const pwErr = validatePasswordInput(password, confirm);
    if (pwErr) { showToast(pwErr + '!', '⚠️'); return; }
    const acc = state.employees.find(a => a.id === id);
    state.accountsBusy = true;
    const r = await callAccounts('reset_password', { id, password, confirm });
    state.accountsBusy = false;
    if (r.error) { showToast(r.error, '⚠️'); return; }
    closeResetPasswordModal();
    showToast(`Password ${acc ? acc.name : 'akun'} berhasil direset.`, '🔑');
}
