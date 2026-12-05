/**
 * views/login-view.js
 * Tahap 1: Daftar & Masuk Akun.
 * Markup HTML (Tailwind). Edit tampilan di sini; logika ada di js/features/.
 */
mountView(`
    <!-- ========================================================= -->
    <!-- TAHAP 1: DAFTAR & MASUK AKUN (OREN PUTIH)                 -->
    <!-- ========================================================= -->
    <section id="view-login" class="max-w-4xl mx-auto mt-4 sm:mt-10 animate-pop">
        <div class="rounded-3xl shadow-xl border border-amber-200/90 bg-white text-slate-800 overflow-hidden relative">
            <!-- Aksen Dekoratif Lembut Oren & Putih Minimalis -->
            <div class="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-orange-200/35 blur-3xl"></div>
            <div class="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-amber-100/60 blur-3xl"></div>

            <!-- Header Panel Akun -->
            <div class="relative bg-gradient-to-r from-amber-700 via-orange-600 to-red-700 text-white px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div class="flex items-center gap-3.5">
                    <div class="w-12 h-12 rounded-2xl bg-white/95 border border-amber-200 flex items-center justify-center shadow-md text-2xl">
                        🍜
                    </div>
                    <div>
                        <span class="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-amber-900 bg-white/95 px-2.5 py-0.5 rounded-full shadow-xs">
                            <span class="w-1.5 h-1.5 rounded-full bg-orange-600 animate-pulse"></span> Manajemen Akses Akun
                        </span>
                        <h2 class="text-xl sm:text-2xl font-extrabold text-white tracking-tight mt-1">Pembuatan Akun & Login Tugas</h2>
                    </div>
                </div>

                <!-- Switcher Mode: Daftar vs Masuk -->
                <div class="grid grid-cols-2 bg-black/20 backdrop-blur-xs p-1 rounded-2xl border border-white/25 self-start sm:self-center">
                    <button type="button" id="auth-tab-register" onclick="switchAuthMode('register')" class="px-4 py-2 rounded-xl text-xs font-extrabold transition-all bg-white text-amber-900 shadow-sm">
                        Daftar
                    </button>
                    <button type="button" id="auth-tab-login" onclick="switchAuthMode('login')" class="px-4 py-2 rounded-xl text-xs font-bold transition-all text-amber-100 hover:text-white">
                        Masuk
                    </button>
                </div>
            </div>

            <div class="relative p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start bg-gradient-to-b from-white via-white to-amber-50/40">
                <!-- KOLOM KIRI (7/12): FORM PENGATURAN DAFTAR / MASUK -->
                <div class="lg:col-span-7 space-y-4">
                    <!-- FORM 1: DAFTAR AKUN BARU -->
                    <div id="auth-panel-register" class="rounded-2xl bg-white border border-amber-200/80 p-5 space-y-4 shadow-xs">
                        <div class="flex items-center justify-between border-b border-slate-100 pb-3">
                            <div>
                                <h3 class="text-base font-extrabold text-slate-800">Registrasi Akun Baru</h3>
                                <p class="text-xs text-slate-500 mt-0.5">Atur nama, password, konfirmasi password, serta peran akun (Kasir, Dapur, atau Pemilik).</p>
                            </div>
                            <span class="text-[11px] font-bold text-orange-800 bg-orange-50 border border-orange-200 px-2.5 py-1 rounded-lg">Baru</span>
                        </div>

                        <!-- Input Nama -->
                        <div>
                            <label for="reg-employee-name" class="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">Nama</label>
                            <div class="relative">
                                <span class="absolute inset-y-0 left-3.5 flex items-center text-orange-600 text-sm">👤</span>
                                <input type="text" id="reg-employee-name" autocomplete="off" placeholder="Masukkan nama lengkap..." class="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50/70 focus:bg-white border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none font-semibold text-sm text-slate-800 placeholder-slate-400 transition">
                            </div>
                        </div>

                        <!-- Input Password -->
                        <div>
                            <label for="reg-employee-password" class="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">Password</label>
                            <div class="relative">
                                <span class="absolute inset-y-0 left-3.5 flex items-center text-orange-600 text-sm">🔑</span>
                                <input type="password" id="reg-employee-password" autocomplete="new-password" placeholder="Buat password akun..." class="w-full pl-10 pr-12 py-3 rounded-xl bg-slate-50/70 focus:bg-white border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none font-semibold text-sm text-slate-800 placeholder-slate-400 transition">
                                <button type="button" onclick="togglePasswordVisibility('reg-employee-password', this)" class="absolute inset-y-0 right-3 flex items-center text-xs font-bold text-slate-400 hover:text-orange-700 transition">
                                    Lihat
                                </button>
                            </div>
                        </div>

                        <!-- Input Konfirmasi Password -->
                        <div>
                            <label for="reg-employee-password-confirm" class="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">Konfirmasi Password</label>
                            <div class="relative">
                                <span class="absolute inset-y-0 left-3.5 flex items-center text-orange-600 text-sm">🔐</span>
                                <input type="password" id="reg-employee-password-confirm" autocomplete="new-password" placeholder="Ulangi password akun..." class="w-full pl-10 pr-12 py-3 rounded-xl bg-slate-50/70 focus:bg-white border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none font-semibold text-sm text-slate-800 placeholder-slate-400 transition">
                                <button type="button" onclick="togglePasswordVisibility('reg-employee-password-confirm', this)" class="absolute inset-y-0 right-3 flex items-center text-xs font-bold text-slate-400 hover:text-orange-700 transition">
                                    Lihat
                                </button>
                            </div>
                        </div>

                        <!-- Pilihan Tiga Peran Akun: Kasir / Dapur / Pemilik -->
                        <div>
                            <label class="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-2">Pilih Peran / Tugas Akun</label>
                            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                <button type="button" id="role-choice-kasir" onclick="selectNewAccountRole('kasir')" class="group p-3 rounded-2xl border-2 border-orange-500 bg-gradient-to-br from-orange-50 to-white text-left transition shadow-sm">
                                    <div class="flex items-center justify-between mb-1.5">
                                        <span class="w-8 h-8 rounded-xl bg-orange-100 border border-orange-200 flex items-center justify-center text-base">🧑‍💼</span>
                                        <span id="role-check-kasir" class="w-5 h-5 rounded-full bg-orange-600 text-white text-[11px] font-extrabold flex items-center justify-center">✓</span>
                                    </div>
                                    <div class="font-extrabold text-xs sm:text-sm text-slate-800">Kasir</div>
                                    <div class="text-[10px] text-slate-500 mt-0.5 leading-snug">Kelola meja, input pesanan & bayar</div>
                                </button>

                                <button type="button" id="role-choice-dapur" onclick="selectNewAccountRole('dapur')" class="group p-3 rounded-2xl border-2 border-slate-200 bg-white hover:border-orange-300 text-left transition">
                                    <div class="flex items-center justify-between mb-1.5">
                                        <span class="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-base">👨‍🍳</span>
                                        <span id="role-check-dapur" class="w-5 h-5 rounded-full border border-slate-300 text-transparent text-[11px] font-extrabold flex items-center justify-center">✓</span>
                                    </div>
                                    <div class="font-extrabold text-xs sm:text-sm text-slate-700">Dapur</div>
                                    <div class="text-[10px] text-slate-500 mt-0.5 leading-snug">Pantau antrean & konfirmasi saji</div>
                                </button>

                                <button type="button" id="role-choice-pemilik" onclick="selectNewAccountRole('pemilik')" class="group p-3 rounded-2xl border-2 border-slate-200 bg-white hover:border-orange-300 text-left transition">
                                    <div class="flex items-center justify-between mb-1.5">
                                        <span class="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-base">👑</span>
                                        <span id="role-check-pemilik" class="w-5 h-5 rounded-full border border-slate-300 text-transparent text-[11px] font-extrabold flex items-center justify-center">✓</span>
                                    </div>
                                    <div class="font-extrabold text-xs sm:text-sm text-slate-700">Pemilik</div>
                                    <div class="text-[10px] text-slate-500 mt-0.5 leading-snug">Laporan harian, grafik & rekap item</div>
                                </button>
                            </div>
                        </div>

                        <div class="pt-1 flex flex-col sm:flex-row gap-2.5">
                            <button type="button" onclick="createEmployeeAccount(true)" class="flex-1 py-3.5 px-5 rounded-xl bg-gradient-to-r from-amber-600 via-orange-600 to-red-700 hover:from-amber-700 hover:to-red-800 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-orange-600/20 active:scale-[0.99] transition">
                                ✨ Simpan & Langsung Masuk ➔
                            </button>
                            <button type="button" onclick="createEmployeeAccount(false)" class="py-3.5 px-4 rounded-xl bg-white hover:bg-orange-50 border border-orange-200 text-orange-800 font-bold text-xs transition">
                                + Simpan Akun Saja
                            </button>
                        </div>
                    </div>

                    <!-- FORM 2: MASUK AKUN YANG SUDAH DIBUAT -->
                    <div id="auth-panel-login" class="hidden rounded-2xl bg-white border border-amber-200/80 p-5 space-y-4 shadow-xs">
                        <div class="flex items-center justify-between border-b border-slate-100 pb-3">
                            <div>
                                <h3 class="text-base font-extrabold text-slate-800">Masuk Akun</h3>
                                <p class="text-xs text-slate-500 mt-0.5">Login menggunakan nama dan password akun yang sudah terdaftar.</p>
                            </div>
                            <span class="text-[11px] font-bold text-orange-800 bg-orange-50 border border-orange-200 px-2.5 py-1 rounded-lg">Verifikasi</span>
                        </div>

                        <div>
                            <label for="input-cashier-name" class="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">Nama</label>
                            <div class="relative">
                                <span class="absolute inset-y-0 left-3.5 flex items-center text-orange-600 text-sm">👤</span>
                                <input type="text" id="input-cashier-name" autocomplete="off" placeholder="Masukkan nama..." class="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50/70 focus:bg-white border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none font-semibold text-sm text-slate-800 placeholder-slate-400 transition">
                            </div>
                        </div>

                        <div>
                            <label for="input-cashier-pin" class="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">Password</label>
                            <div class="relative">
                                <span class="absolute inset-y-0 left-3.5 flex items-center text-orange-600 text-sm">🔒</span>
                                <input type="password" id="input-cashier-pin" autocomplete="new-password" onkeydown="if(event.key==='Enter'){event.preventDefault();handleLogin();}" placeholder="Masukkan password..." class="w-full pl-10 pr-12 py-3 rounded-xl bg-slate-50/70 focus:bg-white border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none font-semibold text-sm text-slate-800 placeholder-slate-400 transition">
                                <button type="button" onclick="togglePasswordVisibility('input-cashier-pin', this)" class="absolute inset-y-0 right-3 flex items-center text-xs font-bold text-slate-400 hover:text-orange-700 transition">
                                    Lihat
                                </button>
                            </div>
                        </div>

                        <button type="button" onclick="handleLogin()" class="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-amber-600 via-orange-600 to-red-700 hover:from-amber-700 hover:to-red-800 text-white font-extrabold text-sm shadow-lg shadow-orange-600/20 active:scale-[0.99] transition">
                            Masuk Sekarang ➔
                        </button>
                    </div>
                </div>

                <!-- KOLOM KANAN (5/12): DAFTAR AKUN TERSIMPAN -->
                <div class="lg:col-span-5 rounded-2xl bg-white border border-amber-200/80 p-5 space-y-3.5 shadow-xs">
                    <div class="flex items-center justify-between border-b border-slate-100 pb-3">
                        <div>
                            <h3 class="text-sm font-extrabold text-slate-800">Daftar Akun Terdaftar</h3>
                            <p class="text-[11px] text-slate-500">Daftar akun Kasir, Dapur & Pemilik</p>
                        </div>
                        <span id="employee-accounts-count" class="px-2.5 py-0.5 rounded-full bg-orange-50 border border-orange-200 text-orange-800 text-xs font-extrabold">0 Akun</span>
                    </div>

                    <div id="employee-accounts-list" class="space-y-2.5 max-h-[320px] overflow-y-auto pr-1">
                        <!-- Dirender via JS -->
                    </div>

                    <div class="rounded-xl bg-amber-50/80 border border-amber-200/80 px-3.5 py-2.5 text-[11px] text-amber-900 leading-relaxed">
                        💡 Setiap akun memiliki peran utama (<strong class="font-extrabold">Kasir</strong>, <strong class="font-extrabold">Dapur</strong>, atau <strong class="font-extrabold">Pemilik</strong>) yang langsung membuka area kerjanya saat masuk.
                    </div>
                </div>
            </div>
        </div>
    </section>
`);
