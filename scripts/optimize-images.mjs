import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const sourceDir = path.resolve('src/assets/images');
const outputDir = path.resolve('public/img');
fs.mkdirSync(outputDir, { recursive: true });
for (const file of fs.readdirSync(outputDir)) {
  if (/\.(webp|avif)$/i.test(file)) fs.unlinkSync(path.join(outputDir, file));
}

const maxWidthByName = {
  default: 900,
  founder: 1200,
  brand_image: 1000,
  bi: 320,
};

for (const file of fs.readdirSync(sourceDir)) {
  if (!/\.(png|jpe?g|webp)$/i.test(file)) continue;
  const name = path.parse(file).name;
  const inputPath = path.join(sourceDir, file);
  const metadata = await sharp(inputPath).metadata();
  const width = Math.min(maxWidthByName[name] || maxWidthByName.default, metadata.width);
  await sharp(inputPath)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 78, effort: 6 })
    .toFile(path.join(outputDir, `${name}.webp`));
}

const optimizedFiles = fs.readdirSync(outputDir).filter((file) => /\.webp$/i.test(file));
const totalBytes = optimizedFiles.reduce((sum, file) => sum + fs.statSync(path.join(outputDir, file)).size, 0);
console.log(`Wrote ${optimizedFiles.length} optimized image files (${Math.round(totalBytes / 1024)} KiB total).`);
