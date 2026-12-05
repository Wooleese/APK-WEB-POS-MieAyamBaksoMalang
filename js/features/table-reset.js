/**
 * js/features/table-reset.js
 * Pop-up kelola & reset meja.
 * Bergantung pada: state.js, tables.js
 */

function openResetTableModal() {
    renderResetTableModalContent();
    const modalEl = document.getElementById('reset-table-modal');
    modalEl.classList.remove('hidden');
    modalEl.classList.add('flex');
}

function renderResetTableModalContent() {
    const bodyEl = document.getElementById('reset-table-body');
    const footerEl = document.getElementById('reset-table-footer');
    const occupiedTables = state.tables.filter(t => isTableOccupiedStatus(t));

    if (occupiedTables.length === 0) {
        bodyEl.innerHTML = `
            <div class="text-center py-7 px-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400">
                <div class="text-3xl mb-2">✨</div>
                <p class="text-sm font-bold text-slate-600">Semua Meja Sudah Kosong</p>
                <p class="text-xs mt-1">Tidak ada meja terisi yang perlu direset saat ini.</p>
            </div>
        `;
        footerEl.innerHTML = `
            <button type="button" onclick="closeResetTableModal()" class="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-900 text-white font-extrabold text-sm shadow transition active:scale-[0.99]">
                Tutup
            </button>
        `;
        return;
    }

    bodyEl.innerHTML = `
        <p class="text-xs text-slate-500">Pilih meja yang pelanggannya telah selesai untuk mengosongkan kembali status meja:</p>
        <div class="space-y-2">
            ${occupiedTables.map(table => {
                const waitingDrink = isTableWaitingForDrink(table.id);
                const ordersCount = getTableOrderHistoryList(table.id).length;
                return `
                    <div class="flex items-center justify-between gap-3 p-3 rounded-2xl border border-sky-200 bg-sky-50/60">
                        <div class="flex items-center gap-2.5 min-w-0">
                            <span class="text-xl">${table.id.startsWith('TA') ? '🛍️' : '🪑'}</span>
                            <div class="min-w-0">
                                <div class="font-extrabold text-sm text-slate-800 truncate">${table.name}</div>
                                <div class="text-[11px] font-semibold ${waitingDrink ? 'text-amber-700' : 'text-sky-700'}">
                                    ${waitingDrink ? 'Menunggu minuman' : `${ordersCount > 0 ? ordersCount + ' pesanan tercatat' : 'Status terisi'}`}
                                </div>
                            </div>
                        </div>
                        <button type="button" onclick="resetTableFromModal('${table.id}')" class="px-3 py-1.5 rounded-xl bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 hover:border-rose-300 font-bold text-xs transition active:scale-95 flex-shrink-0">
                            Reset Meja
                        </button>
                    </div>
                `;
            }).join('')}
        </div>
    `;

    footerEl.innerHTML = `
        <button type="button" onclick="resetAllTablesFromModal()" class="w-full py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs sm:text-sm shadow transition active:scale-[0.99]">
            Reset Semua Meja Terisi (${occupiedTables.length})
        </button>
        <button type="button" onclick="closeResetTableModal()" class="w-full py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition">
            Batal / Tutup
        </button>
    `;
}

async function resetTableFromModal(tableId) {
    await resetTable(tableId);
    const stillOccupied = state.tables.some(t => isTableOccupiedStatus(t));
    if (stillOccupied) renderResetTableModalContent(); else closeResetTableModal();
}
async function resetAllTablesFromModal() {
    await resetAllTables();
    closeResetTableModal();
}

function closeResetTableModal() {
    const modalEl = document.getElementById('reset-table-modal');
    modalEl.classList.add('hidden');
    modalEl.classList.remove('flex');
}
