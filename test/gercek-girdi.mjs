// Gerçek girdiyle oynatma: başsız Edge'e CDP Input olayları (tuş, fare tıklaması, sürükleme) gönderir.
// Oyunun kendi bot kipi kullanılmaz. Karar sayfadaki --driver JS ifadesinden gelir (her --tick ms'de çalışır),
// ifade {a:'key',k:'ArrowLeft'} | {a:'click',x,y} | {a:'drag',x1,y1,x2,y2} | {note:'...'} | {shot:'ad'} | null döndürür.
// Karar --delay ms sonra uygulanır (insan tepki gecikmesi taklidi); uygulanana ve --cool ms geçene dek yeni karar alınmaz.
// node test/gercek-girdi.mjs --url <adres> --driver <dosya.js> [--dur sn] [--size 1280x720] [--delay 230] [--cool 120]
//                            [--tick 60] [--shot sn] [--out önek] [--end "js"]
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const url = arg('url'), size = arg('size', '1280x720'), [W, H] = size.split('x').map(Number);
const dur = parseFloat(arg('dur', '60')), delay = parseFloat(arg('delay', '230')), cool = parseFloat(arg('cool', '120'));
const tick = parseFloat(arg('tick', '60')), shotEvery = parseFloat(arg('shot', '0')), out = arg('out', path.join(dir, 'out', 'gg'));
const driver = fs.readFileSync(arg('driver'), 'utf8'), endJs = arg('end', '');
const port = 9300 + Math.floor(Math.random() * 400), prof = path.join(dir, 'out', '_profil_' + port);
fs.mkdirSync(path.dirname(out), { recursive: true });
const exe = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const child = spawn(exe, ['--headless=new', '--remote-debugging-port=' + port, '--user-data-dir=' + prof, '--window-size=' + W + ',' + H,
  '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--disable-sync', '--disable-background-networking', '--disable-component-update',
  '--mute-audio', '--autoplay-policy=no-user-gesture-required', '--enable-gpu', '--ignore-gpu-blocklist', '--disable-background-timer-throttling',
  '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, id = 0; const pend = new Map(), logs = [];
const send = (method, params) => new Promise((res, rej) => { const i = ++id; pend.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params: params || {} })); });
async function finish(code) {
  try { await Promise.race([send('Browser.close'), sleep(1500)]); } catch (e) {}
  try { child.kill(); } catch (e) {}
  await sleep(700);
  try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) {}
  process.exit(code);
}
const VK = { ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40, Space: 32, Enter: 13, Escape: 27 };
async function key(k) {
  const kk = k === 'Space' ? ' ' : k.startsWith('Key') ? k.slice(3).toLowerCase() : k.startsWith('Digit') ? k.slice(5) : k;
  const vk = VK[k] || (k.startsWith('Key') ? k.charCodeAt(3) : k.startsWith('Digit') ? k.charCodeAt(5) : 0);
  await send('Input.dispatchKeyEvent', { type: 'keyDown', code: k, key: kk, windowsVirtualKeyCode: vk });
  await sleep(70);
  await send('Input.dispatchKeyEvent', { type: 'keyUp', code: k, key: kk, windowsVirtualKeyCode: vk });
}
// basılı tutma: {a:'hold', down:[kodlar]} → yeni basılanlar keyDown, bırakılanlar keyUp (yarış gibi sürekli girdiler için)
const held = new Set();
async function hold(list) {
  const want = new Set(list || []);
  for (const k of [...held]) if (!want.has(k)) { const kk = k === 'Space' ? ' ' : k.startsWith('Key') ? k.slice(3).toLowerCase() : k; await send('Input.dispatchKeyEvent', { type: 'keyUp', code: k, key: kk, windowsVirtualKeyCode: VK[k] || (k.startsWith('Key') ? k.charCodeAt(3) : 0) }); held.delete(k); }
  for (const k of want) if (!held.has(k)) { const kk = k === 'Space' ? ' ' : k.startsWith('Key') ? k.slice(3).toLowerCase() : k; await send('Input.dispatchKeyEvent', { type: 'keyDown', code: k, key: kk, windowsVirtualKeyCode: VK[k] || (k.startsWith('Key') ? k.charCodeAt(3) : 0) }); held.add(k); }
}
async function mouse(type, x, y, buttons) { await send('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons, clickCount: type === 'mouseMoved' ? 0 : 1 }); }
async function click(x, y) { await mouse('mouseMoved', x, y, 0); await mouse('mousePressed', x, y, 1); await sleep(60); await mouse('mouseReleased', x, y, 0); }
async function drag(x1, y1, x2, y2) {
  await mouse('mouseMoved', x1, y1, 0); await mouse('mousePressed', x1, y1, 1);
  for (let i = 1; i <= 6; i++) { await sleep(16); await mouse('mouseMoved', x1 + (x2 - x1) * i / 6, y1 + (y2 - y1) * i / 6, 1); }
  await mouse('mouseReleased', x2, y2, 0);
}
try {
  let target = null;
  for (let i = 0; i < 60 && !target; i++) {
    await sleep(250);
    try { const r = await fetch(`http://127.0.0.1:${port}/json`); const l = await r.json(); target = l.find(t => t.type === 'page'); } catch (e) {}
  }
  if (!target) { console.log('HATA: tarayıcıya bağlanılamadı'); await finish(2); }
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if (m.id && pend.has(m.id)) { const p = pend.get(m.id); pend.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); return; }
    if (m.method === 'Runtime.consoleAPICalled') logs.push(`[${m.params.type}] ` + m.params.args.map(a => a.value !== undefined ? a.value : a.description).join(' '));
    else if (m.method === 'Runtime.exceptionThrown') logs.push('[İSTİSNA] ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
  };
  await send('Runtime.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url });
  const ev = async js => { const r = await send('Runtime.evaluate', { expression: js, returnByValue: true, awaitPromise: true }); return r.exceptionDetails ? { err: r.exceptionDetails.exception?.description || r.exceptionDetails.text } : r.result.value; };
  const t0 = Date.now(), T = () => ((Date.now() - t0) / 1000).toFixed(1);
  let nextShot = shotEvery || Infinity, shotN = 0, busyUntil = 0, acts = 0, lastErr = '';
  const queue = [];
  while (Date.now() - t0 < dur * 1000) {
    const now = Date.now();
    while (queue.length && queue[0].at <= now) {
      const q = queue.shift(), a = q.d; acts++;
      if (a.a === 'hold') await hold(a.down); else if (a.a === 'key') await key(a.k); else if (a.a === 'click') await click(a.x, a.y); else if (a.a === 'drag') await drag(a.x1, a.y1, a.x2, a.y2);
      if (a.log) console.log(`${T()}sn  ${a.log}`);
      busyUntil = Date.now() + cool;
    }
    if (!queue.length && Date.now() >= busyUntil) {
      const d = await ev(driver);
      if (d && d.err) { if (d.err !== lastErr) console.log(`${T()}sn  sürücü hatası: ${d.err.slice(0, 160)}`); lastErr = d.err; }
      else if (d) {
        for (const n of [].concat(d.note || [])) console.log(`${T()}sn  ${n}`);
        if (d.shot) { const r = await send('Page.captureScreenshot', { format: 'jpeg', quality: 80 }); const f = `${out}-${d.shot}.jpg`; fs.writeFileSync(f, Buffer.from(r.data, 'base64')); console.log(`${T()}sn  görüntü ${path.basename(f)}`); }
        if (d.a) queue.push({ at: Date.now() + (d.now ? 0 : delay), d });
      }
    }
    if ((Date.now() - t0) / 1000 >= nextShot) {
      const r = await send('Page.captureScreenshot', { format: 'jpeg', quality: 75 });
      const f = `${out}-${String(++shotN).padStart(2, '0')}.jpg`; fs.writeFileSync(f, Buffer.from(r.data, 'base64'));
      console.log(`${T()}sn  görüntü ${path.basename(f)}`); nextShot += shotEvery;
    }
    await sleep(tick);
  }
  if (endJs) console.log('son:', JSON.stringify(await ev(endJs)));
  const errs = logs.filter(l => /İSTİSNA|\[error\]/.test(l));
  console.log(`gönderilen girdi: ${acts}; konsol: ${logs.length} satır, ${errs.length} hata`);
  for (const l of errs.slice(0, 10)) console.log('  ' + l.slice(0, 200));
  await finish(errs.length ? 1 : 0);
} catch (e) { console.log('HATA: ' + e.message); await finish(2); }
