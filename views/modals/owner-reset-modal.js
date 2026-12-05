/**
 * views/modals/owner-reset-modal.js
 * Modal konfirmasi kosongkan data laporan.
 * Markup HTML (Tailwind). Edit tampilan di sini; logika ada di js/features/.
 */
mountModal(`
<!-- ========================================================= -->
<!-- MODAL KONFIRMASI KOSONGKAN DATA LAPORAN PEMILIK           -->
<!-- ========================================================= -->
<div id="owner-reset-modal" onclick="if(event.target === this) closeOwnerResetModal()" class="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[60] hidden items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="owner-reset-title">
    <div class="bg-white rounded-3xl max-w-sm w-full shadow-2xl border border-amber-200 overflow-hidden animate-pop text-center">
        <div class="bg-gradient-to-r from-amber-700 via-orange-600 to-red-700 text-white p-5">
            <span class="text-[10px] uppercase tracking-wider text-amber-100 font-bold">Reset Data Laporan</span>
            <h3 id="owner-reset-title" class="text-lg font-extrabold mt-0.5">Kosongkan Data Penjualan?</h3>
        </div>
        <div class="p-5 space-y-4">
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Seluruh data isi laporan, grafik penjualan per jam, dan rekap per item akan dikembalikan ke status kosong (<strong class="text-amber-800">"belum terisi"</strong>) sehingga Anda dapat menginput transaksi manual baru dari awal.
            </p>
            <div class="flex gap-2.5">
                <button type="button" onclick="closeOwnerResetModal()" class="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm transition">
                    Batal
                </button>
                <button type="button" onclick="confirmResetOwnerSalesData()" class="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-600 to-red-700 hover:from-amber-700 hover:to-red-800 text-white font-extrabold text-xs sm:text-sm shadow-md transition">
                    Ya, Kosongkan
                </button>
            </div>
        </div>
    </div>
</div>
`);
