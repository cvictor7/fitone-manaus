(() => {
  const root = document.documentElement, $ = s => document.querySelector(s), rm = matchMedia('(prefers-reduced-motion:reduce)').matches, mob = innerWidth < 761;
  // Ano Novo automático: de 26/12 a 06/01 (?ano=1 força, ?ano=0 desliga, ?ano=fogos força e solta a salva)
  const q = new URLSearchParams(location.search).get('ano'), hoje = new Date(), mes = hoje.getMonth() + 1, dia = hoje.getDate();
  const ativo = q === '1' || q === 'fogos' || (q !== '0' && ((mes === 12 && dia >= 26) || (mes === 1 && dia <= 6)));
  if (!ativo) return;
  root.classList.add('ny');
  const ano = mes === 12 ? hoje.getFullYear() + 1 : hoje.getFullYear();
  root.style.setProperty('--ny-ano', '"' + ano + '"');
  const FIM = new Date(ano + '-01-01T00:00:00-04:00'); // virada, horário de Manaus

  // etiqueta + contagem
  const h1 = $('.hero h1');
  let cEl = null;
  if (h1) {
    const t = document.createElement('div'); t.className = 'ny-tag';
    t.innerHTML = '<span><i></i>Feliz ' + ano + '</span><b></b>'; h1.before(t); cEl = t.querySelector('b');
  }
  const fin = $('.final h2');
  if (fin) { const t = document.createElement('div'); t.className = 'ny-tag'; t.innerHTML = '<span><i></i>Ano novo, treino novo</span>'; fin.before(t); }
  const ft = $('footer .wrap > span'); if (ft) { const s = document.createElement('span'); s.className = 'ny-foot'; s.textContent = 'Feliz ' + ano + '! · '; ft.prepend(s); }
  let chegou = FIM - Date.now() <= 0 && q !== 'fogos';
  const conta = () => {
    const ms = FIM - Date.now();
    if (ms <= 0) { if (!chegou) { chegou = true; finale(); } if (cEl) cEl.textContent = ano + ' chegou. Bora treinar!'; return; }
    const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60, p = n => String(n).padStart(2, '0');
    if (cEl) cEl.textContent = (d ? d + (d === 1 ? ' dia ' : ' dias ') : '') + `${p(h)}h ${p(m)}m ${p(s)}s para ${ano}`;
  };

  // fogos de artifício
  const cv = document.createElement('canvas'); cv.className = 'ny-fw'; cv.setAttribute('aria-hidden', 'true'); document.body.append(cv);
  const ctx = cv.getContext('2d'); let W = 0, H = 0, R = 1;
  const size = () => { R = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * R; cv.height = H * R; ctx.setTransform(R, 0, 0, R, 0, 0); };
  size(); addEventListener('resize', size);
  const PAL = [['#FFE9A8', '#F5C451'], ['#ffffff', '#cfd8ff'], ['#9dff3a', '#70e000'], ['#ffd1e8', '#ff8ac0'], ['#ffb84a', '#ff7a1a']];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const parts = [], rockets = [];
  const burst = (x, y) => {
    const pal = PAL[Math.floor(Math.random() * PAL.length)], n = mob ? 48 : 84, big = rnd(3.2, 5.6);
    for (let i = 0; i < n; i++) { const a = i / n * 6.283 + rnd(-.04, .04), v = big * rnd(.55, 1); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, d: rnd(.009, .016), c: pal[i % 2], s: rnd(1.1, 2.3) }); }
  };
  const launch = (x, ty) => rockets.push({ x: x ?? rnd(W * .12, W * .88), y: H + 10, vy: -rnd(8, 11.5), ty: ty ?? rnd(H * .12, H * .48) });
  const finale = () => { for (let i = 0; i < 14; i++) setTimeout(() => launch(), i * 260); };
  addEventListener('pointerdown', e => { if (!root.classList.contains('ny') || e.target.closest('a,button,input,summary,.avc')) return; launch(e.clientX, e.clientY); }, { passive: true });
  let vis = true; const io = new IntersectionObserver(es => { vis = es.some(e => e.isIntersecting); }, { threshold: .15 });
  [$('.hero'), $('.final')].forEach(e => e && io.observe(e));
  let last = 0, next = 600;
  const tick = now => {
    requestAnimationFrame(tick); if (document.hidden || !root.classList.contains('ny')) return;
    const dt = Math.min(2.2, (now - last) / 16.7 || 1); last = now;
    if (vis && !rm && now > next) { launch(); next = now + rnd(1100, 2300); }
    ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'lighter';
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i]; r.y += r.vy * dt; r.vy *= .985; parts.push({ x: r.x, y: r.y, vx: rnd(-.2, .2), vy: rnd(.2, .8), l: .7, d: .05, c: '#FFE9A8', s: 1.3 });
      if (r.y <= r.ty || r.vy > -1.6) { burst(r.x, r.y); rockets.splice(i, 1); }
    }
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += .05 * dt; p.vx *= .988; p.vy *= .988; p.l -= p.d * dt;
      if (p.l <= 0) { parts.splice(i, 1); continue; }
      ctx.globalAlpha = Math.min(1, p.l * 1.4); ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.s * (.5 + p.l * .6), 0, 6.283); ctx.fill();
    }
    ctx.globalAlpha = 1;
  };
  requestAnimationFrame(tick);
  conta(); setInterval(conta, 1000);
  if (q === 'fogos') setTimeout(finale, 800);

})();
