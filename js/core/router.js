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
        renderEmployeeAccountsList();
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

function switchRoleView(role) {
    if (!['kasir', 'dapur', 'pemilik'].includes(role)) return;
    const hasAnySession = Boolean(state.activeSessions.kasir || state.activeSessions.dapur || state.activeSessions.pemilik);
    if (!hasAnySession) return;

    // Jika sudah di bilah tersebut dan sudah login pada bilah tersebut
    if (state.currentRoleView === role && getActiveAccountForRole(role)) {
        renderView();
        return;
    }

    // Cek apakah bilah tujuan sudah memiliki akun yang login bersamaan
    const targetSession = getActiveAccountForRole(role);
    if (targetSession) {
        state.currentRoleView = role;
        if (role === 'kasir' && !['tables', 'pos', 'receipt'].includes(state.currentKasirStep)) {
            state.currentKasirStep = 'tables';
        }
        const roleLabel = getRoleLabel(role);
        const roleIcon = role === 'dapur' ? '👨‍🍳' : (role === 'pemilik' ? '👑' : '🧑‍💼');
        showToast(`Beralih ke bilah ${roleLabel} (${targetSession.name})`, roleIcon);
        renderView();
        return;
    }

    // Jika akun untuk bilah tujuan belum login, minta login sesuai peran bilah tujuan
    openRoleSwitchModal(role);
}

function openRoleSwitchModal(targetRole) {
    state.pendingTargetRole = targetRole;
    const roleLabel = getRoleLabel(targetRole);
    const currentLabel = getRoleLabel(state.currentRoleView);
    const roleIcon = targetRole === 'dapur' ? '👨‍🍳' : (targetRole === 'pemilik' ? '👑' : '🧑‍💼');

    document.getElementById('role-switch-icon').textContent = roleIcon;
    document.getElementById('role-switch-badge').textContent = `Otorisasi Bilah ${roleLabel}`;
    document.getElementById('role-switch-title').textContent = `Masuk Akun ${roleLabel}`;
    document.getElementById('role-switch-desc').innerHTML = `Anda sedang login sebagai <strong>${currentLabel}</strong>. Untuk masuk ke bilah <strong>${roleLabel}</strong>, silakan masuk menggunakan akun terdaftar dengan peran <strong>${roleLabel}</strong>.`;
    document.getElementById('role-switch-submit-btn').textContent = `Masuk ke Bilah ${roleLabel} ➔`;

    const nameEl = document.getElementById('role-switch-name');
    const passEl = document.getElementById('role-switch-password');
    nameEl.value = '';
    passEl.value = '';
    passEl.type = 'password';

    const modal = document.getElementById('role-switch-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    setTimeout(() => nameEl.focus(), 50);
}

function closeRoleSwitchModal() {
    state.pendingTargetRole = null;
    const modal = document.getElementById('role-switch-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

//v.1
/*function submitRoleSwitchLogin() {
    const targetRole = state.pendingTargetRole;
    if (!['kasir', 'dapur', 'pemilik'].includes(targetRole)) return;

    const nameInput = document.getElementById('role-switch-name').value.trim();
    const passwordInput = document.getElementById('role-switch-password').value.trim();
    const targetLabel = getRoleLabel(targetRole);

    if (!nameInput) {
        showToast(`Masukkan nama akun ${targetLabel}!`, '⚠️');
        return;
    }
    if (!passwordInput) {
        showToast('Masukkan password akun!', '⚠️');
        return;
    }

    const matchedAccount = state.employeeAccounts.find(
        acc => acc.name.toLowerCase() === nameInput.toLowerCase() && acc.password === passwordInput
    );

    if (!matchedAccount) {
        showToast('Nama atau password tidak sesuai!', '⚠️');
        return;
    }

    if (matchedAccount.role !== targetRole) {
        const actualLabel = getRoleLabel(matchedAccount.role);
        showToast(`Akun ${matchedAccount.name} terdaftar sebagai ${actualLabel}, bukan ${targetLabel}!`, '⚠️');
        return;
    }

    closeRoleSwitchModal();
    loginWithAccountObject(matchedAccount);
}
*/

async function submitRoleSwitchLogin() {
    const targetRole = state.pendingTargetRole;
    if (!['kasir', 'dapur', 'pemilik'].includes(targetRole)) return;
    const nameInput = document.getElementById('role-switch-name').value.trim();
    const passwordInput = document.getElementById('role-switch-password').value.trim();
    const targetLabel = getRoleLabel(targetRole);
    if (!nameInput) { showToast(`Masukkan nama akun ${targetLabel}!`, '⚠️'); return; }
    if (!passwordInput) { showToast('Masukkan password akun!', '⚠️'); return; }

    const email = nameInput.toLowerCase() + EMAIL_DOMAIN;
    const probe = supabase.createClient(SUPABASE_URL, SUPABASE_KEY,
        { auth: { persistSession: false, autoRefreshToken: false, storageKey: 'probe' } });
    const { data, error } = await probe.auth.signInWithPassword({ email, password: passwordInput });
    if (error) { showToast('Nama atau password tidak sesuai!', '⚠️'); return; }

    const { data: prof } = await probe.from('profiles').select('id,name,role').eq('id', data.user.id).single();
    if (!prof || prof.role !== targetRole) {
        showToast(`Akun ${nameInput} bukan akun ${targetLabel}!`, '⚠️');
        return;
    }

    const res = await sb.auth.signInWithPassword({ email, password: passwordInput });
    if (res.error) { showToast('Gagal masuk: ' + res.error.message, '⚠️'); return; }
    closeRoleSwitchModal();
    await refreshAll();
    subscribeRealtime();
    loginWithAccountObject(prof);
}