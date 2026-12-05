/**
 * js/features/owner-view.js
 * Tampilan laporan pemilik: ringkasan, bilah (Ringkasan/Grafik/Rekap).
 * Bergantung pada: owner-data.js, owner-chart.js, owner-rekap.js
 */

function renderOwnerView() {
    const period = state.ownerReportPeriod || 'hari';
    const selected = state.ownerSelectedSection;
    const allRecords = getAllSalesRecords();

    // Tampilkan tombol reset data hanya jika sudah ada transaksi penjualan tersimpan
    const resetBtn = document.getElementById('owner-reset-report-btn');
    if (resetBtn) {
        resetBtn.classList.toggle('hidden', allRecords.length === 0);
    }

    // Update tombol periode Hari Ini vs Pekan Ini
    const btnDay = document.getElementById('owner-period-day');
    const btnWeek = document.getElementById('owner-period-week');
    if (btnDay && btnWeek) {
        btnDay.className = period === 'hari'
            ? 'px-4 py-1.5 rounded-xl text-xs font-extrabold transition-all bg-white text-amber-900 shadow-xs'
            : 'px-4 py-1.5 rounded-xl text-xs font-bold transition-all text-amber-100 hover:text-white';
        btnWeek.className = period === 'pekan'
            ? 'px-4 py-1.5 rounded-xl text-xs font-extrabold transition-all bg-white text-amber-900 shadow-xs'
            : 'px-4 py-1.5 rounded-xl text-xs font-bold transition-all text-amber-100 hover:text-white';
    }

    // Update style 3 bilah di samping kiri (harus ditekan dulu baru munculkan hasil)
    ['ringkasan', 'grafik', 'rekap', 'akun'].forEach(key => {
        const navBtn = document.getElementById(`owner-nav-${key}`);
        const arrowEl = document.getElementById(`owner-arrow-${key}`);
        if (!navBtn) return;

        if (selected === key) {
            navBtn.className = 'w-full text-left p-4 rounded-2xl border-2 border-orange-500 bg-gradient-to-r from-amber-50 via-orange-50 to-white transition shadow-md flex items-center justify-between gap-3';
            if (arrowEl) {
                arrowEl.textContent = '✓';
                arrowEl.className = 'w-6 h-6 rounded-full bg-orange-600 text-white font-extrabold text-xs flex items-center justify-center flex-shrink-0';
            }
        } else {
            navBtn.className = 'w-full text-left p-4 rounded-2xl border-2 border-slate-200 bg-white hover:border-orange-400 hover:bg-orange-50/50 transition shadow-xs flex items-center justify-between gap-3 group';
            if (arrowEl) {
                arrowEl.textContent = '➔';
                arrowEl.className = 'text-slate-400 font-extrabold text-sm transition';
            }
        }
    });

    // Sembunyikan semua panel hasil di kanan terlebih dahulu
    const placeholderEl = document.getElementById('owner-panel-placeholder');
    const panelRingkasan = document.getElementById('owner-panel-ringkasan');
    const panelGrafik = document.getElementById('owner-panel-grafik');
    const panelRekap = document.getElementById('owner-panel-rekap');
    const panelAkun = document.getElementById('owner-panel-akun');

    placeholderEl.classList.add('hidden');
    panelRingkasan.classList.add('hidden');
    panelGrafik.classList.add('hidden');
    panelRekap.classList.add('hidden');
    if (panelAkun) panelAkun.classList.add('hidden');

    // Jika belum ada bilah yang ditekan pengguna, tampilkan petunjuk pilih bilah
    if (!selected) {
        placeholderEl.classList.remove('hidden');
        return;
    }

    // Manajemen Akun: tidak memakai data laporan
    if (selected === 'akun') {
        if (panelAkun) panelAkun.classList.remove('hidden');
        renderAccountsPanel();
        return;
    }

    const orders = getFilteredSalesByPeriod(period);
    const hasSalesData = orders.length > 0;
    const periodLabel = period === 'pekan' ? 'Pekan Ini (7 Hari)' : 'Hari Ini';

    // Hitung agregasi data penjualan
    let totalRevenue = 0;
    const totalTransactions = orders.length;
    const itemMap = new Map();
    const hourlyMap = new Map();

    orders.forEach(order => {
        totalRevenue += Number(order.total) || 0;

        // Ekstrak jam pemesanan (0 - 23)
        let hourNum = null;
        if (typeof order.hour === 'number' && order.hour >= 0 && order.hour <= 23) {
            hourNum = order.hour;
        } else if (order.paidAt) {
            const dt = new Date(order.paidAt);
            if (!isNaN(dt.getTime())) hourNum = dt.getHours();
        } else if (typeof order.time === 'string') {
            const match = order.time.match(/(\d{1,2})[:.]\d{2}/);
            if (match) hourNum = parseInt(match[1], 10);
        }
        if (hourNum === null || isNaN(hourNum)) {
            hourNum = new Date().getHours();
        }

        if (!hourlyMap.has(hourNum)) {
            hourlyMap.set(hourNum, {
                hour: hourNum,
                orderCount: 0,
                itemQty: 0,
                revenue: 0,
                orderedItems: {}
            });
        }
        const hourEntry = hourlyMap.get(hourNum);
        hourEntry.orderCount += 1;
        hourEntry.revenue += Number(order.total) || 0;

        (order.items || []).forEach(item => {
            const qty = Number(item.qty) || 1;
            const price = Number(item.price) || 0;
            const sub = qty * price;
            const name = item.name || 'Item Menu';

            // Akumulasi per item untuk Rekap & Item Terlaris
            if (!itemMap.has(name)) {
                itemMap.set(name, { name, category: item.category || 'Menu', qty: 0, total: 0 });
            }
            const rec = itemMap.get(name);
            rec.qty += qty;
            rec.total += sub;

            // Akumulasi item yang dipesan pada jam tersebut
            hourEntry.itemQty += qty;
            hourEntry.orderedItems[name] = (hourEntry.orderedItems[name] || 0) + qty;
        });
    });

    const avgTransaction = totalTransactions > 0 ? Math.round(totalRevenue / totalTransactions) : 0;
    const sortedItems = Array.from(itemMap.values()).sort((a, b) => b.qty - a.qty || b.total - a.total);
    const topItem = sortedItems.length > 0 ? sortedItems[0] : null;

    // Tampilkan hanya bilah yang dipilih oleh pengguna
    if (selected === 'ringkasan') {
        panelRingkasan.classList.remove('hidden');
        document.getElementById('owner-summary-period-badge').textContent = `Periode: ${periodLabel}`;

        const revEl = document.getElementById('owner-stat-revenue');
        const revSubEl = document.getElementById('owner-stat-revenue-sub');
        const countEl = document.getElementById('owner-stat-count');
        const countSubEl = document.getElementById('owner-stat-count-sub');
        const avgEl = document.getElementById('owner-stat-avg');
        const avgSubEl = document.getElementById('owner-stat-avg-sub');
        const topEl = document.getElementById('owner-stat-top-item');
        const topSubEl = document.getElementById('owner-stat-top-item-sub');

        if (!hasSalesData) {
            // Kondisi awal kosong: masing-masing kolom berisi "belum terisi"
            revEl.textContent = 'belum terisi';
            revEl.className = 'text-xl sm:text-2xl font-extrabold text-slate-400 italic mt-3 tracking-tight';
            revSubEl.textContent = 'Menunggu input penjualan manual dari Kasir';

            countEl.textContent = 'belum terisi';
            countEl.className = 'text-xl sm:text-2xl font-extrabold text-slate-400 italic mt-3 tracking-tight';
            countSubEl.textContent = 'Menunggu input penjualan manual dari Kasir';

            avgEl.textContent = 'belum terisi';
            avgEl.className = 'text-xl sm:text-2xl font-extrabold text-slate-400 italic mt-3 tracking-tight';
            avgSubEl.textContent = 'Menunggu input penjualan manual dari Kasir';

            topEl.textContent = 'belum terisi';
            topEl.className = 'text-xl sm:text-2xl font-extrabold text-slate-400 italic mt-3 leading-snug';
            topSubEl.textContent = 'Menunggu input penjualan manual dari Kasir';
        } else {
            // Terisi otomatis dari kustomisasi transaksi pengguna
            revEl.textContent = formatRupiah(totalRevenue);
            revEl.className = 'text-2xl sm:text-3xl font-extrabold text-amber-800 mt-3 tracking-tight';
            revSubEl.textContent = 'Akumulasi seluruh transaksi tervalidasi';

            countEl.textContent = `${totalTransactions} Transaksi`;
            countEl.className = 'text-2xl sm:text-3xl font-extrabold text-orange-800 mt-3 tracking-tight';
            countSubEl.textContent = 'Total struk pembayaran berhasil';

            avgEl.textContent = formatRupiah(avgTransaction);
            avgEl.className = 'text-2xl sm:text-3xl font-extrabold text-emerald-800 mt-3 tracking-tight';
            avgSubEl.textContent = 'Nilai rata-rata belanja per pesanan';

            if (topItem) {
                topEl.textContent = topItem.name;
                topEl.className = 'text-lg sm:text-xl font-extrabold text-red-800 mt-3 leading-snug';
                topSubEl.textContent = `${topItem.qty} porsi terjual (${formatRupiah(topItem.total)})`;
            } else {
                topEl.textContent = 'belum terisi';
                topEl.className = 'text-xl sm:text-2xl font-extrabold text-slate-400 italic mt-3 leading-snug';
                topSubEl.textContent = 'Menunggu input penjualan manual dari Kasir';
            }
        }
    } else if (selected === 'grafik') {
        panelGrafik.classList.remove('hidden');
        document.getElementById('owner-chart-period-badge').textContent = `Visualisasi Rekap Item • ${periodLabel}`;
        renderOwnerHourlyChart(hourlyMap, sortedItems, orders);
    } else if (selected === 'rekap') {
        panelRekap.classList.remove('hidden');
        const totalAllQty = sortedItems.reduce((s, it) => s + it.qty, 0);
        const totalQtyBadge = document.getElementById('owner-rekap-total-qty');
        document.getElementById('owner-rekap-period-badge').textContent = `Rincian Menu • ${periodLabel}`;

        if (!hasSalesData || sortedItems.length === 0) {
            totalQtyBadge.textContent = 'Total: belum terisi';
            totalQtyBadge.className = 'text-xs font-extrabold text-slate-500 bg-slate-100 border border-slate-200 px-3 py-1 rounded-xl';
        } else {
            totalQtyBadge.textContent = `Total: ${totalAllQty} Item`;
            totalQtyBadge.className = 'text-xs font-extrabold text-amber-900 bg-amber-100 px-3 py-1 rounded-xl';
        }

        renderOwnerRekapTable(sortedItems, totalAllQty, totalRevenue);
    }
}
