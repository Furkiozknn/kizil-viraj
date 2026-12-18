// Başsız Edge + CDP ile sayfayı açar, konsolu toplar, ekran görüntüsü alır, istatistik okur.
// node test/tarayici.mjs --url <adres> [--wait sn] [--shots n] [--interval sn] [--out önek] [--keys "1.0:Space,2:ArrowLeft"]
//                        [--eval "js"] [--size 1280x720] [--pre "js"] [--click "t:x,y;..."]
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const url = arg('url', 'http://localhost:8102/index.html');
const wait = parseFloat(arg('wait', '6')), shots = parseInt(arg('shots', '1'), 10), interval = parseFloat(arg('interval', '3'));
const out = arg('out', path.join(dir, 'out', 'shot')), size = arg('size', '1280x720');
const evalJs = arg('eval', 'JSON.stringify(window.__stats||null)'), pre = arg('pre', '');
const keys = (arg('keys', '') || '').split(',').filter(Boolean).map(s => { const [t, k] = s.split(':'); return { t: parseFloat(t), k }; });
// --steps "1.5:js ifadesi;;3:js ifadesi"  → belirtilen saniyede sayfada çalıştırılır, sonucu yazılır
const steps = (arg('steps', '') || '').split(';;').filter(Boolean).map(s => { const i = s.indexOf(':'); return { t: parseFloat(s.slice(0, i)), js: s.slice(i + 1) }; });
if (arg('stepsfile', '')) for (const s of JSON.parse(fs.readFileSync(arg('stepsfile'), 'utf8'))) steps.push(s);
const port = 9300 + Math.floor(Math.random() * 400);
const prof = path.join(dir, 'out', '_profil_' + port);
fs.mkdirSync(path.dirname(out), { recursive: true });
const exe = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const child = spawn(exe, ['--headless=new', '--remote-debugging-port=' + port, '--user-data-dir=' + prof, '--window-size=' + size.replace('x', ','),
  '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--disable-sync', '--disable-background-networking', '--disable-component-update',
  '--mute-audio', '--autoplay-policy=no-user-gesture-required', '--enable-gpu', '--ignore-gpu-blocklist', '--disable-background-timer-throttling',
  '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', '--enable-precise-memory-info', 'about:blank'], { stdio: 'ignore' });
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
    else if (m.method === 'Log.entryAdded') logs.push(`[log:${m.params.entry.level}] ${m.params.entry.text} ${m.params.entry.url || ''}`);
  };
  await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
  const urls = url.split('|');
  await send('Page.navigate', { url: urls[0] });
  const ev = async js => { const r = await send('Runtime.evaluate', { expression: js, returnByValue: true, awaitPromise: true }); return r.exceptionDetails ? 'EVAL HATASI: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text) : r.result.value; };
  const t0 = Date.now(); let ki = 0, si = 0;
  const pump = async until => { // zamanı gelen tuşları gönder
    while (Date.now() - t0 < until * 1000) {
      while (ki < keys.length && (Date.now() - t0) / 1000 >= keys[ki].t) {
        const k = keys[ki++].k, key = k === 'Space' ? ' ' : k.replace(/^Key/, '').toLowerCase();
        await send('Input.dispatchKeyEvent', { type: 'keyDown', code: k, key, windowsVirtualKeyCode: 0 });
        await send('Input.dispatchKeyEvent', { type: 'keyUp', code: k, key });
      }
      while (si < steps.length && (Date.now() - t0) / 1000 >= steps[si].t) { const st = steps[si++];
        if (st.js.startsWith('CDP:')) { const sp = st.js.indexOf(' '); await send(st.js.slice(4, sp), JSON.parse(st.js.slice(sp + 1))); console.log(`adım ${st.t}sn: ${st.js.slice(0, 120)}`); }
        else if (st.js.startsWith('PNG:')) { const r = await send('Page.captureScreenshot', { format: 'png' }); const f = st.js.slice(4); fs.writeFileSync(f, Buffer.from(r.data, 'base64')); console.log(`adım ${st.t}sn: png ${f}`); }
        else if (st.js.startsWith('SHOT:')) { const r = await send('Page.captureScreenshot', { format: 'jpeg', quality: 80 }); const f = `${out}-${st.js.slice(5)}.jpg`; fs.writeFileSync(f, Buffer.from(r.data, 'base64')); console.log(`adım ${st.t}sn: görüntü ${f}`); }
        else console.log(`adım ${st.t}sn: ${String(await ev(st.js)).slice(0, 300)}`); }
      await sleep(40);
    }
  };
  await pump(1.2);
  if (pre) console.log('pre:', await ev(pre));
  await pump(wait);
  for (let s = 0; s < shots; s++) {
    if (s > 0) await pump(wait + s * interval);
    const r = await send('Page.captureScreenshot', { format: 'jpeg', quality: 80 });
    const f = `${out}${shots > 1 ? '-' + (s + 1) : ''}.jpg`;
    fs.writeFileSync(f, Buffer.from(r.data, 'base64'));
    console.log(`görüntü: ${f}  t=${((Date.now() - t0) / 1000).toFixed(1)}sn  ${await ev(evalJs)}`);
  }
  for (let u = 1; u < urls.length; u++) { // ek adresler: her biri için bekle + tek görüntü
    await send('Page.navigate', { url: urls[u] }); await sleep(1200);
    if (pre) await ev(pre);
    await sleep(wait * 1000);
    const r = await send('Page.captureScreenshot', { format: 'jpeg', quality: 80 });
    const f = `${out}-u${u + 1}.jpg`; fs.writeFileSync(f, Buffer.from(r.data, 'base64'));
    console.log(`görüntü: ${f}  ${await ev(evalJs)}`);
  }
  const errs = logs.filter(l => /İSTİSNA|\[error\]|log:error/.test(l));
  console.log(`konsol: ${logs.length} satır, ${errs.length} hata`);
  for (const l of logs.slice(0, 25)) console.log('  ' + l.slice(0, 300));
  await finish(errs.length ? 1 : 0);
} catch (e) { console.log('HATA: ' + e.message); await finish(2); }
