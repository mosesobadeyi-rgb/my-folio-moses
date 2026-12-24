import path from 'path';
import sharp from 'sharp';
import fs from 'fs';

const inputPath = 'C:/Users/DELL/.gemini/antigravity-ide/brain/7db8debb-e92e-421a-9800-88702f5ae45c/.user_uploaded/media_1788532424321.png';

async function analyze() {
  const metadata = await sharp(inputPath).metadata();
  console.log('Metadata:', metadata.width, 'x', metadata.height);

  // We want to crop from top 0 to where the artwork ends before "03" and "Our services"
  // Let's inspect where the text starts or crop approximately the top ~42% of the height
  const cropHeight = Math.round(metadata.height * 0.40);
  
  await sharp(inputPath)
    .extract({ left: 0, top: 0, width: metadata.width, height: cropHeight })
    .webp({ quality: 90 })
    .toFile(path.resolve('public/services-artwork.webp'));

  await sharp(inputPath)
    .extract({ left: 0, top: 0, width: metadata.width, height: cropHeight })
    .png({ quality: 90 })
    .toFile(path.resolve('public/services-artwork.png'));

  console.log('Cropped successfully to public/services-artwork.webp and png with height:', cropHeight);
}

analyze().catch(console.error);
