/**
 * js/features/auth.js
 * Login, logout, dan sesi pengguna.
 * Tidak ada pendaftaran mandiri: akun dibuat oleh Pemilik (lihat accounts.js).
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
}

function togglePasswordVisibility(inputId, btnEl) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';
    if (btnEl) btnEl.textContent = isPassword ? 'Sembunyi' : 'Lihat';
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
    if (state.isLoggingIn) return;
    const usernameInput = document.getElementById('input-cashier-name').value.trim().toLowerCase();
    const passwordInput = document.getElementById('input-cashier-pin').value;

    if (!usernameInput) { showToast('Silakan masukkan username terlebih dahulu!', '⚠️'); return; }
    if (!passwordInput) { showToast('Silakan masukkan password!', '⚠️'); return; }

    state.isLoggingIn = true;
    const btn = document.getElementById('btn-login-submit');
    if (btn) { btn.disabled = true; btn.textContent = 'Memeriksa...'; }
    try {
        const { data, error } = await sb.auth.signInWithPassword({
            email: usernameInput + EMAIL_DOMAIN,
            password: passwordInput
        });
        if (error) { showToast('Username atau password tidak sesuai!', '⚠️'); return; }

        // Peran dibaca dari tabel profiles (dilindungi RLS), bukan dari input pengguna
        const acc = await fetchMyAccount(data.user.id);
        if (!acc) {
            await sb.auth.signOut();
            showToast('Akun belum memiliki profil. Hubungi pemilik.', '⚠️');
            return;
        }
        await refreshAll();
        subscribeRealtime();
        loginWithAccountObject(acc);
    } finally {
        state.isLoggingIn = false;
        if (btn) { btn.disabled = false; btn.textContent = 'Masuk Sekarang ➔'; }
    }
}

async function logoutCashier() {
    unsubscribeRealtime();
    await sb.auth.signOut();
    clearManualLoginFields();

    state.activeSessions = { kasir: null, dapur: null, pemilik: null };
    state.cashierName = '';
    state.loggedInAccount = null;
    state.selectedTableId = null;
    state.cart = [];
    state.employees = [];
    state.currentKasirStep = 'login';
    state.ownerSelectedSection = null;

    renderView();
}
