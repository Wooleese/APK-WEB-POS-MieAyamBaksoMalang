/**
 * views/login-view.js
 * Tahap 1: Halaman Login (satu-satunya halaman awal untuk Pemilik, Kasir, dan Dapur).
 * Tidak ada pendaftaran mandiri dan tidak ada daftar akun di halaman ini.
 * Akun dibuat oleh Pemilik lewat menu "Manajemen Akun" di dashboard pemilik.
 */
mountView(`
    <section id="view-login" class="max-w-md mx-auto mt-6 sm:mt-14 animate-pop">
        <div class="rounded-3xl shadow-xl border border-amber-200/90 bg-white text-slate-800 overflow-hidden relative">
            <div class="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-orange-200/35 blur-3xl"></div>
            <div class="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-amber-100/60 blur-3xl"></div>

            <div class="relative bg-gradient-to-r from-amber-700 via-orange-600 to-red-700 text-white px-6 py-6 text-center">
                <div class="w-14 h-14 mx-auto rounded-2xl bg-white/95 border border-amber-200 flex items-center justify-center shadow-md text-3xl">🍜</div>
                <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight mt-3">Masuk ke Aplikasi</h2>
                <p class="text-xs text-amber-100 mt-1">Mie Ayam - Bakso Malang &bull; Pemilik, Kasir &amp; Dapur</p>
            </div>

            <div class="relative p-5 sm:p-7 space-y-4 bg-gradient-to-b from-white via-white to-amber-50/40">
                <div>
                    <label for="input-cashier-name" class="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">Username</label>
                    <div class="relative">
                        <span class="absolute inset-y-0 left-3.5 flex items-center text-orange-600 text-sm">👤</span>
                        <input type="text" id="input-cashier-name" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="Masukkan username..." class="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50/70 focus:bg-white border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none text-sm font-medium transition">
                    </div>
                </div>

                <div>
                    <label for="input-cashier-pin" class="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">Password</label>
                    <div class="relative">
                        <span class="absolute inset-y-0 left-3.5 flex items-center text-orange-600 text-sm">🔒</span>
                        <input type="password" id="input-cashier-pin" autocomplete="current-password" onkeydown="if(event.key==='Enter'){event.preventDefault();handleLogin();}" placeholder="Masukkan password..." class="w-full pl-10 pr-20 py-3 rounded-xl bg-slate-50/70 focus:bg-white border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none text-sm font-medium transition">
                        <button type="button" onclick="togglePasswordVisibility('input-cashier-pin', this)" class="absolute inset-y-0 right-3 flex items-center text-xs font-bold text-slate-400 hover:text-orange-700 transition">Lihat</button>
                    </div>
                </div>

                <button type="button" id="btn-login-submit" onclick="handleLogin()" class="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-amber-600 via-orange-600 to-red-700 hover:from-amber-700 hover:to-red-800 text-white font-extrabold text-sm shadow-lg shadow-orange-600/25 active:scale-[0.98] transition">
                    Masuk Sekarang ➔
                </button>

                <p class="text-[11px] text-slate-500 text-center leading-relaxed">
                    Belum punya akun atau lupa password? Hubungi <strong class="text-amber-800">Pemilik</strong> untuk dibuatkan atau direset.
                </p>
            </div>
        </div>
    </section>
`);
