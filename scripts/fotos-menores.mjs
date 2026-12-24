// Gera versões menores (800 e 1200 px) das fotos de public/assets/fotos, usadas pelo
// componente Picture no celular. Rodar depois de incluir ou trocar uma foto: npm run fotos
import { readdir, stat } from 'node:fs/promises';
import sharp from 'sharp';

const dir = 'public/assets/fotos';
const data = async (f) => (await stat(f).catch(() => null))?.mtimeMs ?? 0;

// (renders Enscape_* não são usados no site)
for (const f of await readdir(dir)) {
  if (f.startsWith('Enscape_') || !f.endsWith('.webp') || /-(800|1200)\.webp$/.test(f)) continue;
  const origem = `${dir}/${f}`;
  const { width } = await sharp(origem).metadata();
  for (const w of [800, 1200]) {
    const destino = origem.replace('.webp', `-${w}.webp`);
    if (width <= w || (await data(destino)) > (await data(origem))) continue;
    await sharp(origem).resize({ width: w }).webp({ quality: 76 }).toFile(destino);
  }
}
