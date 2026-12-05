/**
 * js/features/auth.js
 * Daftar akun, login, logout, dan daftar akun terdaftar.
 * Bergantung pada: state.js, supabase.js, utils.js, router.js
 */

function clearManualLoginFields() {
    const loginName = document.getElementById('input-cashier-name');
    const loginPin = document.getElementById('input-cashier-pin');
    if (loginName) loginName.value = '';
    if (loginPin) {
        loginPin.value = '';
        loginPin.type = 'password';
    }
    const switchName = document.getElementById('role-switch-name');
    const switchPass = document.getElementById('role-switch-password');
    if (switchName) switchName.value = '';
    if (switchPass) {
        switchPass.value = '';
        switchPass.type = 'password';
    }
}

function switchAuthMode(mode) {
    const isRegister = mode === 'register';
    document.getElementById('auth-panel-register').classList.toggle('hidden', !isRegister);
    document.getElementById('auth-panel-login').classList.toggle('hidden', isRegister);
    clearManualLoginFields();

    const tabReg = document.getElementById('auth-tab-register');
    const tabLog = document.getElementById('auth-tab-login');
    if (isRegister) {
        tabReg.className = 'px-4 py-2 rounded-xl text-xs font-extrabold transition-all bg-white text-amber-900 shadow-sm';
        tabLog.className = 'px-4 py-2 rounded-xl text-xs font-bold transition-all text-amber-100 hover:text-white';
    } else {
        tabLog.className = 'px-4 py-2 rounded-xl text-xs font-extrabold transition-all bg-white text-amber-900 shadow-sm';
        tabReg.className = 'px-4 py-2 rounded-xl text-xs font-bold transition-all text-amber-100 hover:text-white';
    }
}

function togglePasswordVisibility(inputId, btnEl) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';
    if (btnEl) btnEl.textContent = isPassword ? 'Sembunyi' : 'Lihat';
}

function selectNewAccountRole(role) {
    if (!['kasir', 'dapur', 'pemilik'].includes(role)) return;
    state.selectedNewAccountRole = role;

    ['kasir', 'dapur', 'pemilik'].forEach(r => {
        const btn = document.getElementById(`role-choice-${r}`);
        const check = document.getElementById(`role-check-${r}`);
        if (!btn || !check) return;

        if (r === role) {
            btn.className = 'group p-3 rounded-2xl border-2 border-orange-500 bg-gradient-to-br from-orange-50 to-white text-left transition shadow-sm';
            check.className = 'w-5 h-5 rounded-full bg-orange-600 text-white text-[11px] font-extrabold flex items-center justify-center';
        } else {
            btn.className = 'group p-3 rounded-2xl border-2 border-slate-200 bg-white hover:border-orange-300 text-left transition';
            check.className = 'w-5 h-5 rounded-full border border-slate-300 text-transparent text-[11px] font-extrabold flex items-center justify-center';
        }
    });
}

function createEmployeeAccount() {
    showToast('Akun dibuat oleh pemilik melalui Dashboard Supabase.', 'ℹ️');
}

function deleteEmployeeAccount() {
    showToast('Akun dikelola melalui Dashboard Supabase.', 'ℹ️');
}

function renderEmployeeAccountsList() {
    const listEl = document.getElementById('employee-accounts-list');
    const countEl = document.getElementById('employee-accounts-count');
    if (!listEl) return;

    const accounts = Array.isArray(state.employeeAccounts) ? state.employeeAccounts : [];
    if (countEl) countEl.textContent = `${accounts.length} Akun`;

    if (accounts.length === 0) {
        listEl.innerHTML = `
            <div class="rounded-2xl border border-dashed border-amber-200 bg-amber-50/40 p-6 text-center">
                <div class="text-2xl mb-1.5">🪪</div>
                <p class="text-xs font-bold text-slate-700">Belum Ada Akun Terdaftar</p>
                <p class="text-[11px] text-slate-500 mt-1">Isi Nama, Password, Konfirmasi Password, dan pilih peran Kasir, Dapur, atau Pemilik di formulir sebelah kiri.</p>
            </div>
        `;
        return;
    }

    listEl.innerHTML = accounts.map(acc => {
        const isDapur = acc.role === 'dapur';
        const isPemilik = acc.role === 'pemilik';
        const initial = (acc.name || '?').charAt(0).toUpperCase();

        const avatarClass = isPemilik
            ? 'bg-orange-700 text-white shadow-xs'
            : (isDapur ? 'bg-red-700 text-white shadow-xs' : 'bg-amber-600 text-white shadow-xs');

        const badgeClass = isPemilik
            ? 'bg-orange-50 text-orange-800 border border-orange-200'
            : (isDapur ? 'bg-red-50 text-red-800 border border-red-200' : 'bg-amber-50 text-amber-800 border border-amber-200');

        const badgeText = isPemilik
            ? '👑 Peran: Pemilik'
            : (isDapur ? '👨‍🍳 Tugas: Dapur' : '🧑‍💼 Tugas: Kasir');

        return `
            <div class="group rounded-2xl bg-slate-50/70 hover:bg-orange-50/80 border border-slate-200/90 hover:border-orange-300 p-3 transition flex items-center justify-between gap-2.5">
                <div class="flex items-center gap-3 min-w-0 flex-1 text-left">
                    <span class="w-9 h-9 rounded-xl ${avatarClass} font-extrabold text-sm flex items-center justify-center flex-shrink-0">
                        ${initial}
                    </span>
                    <div class="min-w-0">
                        <div class="font-extrabold text-xs sm:text-sm text-slate-800 truncate">${acc.name}</div>
                        <div class="flex items-center gap-1.5 mt-0.5">
                            <span class="text-[10px] font-bold px-2 py-0.5 rounded-md ${badgeClass}">
                                ${badgeText}
                            </span>
                        </div>
                    </div>
                </div>
                <button type="button" onclick="deleteEmployeeAccount('${acc.id}')" title="Hapus Akun" class="w-7 h-7 rounded-lg bg-white hover:bg-rose-50 text-slate-400 hover:text-rose-600 border border-slate-200 hover:border-rose-200 text-xs font-bold flex items-center justify-center transition flex-shrink-0">
                    ✕
                </button>
            </div>
        `;
    }).join('');
}

state.activeSessions = { kasir: null, dapur: null, pemilik: null };

function loginWithAccountObject(accountObj) {
    clearManualLoginFields();
    state.activeSessions = { kasir: null, dapur: null, pemilik: null };  // 1 browser = 1 akun aktif

    const targetRole = ['kasir', 'dapur', 'pemilik'].includes(accountObj.role)
        ? accountObj.role
        : 'kasir';

    state.activeSessions[targetRole] = accountObj;
    state.cashierName = accountObj.name;
    state.loggedInAccount = accountObj;
    state.currentRoleView = targetRole;

    if (targetRole === 'kasir') {
        state.currentKasirStep = 'tables';
    } else if (targetRole === 'pemilik') {
        state.ownerSelectedSection = null;
    }

    const roleLabel = getRoleLabel(targetRole);
    showToast(`Selamat datang, ${accountObj.name} (${roleLabel})!`, '👋');
    renderView();
}

async function handleLogin() {
    const nameInput = document.getElementById('input-cashier-name').value.trim();
    const passwordInput = document.getElementById('input-cashier-pin').value.trim();

    if (!nameInput) {
        showToast('Silakan masukkan nama terlebih dahulu!', '⚠️');
        return;
    }

    if (!passwordInput) {
        showToast('Silakan masukkan password!', '⚠️');
        return;
    }

    const { data, error } = await sb.auth.signInWithPassword({
        email: nameInput.toLowerCase() + EMAIL_DOMAIN,
        password: passwordInput
    });

    if (error) {
        showToast('Nama atau password tidak sesuai!', '⚠️');
        return;
    }

    const acc = await fetchMyAccount(data.user.id);

    if (!acc) {
        showToast('Profil akun tidak ditemukan!', '⚠️');
        return;
    }

    await refreshAll();

    subscribeRealtime();

    loginWithAccountObject(acc);
}


async function logoutCashier() {
    unsubscribeRealtime();

    await sb.auth.signOut();

    clearManualLoginFields();

    state.activeSessions = {
        kasir: null,
        dapur: null,
        pemilik: null
    };

    state.cashierName = '';
    state.loggedInAccount = null;
    state.selectedTableId = null;
    state.cart = [];
    state.currentKasirStep = 'login';
    state.ownerSelectedSection = null;

    switchAuthMode('login');
    renderView();
}
