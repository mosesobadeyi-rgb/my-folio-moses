import path from 'path';
import sharp from 'sharp';
import fs from 'fs';

const inputPath = 'C:/Users/DELL/.gemini/antigravity-ide/brain/b083024d-1c05-4cb1-aa02-8a0ca5d34087/.user_uploaded/media_1787737484141.png';
const outputPng = path.resolve('public/fintech-card-hand.png');
const outputWebp = path.resolve('public/fintech-card-hand.webp');

async function processImage() {
  fs.copyFileSync(inputPath, outputPng);
  await sharp(inputPath)
    .webp({ quality: 85, effort: 6 })
    .toFile(outputWebp);

  const pngStat = fs.statSync(outputPng);
  const webpStat = fs.statSync(outputWebp);
  console.log(`Saved PNG (${Math.round(pngStat.size/1024)}KB) and WebP (${Math.round(webpStat.size/1024)}KB)`);
}

processImage();
