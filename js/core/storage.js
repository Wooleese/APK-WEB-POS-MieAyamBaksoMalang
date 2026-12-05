/**
 * js/core/storage.js
 * Database lokal (localStorage): muat & simpan data.
 * Bergantung pada: state.js, menu-data.js
 */

// DATABASE LOKAL: penyimpanan persisten di browser (localStorage).
// Menggunakan key v3 agar kondisi awal laporan penjualan benar-benar kosong ("belum terisi")
// hingga pengguna melakukan pengisian manual melalui transaksi POS Kasir.
const LEGACY_DATABASE_KEYS = [
    'warung_bakso_mie_ayam_db_v1',
    'warung_bakso_mie_ayam_db_v2'
];
const DATABASE_KEY = 'warung_bakso_mie_ayam_db_v3';

function resetLegacyHistoryOnce() {
    try {
        LEGACY_DATABASE_KEYS.forEach(legacyKey => {
            if (localStorage.getItem(legacyKey)) {
                // Pertahankan daftar akun jika ada dari v2 sebelum dibersihkan
                if (legacyKey === 'warung_bakso_mie_ayam_db_v2' && !localStorage.getItem(DATABASE_KEY)) {
                    try {
                        const oldDb = JSON.parse(localStorage.getItem(legacyKey));
                        if (oldDb && Array.isArray(oldDb.employeeAccounts) && oldDb.employeeAccounts.length > 0) {
                            state.employeeAccounts = oldDb.employeeAccounts;
                        }
                    } catch (e) { /* abaikan */ }
                }
                localStorage.removeItem(legacyKey);
            }
        });
    } catch (error) { console.warn('Gagal menghapus riwayat lama:', error); }
}

function loadDatabase() {
    resetLegacyHistoryOnce();
    try {
        const saved = localStorage.getItem(DATABASE_KEY);
        if (!saved) {
            state.tables = JSON.parse(JSON.stringify(INITIAL_TABLES));
            state.kitchenOrders = [];
            state.kitchenNotifications = [];
            state.completedOrders = [];
            state.salesTransactions = [];
            state.tableOrdersHistory = {};
            saveDatabase();
            return;
        }
        const db = JSON.parse(saved);
        if (db && typeof db === 'object') {
            state.tables = Array.isArray(db.tables) ? db.tables : JSON.parse(JSON.stringify(INITIAL_TABLES));
            state.kitchenOrders = Array.isArray(db.kitchenOrders) ? db.kitchenOrders : [];
            state.kitchenNotifications = Array.isArray(db.kitchenNotifications) ? db.kitchenNotifications : [];
            state.completedOrders = Array.isArray(db.completedOrders) ? db.completedOrders : [];
            state.salesTransactions = Array.isArray(db.salesTransactions) ? db.salesTransactions : [];
            state.tableOrdersHistory = (db.tableOrdersHistory && typeof db.tableOrdersHistory === 'object') ? db.tableOrdersHistory : {};
            if (Array.isArray(db.employeeAccounts)) {
                state.employeeAccounts = db.employeeAccounts;
            }
            state.orderCounter = Number(db.orderCounter) || 101;
        }
    } catch (error) { console.warn('Database lokal tidak dapat dibaca:', error); }
}

function saveDatabase() {
    try {
        localStorage.setItem(DATABASE_KEY, JSON.stringify({
            schemaVersion: 3,
            savedAt: new Date().toISOString(),
            tables: state.tables,
            kitchenOrders: state.kitchenOrders,
            kitchenNotifications: state.kitchenNotifications,
            completedOrders: state.completedOrders,
            salesTransactions: state.salesTransactions,
            tableOrdersHistory: state.tableOrdersHistory,
            employeeAccounts: state.employeeAccounts,
            orderCounter: state.orderCounter
        }));
    } catch (error) { console.warn('Database lokal gagal disimpan:', error); }
}
