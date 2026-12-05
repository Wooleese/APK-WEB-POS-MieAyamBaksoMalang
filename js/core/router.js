function updateActivityStepper(stepNumber) {
    for (let i = 1; i <= 5; i++) {
        const el = document.getElementById(`step-${i}`);
        if (!el) continue;
        if (i === stepNumber) {
            el.className = 'flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-400 text-amber-950 font-extrabold shadow-xs transition';
        } else if (i < stepNumber) {
            el.className = 'flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-emerald-300 font-semibold transition';
        } else {
            el.className = 'flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-amber-200/60 font-medium transition';
        }
    }
}

function getActiveAccountForRole(role) {
    if (!state.activeSessions || !['kasir', 'dapur', 'pemilik'].includes(role)) return null;
    return state.activeSessions[role] || null;
}

function renderView() {
    saveDatabase();
    // Sembunyikan semua section
    ['view-login', 'view-tables', 'view-pos', 'view-receipt', 'view-kitchen', 'view-owner'].forEach(id => {
        document.getElementById(id).classList.add('hidden');
    });

    const activeAccount = getActiveAccountForRole(state.currentRoleView);
    const hasAnySession = Boolean(state.activeSessions.kasir || state.activeSessions.dapur || state.activeSessions.pemilik);

    document.getElementById('main-nav-tabs').classList.toggle('hidden', !hasAnySession);
    document.getElementById('header-actions').classList.toggle('hidden', !hasAnySession);
    document.getElementById('activity-stepper').classList.toggle('hidden', !hasAnySession || state.currentRoleView === 'pemilik');

    if (!hasAnySession || !activeAccount) {
        document.getElementById('view-login').classList.remove('hidden');
        document.getElementById('header-cashier-status').textContent = 'Belum Login';
        return;
    }

    // Sinkronkan nama akun aktif sesuai bilah tugas yang sedang dibuka
    state.loggedInAccount = activeAccount;
    state.cashierName = activeAccount.name;

    const roleLabel = getRoleLabel(state.currentRoleView);
    document.getElementById('header-cashier-status').textContent = `${roleLabel}: ${activeAccount.name}`;

    // Update badge dapur
    const pendingKitchenCount = state.kitchenOrders.filter(order =>
        order.items.some(item => item.category === 'Minuman') && (order.paymentStatus || 'paid') === 'paid'
    ).length;
    const badge = document.getElementById('kitchen-badge');
    badge.textContent = pendingKitchenCount;
    badge.classList.toggle('hidden', pendingKitchenCount === 0);

    // Style tab Kasir vs Dapur vs Pemilik
    const tabKasir = document.getElementById('tab-kasir');
    const tabDapur = document.getElementById('tab-dapur');
    const tabPemilik = document.getElementById('tab-pemilik');

    tabKasir.className = state.currentRoleView === 'kasir'
        ? 'px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all bg-white text-amber-900 shadow'
        : 'px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all text-amber-100 hover:text-white';

    tabDapur.className = state.currentRoleView === 'dapur'
        ? 'px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all bg-white text-amber-900 shadow flex items-center gap-2'
        : 'px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all text-amber-100 hover:text-white flex items-center gap-2';

    tabPemilik.className = state.currentRoleView === 'pemilik'
        ? 'px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all bg-white text-amber-900 shadow flex items-center gap-1.5'
        : 'px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all text-amber-100 hover:text-white flex items-center gap-1.5';

    // Hak akses: setiap pengguna hanya melihat bilah sesuai perannya
    tabKasir.classList.toggle('hidden', activeAccount.role !== 'kasir');
    tabDapur.classList.toggle('hidden', activeAccount.role !== 'dapur');
    tabPemilik.classList.toggle('hidden', activeAccount.role !== 'pemilik');

    const btnChangeTable = document.getElementById('btn-change-table');

    // Swimlane Pemilik
    if (state.currentRoleView === 'pemilik') {
        document.getElementById('view-owner').classList.remove('hidden');
        btnChangeTable.classList.add('hidden');
        renderOwnerView();
        return;
    }

    // Swimlane Dapur
    if (state.currentRoleView === 'dapur') {
        document.getElementById('view-kitchen').classList.remove('hidden');
        btnChangeTable.classList.add('hidden');
        updateActivityStepper(5);
        renderKitchenView();
        return;
    }

    // Swimlane Kasir
    if (state.currentKasirStep === 'tables') {
        document.getElementById('view-tables').classList.remove('hidden');
        btnChangeTable.classList.add('hidden');
        updateActivityStepper(2);
        renderTablesGrid();
    } else if (state.currentKasirStep === 'pos') {
        document.getElementById('view-pos').classList.remove('hidden');
        btnChangeTable.classList.remove('hidden');
        const tableObj = state.tables.find(t => t.id === state.selectedTableId);
        const tName = tableObj ? tableObj.name : '-';
        document.getElementById('active-table-label').textContent = tName;
        document.getElementById('cart-table-name').textContent = tName;
        updateActivityStepper(3);
        renderCart();
    } else if (state.currentKasirStep === 'receipt') {
        document.getElementById('view-receipt').classList.remove('hidden');
        btnChangeTable.classList.add('hidden');
        updateActivityStepper(5);
    }
}

// Tidak ada perpindahan antar peran: pengguna hanya boleh membuka bilah sesuai perannya.
// (Pembatasan sebenarnya dilakukan di server: RLS + fungsi RPC + Edge Function.)
function switchRoleView(role) {
    const me = state.loggedInAccount;
    if (!me || me.role !== role) {
        showToast('Anda tidak memiliki akses ke bilah ini.', '⛔');
        return;
    }
    renderView();
}
