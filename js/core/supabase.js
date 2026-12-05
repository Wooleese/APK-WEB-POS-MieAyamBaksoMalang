/**
 * js/core/supabase.js
 * Koneksi Supabase: klien, muat data ke `state`, dan realtime.
 */
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const EMAIL_DOMAIN = '@pos.local';
const PELENGKAP_ID = {
    'Mie Kuning': 'pl1', 'Bihun': 'pl2', 'Sayur Sawi': 'pl3', 'Bawang Goreng & Seledri': 'pl4'
};

// Dipertahankan kosong agar semua pemanggil lama (saveDatabase()) tidak error.
function saveDatabase() { }

// Baris database -> bentuk objek yang sudah dipakai semua tampilan
function mapOrderRow(r) {
    const d = new Date(r.paid_at);
    return {
        dbId: r.id,
        orderId: r.order_no,
        tableId: r.table_id,
        tableName: (r.dining_tables && r.dining_tables.name) || r.table_id,
        cashier: r.cashier_name,
        time: d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Makassar' }) + ' WITA',
        hour: Number(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Makassar' }).format(d)),
        method: r.method,
        total: Number(r.total),
        paid: Number(r.paid),
        change: Number(r.change_amount),
        kitchenStatus: r.kitchen_status,
        paymentStatus: r.payment_status,
        paidAt: r.paid_at,
        hasDrinkOrder: r.has_drink_order,
        tableClosed: r.table_closed,
        items: (r.order_items || []).map(i => ({
            drinkId: i.menu_item_id, category: i.category, name: i.name,
            details: i.details, price: Number(i.price), qty: i.qty
        }))
    };
}

async function refreshAll() {
    const since = new Date(Date.now() - 8 * 24 * 3600 * 1000).toISOString();
    const [t, o] = await Promise.all([
        sb.from('dining_tables').select('*').order('sort_order'),
        sb.from('orders').select('*, dining_tables(name), order_items(*)')
          .or(`paid_at.gte.${since},table_closed.eq.false`)
          .order('paid_at', { ascending: false })
    ]);
    if (t.error || o.error) {
        showToast('Gagal memuat data: ' + (t.error || o.error).message, '⚠️');
        return;
    }
    state.tables = t.data.map(r => ({ id: r.id, name: r.name, status: r.status, lastOrderId: r.last_order_id }));
    const orders = o.data.map(mapOrderRow);
    state.salesTransactions = orders;
    state.kitchenOrders = orders.filter(x => x.hasDrinkOrder && x.kitchenStatus === 'preparing' && !x.tableClosed);
    state.completedOrders = orders.filter(x => x.hasDrinkOrder && x.kitchenStatus === 'done');
    state.tableOrdersHistory = {};
    orders.filter(x => !x.tableClosed).forEach(x => {
        (state.tableOrdersHistory[x.tableId] = state.tableOrdersHistory[x.tableId] || []).push(x);
    });
}

async function fetchMyAccount(uid) {
    const { data, error } = await sb.from('profiles').select('id,name,username,role').eq('id', uid).single();
    return error ? null : data;
}

let realtimeChannel = null;
function subscribeRealtime() {
    if (realtimeChannel) return;
    const onChange = async () => {
        await refreshAll();
        // render ulang hanya di layar yang aman (tidak mengganggu kasir yang sedang mengetik)
        const v = state.currentRoleView;
        if (v === 'dapur' || v === 'pemilik' || (v === 'kasir' && state.currentKasirStep === 'tables')) renderView();
    };
    realtimeChannel = sb.channel('pos-live')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, onChange)
        .on('postgres_changes', { event: '*', schema: 'public', table: 'dining_tables' }, onChange)
        .subscribe();
}
function unsubscribeRealtime() {
    if (realtimeChannel) { sb.removeChannel(realtimeChannel); realtimeChannel = null; }
}

// Dipanggil sekali saat halaman dibuka: pulihkan sesi login jika masih ada
async function bootstrapApp() {
    const { data: { session } } = await sb.auth.getSession();
    if (session) {
        const acc = await fetchMyAccount(session.user.id);
        if (acc) {
            await refreshAll();
            subscribeRealtime();
            loginWithAccountObject(acc);
            return;
        }
    }
    renderView();
}