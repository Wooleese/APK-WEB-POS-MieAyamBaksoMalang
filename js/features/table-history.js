/**
 * js/features/table-history.js
 * Pop-up riwayat pesanan per meja.
 * Bergantung pada: state.js, tables.js
 */

function getTableOrderHistoryList(tableId) {
    const storedOrders = Array.isArray(state.tableOrdersHistory[tableId])
        ? state.tableOrdersHistory[tableId]
        : [];
    if (storedOrders.length > 0) {
        return storedOrders;
    }

    const fallbackOrders = [];
    const seenIds = new Set();
    [...state.kitchenOrders, ...state.completedOrders].forEach(order => {
        if (order && order.tableId === tableId && !seenIds.has(order.orderId)) {
            seenIds.add(order.orderId);
            fallbackOrders.push(order);
        }
    });
    return fallbackOrders;
}

function getAllActiveTablesOrders() {
    const allOrders = [];
    const seenIds = new Set();

    state.tables.forEach(table => {
        if (!isTableOccupiedStatus(table)) return;
        const list = getTableOrderHistoryList(table.id);
        list.forEach(order => {
            if (order && !seenIds.has(order.orderId)) {
                seenIds.add(order.orderId);
                allOrders.push({
                    ...order,
                    tableId: order.tableId || table.id,
                    tableName: order.tableName || table.name
                });
            }
        });
    });

    return allOrders;
}

function setHistoryFilter(tableId) {
    state.historyFilterTableId = tableId;
    renderTableHistoryModalContent();
}

function openTableHistoryModal(tableId = 'ALL') {
    state.historyFilterTableId = tableId || 'ALL';
    renderTableHistoryModalContent();
    const modalEl = document.getElementById('table-history-modal');
    modalEl.classList.remove('hidden');
    modalEl.classList.add('flex');
}

function renderTableHistoryModalContent() {
    const titleEl = document.getElementById('table-history-title');
    const filterEl = document.getElementById('table-history-filter');
    const bodyEl = document.getElementById('table-history-body');

    const occupiedTables = state.tables.filter(t => isTableOccupiedStatus(t));
    const allOrders = getAllActiveTablesOrders();

    if (state.historyFilterTableId !== 'ALL' && !occupiedTables.some(t => t.id === state.historyFilterTableId)) {
        state.historyFilterTableId = 'ALL';
    }

    const selectedTable = state.tables.find(t => t.id === state.historyFilterTableId);
    titleEl.textContent = selectedTable
        ? `Riwayat Menu • ${selectedTable.name}`
        : 'Riwayat Pesanan Meja Terisi';

    if (occupiedTables.length > 0) {
        filterEl.classList.remove('hidden');
        filterEl.innerHTML = `
            <button type="button" onclick="setHistoryFilter('ALL')" class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${state.historyFilterTableId === 'ALL' ? 'bg-amber-600 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
                Semua (${allOrders.length})
            </button>
            ${occupiedTables.map(t => {
                const count = getTableOrderHistoryList(t.id).length;
                const active = state.historyFilterTableId === t.id;
                return `
                    <button type="button" onclick="setHistoryFilter('${t.id}')" class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${active ? 'bg-sky-700 text-white shadow-xs' : 'bg-sky-50 text-sky-800 border border-sky-200 hover:bg-sky-100'}">
                        ${t.name} (${count})
                    </button>
                `;
            }).join('')}
        `;
    } else {
        filterEl.classList.add('hidden');
        filterEl.innerHTML = '';
    }

    const filteredOrders = state.historyFilterTableId === 'ALL'
        ? allOrders
        : getTableOrderHistoryList(state.historyFilterTableId);

    if (!filteredOrders || filteredOrders.length === 0) {
        bodyEl.innerHTML = `
            <div class="text-center py-8 px-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400">
                <div class="text-3xl mb-2">📋</div>
                <p class="text-sm font-bold text-slate-600">Belum Ada Riwayat Pesanan</p>
                <p class="text-xs mt-1">Riwayat menu meja yang sedang terisi akan tampil otomatis di sini.</p>
            </div>
        `;
        return;
    }

    const grandTotalAll = filteredOrders.reduce((sum, ord) => sum + (ord.total || 0), 0);
    bodyEl.innerHTML = `
        <div class="space-y-4">
            ${filteredOrders.map(order => `
                <div class="rounded-2xl border border-amber-200 bg-amber-50/40 overflow-hidden">
                    <div class="bg-amber-100/80 px-3.5 py-2.5 border-b border-amber-200/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div class="flex items-center gap-1.5">
                            <span class="px-2 py-0.5 rounded-md bg-sky-700 text-white font-extrabold text-[10px]">${order.tableName || '-'}</span>
                            <span class="font-extrabold text-amber-950">#${order.orderId}</span>
                            <span class="text-amber-800">• ${order.time || '-'}</span>
                        </div>
                        <div class="flex items-center gap-1.5">
                            <span class="px-2 py-0.5 rounded-full bg-white text-slate-700 font-bold text-[10px] border border-amber-200">${order.method || 'Tunai'}</span>
                            <span class="px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 font-bold text-[10px]">Kasir: ${order.cashier || '-'}</span>
                        </div>
                    </div>

                    <div class="p-3.5 space-y-2">
                        ${(order.items || []).map(item => `
                            <div class="bg-white rounded-xl border border-slate-200/80 p-2.5 flex items-start justify-between gap-2.5">
                                <div class="min-w-0 flex-1">
                                    <div class="flex items-center gap-1.5">
                                        <span class="text-[10px] font-bold px-1.5 py-0.5 rounded ${item.category === 'Minuman' ? 'bg-sky-100 text-sky-800' : 'bg-amber-100 text-amber-900'}">${item.category || 'Menu'}</span>
                                        <span class="font-extrabold text-xs text-slate-800">${item.qty}x ${item.name}</span>
                                    </div>
                                    ${item.details ? `<p class="text-[11px] text-slate-500 mt-1 leading-snug">${item.details}</p>` : ''}
                                </div>
                                <div class="text-xs font-extrabold text-amber-800 whitespace-nowrap">
                                    ${formatRupiah((item.price || 0) * (item.qty || 1))}
                                </div>
                            </div>
                        `).join('')}
                    </div>

                    <div class="px-3.5 py-2.5 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between text-xs">
                        <span class="font-semibold text-slate-600">Total Order #${order.orderId}</span>
                        <span class="font-extrabold text-amber-800 text-sm">${formatRupiah(order.total)}</span>
                    </div>
                </div>
            `).join('')}

            ${filteredOrders.length > 1 ? `
                <div class="rounded-2xl bg-sky-50 border border-sky-200 px-4 py-3 flex items-center justify-between">
                    <span class="text-xs font-extrabold text-sky-950">TOTAL KESELURUHAN (${filteredOrders.length} ORDER)</span>
                    <span class="text-base font-extrabold text-sky-900">${formatRupiah(grandTotalAll)}</span>
                </div>
            ` : ''}
        </div>
    `;
}

function closeTableHistoryModal() {
    const modalEl = document.getElementById('table-history-modal');
    modalEl.classList.add('hidden');
    modalEl.classList.remove('flex');
}
