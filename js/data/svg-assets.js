/**
 * js/data/svg-assets.js
 * Ilustrasi SVG kustom (bakso, tahu, mie ayam, minuman).
 * Bergantung pada: -
 */

const SVG_ASSETS = {
    baksoHalus: `
        <svg viewBox="0 0 80 80" class="w-full h-full">
            <circle cx="40" cy="42" r="26" fill="#9C6B49"/>
            <circle cx="40" cy="40" r="25" fill="#B5805B"/>
            <ellipse cx="32" cy="30" rx="8" ry="4" transform="rotate(-25 32 30)" fill="#D4A37F" opacity="0.7"/>
            <circle cx="48" cy="45" r="1.5" fill="#7C5234" opacity="0.5"/>
            <circle cx="35" cy="48" r="1.2" fill="#7C5234" opacity="0.5"/>
        </svg>`,
    baksoUrat: `
        <svg viewBox="0 0 80 80" class="w-full h-full">
            <circle cx="40" cy="42" r="27" fill="#784B2A"/>
            <circle cx="40" cy="40" r="26" fill="#94603B"/>
            <!-- Tekstur urat kasar -->
            <path d="M26 32 Q36 26 44 35 T56 32" stroke="#633B1E" stroke-width="2.5" fill="none" stroke-linecap="round"/>
            <path d="M24 44 Q38 50 48 41 T58 46" stroke="#633B1E" stroke-width="2.5" fill="none" stroke-linecap="round"/>
            <path d="M32 24 L42 54" stroke="#B8845E" stroke-width="2" stroke-dasharray="4 3" opacity="0.7"/>
            <circle cx="31" cy="37" r="2.5" fill="#B8845E"/>
            <circle cx="47" cy="33" r="2" fill="#B8845E"/>
        </svg>`,
    baksoPentol: `
        <svg viewBox="0 0 80 80" class="w-full h-full">
            <circle cx="30" cy="46" r="16" fill="#A67451"/>
            <circle cx="52" cy="44" r="16" fill="#966543"/>
            <circle cx="41" cy="30" r="16" fill="#B88561"/>
            <ellipse cx="37" cy="24" rx="5" ry="2.5" fill="#DEC0A8" opacity="0.7"/>
            <ellipse cx="26" cy="40" rx="4" ry="2" fill="#DEC0A8" opacity="0.6"/>
        </svg>`,
    tahuBiasa: `
        <svg viewBox="0 0 80 80" class="w-full h-full">
            <polygon points="40,16 68,32 40,48 12,32" fill="#FDE68A"/>
            <polygon points="12,32 40,48 40,68 12,52" fill="#F59E0B"/>
            <polygon points="68,32 40,48 40,68 68,52" fill="#D97706"/>
            <polygon points="40,21 60,32 40,43 20,32" fill="#FEF3C7"/>
        </svg>`,
    tahuIsiPentol: `
        <svg viewBox="0 0 80 80" class="w-full h-full">
            <!-- Segitiga Tahu Cokelat -->
            <polygon points="16,58 40,18 64,58" fill="#D97706" stroke="#B45309" stroke-width="2"/>
            <polygon points="22,55 40,25 58,55" fill="#FBBF24"/>
            <!-- Adonan Bakso Pentol di Tengah -->
            <path d="M27 55 C27 40, 53 40, 53 55 Z" fill="#9C6B49"/>
            <circle cx="36" cy="48" r="1.5" fill="#10B981"/>
            <circle cx="44" cy="50" r="1.5" fill="#10B981"/>
        </svg>`,
    mieAyam: `
        <svg viewBox="0 0 100 100" class="w-full h-full">
            <!-- Mangkuk -->
            <path d="M14 50 C14 78, 86 78, 86 50 Z" fill="#DC2626"/>
            <path d="M14 50 C14 56, 86 56, 86 50" fill="#FEF2F2"/>
            <!-- Mie Kuning Bergelombang -->
            <path d="M22 48 Q32 34 42 48 T62 48 T78 48" stroke="#FBBF24" stroke-width="6" fill="none" stroke-linecap="round"/>
            <path d="M26 42 Q38 28 50 42 T74 42" stroke="#F59E0B" stroke-width="5" fill="none" stroke-linecap="round"/>
            <!-- Sayur Sawi Hijau -->
            <ellipse cx="32" cy="40" rx="10" ry="6" fill="#16A34A" transform="rotate(-15 32 40)"/>
            <!-- Potongan Ayam Kecap -->
            <circle cx="56" cy="36" r="6" fill="#78350F"/>
            <circle cx="65" cy="41" r="5.5" fill="#92400E"/>
            <circle cx="50" cy="43" r="5" fill="#78350F"/>
            <!-- Sumpit -->
            <line x1="45" y1="16" x2="88" y2="34" stroke="#D97706" stroke-width="3" stroke-linecap="round"/>
            <line x1="48" y1="12" x2="90" y2="27" stroke="#B45309" stroke-width="3" stroke-linecap="round"/>
        </svg>`,
    tehEs: `
        <svg viewBox="0 0 80 80" class="w-full h-full">
            <!-- Gelas -->
            <polygon points="24,18 56,18 52,68 28,68" fill="#FEF3C7" stroke="#CBD5E1" stroke-width="2"/>
            <!-- Air Teh -->
            <polygon points="25.5,28 54.5,28 51.5,66 28.5,66" fill="#B45309"/>
            <!-- Es Batu -->
            <rect x="30" y="25" width="9" height="9" rx="2" fill="#E0F2FE" opacity="0.85" transform="rotate(12 30 25)"/>
            <rect x="41" y="27" width="8" height="8" rx="2" fill="#E0F2FE" opacity="0.85" transform="rotate(-10 41 27)"/>
            <!-- Sedotan -->
            <line x1="44" y1="8" x2="36" y2="55" stroke="#EF4444" stroke-width="3" stroke-linecap="round"/>
        </svg>`,
    tehHangat: `
        <svg viewBox="0 0 80 80" class="w-full h-full">
            <!-- Uap Hangat -->
            <path d="M34 18 Q31 13 34 9" stroke="#94A3B8" stroke-width="2" fill="none" stroke-linecap="round"/>
            <path d="M44 18 Q41 13 44 9" stroke="#94A3B8" stroke-width="2" fill="none" stroke-linecap="round"/>
            <!-- Gagang Cangkir -->
            <path d="M54 34 C64 34, 64 52, 54 52" stroke="#CBD5E1" stroke-width="4" fill="none"/>
            <!-- Cangkir -->
            <path d="M24 26 L54 26 L51 58 C51 62, 27 62, 27 58 Z" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
            <path d="M26 34 L52 34 L50 56 L28 56 Z" fill="#92400E"/>
            <!-- Piring Lepek -->
            <ellipse cx="39" cy="63" rx="22" ry="4" fill="#E2E8F0"/>
        </svg>`,
    esJeruk: `
        <svg viewBox="0 0 80 80" class="w-full h-full">
            <polygon points="24,18 56,18 52,68 28,68" fill="#FFFBEB" stroke="#CBD5E1" stroke-width="2"/>
            <polygon points="25.5,27 54.5,27 51.5,66 28.5,66" fill="#F97316"/>
            <!-- Irisan Jeruk di Bibir Gelas -->
            <circle cx="54" cy="20" r="10" fill="#EA580C"/>
            <circle cx="54" cy="20" r="8" fill="#FDBA74"/>
            <!-- Es Batu -->
            <rect x="31" y="29" width="9" height="9" rx="2" fill="#FFFFFF" opacity="0.7"/>
            <line x1="36" y1="8" x2="42" y2="56" stroke="#16A34A" stroke-width="3" stroke-linecap="round"/>
        </svg>`,
    esMilo: `
        <svg viewBox="0 0 80 80" class="w-full h-full">
            <polygon points="24,18 56,18 52,68 28,68" fill="#F5F5F4" stroke="#CBD5E1" stroke-width="2"/>
            <!-- Cairan Cokelat Susu -->
            <polygon points="25.5,29 54.5,29 51.5,66 28.5,66" fill="#5C3A21"/>
            <!-- Bubuk Milo Tabur di Atas -->
            <ellipse cx="40" cy="29" rx="14" ry="4" fill="#3E2514"/>
            <circle cx="35" cy="28" r="1.5" fill="#8C5E3C"/>
            <circle cx="44" cy="29" r="1.5" fill="#8C5E3C"/>
            <line x1="45" y1="8" x2="38" y2="56" stroke="#15803D" stroke-width="3" stroke-linecap="round"/>
        </svg>`
};
