/**
 * js/features/payment.js
 * Pembayaran: modal bayar, metode, validasi, simpan transaksi, kirim ke dapur.
 * Bergantung pada: state.js, storage.js, cart.js, receipt.js
 */

function closeEmptyCartWarning() {
    document.getElementById('empty-cart-modal').classList.add('hidden');
    document.getElementById('empty-cart-modal').classList.remove('flex');
}
function openPaymentModal() {
    if (state.cart.length === 0) {
        const warning = document.getElementById('empty-cart-modal');
        warning.classList.remove('hidden');
        warning.classList.add('flex');
        return;
    }
    updateActivityStepper(4);

    const total = getCartTotal();
    const tableObj = state.tables.find(t => t.id === state.selectedTableId);

    document.getElementById('pay-modal-table').textContent = tableObj ? tableObj.name : '-';
    document.getElementById('pay-modal-total').textContent = formatRupiah(total);
    document.getElementById('input-cash-received').value = total;
    selectPaymentMethod('Tunai');
    calculateChange();

    document.getElementById('payment-modal').classList.remove('hidden');
}

function closePaymentModal() {
    document.getElementById('payment-modal').classList.add('hidden');
    updateActivityStepper(3);
}

function selectPaymentMethod(method) {
    state.selectedPaymentMethod = method;
    ['Tunai', 'QRIS', 'Transfer'].forEach(m => {
        const btn = document.getElementById(`pm-btn-${m}`);
        if (m === method) {
            btn.className = 'pm-btn py-3 px-2 rounded-2xl border-2 border-emerald-600 bg-emerald-50 text-emerald-900 font-extrabold text-xs flex flex-col items-center gap-1 transition';
        } else {
            btn.className = 'pm-btn py-3 px-2 rounded-2xl border-2 border-slate-200 bg-white text-slate-700 font-bold text-xs flex flex-col items-center gap-1 transition';
        }
    });

    const isCash = method === 'Tunai';
    document.getElementById('cash-input-section').classList.toggle('hidden', !isCash);
    document.getElementById('noncash-info-section').classList.toggle('hidden', isCash);
    if (!isCash) {
        document.getElementById('noncash-title').textContent = method === 'QRIS' ? 'Pembayaran via QRIS' : 'Pembayaran via Kartu Debit / Transfer';
    }
}

function setQuickCash(val) {
    const total = getCartTotal();
    document.getElementById('input-cash-received').value = val === 'exact' ? total : val;
    calculateChange();
}

function calculateChange() {
    const total = getCartTotal();
    const received = parseInt(document.getElementById('input-cash-received').value, 10) || 0;
    const change = Math.max(0, received - total);
    document.getElementById('pay-modal-change').textContent = formatRupiah(change);
}

// SWIMLANE SISTEM: VALIDASI & SIMPAN OTOMATIS -> FORK KE STRUK, DAPUR & LAPORAN PEMILIK

async function processValidationAndSave() {
    // Cegah klik pembayaran berulang
    if (state.isPaying) return;

    const total = getCartTotal();
    let paidAmount = total;

    // Validasi pembayaran tunai
    if (state.selectedPaymentMethod === 'Tunai') {
        paidAmount = parseInt(
            document.getElementById('input-cash-received').value,
            10
        ) || 0;

        if (paidAmount < total) {
            showToast(
                'Validasi Gagal: Uang tunai kurang dari total tagihan!',
                '⚠️'
            );
            return;
        }
    }

    // Aktifkan status pembayaran
    state.isPaying = true;

    try {
        // Kirim pesanan ke Supabase
        const { data: created, error } = await sb.rpc('create_order', {
            p_table_id: state.selectedTableId,
            p_method: state.selectedPaymentMethod,
            p_paid: paidAmount,
            p_items: state.cart.map(i => ({
                ...i.payload,
                qty: i.qty
            }))
        });

        // Jika gagal menyimpan
        if (error) {
            showToast('Gagal menyimpan: ' + error.message, '⚠️');
            return;
        }

        // Refresh data dari Supabase
        await refreshAll();

        // Cari transaksi yang baru dibuat
        const newOrder = state.salesTransactions.find(
            o => o.orderId === created.order_no
        );

        if (!newOrder) {
            showToast(
                'Pesanan tersimpan, tetapi data struk belum ditemukan. Periksa data transaksi.',
                '⚠️'
            );
            return;
        }

        // Siapkan struk
        state.lastCompletedOrder = newOrder;
        populateReceipt(newOrder);

        // Kosongkan keranjang
        state.cart = [];

        // Tutup modal pembayaran
        document.getElementById('payment-modal').classList.add('hidden');

        // Pindah ke halaman struk
        state.currentKasirStep = 'receipt';

        // Notifikasi
        showToast(
            newOrder.hasDrinkOrder
                ? `Order ${newOrder.orderId} tersimpan. Minuman dikirim ke dapur (${newOrder.tableName}).`
                : `Order ${newOrder.orderId} tersimpan.`,
            newOrder.hasDrinkOrder ? '🥤' : '✅'
        );

        renderView();

    } catch (err) {
        console.error('Payment Error:', err);

        showToast(
            'Terjadi kesalahan: ' + err.message,
            '⚠️'
        );

    } finally {
        state.isPaying = false;
    }
}
