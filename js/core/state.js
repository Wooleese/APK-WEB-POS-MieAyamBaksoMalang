/**
 * js/core/state.js
 * State aplikasi (satu objek `state` yang dipakai semua modul).
 * Bergantung pada: menu-data.js
 */

let state = {
    cashierName: '',
    loggedInAccount: null,
    activeSessions: {
        kasir: null,
        dapur: null,
        pemilik: null
    },
    pendingTargetRole: null,
    employees: [],              // daftar akun karyawan (khusus pemilik)
    accountsLoading: false,
    accountsError: '',
    accountsBusy: false,
    pendingAccountId: null,
    currentRoleView: 'kasir', // 'kasir' | 'dapur' | 'pemilik'
    currentKasirStep: 'login', // 'login' | 'tables' | 'pos' | 'receipt'
    selectedTableId: null,
    tables: JSON.parse(JSON.stringify(INITIAL_TABLES)),
    // State racikan bakso sementara sebelum masuk keranjang
    bowlDraft: { bh: 0, bu: 0, bp: 0, tb: 0, ti: 0 },
    // State mie ayam sementara
    mieAyamBaksoQty: 0,
    // Keranjang aktif
    cart: [],
    // Pembayaran
    selectedPaymentMethod: 'Tunai',
    lastCompletedOrder: null,
    // Antrean Dapur (KDS)
    kitchenOrders: [],
    kitchenNotifications: [],
    completedOrders: [],
    // Riwayat seluruh transaksi penjualan untuk laporan pemilik (kosong di awal)
    salesTransactions: [],
    // State bilah pemilik (null = belum dipilih / belum ditekan)
    ownerSelectedSection: null, // null | 'ringkasan' | 'grafik' | 'rekap'
    ownerReportPeriod: 'hari', // 'hari' | 'pekan'
    // Riwayat pesanan aktif per meja
    tableOrdersHistory: {},
    historyFilterTableId: 'ALL',
    orderCounter: 101
};
