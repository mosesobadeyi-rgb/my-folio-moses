import fs from 'fs';
import sharp from 'sharp';

async function main() {
  const newTabRes = await fetch('http://127.0.0.1:9222/json/new?about:blank', { method: 'PUT' });
  const page = await newTabRes.json();
  const ws = new WebSocket(page.webSocketDebuggerUrl);

  let id = 1;
  const send = (m, p = {}) => new Promise((res, rej) => {
    const curId = id++;
    const h = (ev) => {
      const d = JSON.parse(ev.data);
      if (d.id === curId) {
        ws.removeEventListener('message', h);
        if (d.error) rej(d.error); else res(d.result);
      }
    };
    ws.addEventListener('message', h);
    ws.send(JSON.stringify({ id: curId, method: m, params: p }));
  });

  await new Promise(r => ws.onopen = r);
  await send('Page.enable');
  await send('Runtime.enable');

  await send('Page.navigate', { url: 'http://localhost:5173/' });
  await new Promise(r => setTimeout(r, 1000));

  const result = await send('Runtime.evaluate', {
    expression: `(async () => {
      const v = document.createElement('video');
      v.src = '/snapshots/ascension-askenam.mp4';
      v.muted = true;
      v.playsInline = true;
      document.body.appendChild(v);
      await new Promise(resolve => {
        v.onloadedmetadata = resolve;
        setTimeout(resolve, 3000);
      });
      v.currentTime = 1.0;
      await new Promise(resolve => {
        v.onseeked = resolve;
        setTimeout(resolve, 1500);
      });
      const canvas = document.createElement('canvas');
      canvas.width = v.videoWidth || 800;
      canvas.height = v.videoHeight || 600;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(v, 0, 0, canvas.width, canvas.height);
      const data = canvas.toDataURL('image/png');
      return {
        width: v.videoWidth,
        height: v.videoHeight,
        duration: v.duration,
        data: data.slice(0, 100) ? data : null
      };
    })()`,
    awaitPromise: true,
    returnByValue: true
  });

  console.log('Video analysis:', {
    width: result?.result?.value?.width,
    height: result?.result?.value?.height,
    duration: result?.result?.value?.duration
  });

  const base64 = result?.result?.value?.data?.replace(/^data:image\/png;base64,/, '');
  if (base64) {
    fs.writeFileSync('public/snapshots/ascension-askenam.png', Buffer.from(base64, 'base64'));
    console.log('Saved frame to public/snapshots/ascension-askenam.png');

    await sharp('public/snapshots/ascension-askenam.png')
      .webp({ quality: 85 })
      .toFile('public/snapshots/ascension-askenam.webp');
    console.log('Saved webp to public/snapshots/ascension-askenam.webp');

    // Check corner background color
    const { data } = await sharp('public/snapshots/ascension-askenam.png')
      .raw()
      .toBuffer({ resolveWithObject: true });
    const r = data[0], g = data[1], b = data[2];
    const hex = '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
    console.log('Corner color:', hex);
  }

  await fetch(`http://127.0.0.1:9222/json/close/${page.id}`, { method: 'PUT' }).catch(() => {});
  ws.close();
}

main().catch(console.error);
