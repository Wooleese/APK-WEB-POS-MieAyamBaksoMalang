/**
 * views/receipt-view.js
 * Tahap 5A: Struk.
 * Markup HTML (Tailwind). Edit tampilan di sini; logika ada di js/features/.
 */
mountView(`
    <!-- ========================================================= -->
    <!-- TAHAP 5A: CABANG PARALEL KASIR - LIHAT STRUK              -->
    <!-- ========================================================= -->
    <section id="view-receipt" class="hidden max-w-md mx-auto animate-pop">
        <div class="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-2xl mb-4 flex items-center gap-3 shadow-sm no-print">
            <span class="text-2xl">✅</span>
            <div class="text-xs">
                <div class="font-extrabold text-sm">Validasi & Simpan Otomatis Berhasil!</div>
                <div>Pesanan telah otomatis dikirim ke <strong>Layar Dapur (KDS)</strong> dan <strong>Laporan Pemilik</strong> secara paralel.</div>
            </div>
        </div>

        <!-- Kertas Struk -->
        <div id="receipt-print-area" class="bg-white rounded-3xl shadow-xl border border-slate-200 p-6 font-mono text-xs text-slate-800 space-y-4">
            <div class="text-center border-b-2 border-dashed border-slate-300 pb-4">
                <h2 class="text-base font-extrabold tracking-wide">MIE AYAM - BAKSO MALANG</h2>
                <p class="text-[11px] text-slate-500 mt-0.5">Jl. Kuliner Nusantara No. 88</p>
                <p class="text-[11px] text-slate-500">Telp: 0812-3456-7890</p>
            </div>

            <div class="space-y-1 text-[11px] border-b border-dashed border-slate-300 pb-3">
                <div class="flex justify-between"><span>No. Order:</span><strong id="rec-order-id">#ORD-001</strong></div>
                <div class="flex justify-between"><span>Waktu:</span><span id="rec-time">-</span></div>
                <div class="flex justify-between"><span>Kasir:</span><span id="rec-cashier">-</span></div>
                <div class="flex justify-between"><span>Meja:</span><strong id="rec-table">-</strong></div>
                <div class="flex justify-between"><span>Metode Bayar:</span><strong id="rec-method">-</strong></div>
            </div>

            <div id="rec-items-list" class="space-y-2.5 border-b border-dashed border-slate-300 pb-3">
                <!-- Item struk -->
            </div>

            <div class="space-y-1 text-xs">
                <div class="flex justify-between font-extrabold text-sm">
                    <span>TOTAL</span>
                    <span id="rec-total">Rp 0</span>
                </div>
                <div class="flex justify-between text-slate-600">
                    <span>Tunai / Dibayar</span>
                    <span id="rec-paid">Rp 0</span>
                </div>
                <div class="flex justify-between font-bold text-emerald-700">
                    <span>Kembalian</span>
                    <span id="rec-change">Rp 0</span>
                </div>
            </div>

            <div class="text-center border-t-2 border-dashed border-slate-300 pt-4 text-[11px] text-slate-500">
                <p class="font-bold text-slate-700">Terima Kasih Atas Kunjungan Anda!</p>
                <p id="rec-kitchen-status">Pesanan Anda sedang disiapkan oleh dapur kami.</p>
            </div>
        </div>

        <!-- Aksi Setelah Lihat Struk -->
        <div class="grid grid-cols-1 gap-3 mt-4 no-print">
            <button onclick="window.print()" class="py-3 px-4 rounded-2xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs sm:text-sm shadow transition flex items-center justify-center gap-2">
                <span>🖨️ Cetak Struk</span>
            </button>
            <button onclick="goToTableSelection()" class="col-span-2 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-600 to-red-700 hover:from-amber-700 hover:to-red-800 text-white font-extrabold text-sm shadow-lg transition">
                🪑 Selesai & Kembali ke Pilih Meja
            </button>
        </div>
    </section>
`);
