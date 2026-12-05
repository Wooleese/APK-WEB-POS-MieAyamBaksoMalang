/**
 * views/kitchen-view.js
 * Tahap 5B: Layar Dapur (KDS).
 * Markup HTML (Tailwind). Edit tampilan di sini; logika ada di js/features/.
 */
mountView(`
    <!-- ========================================================= -->
    <!-- TAHAP 5B: SWIMLANE DAPUR (KDS) - LIHAT PESANAN & SELESAI  -->
    <!-- ========================================================= -->
    <section id="view-kitchen" class="hidden animate-pop space-y-5">
        <div class="bg-white rounded-3xl shadow-sm border border-amber-100 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
                <span class="text-xs font-bold uppercase tracking-wider text-red-700 bg-red-100 px-3 py-1 rounded-full">Swimlane Dapur • Kitchen Display System</span>
                <h2 class="text-2xl font-extrabold text-slate-800 mt-2">Antrean Pesanan Minuman</h2>
                <p class="text-sm text-slate-500">Dapur hanya menampilkan pesanan minuman dari kasir untuk dikonfirmasi setelah disajikan.</p>
            </div>
        </div>

        <!-- Grid Kartu Antrean Dapur -->
        <div id="kitchen-orders-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <!-- Dirender via JS -->
        </div>

    </section>
`);
