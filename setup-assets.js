const fs = require('fs');
const path = require('path');

const brainDir = '/home/lachevo/.gemini/antigravity-ide/brain/8ef2db3a-75f4-4f2d-81de-fa11489c28df';
const publicDir = '/home/lachevo/WK/ROHATRAVELS/public';

if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

const mappings = [
  { src: 'hero_bg_1784731186168.png', dest: 'hero_bg.jpg' },
  { src: 'lalibela_dest_1784731196600.png', dest: 'lalibela.jpg' },
  { src: 'jerusalem_dest_1784731211950.png', dest: 'jerusalem.jpg' },
  { src: 'india_medical_1784731243977.png', dest: 'india.jpg' },
  { src: 'paragliding_adventure_1784731254283.png', dest: 'paragliding.jpg' },
  { src: 'simien_mountains_1784731264299.png', dest: 'simien.jpg' }
];

mappings.forEach(({ src, dest }) => {
  const srcPath = path.join(brainDir, src);
  const destPath = path.join(publicDir, dest);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    console.log(`Copied ${src} -> ${dest}`);
  }
});
