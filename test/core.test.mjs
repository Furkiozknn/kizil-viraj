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
  let olay = 0; for (let k = 0; k < 60 * 300 && !r.over; k++) { r.step([r.aiInput(r.cars[0])]); for (const e of r.events) if (e.t === 'ghost' && e.car === 0) olay++; }
  ok(olay > 0, 'hayalet olayı araç numarası taşımıyor, kayıt yazılmaz');
  ok(r.bestLap && r.bestLap.pts.length > 300, 'hayalet kaydı yok');
  const g = C.ghostAt(r.bestLap.pts, 10); ok(g && isFinite(g[0]), 'hayalet konumu okunamıyor');
  ok(C.ghostAt(r.bestLap.pts, r.bestLap.time + 5) === null, 'hayalet tur sonunda bitmiyor');
  // üç hayalet rakip: önde ve sıralı başlar, ışınlanmaz, geri gitmez; rekor temposuna yakın süren hepsini sırayla yakalar
  for (let ti = 0; ti < 3; ti++) for (let ci = 0; ci < 3; ci++) {
    const m = C.medals(ti, ci), rekor = m.ref * 1.2, te = C.medals.hayalet.hayaletTempo(ti, ci, rekor), yer = (k, t) => C.medals.hayalet.hayaletYeri(ti, ci, k, te[k], t), an = [];
    ok([0, 1, 2].every(k => yer(k, 0).prog > (k ? yer(k - 1, 0).prog + 20 : 20)), `hayaletler sırayla dizilmemiş ${ti}:${ci}`);
    for (let k = 0; k < 3; k++) { let o = yer(k, 0); for (let t = C.DT; t < rekor * 3; t += C.DT) { const y = yer(k, t), d = Math.hypot(y.x - o.x, y.z - o.z); if (d > 1.3 || y.prog < o.prog || !isFinite(y.h)) { ok(false, `hayalet ${k} sıçradı ${ti}:${ci} t=${t.toFixed(1)} ${d.toFixed(2)} m`); break; } o = y; if (an[k] === undefined && t / rekor * C.TRACK_CACHE(ti).L > y.prog) an[k] = t; } }
    ok(an.length === 3 && an[0] < an[1] && an[1] < an[2], `hayaletler sırayla yakalanmıyor ${ti}:${ci} ${an}`);
  }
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
// 8b) Kıvılcım kademesi itişle aynı eşiği kullanır: sarı ancak itiş kazanılınca, kırmızı itiş çubuğun yarısını dolduracak kadar olunca
{
  const k = (driftT, surface = 0) => C.kaymaKademe({ driftT, surface });
  ok(k(0) === 0 && k(0.1) === 1 && k(C.KAYMA_ESIK) === 1 && k(C.KAYMA_ESIK + 0.01) === 2 && k(1.2) === 2 && k(1.35) === 3 && k(9) === 3 && k(2, 1) === 0, 'kıvılcım kademesi');
  const r = new C.Race({ track: 0, cars: [{ car: 1, ctl: 'human' }], laps: 3, seed: 1 }), c = r.cars[0], say = [0, 0, 0, 0]; let once = 0, yanlis = 0;
  for (let i = 0; i < 60 * 60; i++) {
    const a = r.aiInput(c), viraj = Math.abs(r.tr.k[(c.li + 8) % r.tr.N]) > 0.012 && c.speed() > 13;
    r.step([viraj ? { t: 1, b: 0, s: a.s, h: i % 40 < 22 ? 1 : 0 } : a]); const d = r.events.find(e => e.t === 'drift'); if (d && (once < 2 || (once === 3) !== (d.boost >= C.ITIS_TAVAN / 2))) yanlis++;
    once = C.kaymaKademe(c); say[once]++;
  }
  ok(yanlis === 0, 'kıvılcım rengi verilen itişle uyuşmuyor: ' + yanlis); ok(say[1] && say[2] && say[3], 'üç renk de görülmeli: ' + say); console.log('kıvılcım kareleri: beyaz ' + say[1] + ' sarı ' + say[2] + ' kırmızı ' + say[3]);
}
// 9) Madalyalar
for (let ti = 0; ti < 3; ti++) { const m = C.medals(ti, 1); ok(m.altin < m.gumus && m.gumus < m.bronz, 'madalya sırası'); console.log(`madalya ${C.TRACKS[ti].id}/kartal: altın ${C.fmtTime(m.altin)} gümüş ${C.fmtTime(m.gumus)} bronz ${C.fmtTime(m.bronz)}`); }
// 10) Güneşi Kovala: durana güneş batar, süren uzar; kapı ödülü azalır; iki kişide güneş ortak; belirlenimci
{
  const kos = (n, sur) => { const r = new C.Race({ track: 0, cars: Array.from({ length: n }, () => ({ car: 0, ctl: 'human' })), seed: 4, gunes: true }); const say = {}; let k = 0; while (!r.over && k++ < 60 * 900) { r.step(r.cars.map((c, i) => sur(r, c, i))); for (const e of r.events) say[e.t] = (say[e.t] || 0) + 1; } return { r, say }; };
  const dur = kos(1, () => hum()), git = kos(1, (r, c) => r.aiInput(c)), git2 = kos(1, (r, c) => r.aiInput(c)), iki = kos(2, (r, c, i) => i ? hum() : r.aiInput(c));
  ok(Math.abs(dur.r.t - C.GUNES.bas) < 0.1 && dur.r.gunes.mesafe === 0, 'duran oyuncuda güneş zamanında batmadı');
  ok(dur.say.over === 1 && dur.say.batti === 1 && git.say.over === 1, 'bitiş olayı bir kez gelmeli');
  ok(git.r.over && git.r.t > 120 && git.r.t < 480, 'koşu süresi aralık dışı: ' + git.r.t); ok(git.say.kapi === git.r.gunes.kapi - 1 && !git.say.finish, 'kapı sayımı');
  ok(git.r.kapiOdul(1) > git.r.kapiOdul(5) && git.r.kapiOdul(5) > git.r.kapiOdul(13) && git.r.kapiOdul(200) > 0, 'kapı ödülü azalmıyor');
  ok(git.r.gunes.mesafe === git2.r.gunes.mesafe && git.r.t === git2.r.t, 'güneş kipi belirlenimci değil');
  ok(iki.r.t > dur.r.t && iki.r.gunes.mesafe < git.r.gunes.mesafe * 0.8, 'iki kişide güneş ortak, mesafe ortalama olmalı');
  const r = new C.Race({ track: 0, cars: [{ car: 0, ctl: 'human' }], gunes: true }); for (let k = 0; k < 200; k++) r.step([hum()]); const s0 = r.gunes.sure, ts = r.gunes.taslar[0]; r.cars[0].x = ts.x; r.cars[0].z = ts.z; r.cars[0].li = -1; r.step([hum()]);
  ok(!ts.var && r.gunes.tas === 1 && r.gunes.sure > s0 + 1, 'güneş taşı alınmadı'); ok(r.gunes.taslar.every(t => Math.abs(t.d) < r.tr.half), 'taş yol dışında');
  ok(C.unvan(0).k === 0 && C.unvan(1e6).k === C.UNVAN.length - 1, 'unvan sınırları');
  console.log('güneş: ' + git.r.t.toFixed(0) + ' sn, ' + git.r.gunes.mesafe.toFixed(0) + ' m, kapı ' + git.say.kapi);
}
// 11) Yapay zekâ öndeki yavaş araca saplanmaz: hızlı araç yavaşı geçer
for (let ti = 0; ti < 3; ti++) {
  const r = new C.Race({ track: ti, cars: [{ car: 0, ctl: 'ai', skill: 0.5 }, { car: 1, ctl: 'ai', skill: 1 }], laps: 2, seed: 9 }); let carp = 0;
  for (let k = 0; k < 60 * 300 && !r.over; k++) { r.step(); for (const e of r.events) if (e.t === 'hit' && e.other !== undefined) carp++; }
  ok(r.order()[0].idx === 1 && carp <= 3, C.TRACKS[ti].id + ': geçişte ' + carp + ' çarpışma'); console.log(C.TRACKS[ti].id + ' geçiş çarpışması ' + carp);
}
// 12) Market: yükseltme aynı sürücüyü hızlandırır ama uçurmaz; nitro yarış başına bir kez; mercek güneşi uzatır
{
  const tur = guc => { const r = new C.Race({ track: 0, cars: [{ car: 0, ctl: 'ai', skill: 1, guc }], laps: 2, seed: 7 }); let k = 0; while (!r.over && k++ < 60 * 300) r.step(); return r.cars[0].laps[1]; };
  const a = tur(), b = tur({ P: 1.12, mu: 1.09, itis: 1.45 }); ok(b < a && b > a * 0.88, 'yükseltme etkisi aralık dışı: ' + a + ' / ' + b); console.log(`yükseltme: ${a.toFixed(2)} -> ${b.toFixed(2)} sn`);
  const r = new C.Race({ track: 0, cars: [{ car: 0, ctl: 'human', nitro: 1 }], gunes: true, gunesEk: 6 }); ok(r.gunes.sure === C.GUNES.bas + 6, 'güneş merceği'); ok(!r.nitroAc(0), 'nitro geri sayımda açıldı');
  for (let k = 0; k < 200; k++) r.step([hum()]); ok(r.nitroAc(0) && r.cars[0].boost === 2.5 && !r.nitroAc(0), 'nitro bir kez çalışmalı');
}
// Bariyere sürtünen araç durmaz, kayıp gider; duvardan uzağa kırınca ayrılır
{
  const r = new C.Race({ track: 0, cars: [{ car: 1, ctl: 'human' }], laps: 3, seed: 1 }), tr = r.tr, c = r.cars[0]; while (r.t < 0) r.step([hum()]);
  let en = 1e9, i = 0; for (let j = 0; j < tr.N; j += 4) { let q = 0; for (let k = 0; k < Math.round(110 / tr.ds); k++) q += Math.abs(tr.k[(j + k) % tr.N]); if (q < en) { en = q; i = j; } }
  const koy = aci => { const d = tr.wall - 1.2; c.x = tr.x[i] - tr.tz[i] * d; c.z = tr.z[i] + tr.tx[i] * d; c.h = Math.atan2(tr.tz[i], tr.tx[i]) + aci; c.vf = 38; c.vl = c.r = c.st = 0; c.li = i; }, sur = (s, n) => { for (let k = 0; k < n; k++) r.step([hum({ t: 1, s })]); return Math.hypot(c.vf, c.vl); };
  for (const [aci, s, az] of [[0.1, 0, 18], [0.2, 0, 15], [0.4, 0, 12], [0.1, 1, 12], [0.2, 1, 10], [0.4, 1, 5]]) { koy(aci); const v = sur(s, 150); ok(v > az, `bariyere sürtünen araç durdu (açı ${aci}, direksiyon ${s}): ${v.toFixed(1)} m/sn`); }
  koy(0.2); sur(0, 24); sur(-0.6, 100); ok(Math.abs(c.d) < tr.wall - 1.2, 'araç bariyerden ayrılamadı');
}
console.log(`${fails === 0 ? 'TÜM TESTLER GEÇTİ' : fails + ' HATA'}  (${((Date.now() - t0) / 1000).toFixed(1)} sn)`);
process.exitCode = fails ? 1 : 0;
