// 8 oyuncu profili (bkz. _ortak\DEGERLENDIRME.md). Klavye oyuncusu modeli: yapay zekânın önerisini tepki gecikmesiyle
// dijital tuşa çevirir; direksiyon görünümdeki keySteer ile yumuşar. node test/profil-sim.mjs
import fs from 'node:fs';
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
new Function(html.match(/<script id="core">([\s\S]*?)<\/script>/)[1])();
const C = globalThis.Core, DT = C.DT;
const PROF = [
  { ad: 'sıradan', dk: 10, gec: 0.22, esik: 0.25, fren: 1.0, el: 0.05, hata: 0.010, kip: 'sure' },
  { ad: 'acemi', dk: 6, gec: 0.35, esik: 0.35, fren: 0.85, el: 0.0, hata: 0.025, kip: 'sure' },
  { ad: 'hırslı', dk: 15, gec: 0.15, esik: 0.18, fren: 1.04, el: 0.12, hata: 0.004, kip: 'sure' },
  { ad: 'hikâye', dk: 12, gec: 0.25, esik: 0.25, fren: 0.95, el: 0.03, hata: 0.010, kip: 'yaris' },
  { ad: 'keşifçi', dk: 12, gec: 0.22, esik: 0.22, fren: 0.98, el: 0.25, hata: 0.012, kip: 'karisik' },
  { ad: 'yoğun', dk: 10, gec: 0.18, esik: 0.2, fren: 1.02, el: 0.08, hata: 0.006, kip: 'yaris' },
  { ad: 'telefon', dk: 4, gec: 0.3, esik: 0.3, fren: 0.9, el: 0.0, hata: 0.02, kip: 'sure' },
  { ad: 'yayıncı', dk: 10, gec: 0.2, esik: 0.22, fren: 1.0, el: 0.2, hata: 0.008, kip: 'yaris' },
];
const MED = (ti, ci, t) => { const m = C.medals(ti, ci); return t <= m.altin ? 3 : t <= m.gumus ? 2 : t <= m.bronz ? 1 : 0; };
// node test/profil-sim.mjs gunes [tekrar]  → "Güneşi Kovala" kipinde profil başına mesafe ve süre
if (process.argv[2] === 'gunes') {
  const kez = +(process.argv[3] || 4);
  for (const pr of PROF) for (let ti = 0; ti < 3; ti++) { const m = [], sn = [], ek = []; for (let n = 0; n < kez; n++) {
    const rnd = C.mulberry32(pr.ad.length * 977 + n * 31 + ti), r = new C.Race({ track: ti, cars: [{ car: Math.min(ti, 1), ctl: 'human' }], seed: 1 + n, gunes: true }), c = r.cars[0], q = [], delay = Math.round(pr.gec / DT);
    let steer = 0, errT = 0, errDir = 0, k = 0;
    while (!r.over && k++ < 60 * 1200) {
      const ai = r.aiInput(c); ai.b /= pr.fren; q.push(ai); const want = q.length > delay ? q.shift() : { t: 0, b: 0, s: 0 };
      if (errT > 0) errT -= DT; else if (rnd() < pr.hata * DT * 10) { errT = 0.15 + rnd() * 0.2; errDir = rnd() < 0.6 ? 0 : (rnd() < 0.5 ? -1 : 1); }
      const dir = errT > 0 ? errDir : want.s > pr.esik ? 1 : want.s < -pr.esik ? -1 : 0; steer = C.keySteer(steer, dir);
      const sharp = Math.abs(r.tr.k[(c.li + 12) % r.tr.N]) > 0.03;
      r.step([{ t: want.t > 0.5 ? 1 : 0, b: want.b > 0.3 ? 1 : 0, s: steer, h: sharp && c.speed() > 16 && rnd() < pr.el ? 1 : 0 }]);
    }
    m.push(Math.round(r.gunes.mesafe)); sn.push(Math.round(r.t)); ek.push(r.gunes.tas + '/' + r.gunes.kaymaSn.toFixed(0)); }
    console.log(pr.ad.padEnd(8), C.TRACKS[ti].id.padEnd(7), 'mesafe', m.join(' '), '| sn', sn.join(' '), '| taş/kayma sn', ek.join(' ')); }
  process.exit(0);
}
// isteğe bağlı: node test/profil-sim.mjs <profil> <dakika>  (2b harcama senaryosu için uzun oturum)
const [fAd, fDk] = process.argv.slice(2);
for (const pr0 of PROF) { if (fAd && pr0.ad !== fAd) continue; const pr = fDk ? Object.assign({}, pr0, { dk: +fDk }) : pr0;
  const rnd = C.mulberry32(pr.ad.length * 977 + 13); const medal = {}; let total = 0, races = 0, laps = 0, offT = 0, hits = 0, drifts = 0, firstLap = null, wins = 0, quitNoLap = 0;
  const pts = () => Object.values(medal).reduce((a, b) => a + b, 0);
  let clock = 0; const timeline = [];
  while (clock < pr.dk * 60) {
    // pist ve araç seçimi: açık olan en zor piste ilerler, bazen tekrar
    let ti = 0; for (let i = 1; i < 3; i++) if ((medal[C.TRACKS[i - 1].id] || 0) >= 1) ti = i;
    if (rnd() < 0.3 && ti > 0) ti = Math.floor(rnd() * (ti + 1));
    let ci = 0; for (let i = 2; i >= 0; i--) if (pts() >= C.CARS[i].acil) { ci = i; break; }
    const kip = pr.kip === 'karisik' ? (rnd() < 0.5 ? 'sure' : 'yaris') : pr.kip;
    const list = [{ car: ci, ctl: 'human' }]; if (kip === 'yaris') for (let k = 0; k < 3; k++) list.push({ car: [1, 0, 2][k], ctl: 'ai', skill: C.SKILLS[0][k] });
    const r = new C.Race({ track: ti, cars: list, laps: 3, seed: 1 + races }); races++;
    const c = r.cars[0], delay = Math.round(pr.gec / DT), q = []; let steer = 0, errT = 0, errDir = 0, stuck = 0;
    let n = 0; const maxSteps = 60 * 60 * 6;
    while (!r.over && n++ < maxSteps) {
      const ai = r.aiInput(c); ai.b *= 1 / pr.fren; ai.t = ai.t; q.push(ai); const want = q.length > delay ? q.shift() : { t: 0, b: 0, s: 0 };
      // hata: kısa süre direksiyonu bırakma ya da fazla çevirme (0,15-0,35 sn); olasılık saniyede pr.hata*10
      if (errT > 0) errT -= DT; else if (rnd() < pr.hata * DT * 10) { errT = 0.15 + rnd() * 0.2; errDir = rnd() < 0.6 ? 0 : (rnd() < 0.5 ? -1 : 1); }
      let dir = want.s > pr.esik ? 1 : want.s < -pr.esik ? -1 : 0; if (errT > 0) dir = errDir;
      steer = C.keySteer(steer, dir);
      const sharp = Math.abs(r.tr.k[(c.li + 12) % r.tr.N]) > 0.03;
      const inp = { t: want.t > 0.5 && !(errT > 0 && rnd() < 0.3) ? 1 : 0, b: want.b > 0.3 ? 1 : 0, s: steer, h: sharp && c.speed() > 16 && rnd() < pr.el ? 1 : 0 };
      r.step([inp]);
      for (const e of r.events) { if (e.t === 'lap' && e.car === 0) { laps++; if (firstLap === null) firstLap = +(clock + r.t + 3).toFixed(0); } if (e.t === 'hit' && e.car === 0) hits++; if (e.t === 'drift' && e.car === 0) drifts++; }
      if (c.speed() < 1 && r.t > 3) stuck += DT; else stuck = 0;
      if (stuck > 6 || clock + (r.t + 3) > pr.dk * 60) break; // sıkıştı ya da süre bitti
    }
    clock += r.t + 3 + 8; offT += c.offT; hits += 0;
    if (!c.laps.length) quitNoLap++;
    if (c.laps.length) { const best = Math.min(...c.laps); let m = kip === 'sure' ? MED(ti, ci, best) : (c.done && r.order()[0] === c ? 1 : 0) /* Kolay rakipte birincilik = bronz */; if (kip === 'yaris' && c.done && r.order()[0] === c) wins++; const id = C.TRACKS[ti].id; if (m > (medal[id] || 0)) { medal[id] = m; timeline.push(Math.round(clock / 60 * 10) / 10 + 'dk ' + id + ' ' + ['', 'bronz', 'gümüş', 'altın'][m]); } }
  }
  console.log(pr.ad.padEnd(8), JSON.stringify({ dk: pr.dk, yaris: races, tur: laps, ilkTurSn: firstLap, madalyaPuani: pts() + '/9', pistAcik: 1 + [1, 2].filter(i => (medal[C.TRACKS[i - 1].id] || 0) >= 1).length, arac: [0, 1, 2].filter(i => pts() >= C.CARS[i].acil).length, galibiyet: wins, carpma: hits, yolDisiSn: +offT.toFixed(0), kayma: drifts, tursuzYaris: quitNoLap, zaman: timeline }));
}
