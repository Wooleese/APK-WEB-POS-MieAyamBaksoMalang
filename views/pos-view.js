/**
 * views/pos-view.js
 * Tahap 3: POS menu & keranjang.
 * Markup HTML (Tailwind). Edit tampilan di sini; logika ada di js/features/.
 */
mountView(`
    <!-- ========================================================= -->
    <!-- TAHAP 3: SWIMLANE KASIR & SISTEM - POS MENU & KERANJANG   -->
    <!-- ========================================================= -->
    <section id="view-pos" class="hidden animate-pop">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            
            <!-- KOLOM KIRI: PILIH ITEM (SENTUH) (7/12) -->
            <div class="lg:col-span-7 space-y-4">
                <!-- Tab Kategori Menu -->
                <div class="bg-white p-2 rounded-2xl shadow-sm border border-amber-100 grid grid-cols-3 gap-2">
                    <button onclick="switchMenuCategory('bakso')" id="cat-btn-bakso" class="py-3 px-2 sm:px-4 rounded-xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition bg-amber-600 text-white shadow">
                        <span>🍲</span>
                        <span>Racik Bakso</span>
                    </button>
                    <button onclick="switchMenuCategory('mieayam')" id="cat-btn-mieayam" class="py-3 px-2 sm:px-4 rounded-xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition bg-amber-50 text-amber-900 hover:bg-amber-100">
                        <span>🍜</span>
                        <span>Mie Ayam</span>
                    </button>
                    <button onclick="switchMenuCategory('minuman')" id="cat-btn-minuman" class="py-3 px-2 sm:px-4 rounded-xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition bg-amber-50 text-amber-900 hover:bg-amber-100">
                        <span>🥤</span>
                        <span>Minuman</span>
                    </button>
                </div>

                <!-- KATEGORI 1: RACIK BAKSO (KOMPONEN TOPPING TERPISAH) -->
                <div id="menu-panel-bakso" class="bg-white rounded-3xl shadow-sm border border-amber-100 p-4 sm:p-6 space-y-5">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                        <div>
                            <span class="text-[11px] font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full">Komponen Terpisah ➔ Satu Mangkuk</span>
                            <h3 class="text-xl font-extrabold text-slate-800 mt-1">Racik Semangkuk Bakso</h3>
                            <p class="text-xs text-slate-500">Pilih varian bakso dan tahu secara terpisah sesuai selera pelanggan.</p>
                        </div>
                        <!-- Pratinjau Visual Mangkuk Bakso Dinamis -->
                        <div class="flex items-center gap-3 bg-amber-50/80 border border-amber-200 px-3.5 py-2 rounded-2xl">
                            <div id="dynamic-bowl-svg" class="w-16 h-16 flex-shrink-0">
                                <!-- SVG Mangkuk Bakso Dinamis -->
                            </div>
                            <div class="text-xs">
                                <div class="font-bold text-amber-950">Isi Mangkuk Saat Ini:</div>
                                <div id="bowl-summary-badge" class="text-amber-700 font-semibold mt-0.5">Belum ada isi dipilih</div>
                            </div>
                        </div>
                    </div>

                    <!-- Sub-bagian A: Pilihan Komponen Bakso -->
                    <div>
                        <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
                            <span class="w-2 h-2 rounded-full bg-red-600"></span> 1. Pilih Varian Pentol / Bakso
                        </h4>
                        <div id="bakso-balls-grid" class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <!-- Dirender via JS -->
                        </div>
                    </div>

                    <!-- Sub-bagian B: Pilihan Komponen Tahu -->
                    <div>
                        <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
                            <span class="w-2 h-2 rounded-full bg-amber-500"></span> 2. Pilih Topping Tambahan Tahu
                        </h4>
                        <div id="bakso-tahu-grid" class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <!-- Dirender via JS -->
                        </div>
                    </div>

                    <!-- Sub-bagian C: Pelengkap Mangkuk (Gratis) -->
                    <div class="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
                        <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-2">3. Pelengkap Mangkuk (Gratis)</h4>
                        <div class="flex flex-wrap gap-2">
                            <label class="cursor-pointer inline-flex items-center gap-2 bg-white border border-slate-200 px-3 py-2 rounded-xl text-xs font-semibold hover:border-amber-400 transition">
                                <input type="checkbox" class="bowl-condiment accent-amber-600 w-4 h-4" value="Mie Kuning" checked>
                                <span>Mie Kuning</span>
                            </label>
                            <label class="cursor-pointer inline-flex items-center gap-2 bg-white border border-slate-200 px-3 py-2 rounded-xl text-xs font-semibold hover:border-amber-400 transition">
                                <input type="checkbox" class="bowl-condiment accent-amber-600 w-4 h-4" value="Bihun" checked>
                                <span>Bihun</span>
                            </label>
                            <label class="cursor-pointer inline-flex items-center gap-2 bg-white border border-slate-200 px-3 py-2 rounded-xl text-xs font-semibold hover:border-amber-400 transition">
                                <input type="checkbox" class="bowl-condiment accent-amber-600 w-4 h-4" value="Sayur Sawi" checked>
                                <span>Sayur Sawi</span>
                            </label>
                            <label class="cursor-pointer inline-flex items-center gap-2 bg-white border border-slate-200 px-3 py-2 rounded-xl text-xs font-semibold hover:border-amber-400 transition">
                                <input type="checkbox" class="bowl-condiment accent-amber-600 w-4 h-4" value="Bawang Goreng & Seledri" checked>
                                <span>Seledri & Bawang</span>
                            </label>
                        </div>
                    </div>

                    <!-- Footer Racik Bakso: Total & Tombol Gabungkan ke Keranjang -->
                    <div class="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
                        <div>
                            <span class="text-xs text-slate-500 block">Harga 1 Mangkuk Racikan:</span>
                            <span id="bowl-current-price" class="text-2xl font-extrabold text-amber-700">Rp 0</span>
                        </div>
                        <button onclick="addComposedBaksoToCart()" class="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-600 to-red-700 hover:from-amber-700 hover:to-red-800 text-white font-extrabold text-sm shadow-lg shadow-amber-600/20 active:scale-[0.98] transition flex items-center justify-center gap-2">
                            <span>➕ Gabungkan & Masuk Keranjang</span>
                        </button>
                    </div>
                </div>

                <!-- KATEGORI 2: MIE AYAM -->
                <div id="menu-panel-mieayam" class="hidden bg-white rounded-3xl shadow-sm border border-amber-100 p-4 sm:p-6 space-y-5">
                    <div class="border-b border-slate-100 pb-3">
                        <h3 class="text-xl font-extrabold text-slate-800">Menu Mie Ayam</h3>
                        <p class="text-xs text-slate-500">Pilih porsi Mie Ayam dan atur tambahan topping bakso bila diinginkan.</p>
                    </div>

                    <div class="bg-gradient-to-br from-amber-50 to-orange-50/60 border border-amber-200 rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-5">
                        <!-- Ilustrasi SVG Mie Ayam -->
                        <div class="w-32 h-32 bg-white rounded-2xl p-2 shadow-sm border border-amber-100 flex-shrink-0 flex items-center justify-center" id="mieayam-illustration">
                            <!-- Diisi SVG Mie Ayam -->
                        </div>

                        <div class="flex-1 w-full space-y-3">
                            <div class="flex items-start justify-between gap-2">
                                <div>
                                    <span class="text-[11px] font-bold bg-amber-600 text-white px-2.5 py-0.5 rounded-full">Menu Favorit</span>
                                    <h4 class="text-xl font-extrabold text-slate-800 mt-1">Mie Ayam Spesial</h4>
                                    <p class="text-xs text-slate-600 mt-0.5">Mie kenyal racikan sendiri dengan topping ayam kecap gurih, sawi hijau, dan kuah kaldu terpisah.</p>
                                </div>
                                <div class="text-right">
                                    <span class="text-lg font-extrabold text-amber-800">Rp 12.000</span>
                                </div>
                            </div>

                            <!-- Komponen Topping Bakso pada Mie Ayam -->
                            <div class="bg-white p-3.5 rounded-2xl border border-amber-200/80 flex flex-wrap items-center justify-between gap-3">
                                <div class="flex items-center gap-2.5">
                                    <div class="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center" id="mieayam-topping-icon"></div>
                                    <div>
                                        <div class="text-sm font-bold text-slate-800">Tambah Topping Bakso</div>
                                        <div class="text-xs text-amber-700 font-semibold">+Rp 2.000 / butir</div>
                                    </div>
                                </div>
                                <div class="flex items-center gap-3">
                                    <button onclick="changeMieAyamBaksoQty(-1)" class="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 font-extrabold text-lg text-slate-700 active:scale-95 transition">-</button>
                                    <span id="mieayam-bakso-qty" class="w-6 text-center font-extrabold text-base">0</span>
                                    <button onclick="changeMieAyamBaksoQty(1)" class="w-9 h-9 rounded-xl bg-amber-600 hover:bg-amber-700 font-extrabold text-lg text-white active:scale-95 transition">+</button>
                                </div>
                            </div>

                            <div class="flex items-center justify-between pt-1">
                                <div>
                                    <span class="text-xs text-slate-500 block">Subtotal Item:</span>
                                    <span id="mieayam-total-preview" class="text-xl font-extrabold text-amber-800">Rp 12.000</span>
                                </div>
                                <button onclick="addMieAyamToCart()" class="px-5 py-3 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-sm shadow-md active:scale-95 transition">
                                    ➕ Tambah Mie Ayam
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- KATEGORI 3: MINUMAN -->
                <div id="menu-panel-minuman" class="hidden bg-white rounded-3xl shadow-sm border border-amber-100 p-4 sm:p-6 space-y-4">
                    <div class="border-b border-slate-100 pb-3">
                        <h3 class="text-xl font-extrabold text-slate-800">Menu Minuman Segar</h3>
                        <p class="text-xs text-slate-500">Sentuh kartu minuman untuk langsung menambahkan ke keranjang.</p>
                    </div>

                    <div id="drinks-grid" class="grid grid-cols-2 sm:grid-cols-2 gap-3 sm:gap-4">
                        <!-- Dirender via JS -->
                    </div>
                </div>
            </div>

            <!-- KOLOM KANAN: SWIMLANE SISTEM (UPDATE KERANJANG & HITUNG TOTAL) (5/12) -->
            <div class="lg:col-span-5 bg-white rounded-3xl shadow-md border border-amber-100 p-4 sm:p-5 sticky top-28 space-y-4">
                <div class="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div>
                        <span class="text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-blue-800 px-2.5 py-0.5 rounded-full">Swimlane Sistem • Otomatis</span>
                        <h3 class="text-lg font-extrabold text-slate-800 mt-1 flex items-center gap-2">
                            <span>🛒 Keranjang Pesanan</span>
                            <span id="cart-count-badge" class="bg-amber-100 text-amber-800 text-xs px-2 py-0.5 rounded-full">0 item</span>
                        </h3>
                    </div>
                    <button onclick="clearCart()" class="text-xs font-semibold text-red-600 hover:text-red-800 px-2.5 py-1 rounded-lg hover:bg-red-50 transition">
                        Kosongkan
                    </button>
                </div>

                <!-- Daftar Item di Keranjang -->
                <div id="cart-items-container" class="max-h-[340px] overflow-y-auto space-y-2.5 pr-1">
                    <!-- Dirender via JS -->
                </div>

                <!-- Ringkasan Perhitungan Sistem -->
                <div class="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 space-y-2">
                    <div class="flex justify-between text-xs text-slate-500">
                        <span>Meja Terpilih</span>
                        <span id="cart-table-name" class="font-bold text-slate-800">-</span>
                    </div>
                    <div class="flex justify-between text-xs text-slate-500">
                        <span>Subtotal Pesanan</span>
                        <span id="cart-subtotal" class="font-semibold text-slate-700">Rp 0</span>
                    </div>
                    <div class="flex justify-between text-xs text-slate-500">
                        <span>Pajak / Biaya Layanan (0%)</span>
                        <span class="font-semibold text-emerald-600">Gratis</span>
                    </div>
                    <div class="border-t border-slate-200 pt-2 flex justify-between items-center">
                        <span class="text-sm font-extrabold text-slate-800">TOTAL BAYAR</span>
                        <span id="cart-grand-total" class="text-2xl font-extrabold text-amber-700">Rp 0</span>
                    </div>
                </div>

                <!-- Keputusan Activity Diagram: Tambah lagi? (Ya / Tidak -> Tekan Bayar) -->
                <div class="space-y-2 pt-1">
                    <div class="text-[11px] text-center text-slate-500 font-medium">
                        Keputusan Alur: <span class="text-amber-700 font-bold">Tambah lagi?</span> Pilih menu di samping (Ya) atau lanjut bayar (Tidak)
                    </div>
                    <button onclick="openPaymentModal()" id="btn-pay-now" class="w-full py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base shadow-lg shadow-emerald-600/20 active:scale-[0.99] transition flex items-center justify-center justify-between">
                        <span>💳 Tekan Bayar (Selesai Pilih)</span>
                        <span id="btn-pay-amount">Rp 0 ➔</span>
                    </button>
                </div>
            </div>

        </div>
    </section>
`);
