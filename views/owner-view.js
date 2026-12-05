/**
 * views/owner-view.js
 * Tahap 6: Laporan Pemilik.
 * Markup HTML (Tailwind). Edit tampilan di sini; logika ada di js/features/.
 */
mountView(`
    <!-- ========================================================= -->
    <!-- TAHAP 6: SWIMLANE PEMILIK - LAPORAN HARIAN INTERAKTIF     -->
    <!-- ========================================================= -->
    <section id="view-owner" class="hidden animate-pop space-y-5">
        <!-- Header Utama Pemilik: Judul di Tengah Paling Atas & Subjudul -->
        <div class="bg-white rounded-3xl shadow-sm border border-amber-200/90 overflow-hidden">
            <div class="bg-gradient-to-r from-amber-800 via-orange-700 to-red-800 text-white px-6 py-6 text-center relative overflow-hidden">
                <div class="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-amber-300/15 blur-2xl"></div>
                <div class="pointer-events-none absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-orange-300/15 blur-2xl"></div>

                <span class="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest bg-white/95 text-amber-900 px-3 py-0.5 rounded-full shadow-xs">
                    👑 Panel Pemilik Usaha
                </span>
                <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight mt-2 text-center">Laporan Harian</h2>
                <p class="text-sm sm:text-base font-bold text-amber-100 mt-1 text-center">Laporan pemilik (pekan/hari)</p>

                <!-- Filter Periode (Hari Ini / Pekan Ini) & Aksi Reset Laporan -->
                <div class="mt-4 flex flex-wrap items-center justify-center gap-2">
                    <div class="inline-flex items-center bg-black/25 p-1 rounded-2xl border border-white/20">
                        <button type="button" id="owner-period-day" onclick="setOwnerReportPeriod('hari')" class="px-4 py-1.5 rounded-xl text-xs font-extrabold transition-all bg-white text-amber-900 shadow-xs">
                            📅 Hari Ini
                        </button>
                        <button type="button" id="owner-period-week" onclick="setOwnerReportPeriod('pekan')" class="px-4 py-1.5 rounded-xl text-xs font-bold transition-all text-amber-100 hover:text-white">
                            📆 Pekan Ini (7 Hari)
                        </button>
                    </div>
                    <button type="button" id="owner-reset-report-btn" onclick="openOwnerResetModal()" title="Kosongkan ulang data laporan penjualan" class="hidden px-3.5 py-2 rounded-2xl bg-black/25 hover:bg-black/40 border border-white/25 text-amber-100 hover:text-white text-xs font-bold transition inline-flex items-center gap-1.5">
                        <span>🔄</span>
                        <span>Kosongkan Data</span>
                    </button>
                </div>
            </div>

            <!-- Layout Master-Detail: Bilah Kiri (harus ditekan dulu) & Konten Hasil Kanan -->
            <div class="p-4 sm:p-6 bg-gradient-to-b from-white via-white to-amber-50/40">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">

                    <!-- KOLOM KIRI (4/12): 3 BILAH NAVIGASI LAPORAN PEMILIK -->
                    <div class="lg:col-span-4 space-y-3">
                        <div class="px-1">
                            <span class="text-[11px] font-extrabold uppercase tracking-wider text-amber-800">Pilih Bilah Laporan</span>
                            <p class="text-xs text-slate-500 mt-0.5">Tekan salah satu bilah di bawah untuk menampilkan hasil laporannya.</p>
                        </div>

                        <!-- Bilah 1: Data isi Laporan -->
                        <button type="button" id="owner-nav-ringkasan" onclick="selectOwnerSection('ringkasan')" class="w-full text-left p-4 rounded-2xl border-2 border-slate-200 bg-white hover:border-orange-400 hover:bg-orange-50/50 transition shadow-xs flex items-center justify-between gap-3 group">
                            <div class="flex items-center gap-3 min-w-0">
                                <span id="owner-icon-ringkasan" class="w-11 h-11 rounded-2xl bg-amber-100 text-amber-800 border border-amber-200 flex items-center justify-center text-xl flex-shrink-0 transition">
                                    📊
                                </span>
                                <div class="min-w-0">
                                    <div class="font-extrabold text-sm sm:text-base text-slate-800">Data isi Laporan</div>
                                    <div class="text-[11px] text-slate-500 mt-0.5 truncate">Pendapatan, transaksi, rata-rata & terlaris</div>
                                </div>
                            </div>
                            <span id="owner-arrow-ringkasan" class="text-slate-400 font-extrabold text-sm transition">➔</span>
                        </button>

                        <!-- Bilah 2: Grafik data penjualan -->
                        <button type="button" id="owner-nav-grafik" onclick="selectOwnerSection('grafik')" class="w-full text-left p-4 rounded-2xl border-2 border-slate-200 bg-white hover:border-orange-400 hover:bg-orange-50/50 transition shadow-xs flex items-center justify-between gap-3 group">
                            <div class="flex items-center gap-3 min-w-0">
                                <span id="owner-icon-grafik" class="w-11 h-11 rounded-2xl bg-orange-100 text-orange-800 border border-orange-200 flex items-center justify-center text-xl flex-shrink-0 transition">
                                    📈
                                </span>
                                <div class="min-w-0">
                                    <div class="font-extrabold text-sm sm:text-base text-slate-800">Grafik data penjualan</div>
                                    <div class="text-[11px] text-slate-500 mt-0.5 truncate">Diagram pesanan per jam & waktu order</div>
                                </div>
                            </div>
                            <span id="owner-arrow-grafik" class="text-slate-400 font-extrabold text-sm transition">➔</span>
                        </button>

                        <!-- Bilah 3: Rekap per item -->
                        <button type="button" id="owner-nav-rekap" onclick="selectOwnerSection('rekap')" class="w-full text-left p-4 rounded-2xl border-2 border-slate-200 bg-white hover:border-orange-400 hover:bg-orange-50/50 transition shadow-xs flex items-center justify-between gap-3 group">
                            <div class="flex items-center gap-3 min-w-0">
                                <span id="owner-icon-rekap" class="w-11 h-11 rounded-2xl bg-red-100 text-red-800 border border-red-200 flex items-center justify-center text-xl flex-shrink-0 transition">
                                    🧾
                                </span>
                                <div class="min-w-0">
                                    <div class="font-extrabold text-sm sm:text-base text-slate-800">Rekap per item</div>
                                    <div class="text-[11px] text-slate-500 mt-0.5 truncate">Tabel rincian Nama, Qty & Total</div>
                                </div>
                            </div>
                            <span id="owner-arrow-rekap" class="text-slate-400 font-extrabold text-sm transition">➔</span>
                        </button>
                    </div>

                    <!-- KOLOM KANAN (8/12): AREA HASIL SESUAI BILAH YANG DIPILIH -->
                    <div class="lg:col-span-8">
                        <!-- STATE AWAL SEBELUM BILAH DITEKAN -->
                        <div id="owner-panel-placeholder" class="rounded-3xl border-2 border-dashed border-amber-200 bg-amber-50/40 p-8 sm:p-12 text-center space-y-3">
                            <div class="w-16 h-16 mx-auto rounded-2xl bg-white border border-amber-200 shadow-xs flex items-center justify-center text-3xl">
                                👆
                            </div>
                            <h3 class="text-lg font-extrabold text-slate-800">Pilih Salah Satu Bilah di Samping Kiri</h3>
                            <p class="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                                Tekan bilah <strong class="text-amber-800">Data isi Laporan</strong>, <strong class="text-amber-800">Grafik data penjualan</strong>, atau <strong class="text-amber-800">Rekap per item</strong> untuk melihat hasil laporan penjualan secara otomatis.
                            </p>
                        </div>

                        <!-- PANEL 1: DATA ISI LAPORAN (4 KOLOM LEBAR DI KANAN) -->
                        <div id="owner-panel-ringkasan" class="hidden animate-pop rounded-3xl bg-white border border-amber-200/90 p-5 sm:p-6 shadow-xs space-y-4">
                            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                                <div>
                                    <span id="owner-summary-period-badge" class="text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full">Periode: Hari Ini</span>
                                    <h3 class="text-lg font-extrabold text-slate-800 mt-1">Data Isi Laporan Penjualan</h3>
                                </div>
                                <span id="owner-summary-updated" class="text-[11px] font-semibold text-slate-400">Sinkron otomatis dari transaksi POS</span>
                            </div>

                            <!-- 4 Kolom Lebar: Total Pendapatan, Jumlah Transaksi, Rata-rata Transaksi, Item Terlaris -->
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <!-- a. Total pendapatan -->
                                <div class="rounded-2xl p-4 sm:p-5 bg-gradient-to-br from-amber-50 via-orange-50/70 to-white border border-amber-200 shadow-xs flex flex-col justify-between">
                                    <div class="flex items-center justify-between">
                                        <span class="text-xs font-extrabold uppercase tracking-wider text-amber-900">a. Total Pendapatan</span>
                                        <span class="w-9 h-9 rounded-xl bg-amber-600 text-white flex items-center justify-center text-base shadow-xs">💰</span>
                                    </div>
                                    <div id="owner-stat-revenue" class="text-xl sm:text-2xl font-extrabold text-slate-400 italic mt-3 tracking-tight">belum terisi</div>
                                    <div id="owner-stat-revenue-sub" class="text-[11px] text-amber-900/70 mt-1.5 font-medium">Menunggu input penjualan manual dari Kasir</div>
                                </div>

                                <!-- b. Jumlah transaksi -->
                                <div class="rounded-2xl p-4 sm:p-5 bg-gradient-to-br from-orange-50 via-red-50/50 to-white border border-orange-200 shadow-xs flex flex-col justify-between">
                                    <div class="flex items-center justify-between">
                                        <span class="text-xs font-extrabold uppercase tracking-wider text-orange-900">b. Jumlah Transaksi</span>
                                        <span class="w-9 h-9 rounded-xl bg-orange-600 text-white flex items-center justify-center text-base shadow-xs">🧾</span>
                                    </div>
                                    <div id="owner-stat-count" class="text-xl sm:text-2xl font-extrabold text-slate-400 italic mt-3 tracking-tight">belum terisi</div>
                                    <div id="owner-stat-count-sub" class="text-[11px] text-orange-900/70 mt-1.5 font-medium">Menunggu input penjualan manual dari Kasir</div>
                                </div>

                                <!-- c. Rata-rata transaksi -->
                                <div class="rounded-2xl p-4 sm:p-5 bg-gradient-to-br from-emerald-50/80 via-teal-50/40 to-white border border-emerald-200 shadow-xs flex flex-col justify-between">
                                    <div class="flex items-center justify-between">
                                        <span class="text-xs font-extrabold uppercase tracking-wider text-emerald-900">c. Rata-rata Transaksi</span>
                                        <span class="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center text-base shadow-xs">📐</span>
                                    </div>
                                    <div id="owner-stat-avg" class="text-xl sm:text-2xl font-extrabold text-slate-400 italic mt-3 tracking-tight">belum terisi</div>
                                    <div id="owner-stat-avg-sub" class="text-[11px] text-emerald-900/70 mt-1.5 font-medium">Menunggu input penjualan manual dari Kasir</div>
                                </div>

                                <!-- d. Item terlaris -->
                                <div class="rounded-2xl p-4 sm:p-5 bg-gradient-to-br from-red-50/80 via-amber-50/60 to-white border border-red-200 shadow-xs flex flex-col justify-between">
                                    <div class="flex items-center justify-between">
                                        <span class="text-xs font-extrabold uppercase tracking-wider text-red-900">d. Item Terlaris</span>
                                        <span class="w-9 h-9 rounded-xl bg-red-700 text-white flex items-center justify-center text-base shadow-xs">🏆</span>
                                    </div>
                                    <div id="owner-stat-top-item" class="text-xl sm:text-2xl font-extrabold text-slate-400 italic mt-3 leading-snug">belum terisi</div>
                                    <div id="owner-stat-top-item-sub" class="text-[11px] text-red-900/70 mt-1.5 font-medium">Menunggu input penjualan manual dari Kasir</div>
                                </div>
                            </div>
                        </div>

                        <!-- PANEL 2: GRAFIK DATA PENJUALAN (BAR, PIE & LINE CHART) -->
                        <div id="owner-panel-grafik" class="hidden animate-pop rounded-3xl bg-white border border-amber-200/90 p-5 sm:p-6 shadow-xs space-y-4">
                            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                                <div>
                                    <span id="owner-chart-period-badge" class="text-[10px] font-bold uppercase tracking-wider bg-orange-100 text-orange-800 px-2.5 py-0.5 rounded-full">Visualisasi Rekap Item & Penjualan</span>
                                    <h3 class="text-lg font-extrabold text-slate-800 mt-1">Grafik Data Penjualan & Rekap Per Item</h3>
                                </div>
                                <span id="owner-chart-peak-badge" class="text-xs font-bold text-slate-500 bg-slate-100 border border-slate-200 px-3 py-1 rounded-xl">Item Terlaris: belum terisi</span>
                            </div>

                            <div id="owner-hourly-chart-container" class="space-y-5">
                                <!-- Dirender via JS (Bar Chart, Pie Chart, Line Chart) -->
                            </div>
                        </div>

                        <!-- PANEL 3: REKAP PER ITEM (TABEL NAMA, QTY, TOTAL / SUBTOTAL) -->
                        <div id="owner-panel-rekap" class="hidden animate-pop rounded-3xl bg-white border border-amber-200/90 p-5 sm:p-6 shadow-xs space-y-4">
                            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                                <div>
                                    <span id="owner-rekap-period-badge" class="text-[10px] font-bold uppercase tracking-wider bg-red-100 text-red-800 px-2.5 py-0.5 rounded-full">Rincian Menu Terjual</span>
                                    <h3 class="text-lg font-extrabold text-slate-800 mt-1">Tabel Rekap Penjualan Per Item</h3>
                                </div>
                                <span id="owner-rekap-total-qty" class="text-xs font-extrabold text-slate-500 bg-slate-100 border border-slate-200 px-3 py-1 rounded-xl">Total: belum terisi</span>
                            </div>

                            <div id="owner-rekap-table-wrapper" class="overflow-x-auto rounded-2xl border border-amber-200/80">
                                <!-- Dirender via JS -->
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    </section>
`);
