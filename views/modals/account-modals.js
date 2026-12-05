/**
 * views/modals/account-modals.js
 * Modal Manajemen Akun (dashboard pemilik): konfirmasi hapus & reset password.
 */
mountModal(`
    <!-- MODAL: KONFIRMASI HAPUS AKUN -->
    <div id="account-delete-modal" class="fixed inset-0 bg-slate-950/60 backdrop-blur-sm hidden items-center justify-center z-50 p-4">
        <div class="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-6 space-y-4 animate-pop border border-rose-200">
            <div class="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center text-2xl">🗑️</div>
            <div>
                <h3 class="text-lg font-extrabold text-slate-800">Hapus Akun Karyawan?</h3>
                <p class="text-sm text-slate-600 mt-1 leading-relaxed">Akun <strong id="account-delete-name" class="text-slate-800"></strong> akan dihapus permanen dan tidak bisa login lagi. Riwayat transaksi tetap tersimpan.</p>
            </div>
            <div class="flex gap-2">
                <button type="button" onclick="closeDeleteAccountModal()" class="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition">Batal</button>
                <button type="button" id="account-delete-confirm-btn" onclick="confirmDeleteAccount()" class="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-sm transition">Ya, Hapus</button>
            </div>
        </div>
    </div>

    <!-- MODAL: RESET PASSWORD KARYAWAN -->
    <div id="account-reset-modal" class="fixed inset-0 bg-slate-950/60 backdrop-blur-sm hidden items-center justify-center z-50 p-4">
        <div class="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-6 space-y-4 animate-pop border border-amber-200">
            <div class="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center text-2xl">🔑</div>
            <div>
                <h3 class="text-lg font-extrabold text-slate-800">Reset Password</h3>
                <p class="text-sm text-slate-600 mt-1">Buat password baru untuk <strong id="account-reset-name" class="text-slate-800"></strong>, lalu berikan kepada karyawan.</p>
            </div>
            <div class="space-y-3">
                <input type="password" id="account-reset-password" autocomplete="new-password" placeholder="Password baru (min. 8, huruf + angka)" class="w-full px-4 py-3 rounded-xl bg-slate-50/70 focus:bg-white border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none text-sm font-medium transition">
                <input type="password" id="account-reset-confirm" autocomplete="new-password" placeholder="Ulangi password baru" class="w-full px-4 py-3 rounded-xl bg-slate-50/70 focus:bg-white border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none text-sm font-medium transition">
            </div>
            <div class="flex gap-2">
                <button type="button" onclick="closeResetPasswordModal()" class="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition">Batal</button>
                <button type="button" id="account-reset-confirm-btn" onclick="submitResetPassword()" class="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-red-700 text-white font-extrabold text-sm transition">Simpan</button>
            </div>
        </div>
    </div>
`);
