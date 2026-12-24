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

  await new Promise(r => setTimeout(r, 3500));

  await send('Runtime.evaluate', {
    expression: `(() => {
      const cards = document.querySelectorAll('.snapshot-card');
      if (cards[1]) cards[1].click();
    })()`
  });

  await new Promise(r => setTimeout(r, 1500));

  const snap = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync('scratch/countdown-modal-view.png', Buffer.from(snap.data, 'base64'));
  console.log('Saved scratch/countdown-modal-view.png');

  await fetch(`http://127.0.0.1:9222/json/close/${page.id}`, { method: 'PUT' }).catch(() => {});
  ws.close();
}

test().catch(console.error);
