/**
 * js/features/menu.js
 * Tab kategori menu (Bakso / Mie Ayam / Minuman) dan inisialisasi UI menu.
 * Bergantung pada: svg-assets.js, menu-data.js, state.js
 */

function switchMenuCategory(cat) {
    if (!['bakso', 'mieayam', 'minuman'].includes(cat) || state.currentRoleView !== 'kasir') return;
    ['bakso', 'mieayam', 'minuman'].forEach(c => {
        document.getElementById(`menu-panel-${c}`).classList.add('hidden');
        const btn = document.getElementById(`cat-btn-${c}`);
        btn.className = 'py-3 px-2 sm:px-4 rounded-xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition bg-amber-50 text-amber-900 hover:bg-amber-100';
    });
    document.getElementById(`menu-panel-${cat}`).classList.remove('hidden');
    document.getElementById(`cat-btn-${cat}`).className = 'py-3 px-2 sm:px-4 rounded-xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition bg-amber-600 text-white shadow';
}

function initMenuUI() {
    // Render Komponen Bakso (Pentol/Bakso)
    const ballsGrid = document.getElementById('bakso-balls-grid');
    ballsGrid.innerHTML = BAKSO_COMPONENTS.filter(c => c.group === 'ball').map(item => renderBaksoComponentCard(item)).join('');

    // Render Komponen Tahu
    const tahuGrid = document.getElementById('bakso-tahu-grid');
    tahuGrid.innerHTML = BAKSO_COMPONENTS.filter(c => c.group === 'tahu').map(item => renderBaksoComponentCard(item)).join('');

    // Render Ilustrasi Mie Ayam
    document.getElementById('mieayam-illustration').innerHTML = SVG_ASSETS.mieAyam;
    document.getElementById('mieayam-topping-icon').innerHTML = SVG_ASSETS.baksoHalus;

    // Render Kartu Minuman
    const drinksGrid = document.getElementById('drinks-grid');
    drinksGrid.innerHTML = DRINKS_MENU.map(drink => `
        <button onclick="addDrinkToCart('${drink.id}')" class="bg-gradient-to-b from-white to-amber-50/50 hover:to-amber-100/70 border-2 border-amber-100 hover:border-amber-500 rounded-3xl p-4 text-left transition active:scale-95 shadow-xs flex flex-col justify-between group">
            <div class="flex items-center gap-3">
                <div class="w-16 h-16 rounded-2xl bg-amber-50 p-1.5 border border-amber-100 flex-shrink-0 group-hover:scale-105 transition">
                    ${drink.svg}
                </div>
                <div>
                    <h4 class="font-extrabold text-slate-800 text-sm sm:text-base">${drink.name}</h4>
                    <p class="text-[11px] text-slate-500 line-clamp-2 mt-0.5">${drink.desc}</p>
                </div>
            </div>
            <div class="mt-3 pt-2.5 border-t border-amber-100 flex items-center justify-between w-full">
                <span class="font-extrabold text-amber-800 text-sm sm:text-base">${formatRupiah(drink.price)}</span>
                <span class="bg-amber-600 text-white text-xs font-bold px-3 py-1 rounded-xl">+ Sentuh</span>
            </div>
        </button>
    `).join('');

    updateBowlPreview();
}
