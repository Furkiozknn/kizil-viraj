// _ortak\kilit.ps1 ile aynı protokol (aynı kilit klasörü, sahip.txt, 10 dk bayatlama, 700 MB boş bellek eşiği).
// Bu makinede PowerShell betik çalıştırma ilkesi .ps1'i engellediği için Node ile aynısı uygulanıyor.
// node test/kilit.mjs al|birak|durum [ad] [beklemeSn]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const [islem, kim = 'sonsuz-kosu', bekle = '540'] = process.argv.slice(2);
const kilit = path.join(import.meta.dirname, '..', '..', '_ortak', 'kilit'), sahipDosyasi = path.join(kilit, 'sahip.txt');
const bosMB = () => Math.round(os.freemem() / 1048576);
const sahip = () => { try { return fs.readFileSync(sahipDosyasi, 'utf8').replace(/^\uFEFF/, '').trim(); } catch (e) { return ''; } };
const sleep = ms => new Promise(r => setTimeout(r, ms));
if (islem === 'durum') {
  if (fs.existsSync(kilit)) console.log(`KILITLI sahip=${sahip()} yas=${Math.round((Date.now() - fs.statSync(kilit).mtimeMs) / 1000)}sn bosMB=${bosMB()}`);
  else console.log(`BOS bosMB=${bosMB()}`);
} else if (islem === 'birak') {
  if (!fs.existsSync(kilit)) console.log('ZATEN BOS');
  else { const s = sahip(); if (s === kim || s === '') { fs.rmSync(kilit, { recursive: true, force: true }); console.log('BIRAKILDI'); } else { console.log('BASKASININ sahip=' + s); process.exit(1); } }
} else if (islem === 'al') {
  const bitis = Date.now() + parseInt(bekle, 10) * 1000;
  while (Date.now() < bitis) {
    try { if (fs.existsSync(kilit) && Date.now() - fs.statSync(kilit).mtimeMs > 10 * 60000) fs.rmSync(kilit, { recursive: true, force: true }); } catch (e) {}
    if (!fs.existsSync(kilit) && bosMB() >= 700) {
      try { fs.mkdirSync(kilit); fs.writeFileSync(sahipDosyasi, kim, 'utf8'); console.log('ALINDI bosMB=' + bosMB()); process.exit(0); } catch (e) {}
    }
    await sleep(10000);
  }
  console.log(`ZAMAN ASIMI sahip=${sahip()} bosMB=${bosMB()}`); process.exit(1);
}
