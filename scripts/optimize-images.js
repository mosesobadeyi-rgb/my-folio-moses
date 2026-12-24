import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const publicDir = path.resolve('public');
const files = fs.readdirSync(publicDir);

async function optimize() {
  console.log('Starting image optimization...');
  let totalOriginal = 0;
  let totalOptimized = 0;

  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (!['.png', '.jpg', '.jpeg'].includes(ext)) continue;

    const inputPath = path.join(publicDir, file);
    const stat = fs.statSync(inputPath);
    totalOriginal += stat.size;

    const baseName = path.basename(file, ext);
    const webpPath = path.join(publicDir, `${baseName}.webp`);

    try {
      // Convert to WebP with ultra-high quality compression for crisp retina visuals
      await sharp(inputPath)
        .webp({ quality: 95, effort: 6, smartSubsample: true })
        .toFile(webpPath);

      const webpStat = fs.statSync(webpPath);
      totalOptimized += webpStat.size;
      const reduction = Math.round((1 - webpStat.size / stat.size) * 100);
      console.log(`✓ ${file} (${Math.round(stat.size / 1024)}KB) -> ${baseName}.webp (${Math.round(webpStat.size / 1024)}KB, -${reduction}%)`);
    } catch (err) {
      console.error(`Error optimizing ${file}:`, err.message);
    }
  }

  console.log(`\nOptimization Complete!`);
  console.log(`Original: ${Math.round(totalOriginal / 1024)} KB`);
  console.log(`Optimized: ${Math.round(totalOptimized / 1024)} KB`);
  console.log(`Overall Savings: ${Math.round((1 - totalOptimized / totalOriginal) * 100)}%`);
}

optimize();
