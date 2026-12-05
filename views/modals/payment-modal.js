/**
 * views/modals/payment-modal.js
 * Modal pembayaran.
 * Markup HTML (Tailwind). Edit tampilan di sini; logika ada di js/features/.
 */
mountModal(`
<!-- ========================================================= -->
<!-- MODAL PEMBAYARAN (PILIH METODE & VALIDASI OTOMATIS)       -->
<!-- ========================================================= -->
<div id="payment-modal" class="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 hidden flex items-center justify-center p-4">
    <div class="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-amber-100 overflow-hidden animate-pop">
        <div class="bg-gradient-to-r from-slate-800 to-slate-900 text-white p-5 flex items-center justify-between">
            <div>
                <span class="text-[10px] uppercase tracking-wider text-amber-300 font-bold">Swimlane Kasir • Pilih Metode</span>
                <h3 class="text-lg font-extrabold">Pembayaran Pesanan</h3>
            </div>
            <button onclick="closePaymentModal()" class="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white font-bold">✕</button>
        </div>

        <div class="p-5 space-y-4">
            <div class="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-center">
                <span class="text-xs text-amber-800 font-semibold">Total Tagihan (<span id="pay-modal-table">Meja 1</span>)</span>
                <div id="pay-modal-total" class="text-3xl font-extrabold text-amber-900 mt-0.5">Rp 0</div>
            </div>

            <!-- Pilihan Metode Pembayaran -->
            <div>
                <label class="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Pilih Metode Pembayaran</label>
                <div class="grid grid-cols-3 gap-2">
                    <button type="button" onclick="selectPaymentMethod('Tunai')" id="pm-btn-Tunai" class="pm-btn py-3 px-2 rounded-2xl border-2 border-emerald-600 bg-emerald-50 text-emerald-900 font-extrabold text-xs flex flex-col items-center gap-1 transition">
                        <span class="text-xl">💵</span>
                        <span>Tunai</span>
                    </button>
                    <button type="button" onclick="selectPaymentMethod('QRIS')" id="pm-btn-QRIS" class="pm-btn py-3 px-2 rounded-2xl border-2 border-slate-200 bg-white text-slate-700 font-bold text-xs flex flex-col items-center gap-1 transition">
                        <span class="text-xl">📱</span>
                        <span>QRIS</span>
                    </button>
                    <button type="button" onclick="selectPaymentMethod('Transfer')" id="pm-btn-Transfer" class="pm-btn py-3 px-2 rounded-2xl border-2 border-slate-200 bg-white text-slate-700 font-bold text-xs flex flex-col items-center gap-1 transition">
                        <span class="text-xl">💳</span>
                        <span>Debit/TF</span>
                    </button>
                </div>
            </div>

            <!-- Input Tunai (Jika metode = Tunai) -->
            <div id="cash-input-section" class="space-y-2.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <label class="block text-xs font-bold text-slate-600">Uang Diterima (Rp)</label>
                <input type="number" id="input-cash-received" oninput="calculateChange()" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-extrabold text-lg text-slate-800 focus:border-emerald-600 outline-none" placeholder="0">
                
                <!-- Tombol Nominal Cepat -->
                <div class="flex flex-wrap gap-1.5">
                    <button type="button" onclick="setQuickCash('exact')" class="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold hover:bg-emerald-200">Uang Pas</button>
                    <button type="button" onclick="setQuickCash(20000)" class="px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-100">20.000</button>
                    <button type="button" onclick="setQuickCash(50000)" class="px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-100">50.000</button>
                    <button type="button" onclick="setQuickCash(100000)" class="px-2.5 py-1 rounded-lg bg-white border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-100">100.000</button>
                </div>

                <div class="flex justify-between items-center pt-2 border-t border-slate-200 text-sm">
                    <span class="font-semibold text-slate-600">Kembalian:</span>
                    <span id="pay-modal-change" class="font-extrabold text-emerald-700 text-base">Rp 0</span>
                </div>
            </div>

            <!-- Info Non-Tunai -->
            <div id="noncash-info-section" class="hidden bg-blue-50 border border-blue-200 p-3.5 rounded-2xl text-center text-xs text-blue-900 space-y-1">
                <div class="font-extrabold text-sm" id="noncash-title">Pembayaran QRIS</div>
                <p>Pastikan pelanggan telah memindai kode QR / menyelesaikan transfer sebesar total tagihan sebelum menekan konfirmasi.</p>
            </div>

            <button onclick="processValidationAndSave()" class="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-extrabold text-sm shadow-lg active:scale-[0.99] transition">
                ✅ Konfirmasi Bayar (Validasi & Simpan Otomatis)
            </button>
        </div>
    </div>
</div>
`);
