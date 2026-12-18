// Klavye oyuncusu modeli: menüde Enter, yarışta yapay zekânın istediğini dijital tuşlara çevirir (eşikli direksiyon,
// %8 olasılıkla geç tepki), keskin virajda ara sıra el freni. Sonuç ekranında R. Oyunun bot kipi kullanılmaz; tuşlar gerçek CDP olayı.
(() => { const st = window.__stats || {}, r = window.__race, w = window;
  w.__kt = (w.__kt || 0) + 1;
  if (st.state === 'menu' || !r) return w.__kt % 20 === 2 ? { a: 'key', k: 'Enter' } : { now: true };
  if (st.state === 'result') return w.__kt % 30 === 0 ? { a: 'key', k: 'KeyR' } : { a: 'hold', down: [] };
  const c = r.cars[0]; if (r.t < 0) return { a: 'hold', down: [] };
  if (Math.random() < 0.08) return { a: 'hold', down: w.__last || [] };
  const ai = r.aiInput(c), d = [];
  if (ai.t > 0.5) d.push('KeyW'); else if (ai.b > 0.35) d.push('KeyS');
  if (ai.s > 0.22) d.push('KeyD'); else if (ai.s < -0.22) d.push('KeyA');
  if (Math.abs(r.tr.k[(c.li + 12) % r.tr.N]) > 0.03 && c.speed() > 16 && Math.random() < 0.25) d.push('Space');
  w.__last = d; return { a: 'hold', down: d }; })()
