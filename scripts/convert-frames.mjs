// One-shot script: converts public/scroll_images/*.png → *.webp then deletes PNGs
import sharp from 'sharp';
import { readdir, unlink } from 'fs/promises';
import { join } from 'path';

const DIR = new URL('../public/scroll_images/', import.meta.url).pathname
  .replace(/^\/([A-Za-z]:)/, '$1'); // fix Windows drive letter (e.g. /C: → C:)

const files = (await readdir(DIR)).filter((f) => f.endsWith('.png'));
console.log(`Converting ${files.length} frames …`);

let done = 0;
await Promise.all(
  files.map(async (file) => {
    const src  = join(DIR, file);
    const dest = join(DIR, file.replace('.png', '.webp'));
    await sharp(src)
      .webp({ quality: 82, effort: 4 })   // quality 82 keeps saree detail, effort 4 = fast
      .toFile(dest);
    await unlink(src);                      // remove original PNG
    process.stdout.write(`\r${++done}/${files.length}`);
  })
);

console.log('\nDone. All frames converted to WebP.');
