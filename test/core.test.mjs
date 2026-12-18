// Kızıl Viraj çekirdek testleri: node test/core.test.mjs
import fs from 'node:fs';
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
new Function(html.match(/<script id="core">([\s\S]*?)<\/script>/)[1])();
const C = globalThis.Core, t0 = Date.now();
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('HATA: ' + m); } };
const hum = (o) => Object.assign({ t: 0, b: 0, s: 0, h: 0 }, o);

// 1) Pistler kendini kesmiyor, virajlar sürülebilir
for (let i = 0; i < C.TRACKS.length; i++) {
  const tr = C.TRACK_CACHE(i), ch = C.trackSelfCheck(tr);
  console.log(`pist ${tr.def.ad}: ${tr.L.toFixed(0)} m, en dar viraj yarıçapı ${ch.minR.toFixed(1)} m, uzak kollar arası en az ${ch.minGap.toFixed(1)} m`);
  ok(ch.minGap > 2 * tr.wall + 6, tr.def.ad + ': pist kolları birbirine çok yakın');
  ok(ch.minR > 14, tr.def.ad + ': çok dar viraj');
}
// 2) Düzlükte araç değerleri: 0-100 km/s süresi ve azami hız (pistten bağımsız; düz yolda)
for (let ci = 0; ci < C.CARS.length; ci++) {
  const c = new C.Car(C.CARS[ci], 0); c.inp = hum({ t: 1 }); let t100 = null, t = 0;
  for (let k = 0; k < 60 * 40; k++) { c.physics(1 / 120, 1); c.physics(1 / 120, 1); t += 1 / 60; if (t100 == null && c.vf >= 27.78) t100 = t; }
  const top = c.vf * 3.6;
  // frenleme 100→0
  const d = new C.Car(C.CARS[ci], 0); d.vf = 27.78; d.inp = hum({ b: 1 }); let dist = 0; for (let k = 0; k < 600 && d.vf > 0.5; k++) { const x0 = d.x; d.physics(1 / 120, 1); d.physics(1 / 120, 1); dist += d.x - x0; }
  console.log(`araç ${C.CARS[ci].ad}: 0-100 ${t100 && t100.toFixed(2)} sn, azami ${top.toFixed(0)} km/s, 100-0 fren ${dist.toFixed(1)} m`);
  ok(t100 > 2.5 && t100 < 7.5, 'hızlanma aralık dışı'); ok(top > 170 && top < 280, 'azami hız aralık dışı'); ok(dist > 25 && dist < 55, 'fren mesafesi aralık dışı');
  ok(Math.abs(c.vl) < 0.01 && Math.abs(c.r) < 0.001, 'düz giderken yana kayıyor');
}
// 3) Sabit direksiyonla daire: savrulmadan döner; el freniyle kayar ve toparlanır
{
  const c = new C.Car(C.CARS[1], 0); c.vf = 25; c.inp = hum({ t: 0.5, s: 0.6 });
  let maxSlip = 0; for (let k = 0; k < 60 * 6; k++) { c.physics(1 / 120, 1); c.physics(1 / 120, 1); maxSlip = Math.max(maxSlip, Math.abs(c.slipR)); }
  ok(maxSlip < 0.2 && c.speed() > 10, 'normal virajda savruluyor (arka kayma ' + maxSlip.toFixed(2) + ')');
  c.inp = hum({ t: 0.6, s: 0.8, h: 1 }); let drift = 0; for (let k = 0; k < 60; k++) { c.physics(1 / 120, 1); c.physics(1 / 120, 1); drift = Math.max(drift, Math.abs(c.slipR)); }
  ok(drift > 0.25, 'el freni kaydırmıyor (' + drift.toFixed(2) + ')');
  c.inp = hum({ t: 0.5, s: 0 }); for (let k = 0; k < 60 * 3; k++) { c.physics(1 / 120, 1); c.physics(1 / 120, 1); }
  ok(Math.abs(c.slipR) < 0.08 && Math.abs(c.r) < 0.15, 'kaymadan sonra toparlanmıyor (' + c.slipR.toFixed(2) + ')');
  console.log(`viraj: normal en çok arka kayma ${maxSlip.toFixed(2)} rad, el freniyle ${drift.toFixed(2)} rad`);
}
// 4) Yapay zekâ her pisti her araçla bitirir; duvara az çarpar
const lapTab = [];
for (let ti = 0; ti < C.TRACKS.length; ti++) for (let ci = 0; ci < C.CARS.length; ci++) {
  const r = new C.Race({ track: ti, cars: [{ car: ci, ctl: 'ai', skill: 1 }], laps: 2, seed: 3 });
  let hits = 0, off = 0; for (let k = 0; k < 60 * 400 && !r.over; k++) { r.step(); for (const e of r.events) if (e.t === 'hit') hits++; }
  const c = r.cars[0]; off = c.offT;
  lapTab.push(`${C.TRACKS[ti].id}/${C.CARS[ci].id} ${c.laps.map(C.fmtTime).join(' ')} çarpma ${hits} yoldışı ${off.toFixed(1)}sn`);
  ok(c.done, `yapay zekâ ${C.TRACKS[ti].ad}/${C.CARS[ci].ad} bitiremedi`); ok(hits <= 2, `yapay zekâ çok çarpıyor (${hits}) ${C.TRACKS[ti].id}/${C.CARS[ci].id}`);
}
console.log('yapay zekâ turları:\n  ' + lapTab.join('\n  '));
// 5) Dört araçlı yarış: hepsi biter, sıralama tutarlı, belirlenimci
{
  const mk = () => new C.Race({ track: 1, cars: [0, 1, 2, 1].map((car, i) => ({ car, ctl: 'ai', skill: [1, 0.94, 0.9, 0.97][i] })), laps: 3, seed: 5 });
  const a = mk(); for (let k = 0; k < 60 * 600 && !a.over; k++) a.step();
  ok(a.cars.every(c => c.done), 'dört araçlı yarışı herkes bitiremedi');
  const ord = a.order().map(c => c.idx), places = a.cars.map(c => c.place);
  ok(new Set(places).size === 4, 'sıralama tekrarlı');
  const b = mk(); for (let k = 0; k < 60 * 600 && !b.over; k++) b.step();
  ok(a.cars.every((c, i) => c.finishT === b.cars[i].finishT), 'yarış belirlenimci değil');
  console.log('4 araç: bitiş ' + a.cars.map(c => C.fmtTime(c.finishT)).join(' ') + ', sıra ' + ord.join(','));
}
// 6) Tur sayımı hileye kapalı: geri gidip gelmek tur saydırmaz
{
  const r = new C.Race({ track: 0, cars: [{ car: 0, ctl: 'human' }], laps: 3, seed: 1 });
  for (let k = 0; k < 60 * 4; k++) r.step([hum({ t: 1 })]);
  const c = r.cars[0]; c.h += Math.PI; c.vf = 0; c.vl = 0; c.r = 0; // geri dön
  let laps = 0; for (let k = 0; k < 60 * 25; k++) { r.step([hum({ t: 1 })]); for (const e of r.events) if (e.t === 'lap') laps++; }
  ok(laps === 0, 'ters yönde giderek tur sayıldı');
}
// 7) Hayalet: yapay zekâyı insan yuvasında oynat, tur kaydı ve konumu tutarlı
{
  const r = new C.Race({ track: 0, cars: [{ car: 1, ctl: 'human' }], laps: 2, seed: 1 });
  for (let k = 0; k < 60 * 300 && !r.over; k++) r.step([r.aiInput(r.cars[0])]);
  ok(r.bestLap && r.bestLap.pts.length > 300, 'hayalet kaydı yok');
  const g = C.ghostAt(r.bestLap.pts, 10); ok(g && isFinite(g[0]), 'hayalet konumu okunamıyor');
  ok(C.ghostAt(r.bestLap.pts, r.bestLap.time + 5) === null, 'hayalet tur sonunda bitmiyor');
  console.log(`hayalet: en iyi tur ${C.fmtTime(r.bestLap.time)}, ${r.bestLap.pts.length / 3} örnek`);
}
// 8) Kayma puanı ve kayma çıkışı itişi oluşur; çarpma sayılır
{
  const r = new C.Race({ track: 0, cars: [{ car: 1, ctl: 'human' }], laps: 3, seed: 1 });
  let drifts = 0, hits = 0, boostMax = 0;
  for (let k = 0; k < 60 * 40; k++) {
    const c = r.cars[0], base = r.aiInput(c), ph = (k % 240);
    const inp = ph > 120 && ph < 170 && c.speed() > 15 ? { t: 0.7, b: 0, s: base.s > 0 ? 1 : -1, h: ph < 135 ? 1 : 0 } : base;
    r.step([inp]); boostMax = Math.max(boostMax, c.boost);
    for (const e of r.events) { if (e.t === 'drift') drifts++; if (e.t === 'hit') hits++; }
  }
  ok(drifts > 0, 'kayma puanı hiç oluşmadı'); ok(boostMax > 0, 'kayma itişi verilmedi');
  console.log(`kayma denemesi: ${drifts} kayma, puan ${r.cars[0].score}, çarpma ${hits}`);
}
// 9) Madalyalar
for (let ti = 0; ti < 3; ti++) { const m = C.medals(ti, 1); ok(m.altin < m.gumus && m.gumus < m.bronz, 'madalya sırası'); console.log(`madalya ${C.TRACKS[ti].id}/kartal: altın ${C.fmtTime(m.altin)} gümüş ${C.fmtTime(m.gumus)} bronz ${C.fmtTime(m.bronz)}`); }
console.log(`${fails === 0 ? 'TÜM TESTLER GEÇTİ' : fails + ' HATA'}  (${((Date.now() - t0) / 1000).toFixed(1)} sn)`);
process.exitCode = fails ? 1 : 0;
