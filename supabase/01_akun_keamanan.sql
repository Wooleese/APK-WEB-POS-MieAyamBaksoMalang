-- =========================================================
-- MIGRASI: login-only + manajemen akun oleh pemilik
-- Aman dijalankan berulang kali. Jalankan di SQL Editor SETELAH skema utama.
-- =========================================================

-- 1. PROFIL: tambah username (unik) -------------------------------------
alter table public.profiles add column if not exists username text;

update public.profiles p
set
    username = lower(split_part (u.email, '@', 1))
from auth.users u
where
    u.id = p.id
    and (
        p.username is null
        or p.username = ''
    );

alter table public.profiles alter column username set not null;

drop index if exists public.profiles_name_uidx;
-- nama tampilan boleh sama
create unique index if not exists profiles_username_uidx on public.profiles (username);

alter table public.profiles
drop constraint if exists profiles_username_format;

alter table public.profiles
add constraint profiles_username_format check (
    username ~ '^[a-z0-9._-]{3,20}$'
);

-- 2. TRIGGER: profil dibuat otomatis, role dibaca dari app_metadata ------
--    (app_metadata hanya bisa diisi server/Edge Function, bukan oleh pengguna)
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare v_username text; v_name text; v_meta_role text; v_role public.user_role;
begin
  v_username  := lower(coalesce(nullif(new.raw_user_meta_data->>'username',''), split_part(new.email,'@',1)));
  v_name      := coalesce(nullif(new.raw_user_meta_data->>'name',''), v_username);
  v_meta_role := new.raw_app_meta_data->>'role';
  if v_meta_role in ('kasir','dapur') then
    v_role := v_meta_role::public.user_role;
  elsif not exists (select 1 from public.profiles) then
    v_role := 'pemilik';
  else
    v_role := 'kasir';
  end if;
  insert into public.profiles (id, name, username, role) values (new.id, v_name, v_username, v_role);
  return new;
end $$;

-- 3. RLS PROFIL: tiap orang hanya melihat profilnya sendiri; pemilik melihat semua.
--    Penulisan profil HANYA lewat Edge Function (service role), bukan dari browser.
drop policy if exists "profiles_read" on public.profiles;

drop policy if exists "profiles_update" on public.profiles;

drop policy if exists "profiles_delete" on public.profiles;

create policy "profiles_read" on public.profiles for
select to authenticated using (
        id = auth.uid ()
        or public.app_role () = 'pemilik'
    );

revoke
insert
,
update,
delete on public.profiles
from authenticated, anon;

-- 4. RLS PESANAN: pembatasan baca berdasarkan peran ----------------------
--    pemilik & kasir: semua pesanan | dapur: hanya pesanan berisi minuman
drop policy if exists "orders_read" on public.orders;

drop policy if exists "order_items_read" on public.order_items;

create policy "orders_read" on public.orders for
select to authenticated using (
        public.app_role () in ('pemilik', 'kasir')
        or (
            public.app_role () = 'dapur'
            and has_drink_order
        )
    );

create policy "order_items_read" on public.order_items for
select to authenticated using (
        (
            public.app_role () in ('pemilik', 'kasir')
            or (
                public.app_role () = 'dapur'
                and category = 'Minuman'
            )
        )
        and exists (
            select 1
            from public.orders o
            where
                o.id = order_items.order_id
        )
    );

-- 5. CEK -------------------------------------------------------------------
select p.name, p.username, p.role, u.email
from public.profiles p
    join auth.users u on u.id = p.id
order by p.role, p.username;