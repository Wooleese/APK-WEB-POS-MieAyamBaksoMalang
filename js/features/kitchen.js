/**
 * js/features/kitchen.js
 * Layar Dapur (KDS): antrean minuman & tandai selesai.
 * Bergantung pada: state.js, storage.js
 */

function renderKitchenView() {
    const grid = document.getElementById('kitchen-orders-grid');
    const drinkOrders = state.kitchenOrders.filter(order =>
        order.items.some(item => item.category === 'Minuman') && (order.paymentStatus || 'paid') === 'paid'
    );
    if (drinkOrders.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full bg-white rounded-3xl border-2 border-dashed border-slate-200 p-12 text-center text-slate-400">
                <div class="text-5xl mb-3">👨‍🍳</div>
                <h3 class="text-lg font-extrabold text-slate-600">Tidak Ada Antrean Pesanan Aktif</h3>
                <p class="text-xs mt-1">Pesanan minuman dari kasir akan muncul di sini untuk dikonfirmasi.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = drinkOrders.map(order => {
        const drinkItems = order.items.filter(i => i.category === 'Minuman');
        return `
            <div class="bg-white rounded-3xl shadow-md border-2 border-amber-400 overflow-hidden flex flex-col justify-between">
                <div>
                    <div class="bg-amber-500 text-amber-950 px-4 py-3 flex items-center justify-between">
                        <div>
                            <span class="text-[10px] font-extrabold uppercase tracking-wider bg-black/15 px-2 py-0.5 rounded-full">#${order.orderId}</span>
                            <h3 class="text-lg font-extrabold mt-0.5">${order.tableName}</h3>
                        </div>
                        <div class="text-right text-xs font-bold">
                            <div>🕒 ${order.time}</div>
                            <div class="text-[11px] opacity-80">Kasir: ${order.cashier}</div>
                            <div class="text-[10px] font-extrabold mt-1">✓ SUDAH DIBAYAR</div>
                        </div>
                    </div>
                    <div class="p-4 space-y-3">
                        <div>
                            <div class="text-[11px] font-extrabold uppercase tracking-wider text-sky-700 mb-1.5 flex items-center gap-1">
                                <span>🥤 Pesanan Minuman (${order.tableName})</span>
                            </div>
                            <ul class="space-y-1.5">
                                ${drinkItems.map(d => {
                                    const drinkMaster = DRINKS_MENU.find(m => m.id === d.drinkId || m.name === d.name);
                                    const drinkDesc = d.details || (drinkMaster ? drinkMaster.desc : 'Minuman segar');
                                    return `
                                        <li class="bg-sky-50 border border-sky-100 px-3 py-2.5 rounded-xl space-y-1">
                                            <div class="flex items-center justify-between gap-2">
                                                <span class="font-extrabold text-sm text-slate-800">${d.qty}x ${d.name}</span>
                                                <span class="text-[10px] font-bold text-sky-700 bg-sky-100 px-2 py-0.5 rounded-full">${order.tableName}</span>
                                            </div>
                                            <p class="text-[11px] text-slate-600 leading-snug">${drinkDesc}</p>
                                        </li>
                                    `;
                                }).join('')}
                            </ul>
                        </div>
                    </div>
                </div>
                <div class="p-4 pt-0">
                    <button onclick="markOrderDoneInKitchen('${order.orderId}')" class="w-full py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md active:scale-95 transition flex items-center justify-center gap-2">
                        <span>✅ Tandai Selesai</span>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

async function markOrderDoneInKitchen(orderId) {
    const order = state.kitchenOrders.find(o => o.orderId === orderId);
    if (!order) return;
    const { error } = await sb.rpc('mark_kitchen_done', { p_order_id: order.dbId });
    if (error) { showToast(error.message, '⚠️'); return; }
    await refreshAll();
    showToast(`Pesanan #${orderId} (${order.tableName}) selesai disajikan!`, '🎉');
    renderView();
}
