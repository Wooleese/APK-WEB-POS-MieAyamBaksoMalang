/**
 * js/core/mount.js
 * Pemasang markup HTML dari folder views/ ke halaman.
 * mountView  -> ke dalam <main id="app-main"> (layar utama, berurutan)
 * mountModal -> ke akhir <body> (modal & toast)
 */
function mountView(html) {
    document.getElementById('app-main').insertAdjacentHTML('beforeend', html);
}
function mountModal(html) {
    document.body.insertAdjacentHTML('beforeend', html);
}
