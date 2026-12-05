/**
 * js/features/minuman.js
 * Minuman: tambah ke keranjang dengan satu sentuhan.
 * Bergantung pada: menu-data.js, state.js, cart.js
 */

// Minuman
function addDrinkToCart(drinkId) {
    if (state.currentRoleView !== 'kasir') return;
    const drink = DRINKS_MENU.find(d => d.id === drinkId);
    if (!drink) return;

    const existing = state.cart.find(item => item.drinkId === drinkId);
    if (existing) {
        existing.qty += 1;
    } else {
        state.cart.push({
            cartId: 'item-' + Date.now() + Math.random(),
            drinkId: drink.id,
            category: 'Minuman',
            name: drink.name,
            details: drink.desc || 'Minuman segar',
            price: drink.price,
            qty: 1,

            // TAMBAHAN SUPABASE
            payload: {
                type: 'minuman',
                id: drink.id
            }
        });
    }

    showToast(`${drink.name} ditambahkan ke keranjang!`, '🥤');
    renderCart();
}
