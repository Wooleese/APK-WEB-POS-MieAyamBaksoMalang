# POS Mie Ayam - Bakso Malang (versi terstruktur)

Isi aplikasi sama persis dengan `mie_ayam_bakso_malang_v2_1.html`, hanya dipecah per fungsi
agar mudah dicari saat ada masalah. **Cara pakai:** buka `index.html` di browser (klik dua kali).
Tidak perlu server atau instalasi. Internet dibutuhkan saat pertama kali (Tailwind CSS & font dari CDN).

## Struktur folder

```
index.html            Kerangka halaman + header + daftar <script> (URUTAN PENTING)
css/
  base.css            Font, warna latar, scrollbar
  animations.css      Animasi pop-in
  print.css           Gaya cetak struk

views/                Markup HTML (tampilan) -> ubah tampilan di sini
  login-view.js       Tahap 1  Daftar & Masuk
  tables-view.js      Tahap 2  Pilih meja
  pos-view.js         Tahap 3  Menu & keranjang
  receipt-view.js     Tahap 5A Struk
  kitchen-view.js     Tahap 5B Layar dapur (KDS)
  owner-view.js       Tahap 6  Laporan pemilik
  modals/             Modal: keranjang kosong, pembayaran, reset data, riwayat meja, reset meja, pindah peran, toast

js/
  main.js             Titik masuk (muat database + render awal)
  data/               svg-assets.js, menu-data.js  <- UBAH MENU/HARGA DI SINI
  core/               state, storage (localStorage), utils, router, mount
  features/           Logika per fitur:
    auth.js           daftar akun, login, logout
    tables.js         pilih meja, status & grid meja
    table-history.js  pop-up riwayat pesanan meja
    table-reset.js    pop-up kelola & reset meja
    menu.js           tab kategori menu
    bakso.js          racik bakso
    mie-ayam.js       mie ayam + topping
    minuman.js        minuman
    cart.js           keranjang & total
    payment.js        pembayaran & simpan transaksi
    receipt.js        struk
    kitchen.js        layar dapur (KDS)
    owner-data.js     data & filter laporan
    owner-view.js     tampilan laporan pemilik
    owner-chart.js    grafik
    owner-rekap.js    tabel rekap per item
```

## Panduan cepat "ada masalah di mana?"

| Masalah                                 | Buka file                                                                                                |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Ubah harga / menu / jumlah meja         | `js/data/menu-data.js` (harga mie ayam: `js/features/mie-ayam.js` DAN teks harga di `views/pos-view.js`) |
| Login / daftar akun gagal               | `js/features/auth.js`                                                                                    |
| Meja tidak bisa dipilih / status salah  | `js/features/tables.js`                                                                                  |
| Total keranjang salah                   | `js/features/cart.js`                                                                                    |
| Validasi bayar / kembalian / ID pesanan | `js/features/payment.js`                                                                                 |
| Minuman tidak muncul di dapur           | `js/features/payment.js` + `js/features/kitchen.js`                                                      |
| Laporan / grafik pemilik salah          | `js/features/owner-*.js`                                                                                 |
| Data hilang / tidak tersimpan           | `js/core/storage.js`                                                                                     |
| Tampilan (warna, tata letak)            | `views/*.js` dan `css/*.css`                                                                             |
| Struk tercetak berantakan               | `css/print.css`, `views/receipt-view.js`                                                                 |

## Catatan teknis

- Tidak memakai ES module / bundler agar tetap jalan saat dibuka langsung dari folder (`file://`).
  Semua file berbagi satu lingkup global, jadi **urutan `<script>` di index.html tidak boleh diubah**:
  views -> data -> core -> features -> main.
- Pemanggilan `loadDatabase()` dipindah dari akhir blok database ke `js/main.js`
  supaya berjalan setelah semua fungsi tersedia.
- Menambah file JS baru: daftarkan di `index.html` sebelum `js/main.js`.
