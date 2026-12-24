import sharp from 'sharp';

const inputPath = 'C:/Users/DELL/.gemini/antigravity-ide/brain/7db8debb-e92e-421a-9800-88702f5ae45c/.user_uploaded/media_1788532424321.png';

async function checkRows() {
  const { data, info } = await sharp(inputPath).raw().toBuffer({ resolveWithObject: true });
  const width = info.width;
  const channels = info.channels;
  
  for (let y = 300; y < 450; y += 10) {
    let nonWhiteCount = 0;
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * channels;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      if (r < 250 || g < 250 || b < 250) {
        nonWhiteCount++;
      }
    }
    console.log(`Row ${y}: non-white pixels = ${nonWhiteCount}`);
  }
}

checkRows();
