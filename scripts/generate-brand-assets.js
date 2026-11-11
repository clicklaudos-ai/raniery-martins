// Gera o favicon (monograma "RM" no gradiente do site) e a imagem Open Graph.
// Saídas: app/favicon.ico, app/icon.png (32 px), app/apple-icon.png (180 px), public/og.jpg (1200x630).
//
// Uso (as dependências não fazem parte do projeto):
//   npm install --no-save sharp && node scripts/generate-brand-assets.js
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const root = path.join(__dirname, '..');
const gradient = `
  <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#3B82F6"/>
    <stop offset="0.55" stop-color="#8B5CF6"/>
    <stop offset="1" stop-color="#EC4899"/>
  </linearGradient>`;

const monogram = (size, radius) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <defs>${gradient}</defs>
  <rect width="64" height="64" rx="${radius}" fill="url(#g)"/>
  <text x="32" y="43" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="30" letter-spacing="-1" fill="#fff">RM</text>
</svg>`;

const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    ${gradient}
    <linearGradient id="t" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#3B82F6"/>
      <stop offset="0.5" stop-color="#8B5CF6"/>
      <stop offset="1" stop-color="#EC4899"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#000"/>
  <rect y="618" width="1200" height="12" fill="url(#t)"/>
  <circle cx="930" cy="309" r="196" fill="url(#g)"/>
  <text x="80" y="270" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="84" fill="#fff">Raniery Martins</text>
  <text x="80" y="345" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="42" fill="url(#t)">Product Owner em saúde digital</text>
  <text x="80" y="415" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#b3b3b3">Do discovery ao PRD,</text>
  <text x="80" y="455" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#b3b3b3">do backlog à validação em produção.</text>
</svg>`;

(async () => {
  const png = (size, radius) => sharp(Buffer.from(monogram(size, radius))).png().toBuffer();

  fs.writeFileSync(path.join(root, 'app', 'icon.png'), await png(32, 14));
  // o iOS aplica a própria máscara, então o ícone vai sem cantos arredondados
  fs.writeFileSync(path.join(root, 'app', 'apple-icon.png'), await png(180, 0));

  // .ico com PNGs embutidos: cabeçalho de 6 bytes + uma entrada de 16 bytes por tamanho
  const icoSizes = [16, 32, 48];
  const icoImages = await Promise.all(icoSizes.map((size) => png(size, 14)));
  const header = Buffer.alloc(6 + 16 * icoSizes.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(icoSizes.length, 4);
  let offset = header.length;
  icoSizes.forEach((size, i) => {
    const entry = 6 + 16 * i;
    header.writeUInt8(size, entry);
    header.writeUInt8(size, entry + 1);
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(icoImages[i].length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += icoImages[i].length;
  });
  fs.writeFileSync(path.join(root, 'app', 'favicon.ico'), Buffer.concat([header, ...icoImages]));

  const photoSize = 380;
  const mask = Buffer.from(
    `<svg width="${photoSize}" height="${photoSize}"><circle cx="${photoSize / 2}" cy="${photoSize / 2}" r="${photoSize / 2}"/></svg>`
  );
  const photo = await sharp(path.join(root, 'public', 'profile.jpg'))
    .resize(photoSize, photoSize)
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer();

  await sharp(Buffer.from(og))
    .composite([{ input: photo, left: 930 - photoSize / 2, top: 309 - photoSize / 2 }])
    .jpeg({ quality: 85 })
    .toFile(path.join(root, 'public', 'og.jpg'));

  console.log('ok');
})();
