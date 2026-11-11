// Gera as versões WebP redimensionadas usadas pelo site em public/images/opt.
// O projeto usa `output: 'export'` com `images.unoptimized`, então não há otimização
// em tempo de execução: as imagens precisam ser geradas antes do build.
//
// Uso (o sharp não é dependência do projeto):
//   npm install --no-save sharp && node scripts/optimize-images.js
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const publicDir = path.join(__dirname, '..', 'public');
const outDir = path.join(publicDir, 'images', 'opt');

// widths: no máximo 2x a largura exibida na página
const jobs = [
  { src: 'profile.jpg', name: 'profile', widths: [384, 768] },
  { src: 'images/difusoranotebook.png', name: 'difusora', widths: [480, 960] },
  { src: 'images/so1l.png', name: 'so1l', widths: [480, 960] },
  { src: 'images/raiz.png', name: 'ra1z', widths: [480, 960] },
  { src: 'images/podcast1.png', name: 'podcast1', widths: [480, 960] },
  { src: 'images/podcast2.png', name: 'podcast2', widths: [480, 960] },
  { src: 'images/podcast3.png', name: 'podcast3', widths: [480, 960] },
];

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  for (const job of jobs) {
    for (const width of job.widths) {
      const file = path.join(outDir, `${job.name}-${width}.webp`);
      const info = await sharp(path.join(publicDir, job.src))
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 78 })
        .toFile(file);
      console.log(`${path.basename(file)} ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB`);
    }
  }
})();
