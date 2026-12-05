/**
 * views/modals/table-history-modal.js
 * Modal riwayat pesanan meja.
 * Markup HTML (Tailwind). Edit tampilan di sini; logika ada di js/features/.
 */
mountModal(`
<!-- ========================================================= -->
<!-- MODAL POP-UP RIWAYAT PESANAN MEJA (DARI TOMBOL HEADER)    -->
<!-- ========================================================= -->
<div id="table-history-modal" onclick="if(event.target === this) closeTableHistoryModal()" class="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[60] hidden items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="table-history-title">
    <div class="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-amber-100 overflow-hidden animate-pop">
        <div class="bg-gradient-to-r from-sky-800 via-sky-700 to-amber-800 text-white p-5 flex items-center justify-between">
            <div>
                <span class="text-[10px] uppercase tracking-wider text-amber-200 font-bold">Riwayat Pesanan Meja</span>
                <h3 id="table-history-title" class="text-lg font-extrabold mt-0.5">Riwayat Pesanan Aktif</h3>
            </div>
            <button type="button" onclick="closeTableHistoryModal()" class="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white font-bold transition">✕</button>
        </div>

        <!-- Filter Meja Ringkas -->
        <div id="table-history-filter" class="px-5 pt-4 pb-1 flex flex-wrap gap-1.5 border-b border-slate-100">
            <!-- Dirender dinamis via JS -->
        </div>

        <div id="table-history-body" class="p-5 space-y-4 max-h-[62vh] overflow-y-auto">
            <!-- Dirender dinamis via JS -->
        </div>

        <div class="p-4 pt-0">
            <button type="button" onclick="closeTableHistoryModal()" class="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-900 text-white font-extrabold text-sm shadow transition active:scale-[0.99]">
                Tutup Riwayat
            </button>
        </div>
    </div>
</div>
`);
