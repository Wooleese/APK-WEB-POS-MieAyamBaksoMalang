/**
 * js/features/owner-chart.js
 * Grafik penjualan per jam / per item pada laporan pemilik.
 * Bergantung pada: owner-view.js
 */

function renderOwnerHourlyChart(hourlyMap, sortedItems = [], orders = []) {
    const container = document.getElementById('owner-hourly-chart-container');
    const peakBadge = document.getElementById('owner-chart-peak-badge');

    const items = Array.isArray(sortedItems) ? sortedItems : [];
    const hasData = items.length > 0 && Array.isArray(orders) && orders.length > 0;

    // Daftar nama item dasar dari menu & rekap penjualan
    const defaultMenuItems = [
        { name: 'Bakso Racik Komplit', qty: 0, total: 0 },
        { name: 'Mie Ayam Original', qty: 0, total: 0 },
        { name: 'Teh Es', qty: 0, total: 0 },
        { name: 'Teh Hangat', qty: 0, total: 0 },
        { name: 'Es Jeruk Peras', qty: 0, total: 0 },
        { name: 'Es Milo', qty: 0, total: 0 }
    ];

    if (!hasData) {
        peakBadge.textContent = 'Item Terlaris: belum terisi';
        peakBadge.className = 'text-xs font-bold text-slate-500 bg-slate-100 border border-slate-200 px-3 py-1 rounded-xl';
    } else {
        const topItem = items[0];
        peakBadge.textContent = `Item Terlaris: ${topItem.name} (${topItem.qty} terjual)`;
        peakBadge.className = 'text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-xl';
    }

    // Gabungkan item terjual dengan daftar menu agar label sumbu grafik selalu informatif
    const chartItems = hasData ? items.slice(0, 7) : defaultMenuItems;

    // -------------------------------------------------------------------------
    // 1. GRAFIK BATANG BERKELOMPOK (SEPERTI GAMBAR 1: DUA BATANG MERAH & BIRU)
    //    Seri 1 (Merah Coral #F15B5B): Qty Terjual (Porsi / Gelas)
    //    Seri 2 (Biru Langit #7EC0E5): Total Pendapatan (dalam Ribuan Rp)
    // -------------------------------------------------------------------------
    const maxBarVal = hasData
        ? Math.max(...chartItems.map(it => Math.max(it.qty, Math.round(it.total / 1000))), 10)
        : 45;
    const yStep = Math.max(5, Math.ceil(maxBarVal / 9 / 5) * 5);
    const yTop = yStep * 9;
    const yTicks = [];
    for (let v = yStep; v <= yTop; v += yStep) {
        yTicks.push(v);
    }

    const barSvgW = 640;
    const barSvgH = 315;
    const bPadLeft = 48;
    const bPadRight = 20;
    const bPadTop = 28;
    const bPadBottom = 64;
    const bPlotW = barSvgW - bPadLeft - bPadRight;
    const bPlotH = barSvgH - bPadTop - bPadBottom;

    let barGridSvg = '';
    yTicks.forEach(tick => {
        const y = bPadTop + bPlotH - (tick / yTop) * bPlotH;
        barGridSvg += `
            <line x1="${bPadLeft}" y1="${y}" x2="${barSvgW - bPadRight}" y2="${y}" stroke="#CBD5E1" stroke-width="1" />
            <text x="${bPadLeft - 8}" y="${y + 4}" text-anchor="end" font-size="11" font-weight="600" fill="#475569">${tick}</text>
        `;
    });

    const colWidth = bPlotW / chartItems.length;
    const singleBarW = Math.min(22, Math.max(12, colWidth * 0.28));
    let barsSvg = '';

    chartItems.forEach((it, idx) => {
        const centerX = bPadLeft + colWidth * idx + colWidth / 2;
        const qtyVal = hasData ? it.qty : 0;
        const revKVal = hasData ? Math.round(it.total / 1000) : 0;

        const hQty = (qtyVal / yTop) * bPlotH;
        const hRev = (revKVal / yTop) * bPlotH;

        const yQty = bPadTop + bPlotH - hQty;
        const yRev = bPadTop + bPlotH - hRev;

        // Potong label panjang agar rapi di bawah sumbu X seperti label negara di Gambar 1
        const words = it.name.split(' ');
        const line1 = words.slice(0, 2).join(' ');
        const line2 = words.slice(2).join(' ');

        barsSvg += `
            <g>
                <!-- Batang Merah Coral: Qty Terjual -->
                <rect x="${centerX - singleBarW - 1.5}" y="${yQty}" width="${singleBarW}" height="${Math.max(hQty, 0)}" fill="#F05656" rx="1">
                    <title>${it.name} - Qty Terjual: ${qtyVal} item</title>
                </rect>
                ${qtyVal > 0 ? `<text x="${centerX - singleBarW / 2 - 1.5}" y="${yQty - 4}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#DC2626">${qtyVal}</text>` : ''}

                <!-- Batang Biru Langit: Pendapatan (Ribu Rp) -->
                <rect x="${centerX + 1.5}" y="${yRev}" width="${singleBarW}" height="${Math.max(hRev, 0)}" fill="#7EC2E6" rx="1">
                    <title>${it.name} - Pendapatan: ${formatRupiah(it.total)} (${revKVal} rb)</title>
                </rect>
                ${revKVal > 0 ? `<text x="${centerX + singleBarW / 2 + 1.5}" y="${yRev - 4}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0284C7">${revKVal}k</text>` : ''}

                <!-- Label Nama Item Rekap di Sumbu X -->
                <text x="${centerX}" y="${bPadTop + bPlotH + 18}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">${line1}</text>
                ${line2 ? `<text x="${centerX}" y="${bPadTop + bPlotH + 31}" text-anchor="middle" font-size="10" font-weight="600" fill="#64748B">${line2}</text>` : ''}
            </g>
        `;
    });

    const groupedBarChartHtml = `
        <div class="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-2xs space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <span class="text-[10px] font-bold uppercase tracking-wider text-rose-700 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-md">Grafik 1 • Diagram Batang Perbandingan</span>
                    <h4 class="text-sm sm:text-base font-extrabold text-slate-800 mt-1 text-center sm:text-left">Perbandingan Qty Terjual & Pendapatan Per Item</h4>
                </div>
                ${!hasData ? '<span class="text-[11px] font-bold italic text-slate-400">Status: belum terisi</span>' : ''}
            </div>
            <div class="w-full overflow-x-auto">
                <svg viewBox="0 0 ${barSvgW} ${barSvgH}" class="w-full min-w-[500px] h-auto select-none">
                    <!-- Bingkai Plot Area -->
                    <rect x="${bPadLeft}" y="${bPadTop}" width="${bPlotW}" height="${bPlotH}" fill="#FFFFFF" stroke="#334155" stroke-width="1.3" />
                    ${barGridSvg}
                    ${barsSvg}
                    <!-- Kotak Legenda Mengambang (Seperti Gambar 1) -->
                    <g transform="translate(${barSvgW - 235}, ${bPadTop + 14})">
                        <rect x="0" y="0" width="215" height="62" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2" />
                        <circle cx="20" cy="21" r="7.5" fill="#F05656" />
                        <text x="35" y="25" font-size="11.5" font-weight="600" fill="#334155">Qty Terjual (Porsi/Gelas)</text>
                        <circle cx="20" cy="43" r="7.5" fill="#7EC2E6" />
                        <text x="35" y="47" font-size="11.5" font-weight="600" fill="#334155">Pendapatan (Ribu Rp)</text>
                    </g>
                </svg>
            </div>
        </div>
    `;

    // -------------------------------------------------------------------------
    // 2. GRAFIK LINGKARAN / PIE CHART (SEPERTI GAMBAR 2: ABU-ABU & UNGU UTAMA)
    //    Menampilkan proporsi % rekap penjualan per item; item terlaris disorot UNGU (#6F2DA8)
    // -------------------------------------------------------------------------
    const pieItems = hasData ? items.slice(0, 6) : defaultMenuItems;
    const totalQtySum = pieItems.reduce((acc, it) => acc + (hasData ? it.qty : 0), 0);

    const pSvgW = 620;
    const pSvgH = 290;
    const cx = pSvgW / 2;
    const cy = pSvgH / 2 + 4;
    const radius = 104;

    let pieSlicesSvg = '';
    if (!hasData || totalQtySum === 0) {
        // Tampilan kosong rapi dengan lingkaran abu-abu terbagi rata & keterangan belum terisi
        const sliceCount = pieItems.length;
        const stepAngle = (Math.PI * 2) / sliceCount;
        pieItems.forEach((it, idx) => {
            const startA = -Math.PI / 2 + idx * stepAngle;
            const endA = startA + stepAngle;
            const midA = (startA + endA) / 2;
            const x1 = cx + radius * Math.cos(startA);
            const y1 = cy + radius * Math.sin(startA);
            const x2 = cx + radius * Math.cos(endA);
            const y2 = cy + radius * Math.sin(endA);

            const lx = cx + (radius + 20) * Math.cos(midA);
            const ly = cy + (radius + 20) * Math.sin(midA);
            const anchor = Math.cos(midA) >= 0 ? 'start' : 'end';

            pieSlicesSvg += `
                <path d="M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2} Z"
                      fill="${idx === 1 ? '#6F2DA8' : '#9E9E9E'}" fill-opacity="0.35" stroke="#FFFFFF" stroke-width="1.5" />
                <text x="${lx}" y="${ly}" text-anchor="${anchor}" dominant-baseline="middle" font-size="11" font-weight="600" fill="#64748B">${it.name}</text>
            `;
        });
        pieSlicesSvg += `
            <rect x="${cx - 64}" y="${cy - 14}" width="128" height="28" rx="14" fill="#FFFFFF" stroke="#CBD5E1" />
            <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="11" font-weight="700" font-style="italic" fill="#64748B">belum terisi (0%)</text>
        `;
    } else if (pieItems.length === 1) {
        const onlyItem = pieItems[0];
        pieSlicesSvg = `
            <circle cx="${cx}" cy="${cy}" r="${radius}" fill="#6F2DA8" stroke="#FFFFFF" stroke-width="2" />
            <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="14" font-weight="800" fill="#FFFFFF">100,0 %</text>
            <text x="${cx + radius + 16}" y="${cy}" text-anchor="start" dominant-baseline="middle" font-size="12" font-weight="700" fill="#1E293B">${onlyItem.name}</text>
        `;
    } else {
        let currentAngle = -Math.PI / 2;
        const greyShades = ['#9E9E9E', '#A8A8A8', '#969696', '#B0B0B0', '#8F8F8F'];

        pieItems.forEach((it, idx) => {
            const fraction = it.qty / totalQtySum;
            const sliceAngle = fraction * Math.PI * 2;
            const endAngle = currentAngle + sliceAngle;
            const midAngle = currentAngle + sliceAngle / 2;

            const x1 = cx + radius * Math.cos(currentAngle);
            const y1 = cy + radius * Math.sin(currentAngle);
            const x2 = cx + radius * Math.cos(endAngle);
            const y2 = cy + radius * Math.sin(endAngle);
            const largeArc = sliceAngle > Math.PI ? 1 : 0;

            // Item terlaris (idx === 0) menggunakan warna Ungu (#6F2DA8) seperti "PT ABC" pada Gambar 2, sisanya Abu-abu
            const isTop = idx === 0;
            const sliceFill = isTop ? '#6F2DA8' : greyShades[(idx - 1) % greyShades.length];
            const pctText = (fraction * 100).toFixed(1).replace('.', ',') + ' %';

            // Posisi teks persentase di dalam irisan
            const tx = cx + (radius * 0.62) * Math.cos(midAngle);
            const ty = cy + (radius * 0.62) * Math.sin(midAngle);

            // Posisi label nama item di luar lingkaran
            const lx = cx + (radius + 18) * Math.cos(midAngle);
            const ly = cy + (radius + 18) * Math.sin(midAngle);
            const textAnchor = Math.cos(midAngle) >= 0 ? 'start' : 'end';

            pieSlicesSvg += `
                <g>
                    <path d="M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z"
                          fill="${sliceFill}" stroke="#FFFFFF" stroke-width="1.8">
                        <title>${it.name}: ${it.qty} item (${pctText})</title>
                    </path>
                    ${fraction >= 0.05 ? `
                        <text x="${tx}" y="${ty}" text-anchor="middle" dominant-baseline="middle"
                              font-size="11.5" font-weight="800" fill="${isTop ? '#FFFFFF' : '#111827'}">${pctText}</text>
                    ` : ''}
                    <text x="${lx}" y="${ly}" text-anchor="${textAnchor}" dominant-baseline="middle"
                          font-size="11.5" font-weight="${isTop ? '800' : '600'}" fill="${isTop ? '#581C87' : '#334155'}">${it.name}</text>
                </g>
            `;
            currentAngle = endAngle;
        });
    }

    const pieChartHtml = `
        <div class="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-2xs space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <span class="text-[10px] font-bold uppercase tracking-wider text-purple-800 bg-purple-50 border border-purple-200 px-2 py-0.5 rounded-md">Grafik 2 • Diagram Lingkaran Proporsi Item</span>
                    <h4 class="text-sm sm:text-base font-extrabold text-slate-800 mt-1">Persentase Kontribusi Penjualan Per Item</h4>
                </div>
                <span class="inline-flex items-center gap-1.5 text-[11px] font-bold text-purple-900 bg-purple-100/80 px-2.5 py-1 rounded-lg">
                    <span class="w-2.5 h-2.5 rounded-xs bg-[#6F2DA8]"></span> Ungu = Item Terlaris
                </span>
            </div>
            <div class="w-full overflow-x-auto">
                <svg viewBox="0 0 ${pSvgW} ${pSvgH}" class="w-full min-w-[480px] h-auto select-none">
                    ${pieSlicesSvg}
                </svg>
            </div>
        </div>
    `;

    // -------------------------------------------------------------------------
    // 3. GRAFIK GARIS TREN PENJUALAN (SEPERTI GAMBAR 3: GARIS HIJAU MINT & MERAH ORANYE)
    //    Sumbu X: Urutan Transaksi / Jam Penjualan Pengguna
    //    Garis Merah Oranye (#F04323): Tren Item Makanan Terjual
    //    Garis Hijau Mint (#6EE7B7): Tren Item Minuman Terjual
    // -------------------------------------------------------------------------
    const lSvgW = 640;
    const lSvgH = 260;
    const lPadLeft = 48;
    const lPadRight = 56;
    const lPadTop = 24;
    const lPadBottom = 42;
    const lPlotW = lSvgW - lPadLeft - lPadRight;
    const lPlotH = lSvgH - lPadTop - lPadBottom;

    // Susun titik kronologis dari transaksi pengguna (paling lama ke terbaru)
    const chronoOrders = hasData ? [...orders].reverse() : [];
    let foodPoints = [];
    let drinkPoints = [];
    let xLabels = [];

    if (hasData) {
        chronoOrders.forEach((ord, idx) => {
            let foodQty = 0;
            let drinkQty = 0;
            (ord.items || []).forEach(it => {
                const q = Number(it.qty) || 1;
                if (it.category === 'Minuman') {
                    drinkQty += q;
                } else {
                    foodQty += q;
                }
            });
            foodPoints.push(foodQty);
            drinkPoints.push(drinkQty);
            xLabels.push(ord.time ? ord.time.replace(' WITA', '') : `#${idx + 1}`);
        });
    }

    const maxLineVal = hasData
        ? Math.max(...foodPoints, ...drinkPoints, 5)
        : 50;
    const lStep = Math.max(1, Math.ceil(maxLineVal / 3));
    const lTop = lStep * 3;

    let lineTicksSvg = '';
    [0, lStep, lStep * 2, lTop].forEach(val => {
        const y = lPadTop + lPlotH - (val / lTop) * lPlotH;
        lineTicksSvg += `
            <line x1="${lPadLeft - 5}" y1="${y}" x2="${lPadLeft + 5}" y2="${y}" stroke="#1E293B" stroke-width="1.6" />
            <text x="${lPadLeft - 10}" y="${y + 4}" text-anchor="end" font-size="11" font-weight="700" fill="#1E293B">${val}</text>
        `;
    });

    let linePathsSvg = '';
    if (hasData) {
        const count = chronoOrders.length;
        const getX = (i) => {
            if (count === 1) return lPadLeft + lPlotW * 0.5;
            return lPadLeft + (i / (count - 1)) * lPlotW;
        };
        const getY = (val) => lPadTop + lPlotH - (val / lTop) * lPlotH;

        const foodCoords = foodPoints.map((v, i) => `${getX(i)},${getY(v)}`);
        const drinkCoords = drinkPoints.map((v, i) => `${getX(i)},${getY(v)}`);

        // Tambahkan titik awal (0,0) agar bentuk kurva menyerupai Gambar 3
        const startOrigin = `${lPadLeft},${lPadTop + lPlotH}`;
        const fullFoodPolyline = [startOrigin, ...foodCoords].join(' ');
        const fullDrinkPolyline = [startOrigin, ...drinkCoords].join(' ');

        linePathsSvg += `
            <polyline fill="none" stroke="#6EE7B7" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" points="${fullDrinkPolyline}" />
            <polyline fill="none" stroke="#F04323" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round" points="${fullFoodPolyline}" />
        `;

        chronoOrders.forEach((ord, i) => {
            const px = getX(i);
            const pyFood = getY(foodPoints[i]);
            const pyDrink = getY(drinkPoints[i]);

            linePathsSvg += `
                <line x1="${px}" y1="${lPadTop + lPlotH - 4}" x2="${px}" y2="${lPadTop + lPlotH + 4}" stroke="#1E293B" stroke-width="1.5" />
                <text x="${px}" y="${lPadTop + lPlotH + 18}" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">${xLabels[i]}</text>

                <circle cx="${px}" cy="${pyDrink}" r="3.5" fill="#10B981" stroke="#FFFFFF" stroke-width="1">
                    <title>${ord.tableName} (${xLabels[i]}) - Minuman: ${drinkPoints[i]} item</title>
                </circle>
                <circle cx="${px}" cy="${pyFood}" r="4" fill="#F04323" stroke="#FFFFFF" stroke-width="1">
                    <title>${ord.tableName} (${xLabels[i]}) - Makanan: ${foodPoints[i]} item</title>
                </circle>
            `;
        });
    } else {
        // Penanda skala kosong pada sumbu X
        [0.25, 0.5, 0.75].forEach((ratio, idx) => {
            const tx = lPadLeft + lPlotW * ratio;
            linePathsSvg += `
                <line x1="${tx}" y1="${lPadTop + lPlotH - 4}" x2="${tx}" y2="${lPadTop + lPlotH + 4}" stroke="#1E293B" stroke-width="1.5" />
                <text x="${tx}" y="${lPadTop + lPlotH + 18}" text-anchor="middle" font-size="10" font-weight="600" fill="#94A3B8">Order ${idx + 1}</text>
            `;
        });
        linePathsSvg += `
            <text x="${lPadLeft + lPlotW / 2}" y="${lPadTop + lPlotH / 2}" text-anchor="middle" font-size="11.5" font-weight="700" font-style="italic" fill="#94A3B8">
                belum terisi (input penjualan di Kasir untuk melihat kurva tren)
            </text>
        `;
    }

    const lineChartHtml = `
        <div class="rounded-2xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-2xs space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <span class="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">Grafik 3 • Diagram Garis Tren Penjualan</span>
                    <h4 class="text-sm sm:text-base font-extrabold text-slate-800 mt-1">Tren Penjualan Makanan & Minuman Berdasarkan Transaksi</h4>
                </div>
                <div class="flex items-center gap-3 text-[11px] font-bold">
                    <span class="inline-flex items-center gap-1.5 text-red-700">
                        <span class="w-4 h-1 rounded-full bg-[#F04323]"></span> Makanan (Bakso/Mie)
                    </span>
                    <span class="inline-flex items-center gap-1.5 text-emerald-700">
                        <span class="w-4 h-1 rounded-full bg-[#6EE7B7]"></span> Minuman
                    </span>
                </div>
            </div>
            <div class="w-full overflow-x-auto">
                <svg viewBox="0 0 ${lSvgW} ${lSvgH}" class="w-full min-w-[500px] h-auto select-none">
                    <!-- Sumbu Y Vertikal -->
                    <line x1="${lPadLeft}" y1="${lPadTop - 6}" x2="${lPadLeft}" y2="${lPadTop + lPlotH}" stroke="#1E293B" stroke-width="1.8" />
                    <!-- Sumbu X Horizontal dengan Panah (Seperti Gambar 3) -->
                    <line x1="${lPadLeft}" y1="${lPadTop + lPlotH}" x2="${lPadLeft + lPlotW + 14}" y2="${lPadTop + lPlotH}" stroke="#1E293B" stroke-width="1.8" />
                    <polyline points="${lPadLeft + lPlotW + 7},${lPadTop + lPlotH - 4} ${lPadLeft + lPlotW + 15},${lPadTop + lPlotH} ${lPadLeft + lPlotW + 7},${lPadTop + lPlotH + 4}" fill="none" stroke="#1E293B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                    <text x="${lPadLeft + lPlotW + 18}" y="${lPadTop + lPlotH + 18}" font-size="11" font-weight="800" font-style="italic" fill="#1E293B">waktu</text>

                    ${lineTicksSvg}
                    ${linePathsSvg}
                </svg>
            </div>
        </div>
    `;

    container.innerHTML = `
        ${groupedBarChartHtml}
        ${pieChartHtml}
        ${lineChartHtml}
    `;
}
