/**
 * js/features/owner-rekap.js
 * Tabel rekap per item pada laporan pemilik.
 * Bergantung pada: utils.js
 */

function renderOwnerRekapTable(sortedItems, totalAllQty, totalRevenue) {
    const wrapper = document.getElementById('owner-rekap-table-wrapper');
    if (!sortedItems || sortedItems.length === 0) {
        wrapper.innerHTML = `
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                    <tr class="bg-gradient-to-r from-amber-700 via-orange-600 to-red-700 text-white">
                        <th class="py-3 px-4 font-extrabold">Nama</th>
                        <th class="py-3 px-4 font-extrabold text-center">Qty</th>
                        <th class="py-3 px-4 font-extrabold text-right">Total</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-amber-100 bg-white">
                    <tr>
                        <td class="py-3.5 px-4 font-bold italic text-slate-400">belum terisi</td>
                        <td class="py-3.5 px-4 text-center font-bold italic text-slate-400">belum terisi</td>
                        <td class="py-3.5 px-4 text-right font-bold italic text-slate-400">belum terisi</td>
                    </tr>
                </tbody>
                <tfoot>
                    <tr class="bg-amber-100/80 border-t-2 border-amber-300 font-extrabold text-amber-950">
                        <td class="py-3 px-4">TOTAL KESELURUHAN</td>
                        <td class="py-3 px-4 text-center italic text-slate-500">belum terisi</td>
                        <td class="py-3 px-4 text-right italic text-slate-500">belum terisi</td>
                    </tr>
                </tfoot>
            </table>
        `;
        return;
    }

    wrapper.innerHTML = `
        <table class="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
                <tr class="bg-gradient-to-r from-amber-700 via-orange-600 to-red-700 text-white">
                    <th class="py-3 px-4 font-extrabold">Nama</th>
                    <th class="py-3 px-4 font-extrabold text-center">Qty</th>
                    <th class="py-3 px-4 font-extrabold text-right">Total</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-amber-100 bg-white">
                ${sortedItems.map((item, idx) => `
                    <tr class="${idx % 2 === 1 ? 'bg-amber-50/40' : 'bg-white'} hover:bg-orange-50/70 transition">
                        <td class="py-3 px-4 font-bold text-slate-800">
                            <div class="flex items-center gap-2">
                                <span class="text-[10px] font-bold px-2 py-0.5 rounded ${item.category === 'Minuman' ? 'bg-sky-100 text-sky-800' : 'bg-amber-100 text-amber-900'}">${item.category}</span>
                                <span>${item.name}</span>
                            </div>
                        </td>
                        <td class="py-3 px-4 text-center font-extrabold text-orange-800">${item.qty}</td>
                        <td class="py-3 px-4 text-right font-extrabold text-slate-800">${formatRupiah(item.total)}</td>
                    </tr>
                `).join('')}
            </tbody>
            <tfoot>
                <tr class="bg-amber-100/80 border-t-2 border-amber-300 font-extrabold text-amber-950">
                    <td class="py-3 px-4">TOTAL KESELURUHAN</td>
                    <td class="py-3 px-4 text-center">${totalAllQty}</td>
                    <td class="py-3 px-4 text-right text-amber-900">${formatRupiah(totalRevenue)}</td>
                </tr>
            </tfoot>
        </table>
    `;
}
