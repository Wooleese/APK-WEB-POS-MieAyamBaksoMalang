/**
 * js/features/mie-ayam.js
 * Mie ayam: jumlah topping bakso & tambah ke keranjang.
 * Bergantung pada: state.js, cart.js
 */

// Mie Ayam
function changeMieAyamBaksoQty(delta) {
    state.mieAyamBaksoQty = Math.max(0, state.mieAyamBaksoQty + delta);
    updateMieAyamUI();
}

function updateMieAyamUI() {
    document.getElementById('mieayam-bakso-qty').textContent = state.mieAyamBaksoQty;
    const total = 12000 + (state.mieAyamBaksoQty * 2000);
    document.getElementById('mieayam-total-preview').textContent = formatRupiah(total);
}

function addMieAyamToCart() {
    const extraBakso = state.mieAyamBaksoQty;
    const price = 12000 + (extraBakso * 2000);
    const details = extraBakso > 0
        ? `Mie Ayam Original + ${extraBakso}x Topping Bakso`
        : 'Mie Ayam Original (Tanpa tambahan bakso)';

    state.cart.push({
        cartId: 'item-' + Date.now() + Math.random(),
        category: 'Makanan',
        name: extraBakso > 0 ? `Mie Ayam + ${extraBakso} Bakso` : 'Mie Ayam Original',
        details: details,
        price: price,
        qty: 1,

        // TAMBAHAN SUPABASE
        payload: {
            type: 'mieayam',
            topping: extraBakso
        }
    });

    state.mieAyamBaksoQty = 0;
    updateMieAyamUI();
    showToast('Mie Ayam ditambahkan ke keranjang!', '🍜');
    renderCart();
}
