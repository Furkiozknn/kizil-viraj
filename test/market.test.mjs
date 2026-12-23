// Market kuralları (market.js, bütün web oyunlarında aynı dosya): node test/market.test.mjs
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
globalThis.addEventListener = () => {};
(0, eval)(fs.readFileSync(fileURLToPath(new URL('../market.js', import.meta.url)), 'utf8'));
let hata = 0; const ok = (k, m) => { if (!k) { hata++; console.log('HATA: ' + m); } };
const M = globalThis.Market, c = { para: 0, tas: 0 }; let xp = 0, kosul = ['kapalı', 'closed'], yazilan = 0;
const kayit = M.kayit({ al: 'bozuk', tak: null });
M.kur({ adim: 50, kayit: () => kayit, kaydet: () => yazilan++, xp: () => xp, cuzdan: () => c, ode: f => { for (const p in f) c[p] -= f[p]; }, paralar: [], gruplar: [], urunler: [
  { id: 'kad', tur: 'kademe', fiyat: [{ para: 10 }, { para: 20, tas: 1 }], sv: [1, 3] }, { id: 'stok', tur: 'stok', max: 2, fiyat: [{ para: 5 }] },
  { id: 'a', yer: 'boya', fiyat: [{ para: 5 }] }, { id: 'b', yer: 'boya', fiyat: [{ para: 5 }], kosul: () => kosul }, { id: 'efsane', kd: 'e', fiyat: [{}], kosul: () => kosul }] });
ok(M.esik(1) === 0 && M.esik(2) === 50 && M.esik(3) === 150, 'seviye eşiği'); ok(M.seviye() === 1, 'ilk seviye');
ok(!M.al('kad') && yazilan === 0, 'para yokken alındı'); c.para = 1000;
ok(M.al('kad') && c.para === 990, 'ilk kademe alınmadı'); ok(!M.al('kad') && M.durum('kad').kilit, 'seviye kilidi çalışmadı');
xp = 150; ok(M.seviye() === 3 && !M.al('kad') && M.durum('kad').eksik[0][0] === 'tas', 'ikinci para sorulmadı');
c.tas = 1; ok(M.al('kad') && c.para === 970 && c.tas === 0, 'iki paralı fiyat ödenmedi'); ok(!M.al('kad') && M.durum('kad').dolu, 'kademe sınırı aşıldı');
ok(M.al('stok') && M.al('stok') && !M.al('stok') && M.sahip('stok') === 2, 'stok sınırı aşıldı');
kayit.kapali.stok = 1; ok(!M.kullan('stok') && !M.hazir('stok'), 'kapalı ürün harcandı'); delete kayit.kapali.stok; ok(M.kullan('stok') && M.sahip('stok') === 1 && M.al('stok'), 'stok kullanılıp yenilenmedi');
ok(M.al('a') && M.takili('boya').id === 'a', 'alınan ürün takılmadı'); ok(!M.al('a'), 'tek ürün iki kez alındı'); ok(!M.al('b') && !M.tak('b') && !M.al('efsane'), 'koşullu ürün açıldı'); kosul = null;
{ const para = c.para; ok(M.al('efsane') && c.para === para && !M.al('efsane'), 'efsane başarıyla parasız açılmadı'); }
ok(M.al('b') && M.takili('boya').id === 'b' && M.tak('a') && M.takili('boya').id === 'a' && M.tak('a') && !M.takili('boya'), 'takma/çıkarma');
ok(!M.al('yok') && !M.tak('stok'), 'olmayan ürün');
console.log(hata ? hata + ' HATA' : 'MARKET TESTLERİ GEÇTİ'); process.exitCode = hata ? 1 : 0;
