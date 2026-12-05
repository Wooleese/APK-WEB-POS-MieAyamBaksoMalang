/**
 * js/data/menu-data.js
 * Data master: komponen bakso, menu minuman, dan daftar meja awal. UBAH HARGA/MENU DI SINI.
 * Bergantung pada: svg-assets.js
 */

const BAKSO_COMPONENTS = [
    { id: 'bh', group: 'ball', name: 'Bakso Halus', price: 2000, desc: 'Tekstur lembut & kenyal', svg: SVG_ASSETS.baksoHalus },
    { id: 'bu', group: 'ball', name: 'Bakso Urat', price: 3000, desc: 'Urat sapi gurih & bertekstur', svg: SVG_ASSETS.baksoUrat },
    { id: 'bp', group: 'ball', name: 'Bakso Pentol', price: 2500, desc: 'Pentol daging padat nikmat', svg: SVG_ASSETS.baksoPentol },
    { id: 'tb', group: 'tahu', name: 'Tahu Biasa', price: 1500, desc: 'Tahu putih/cokelat lembut', svg: SVG_ASSETS.tahuBiasa },
    { id: 'ti', group: 'tahu', name: 'Tahu Isi Pentol', price: 2000, desc: 'Tahu isi adonan daging bakso', svg: SVG_ASSETS.tahuIsiPentol }
];

const DRINKS_MENU = [
    { id: 'd1', name: 'Teh Es', price: 4000, desc: 'Teh manis segar dengan es batu', svg: SVG_ASSETS.tehEs },
    { id: 'd2', name: 'Teh Hangat', price: 3000, desc: 'Teh melati hangat menenangkan', svg: SVG_ASSETS.tehHangat },
    { id: 'd3', name: 'Es Jeruk Peras', price: 6000, desc: 'Perasan jeruk asli segar', svg: SVG_ASSETS.esJeruk },
    { id: 'd4', name: 'Es Milo', price: 7000, desc: 'Susu cokelat Milo dingin nikmat', svg: SVG_ASSETS.esMilo }
];

const INITIAL_TABLES = [
    { id: 'M1', name: 'Meja 1', status: 'empty' },
    { id: 'M2', name: 'Meja 2', status: 'empty' },
    { id: 'M3', name: 'Meja 3', status: 'empty' },
    { id: 'M4', name: 'Meja 4', status: 'empty' },
    { id: 'M5', name: 'Meja 5', status: 'empty' },
    { id: 'M6', name: 'Meja 6', status: 'empty' },
    { id: 'M7', name: 'Meja 7', status: 'empty' },
    { id: 'M8', name: 'Meja 8', status: 'empty' },
    { id: 'TA1', name: 'Take Away 1', status: 'empty' },
    { id: 'TA2', name: 'Take Away 2', status: 'empty' }
];
