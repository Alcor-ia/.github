// Pose le nom sur la bannière : rend titre.html sur fond transparent (2560×800), puis le superpose
// à l'image de la scène 3D. Usage : bun source/titre.js <scene.png> <sortie sans extension>
import { chromium } from 'playwright';
import path from 'node:path';

const [scene, sortie] = process.argv.slice(2);
const ici = path.dirname(new URL(import.meta.url).pathname);
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/opt/pw-browsers/chromium' });
const page = await browser.newPage({ viewport: { width: 2560, height: 800 } });
await page.goto('file://' + path.join(ici, 'titre.html'));
await page.evaluate(() => document.fonts.ready);
const calque = path.join(ici, '..', '.titre.png');
await page.screenshot({ path: calque, omitBackground: true });
await browser.close();
if (scene) {
  Bun.spawnSync(['ffmpeg', '-y', '-loglevel', 'error', '-i', scene, '-i', calque, '-filter_complex', 'overlay', sortie + '.png']);
  console.log(sortie + '.png');
}
