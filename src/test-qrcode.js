import handler from './services/qrcode/hendler.js';

// Testa geração de QRCode sem prompts interativos
handler(null, { link: 'https://example.com', type: '2' });
