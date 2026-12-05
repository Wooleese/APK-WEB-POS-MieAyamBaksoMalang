/**
 * js/features/tables.js
 * Pilih meja, grid meja, status meja, reset meja dari halaman meja.
 * Bergantung pada: state.js, storage.js
 */

function isTableWaitingForDrink(tableId) {
    return state.kitchenOrders.some(order =>
        order.tableId === tableId &&
        order.items.some(item => item.category === 'Minuman') &&
        (order.paymentStatus || 'paid') === 'paid'
    );
}

function isTableOccupiedStatus(tableObj) {
    if (!tableObj) return false;
    return ['occupied', 'completed', 'no_drink'].includes(tableObj.status) || isTableWaitingForDrink(tableObj.id);
}

function renderTablesGrid() {
    const grid = document.getElementById('tables-grid');
    grid.innerHTML = state.tables.map(table => {
        const waitingDrink = isTableWaitingForDrink(table.id);
        const isOccupied = ['occupied', 'completed', 'no_drink'].includes(table.status) || waitingDrink;
        const cardStyle = isOccupied
            ? 'bg-sky-50 border-sky-400 text-sky-950'
            : 'bg-emerald-50/60 border-emerald-300 hover:border-emerald-500 hover:bg-emerald-50 text-slate-800';
        return `
            <div onclick="${isOccupied ? '' : `selectTable('${table.id}')`}" role="button" tabindex="${isOccupied ? '-1' : '0'}"
                onkeydown="if(!${isOccupied} && (event.key==='Enter'||event.key===' ')){event.preventDefault();selectTable('${table.id}');}"
                class="p-4 rounded-2xl border-2 ${cardStyle} ${isOccupied ? 'opacity-95 cursor-default' : 'cursor-pointer active:scale-95'} text-left transition shadow-xs flex flex-col justify-between h-28">
                <div class="flex items-center justify-between w-full">
                    <span class="text-2xl">${table.id.startsWith('TA') ? '🛍️' : '🪑'}</span>
                    <span class="w-3 h-3 rounded-full ${isOccupied ? 'bg-sky-500' : 'bg-emerald-500'}" aria-label="${isOccupied ? 'Terisi' : 'Belum terisi'}"></span>
                </div>
                <div>
                    <div class="font-extrabold text-base sm:text-lg leading-tight">${table.name}</div>
                    ${waitingDrink ? '<div class="text-[11px] font-bold text-amber-700 mt-0.5">Menunggu minuman</div>' : ''}
                </div>
            </div>
        `;
    }).join('');

    const historyBadge = document.getElementById('header-history-count');
    if (historyBadge) {
        const activeOrdersCount = getAllActiveTablesOrders().length;
        historyBadge.textContent = activeOrdersCount;
        historyBadge.classList.toggle('hidden', activeOrdersCount === 0);
    }
}

async function resetTable(tableId) {
    const tableObj = state.tables.find(t => t.id === tableId);
    if (!tableObj) return;
    const { error } = await sb.rpc('reset_table', { p_table_id: tableId });
    if (error) { showToast(error.message, '⚠️'); return; }
    if (state.selectedTableId === tableId) state.selectedTableId = null;
    await refreshAll();
    showToast(`${tableObj.name} berhasil direset dan siap digunakan kembali!`, '🔄');
    renderView();
}

async function resetAllTables() {
    const { error } = await sb.rpc('reset_all_tables');
    if (error) { showToast(error.message, '⚠️'); return; }
    state.selectedTableId = null;
    await refreshAll();
    showToast('Semua meja berhasil direset dan siap digunakan kembali!', '🔄');
    renderView();
}

function selectTable(tableId) {
    const requestedTable = state.tables.find(t => t.id === tableId);
    if (!requestedTable || ['occupied', 'completed', 'no_drink'].includes(requestedTable.status)) {
        return;
    }
    state.selectedTableId = tableId;
    state.cart = [];
    resetBowlDraft();
    state.mieAyamBaksoQty = 0;
    updateMieAyamUI();
    state.currentKasirStep = 'pos';
    renderView();
}

function goToTableSelection() {
    if (!getActiveAccountForRole('kasir')) {
        showToast('Hanya akun Kasir yang dapat memilih meja.', '⛔');
        return;
    }
    state.currentRoleView = 'kasir';
    state.currentKasirStep = 'tables';
    renderView();
}
