/**
 * js/features/bakso.js
 * Racik bakso: kartu komponen, jumlah, pratinjau mangkuk, tambah ke keranjang.
 * Bergantung pada: menu-data.js, state.js, cart.js
 */

function renderBaksoComponentCard(item) {
    return `
        <div id="comp-card-${item.id}" class="border-2 border-slate-200 rounded-2xl p-3 bg-white transition flex flex-col justify-between">
            <div class="flex items-center gap-2.5">
                <div class="w-12 h-12 rounded-xl bg-amber-50 p-1 flex-shrink-0">
                    ${item.svg}
                </div>
                <div class="min-w-0">
                    <div class="font-extrabold text-slate-800 text-sm truncate">${item.name}</div>
                    <div class="text-xs font-bold text-amber-700">${formatRupiah(item.price)}</div>
                    <div class="text-[10px] text-slate-400 truncate">${item.desc}</div>
                </div>
            </div>
            <div class="flex items-center justify-between mt-3 pt-2 border-t border-slate-100">
                <span class="text-[11px] font-semibold text-slate-500">Jumlah:</span>
                <div class="flex items-center gap-2.5">
                    <button type="button" onclick="updateBowlComponent('${item.id}', -1)" class="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 font-extrabold text-slate-700 active:scale-90 transition">-</button>
                    <span id="comp-qty-${item.id}" class="w-5 text-center font-extrabold text-sm text-slate-800">0</span>
                    <button type="button" onclick="updateBowlComponent('${item.id}', 1)" class="w-8 h-8 rounded-xl bg-amber-600 hover:bg-amber-700 font-extrabold text-white active:scale-90 transition">+</button>
                </div>
            </div>
        </div>
    `;
}

function updateBowlComponent(compId, delta) {
    const current = state.bowlDraft[compId] || 0;
    const next = Math.max(0, current + delta);
    state.bowlDraft[compId] = next;
    updateBowlPreview();
}

function resetBowlDraft() {
    state.bowlDraft = { bh: 0, bu: 0, bp: 0, tb: 0, ti: 0 };
    updateBowlPreview();
}

function updateBowlPreview() {
    let totalBowlPrice = 0;
    let totalPieces = 0;
    let visualToppingsSVG = '';

    BAKSO_COMPONENTS.forEach(comp => {
        const qty = state.bowlDraft[comp.id] || 0;
        totalBowlPrice += qty * comp.price;
        totalPieces += qty;

        const qtyEl = document.getElementById(`comp-qty-${comp.id}`);
        const cardEl = document.getElementById(`comp-card-${comp.id}`);
        if (qtyEl) qtyEl.textContent = qty;
        if (cardEl) {
            if (qty > 0) {
                cardEl.classList.add('border-amber-500', 'bg-amber-50/40');
                cardEl.classList.remove('border-slate-200');
            } else {
                cardEl.classList.remove('border-amber-500', 'bg-amber-50/40');
                cardEl.classList.add('border-slate-200');
            }
        }
    });

    if (state.bowlDraft.tb > 0) {
        visualToppingsSVG += `<polygon points="22,44 34,34 40,46" fill="#FBBF24" stroke="#D97706" stroke-width="1"/>`;
    }
    if (state.bowlDraft.ti > 0) {
        visualToppingsSVG += `<polygon points="62,44 74,34 78,46" fill="#D97706"/><circle cx="70" cy="42" r="4" fill="#9C6B49"/>`;
    }
    if (state.bowlDraft.bh > 0) {
        visualToppingsSVG += `<circle cx="38" cy="42" r="9" fill="#B5805B"/>`;
    }
    if (state.bowlDraft.bu > 0) {
        visualToppingsSVG += `<circle cx="56" cy="41" r="10" fill="#784B2A"/><path d="M51 39 Q56 35 61 41" stroke="#451A03" stroke-width="1.5" fill="none"/>`;
    }
    if (state.bowlDraft.bp > 0) {
        visualToppingsSVG += `<circle cx="47" cy="34" r="7" fill="#A67451"/><circle cx="47" cy="45" r="7" fill="#966543"/>`;
    }

    const bowlSVG = `
        <svg viewBox="0 0 100 90" class="w-full h-full">
            <ellipse cx="50" cy="46" rx="34" ry="10" fill="#FDE68A"/>
            <path d="M24 46 Q50 52 76 46" stroke="#F59E0B" stroke-width="3" fill="none"/>
            ${visualToppingsSVG}
            <path d="M15 46 C15 74, 85 74, 85 46 Z" fill="#DC2626"/>
            <path d="M15 46 C15 51, 85 51, 85 46" stroke="#FCA5A5" stroke-width="2" fill="none"/>
            <rect x="34" y="72" width="32" height="6" rx="2" fill="#991B1B"/>
        </svg>
    `;

    document.getElementById('dynamic-bowl-svg').innerHTML = bowlSVG;
    document.getElementById('bowl-current-price').textContent = formatRupiah(totalBowlPrice);
    document.getElementById('bowl-summary-badge').textContent = totalPieces > 0
        ? `${totalPieces} komponen terpilih`
        : 'Belum ada komponen dipilih';
}

function addComposedBaksoToCart() {
    const selectedDetails = [];
    let unitPrice = 0;

    BAKSO_COMPONENTS.forEach(comp => {
        const qty = state.bowlDraft[comp.id] || 0;
        if (qty > 0) {
            selectedDetails.push(`${qty}x ${comp.name}`);
            unitPrice += qty * comp.price;
        }
    });

    if (selectedDetails.length === 0) {
        showToast('Pilih minimal 1 komponen bakso atau tahu terlebih dahulu!', '⚠️');
        return;
    }

    const condiments = Array.from(document.querySelectorAll('.bowl-condiment:checked')).map(el => el.value);
    const fullDesc = selectedDetails.join(', ') + (condiments.length ? ` (${condiments.join(', ')})` : ' (Tanpa Mie/Sayur)');
    const components = Object.fromEntries(
    Object.entries(state.bowlDraft).filter(([, q]) => q > 0)
    );

    state.cart.push({
        cartId: 'item-' + Date.now() + Math.random(),
        category: 'Makanan',
        name: 'Bakso Racik Komplit',
        details: fullDesc,
        price: unitPrice,
        qty: 1,

        // TAMBAHAN SUPABASE
        payload: {
            type: 'racik',
            components: components,
            pelengkap: condiments
        }
    });

    resetBowlDraft();
    showToast('Semangkuk Bakso Racik masuk keranjang!', '🍲');
    renderCart();
}
