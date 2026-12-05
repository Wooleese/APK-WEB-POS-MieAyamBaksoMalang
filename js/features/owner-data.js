/**
 * js/features/owner-data.js
 * Data laporan pemilik: ambil rekap, filter periode, reset data penjualan.
 * Bergantung pada: state.js, storage.js
 */

function getAllSalesRecords() {
    const seen = new Set();
    const records = [];

    const sources = [
        ...(Array.isArray(state.salesTransactions) ? state.salesTransactions : []),
        ...(Array.isArray(state.kitchenOrders) ? state.kitchenOrders : []),
        ...(Array.isArray(state.completedOrders) ? state.completedOrders : [])
    ];

    Object.values(state.tableOrdersHistory || {}).forEach(list => {
        if (Array.isArray(list)) sources.push(...list);
    });

    sources.forEach(order => {
        if (!order || !order.orderId || seen.has(order.orderId)) return;
        seen.add(order.orderId);
        records.push(order);
    });

    return records;
}

function getFilteredSalesByPeriod(period) {
    const allRecords = getAllSalesRecords();
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfWeek = new Date(startOfToday);
    startOfWeek.setDate(startOfToday.getDate() - 6);

    return allRecords.filter(order => {
        if (!order.paidAt) return true;
        const d = new Date(order.paidAt);
        if (isNaN(d.getTime())) return true;
        if (period === 'pekan') {
            return d >= startOfWeek;
        }
        return d >= startOfToday;
    });
}

function setOwnerReportPeriod(period) {
    if (!['hari', 'pekan'].includes(period)) return;
    state.ownerReportPeriod = period;
    renderOwnerView();
}

function selectOwnerSection(sectionKey) {
    if (!['ringkasan', 'grafik', 'rekap', 'akun'].includes(sectionKey)) return;
    state.ownerSelectedSection = sectionKey;
    renderOwnerView();
    if (sectionKey === 'akun') loadEmployees();   // ambil daftar akun dari server
}

function openOwnerResetModal() {
    const modal = document.getElementById('owner-reset-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeOwnerResetModal() {
    const modal = document.getElementById('owner-reset-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

async function confirmResetOwnerSalesData() {
    const { error } = await sb.rpc('clear_sales_data');
    if (error) { showToast(error.message, '⚠️'); return; }
    await refreshAll();
    closeOwnerResetModal();
    showToast('Seluruh data penjualan dikosongkan ("belum terisi").', '🔄');
    renderView();
}