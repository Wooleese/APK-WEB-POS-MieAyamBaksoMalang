/**
 * js/core/utils.js
 * Helper umum: format Rupiah, label peran, toast notifikasi.
 * Bergantung pada: -
 */

function formatRupiah(angka) {
    return 'Rp ' + (angka || 0).toLocaleString('id-ID');
}

function getRoleLabel(role) {
    if (role === 'dapur') return 'Dapur';
    if (role === 'pemilik') return 'Pemilik';
    return 'Kasir';
}

let toastTimer = null;
function showToast(message, icon = '🔔') {
    const box = document.getElementById('toast-box');
    document.getElementById('toast-message').textContent = message;
    document.getElementById('toast-icon').textContent = icon;
    box.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        box.classList.add('hidden');
    }, 3000);
}
