/**
 * views/modals/empty-cart-modal.js
 * Modal peringatan keranjang kosong.
 * Markup HTML (Tailwind). Edit tampilan di sini; logika ada di js/features/.
 */
mountModal(`
<!-- NOTIFIKASI INTERAKTIF KERANJANG KOSONG -->
<div id="empty-cart-modal" class="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[60] hidden items-center justify-center p-4" role="alertdialog" aria-modal="true" aria-labelledby="empty-cart-title">
    <div class="bg-white rounded-3xl max-w-sm w-full shadow-2xl border border-amber-100 overflow-hidden animate-pop text-center">
        <div class="bg-gradient-to-br from-amber-50 to-orange-100 px-6 pt-6 pb-4">
            <div class="w-24 h-24 mx-auto rounded-full bg-white shadow-inner flex items-center justify-center relative">
                <svg viewBox="0 0 100 100" class="w-20 h-20" aria-hidden="true">
                    <circle cx="50" cy="50" r="43" fill="#FEF3C7"/>
                    <path d="M22 39h56l-6 34H28z" fill="#D97706"/>
                    <path d="M18 37h64" stroke="#92400E" stroke-width="5" stroke-linecap="round"/>
                    <path d="M36 48l28 18M64 48L36 66" stroke="#FFF7ED" stroke-width="5" stroke-linecap="round"/>
                    <circle cx="76" cy="23" r="12" fill="#EF4444"/>
                    <path d="M76 17v8m0 4v.5" stroke="white" stroke-width="3" stroke-linecap="round"/>
                </svg>
                <span class="absolute -right-1 -top-1 w-7 h-7 rounded-full bg-red-500 text-white flex items-center justify-center text-sm animate-pulse">!</span>
            </div>
            <h3 id="empty-cart-title" class="text-xl font-extrabold text-amber-950 mt-4">Keranjang Masih Kosong</h3>
            <p class="text-sm text-amber-900/80 mt-1">Anda perlu memilih menu sebelum melanjutkan pembayaran.</p>
        </div>
        <div class="p-5 space-y-3">
            <div class="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3">
                <p class="font-extrabold text-amber-900">⚠️ anda belum mengisi menu</p>
                <p class="text-xs text-amber-800 mt-1">Pilih menu makanan terlebih dahulu. Item pilihan akan muncul di keranjang pesanan.</p>
            </div>
            <button onclick="closeEmptyCartWarning()" class="w-full py-3 rounded-xl bg-gradient-to-r from-amber-600 to-red-700 hover:from-amber-700 hover:to-red-800 text-white font-extrabold text-sm shadow-md transition active:scale-[0.98]">🍲 Kembali Pilih Menu</button>
        </div>
    </div>
</div>
`);
