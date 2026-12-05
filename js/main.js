/**
 * js/main.js
 * Titik masuk aplikasi. Dimuat PALING AKHIR di index.html.
 * Urutan: muat database lokal -> setelah DOM siap, siapkan UI & render tampilan awal.

// Dulunya dipanggil di akhir blok database; dipindah ke sini agar semua fungsi pada file lain sudah tersedia saat dijalankan.

loadDatabase();

window.addEventListener('DOMContentLoaded', () => {
    clearManualLoginFields();
    initMenuUI();
    renderView();
});
*/

window.addEventListener('DOMContentLoaded', async () => {
    clearManualLoginFields();
    initMenuUI();
    await bootstrapApp();      // menggantikan loadDatabase(); renderView();
});
