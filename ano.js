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
    if (cEl) cEl.textContent = (d ? d + (d === 1 ? ' dia ' : ' dias ') : '') + `${p(h)}h ${p(m)}m ${p(s)}s${mob ? '' : ' para ' + ano}`;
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
  const finale = () => { setTimeout(() => window.__nyFlash && window.__nyFlash(), 500); for (let i = 0; i < 14; i++) setTimeout(() => launch(), i * 260); };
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

  // ---------- enfeites extras ----------
  const NS = 'http://www.w3.org/2000/svg', header = $('header');
  // guirlanda dourada: estrelas e bolas penduradas
  if (header) {
    const box = document.createElement('div'); box.className = 'ny-garland'; box.setAttribute('aria-hidden', 'true'); header.append(box);
    const draw = () => {
      const w = innerWidth, seg = mob ? 96 : 140, n = Math.ceil(w / seg) + 1, h = mob ? 56 : 72, sag = mob ? 14 : 20;
      const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', `0 0 ${w} ${h}`); svg.setAttribute('preserveAspectRatio', 'none');
      const wire = document.createElementNS(NS, 'path'); let d = 'M0 2'; for (let i = 0; i < n; i++) d += ` Q${i * seg + seg / 2} ${sag * 2} ${(i + 1) * seg} 2`;
      wire.setAttribute('d', d); wire.setAttribute('class', 'w'); svg.append(wire);
      let k = 0;
      for (let i = 0; i < n; i++) for (const t of [.25, .75]) {
        const x0 = i * seg, x2 = x0 + seg, cx = x0 + seg / 2, cy = sag * 2, u = 1 - t, x = u * u * x0 + 2 * u * t * cx + t * t * x2, y = 2 + 2 * u * t * (cy - 2), kind = k++ % 3, drop = kind === 1 ? 14 : 9 + (k % 4) * 3;
        const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'o'); g.style.animationDelay = (-(k % 7) * .4) + 's';
        const str = document.createElementNS(NS, 'line'); str.setAttribute('x1', x); str.setAttribute('x2', x); str.setAttribute('y1', y); str.setAttribute('y2', y + drop); str.setAttribute('class', 'w'); g.append(str);
        const o = document.createElementNS(NS, kind === 1 ? 'circle' : 'path');
        if (kind === 1) { o.setAttribute('cx', x); o.setAttribute('cy', y + drop + 6); o.setAttribute('r', 6); o.setAttribute('fill', k % 2 ? 'url(#ng)' : '#e8ecf4'); }
        else { const r = kind === 0 ? 8 : 6, cy0 = y + drop + r; let p = ''; for (let j = 0; j < 10; j++) { const a = -Math.PI / 2 + j * Math.PI / 5, rr = j % 2 ? r * .45 : r; p += (j ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (cy0 + Math.sin(a) * rr).toFixed(1); } o.setAttribute('d', p + 'Z'); o.setAttribute('fill', kind === 0 ? 'url(#ng)' : '#fff'); }
        g.append(o); svg.append(g);
      }
      const defs = document.createElementNS(NS, 'defs'); defs.innerHTML = '<linearGradient id="ng" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE9A8"/><stop offset=".55" stop-color="#F5C451"/><stop offset="1" stop-color="#b8860b"/></linearGradient>'; svg.prepend(defs);
      box.replaceChildren(svg);
    };
    draw(); let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(draw, 150); });
  }
  // chapéu de festa no logo
  const logo = $('.logo');
  if (logo) {
    const hat = document.createElementNS(NS, 'svg'); hat.setAttribute('viewBox', '0 0 50 60'); hat.setAttribute('class', 'ny-hat'); hat.setAttribute('aria-hidden', 'true');
    hat.innerHTML = '<defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE9A8"/><stop offset=".6" stop-color="#F5C451"/><stop offset="1" stop-color="#b8860b"/></linearGradient></defs><path d="M25 8 L44 54 H6 Z" fill="url(#hg)"/><path d="M17 31 L33 25 M12 43 L40 36" stroke="#1a1200" stroke-width="4" opacity=".75" stroke-linecap="round"/><circle cx="14" cy="22" r="2" fill="#fff"/><circle cx="36" cy="44" r="2" fill="#fff"/><rect x="5" y="52" width="40" height="5" rx="2.5" fill="#fff"/><circle cx="25" cy="7" r="6.5" fill="#fff"/>';
    logo.append(hat);
  }
  // confete, bolhas de champanhe e brilhos (camada abaixo dos fogos)
  const c2 = document.createElement('canvas'); c2.className = 'ny-conf'; c2.setAttribute('aria-hidden', 'true'); document.body.append(c2);
  const x2 = c2.getContext('2d'); const sz2 = () => { c2.width = W * R; c2.height = H * R; x2.setTransform(R, 0, 0, R, 0, 0); }; sz2(); addEventListener('resize', sz2);
  const CC = ['#F5C451', '#FFE9A8', '#e8ecf4', '#ffffff', '#b8860b', '#70e000'];
  const mkC = top => ({ x: rnd(0, W), y: top ? -14 : rnd(-20, H), w: rnd(4, 7), h: rnd(6, 10), v: rnd(.4, .9), ph: rnd(0, 6.28), sp: rnd(.015, .05), sw: rnd(.4, 1.1), c: CC[Math.floor(Math.random() * CC.length)], r: rnd(0, 6.28), rs: rnd(-.04, .04) });
  const conf = Array.from({ length: mob ? 10 : 22 }, () => mkC(false));
  const spk = Array.from({ length: mob ? 3 : 6 }, () => ({ x: rnd(0, W), y: rnd(70, H), s: rnd(5, 12), ph: rnd(0, 6.28), sp: rnd(.02, .05) }));
  const tick2 = () => {
    requestAnimationFrame(tick2); if (document.hidden || !root.classList.contains('ny')) return;
    x2.clearRect(0, 0, W, H);
    for (const p of conf) {
      p.y += p.v; p.ph += p.sp; p.x += Math.sin(p.ph) * p.sw; p.r += p.rs; if (p.y > H + 16) Object.assign(p, mkC(true));
      x2.save(); x2.translate(p.x, p.y); x2.rotate(p.r); x2.scale(1, Math.cos(p.ph * 1.7)); x2.globalAlpha = .7; x2.fillStyle = p.c; x2.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x2.restore();
    }
    for (const k of spk) {
      k.ph += k.sp; const a = Math.max(0, Math.sin(k.ph)); if (a < .02) { if (Math.sin(k.ph) < -.98) { k.x = rnd(0, W); k.y = rnd(70, H); } continue; }
      x2.globalAlpha = a; x2.fillStyle = '#FFF4C8'; const s = k.s * a; x2.beginPath(); x2.moveTo(k.x, k.y - s); x2.quadraticCurveTo(k.x, k.y, k.x + s, k.y); x2.quadraticCurveTo(k.x, k.y, k.x, k.y + s); x2.quadraticCurveTo(k.x, k.y, k.x - s, k.y); x2.quadraticCurveTo(k.x, k.y, k.x, k.y - s); x2.fill();
    }
    x2.globalAlpha = 1;
  };
  if (!rm) requestAnimationFrame(tick2);
  // clarão na virada
  const flash = document.createElement('div'); flash.className = 'ny-flash'; document.body.append(flash);
  const flashGo0 = 0; const flashGo = () => { flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go'); }; window.__nyFlash = flashGo;
  conta(); setInterval(conta, 1000);
  if (q === 'fogos') setTimeout(finale, 800);

})();
