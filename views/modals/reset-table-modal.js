/**
 * views/modals/reset-table-modal.js
 * Modal kelola & reset meja.
 * Markup HTML (Tailwind). Edit tampilan di sini; logika ada di js/features/.
 */
mountModal(`
<!-- ========================================================= -->
<!-- MODAL POP-UP KELOLA & RESET MEJA (DARI TOMBOL HEADER)     -->
<!-- ========================================================= -->
<div id="reset-table-modal" onclick="if(event.target === this) closeResetTableModal()" class="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[60] hidden items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="reset-table-title">
    <div class="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-amber-100 overflow-hidden animate-pop">
        <div class="bg-gradient-to-r from-slate-800 to-slate-900 text-white p-5 flex items-center justify-between">
            <div>
                <span class="text-[10px] uppercase tracking-wider text-amber-300 font-bold">Pengaturan Status Meja</span>
                <h3 id="reset-table-title" class="text-lg font-extrabold mt-0.5">Reset Meja Terisi</h3>
            </div>
            <button type="button" onclick="closeResetTableModal()" class="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white font-bold transition">✕</button>
        </div>

        <div id="reset-table-body" class="p-5 space-y-3 max-h-[60vh] overflow-y-auto">
            <!-- Dirender dinamis via JS -->
        </div>

        <div id="reset-table-footer" class="p-4 pt-0 space-y-2">
            <!-- Dirender dinamis via JS -->
        </div>
    </div>
</div>
`);
