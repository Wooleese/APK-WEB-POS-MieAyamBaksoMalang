/**
 * views/modals/role-switch-modal.js
 * Modal login pindah bilah peran.
 * Markup HTML (Tailwind). Edit tampilan di sini; logika ada di js/features/.
 */
mountModal(`
<!-- ========================================================= -->
<!-- MODAL LOGIN BILAH TUGAS (KASIR / DAPUR / PEMILIK)         -->
<!-- ========================================================= -->
<div id="role-switch-modal" onclick="if(event.target === this) closeRoleSwitchModal()" class="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[60] hidden items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="role-switch-title">
    <div class="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-amber-200 overflow-hidden animate-pop">
        <div class="bg-gradient-to-r from-amber-700 via-orange-600 to-red-700 text-white p-5 flex items-center justify-between">
            <div class="flex items-center gap-3">
                <div id="role-switch-icon" class="w-10 h-10 rounded-xl bg-white/95 text-amber-900 flex items-center justify-center text-xl shadow-sm">
                    🔐
                </div>
                <div>
                    <span id="role-switch-badge" class="text-[10px] uppercase tracking-wider text-amber-100 font-bold">Otorisasi Bilah Tugas</span>
                    <h3 id="role-switch-title" class="text-lg font-extrabold leading-tight">Masuk Akun</h3>
                </div>
            </div>
            <button type="button" onclick="closeRoleSwitchModal()" class="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white font-bold transition">✕</button>
        </div>

        <div class="p-5 space-y-4">
            <div class="rounded-2xl bg-amber-50/90 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-950 leading-relaxed">
                <span id="role-switch-desc">Silakan masuk menggunakan akun terdaftar sesuai bilah tugas yang dipilih.</span>
            </div>

            <div>
                <label for="role-switch-name" class="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">Nama</label>
                <div class="relative">
                    <span class="absolute inset-y-0 left-3.5 flex items-center text-orange-600 text-sm">👤</span>
                    <input type="text" id="role-switch-name" autocomplete="off" placeholder="Masukkan nama..." class="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50/70 focus:bg-white border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none font-semibold text-sm text-slate-800 placeholder-slate-400 transition">
                </div>
            </div>

            <div>
                <label for="role-switch-password" class="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">Password</label>
                <div class="relative">
                    <span class="absolute inset-y-0 left-3.5 flex items-center text-orange-600 text-sm">🔒</span>
                    <input type="password" id="role-switch-password" autocomplete="new-password" onkeydown="if(event.key==='Enter'){event.preventDefault();submitRoleSwitchLogin();}" placeholder="Masukkan password..." class="w-full pl-10 pr-12 py-3 rounded-xl bg-slate-50/70 focus:bg-white border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none font-semibold text-sm text-slate-800 placeholder-slate-400 transition">
                    <button type="button" onclick="togglePasswordVisibility('role-switch-password', this)" class="absolute inset-y-0 right-3 flex items-center text-xs font-bold text-slate-400 hover:text-orange-700 transition">
                        Lihat
                    </button>
                </div>
            </div>

            <div class="flex gap-2.5 pt-1">
                <button type="button" onclick="closeRoleSwitchModal()" class="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm transition">
                    Batal
                </button>
                <button type="button" id="role-switch-submit-btn" onclick="submitRoleSwitchLogin()" class="flex-1 py-3 px-5 rounded-xl bg-gradient-to-r from-amber-600 via-orange-600 to-red-700 hover:from-amber-700 hover:to-red-800 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-orange-600/20 active:scale-[0.99] transition">
                    Masuk Bilah Tugas ➔
                </button>
            </div>
        </div>
    </div>
</div>
`);
