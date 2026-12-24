import fs from 'fs';

async function test() {
  const newTabRes = await fetch('http://127.0.0.1:9222/json/new?http://localhost:5173/', { method: 'PUT' });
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
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 2, mobile: false });

  await new Promise(r => setTimeout(r, 2000));

  await send('Runtime.evaluate', {
    expression: `(() => {
      const el = document.getElementById('snapshots');
      if (el) el.scrollIntoView({ behavior: 'instant' });
    })()`
  });

  await new Promise(r => setTimeout(r, 1500));

  const snap = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync('scratch/home-snapshots-new.png', Buffer.from(snap.data, 'base64'));
  console.log('Saved scratch/home-snapshots-new.png');

  // Also test clicking the first snapshot card to open the modal viewer!
  await send('Runtime.evaluate', {
    expression: `(() => {
      const card = document.querySelector('.snapshot-card');
      if (card) card.click();
    })()`
  });

  await new Promise(r => setTimeout(r, 1200));

  const modalSnap = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync('scratch/home-snapshot-modal-new.png', Buffer.from(modalSnap.data, 'base64'));
  console.log('Saved scratch/home-snapshot-modal-new.png');

  await fetch(`http://127.0.0.1:9222/json/close/${page.id}`, { method: 'PUT' }).catch(() => {});
  ws.close();
}

test().catch(console.error);
