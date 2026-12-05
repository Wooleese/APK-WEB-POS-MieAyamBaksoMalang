/**
 * js/features/cart.js
 * Keranjang: ubah jumlah, hitung total, render keranjang.
 * Bergantung pada: state.js, utils.js
 */

function updateCartItemQty(cartId, delta) {
    const idx = state.cart.findIndex(i => i.cartId === cartId);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
        state.cart.splice(idx, 1);
    }
    renderCart();
}

function clearCart() {
    state.cart = [];
    renderCart();
}

function getCartTotal() {
    return state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
}

function renderCart() {
    saveDatabase();
    const container = document.getElementById('cart-items-container');
    const totalItemsCount = state.cart.reduce((sum, i) => sum + i.qty, 0);
    const grandTotal = getCartTotal();

    document.getElementById('cart-count-badge').textContent = `${totalItemsCount} item`;
    document.getElementById('cart-subtotal').textContent = formatRupiah(grandTotal);
    document.getElementById('cart-grand-total').textContent = formatRupiah(grandTotal);
    document.getElementById('btn-pay-amount').textContent = `${formatRupiah(grandTotal)} ➔`;

    const payBtn = document.getElementById('btn-pay-now');
    payBtn.disabled = false;

    if (state.cart.length === 0) {
        container.innerHTML = `
            <div class="text-center py-10 px-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400">
                <div class="text-3xl mb-2">🍽️</div>
                <p class="text-xs font-semibold">anda belum mengisi menu</p>
                <p class="text-[11px] mt-0.5">Sentuh menu di sebelah kiri untuk mulai memesan.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = state.cart.map(item => `
        <div class="p-3 rounded-2xl bg-amber-50/50 border border-amber-200/70 flex items-start justify-between gap-2">
            <div class="min-w-0 flex-1">
                <div class="flex items-center gap-1.5">
                    <span class="text-[10px] font-bold px-1.5 py-0.5 rounded ${item.category === 'Minuman' ? 'bg-sky-100 text-sky-800' : 'bg-amber-200 text-amber-900'}">${item.category}</span>
                    <h4 class="font-extrabold text-xs sm:text-sm text-slate-800 truncate">${item.name}</h4>
                </div>
                <p class="text-[11px] text-slate-500 mt-1 leading-snug">${item.details}</p>
                <div class="text-xs font-extrabold text-amber-800 mt-1.5">${formatRupiah(item.price * item.qty)}</div>
            </div>
            <div class="flex items-center gap-1.5 bg-white border border-slate-200 rounded-xl p-1">
                <button onclick="updateCartItemQty('${item.cartId}', -1)" class="w-7 h-7 rounded-lg bg-slate-100 hover:bg-red-100 hover:text-red-700 font-bold text-xs transition">-</button>
                <span class="w-5 text-center font-extrabold text-xs">${item.qty}</span>
                <button onclick="updateCartItemQty('${item.cartId}', 1)" class="w-7 h-7 rounded-lg bg-amber-600 text-white font-bold text-xs transition">+</button>
            </div>
        </div>
    `).join('');
}
