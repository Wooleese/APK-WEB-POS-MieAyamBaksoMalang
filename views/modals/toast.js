/**
 * views/modals/toast.js
 * Kotak notifikasi (toast).
 * Markup HTML (Tailwind). Edit tampilan di sini; logika ada di js/features/.
 */
mountModal(`
<!-- TOAST NOTIFIKASI KUSTOM (PENGGANTI ALERT) -->
<div id="toast-box" class="fixed bottom-5 right-5 z-50 hidden max-w-sm bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-3 animate-pop">
    <span id="toast-icon" class="text-xl">🔔</span>
    <div id="toast-message" class="text-xs sm:text-sm font-semibold">Notifikasi</div>
</div>
`);
