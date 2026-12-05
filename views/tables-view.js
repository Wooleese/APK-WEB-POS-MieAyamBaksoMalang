/**
 * views/tables-view.js
 * Tahap 2: Pilih meja.
 * Markup HTML (Tailwind). Edit tampilan di sini; logika ada di js/features/.
 */
mountView(`
    <!-- ========================================================= -->
    <!-- TAHAP 2: SWIMLANE KASIR - PILIH MEJA                      -->
    <!-- ========================================================= -->
    <section id="view-tables" class="hidden animate-pop">
        <div class="bg-white rounded-3xl shadow-sm border border-amber-100 p-5 sm:p-7">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
                <div>
                    <span class="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-3 py-1 rounded-full">Swimlane Kasir • Langkah 2</span>
                    <h2 class="text-2xl font-extrabold text-slate-800 mt-2">Pilih Nomor Meja</h2>
                    <p class="text-sm text-slate-500">Sentuh meja pelanggan untuk mulai memilih menu pesanan.</p>
                </div>
                <div class="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span class="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-xl border border-emerald-200">
                        <span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Belum Terisi
                    </span>
                    <span class="flex items-center gap-1.5 bg-sky-50 text-sky-700 px-3 py-1.5 rounded-xl border border-sky-200">
                        <span class="w-2.5 h-2.5 rounded-full bg-sky-500"></span> Terisi
                    </span>
                    <span class="hidden sm:inline-block h-4 w-px bg-slate-200 mx-0.5" aria-hidden="true"></span>
                    <button type="button" onclick="openTableHistoryModal()" title="Riwayat Pesanan Meja" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50/90 hover:bg-amber-50/80 text-slate-600 hover:text-amber-800 border border-slate-200/90 hover:border-amber-300/80 transition active:scale-95">
                        <svg class="w-3.5 h-3.5 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>
                        <span>Riwayat</span>
                        <span id="header-history-count" class="hidden px-1.5 py-0.2 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">0</span>
                    </button>
                    <button type="button" onclick="openResetTableModal()" title="Kelola & Reset Meja" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50/90 hover:bg-rose-50/70 text-slate-600 hover:text-rose-700 border border-slate-200/90 hover:border-rose-200 transition active:scale-95">
                        <svg class="w-3.5 h-3.5 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>
                        <span>Reset</span>
                    </button>
                </div>
            </div>

            <!-- Grid Meja -->
            <div id="tables-grid" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 mt-6">
                <!-- Dirender lewat JS -->
            </div>
        </div>
    </section>
`);
