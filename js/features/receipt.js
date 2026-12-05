/**
 * js/features/receipt.js
 * Struk: isi tampilan struk dari data pesanan.
 * Bergantung pada: state.js, utils.js
 */

function populateReceipt(order) {
    document.getElementById('rec-order-id').textContent = `#${order.orderId}`;
    document.getElementById('rec-time').textContent = order.time;
    document.getElementById('rec-cashier').textContent = order.cashier;
    document.getElementById('rec-table').textContent = order.tableName;
    document.getElementById('rec-method').textContent = order.method;

    document.getElementById('rec-items-list').innerHTML = order.items.map(item => `
        <div>
            <div class="flex justify-between font-bold">
                <span>${item.qty}x ${item.name}</span>
                <span>${formatRupiah(item.price * item.qty)}</span>
            </div>
            <div class="text-[10px] text-slate-500 pl-3">${item.details}</div>
        </div>
    `).join('');

    document.getElementById('rec-total').textContent = formatRupiah(order.total);
    document.getElementById('rec-paid').textContent = formatRupiah(order.paid);
    document.getElementById('rec-change').textContent = formatRupiah(order.change);
    const kitchenStatus = document.getElementById('rec-kitchen-status');
    if (kitchenStatus) {
        kitchenStatus.textContent = order.hasDrinkOrder
            ? 'Pesanan minuman sedang diproses oleh dapur.'
            : 'Pelanggan belum memesan minuman.';
    }
}
