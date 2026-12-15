(() => {
  const root = document.documentElement, $ = s => document.querySelector(s);
  // Natal automático: de 01/12 a 06/01 (?natal=1 força, ?natal=0 desliga, para testar)
  const q = new URLSearchParams(location.search).get('natal'), hoje = new Date(), mes = hoje.getMonth() + 1;
  const ativo = q === '1' || (q !== '0' && (mes === 12 || (mes === 1 && hoje.getDate() <= 6)));
  if (!ativo) return;
  const rm = matchMedia('(prefers-reduced-motion:reduce)').matches, mob = innerWidth < 761;
  root.classList.add('xm');
  const NS = 'http://www.w3.org/2000/svg';

  // luzes
  const header = $('header'), lights = document.createElement('div'); lights.className = 'xm-lights'; lights.setAttribute('aria-hidden', 'true');
  if (header) header.append(lights);
  const COLORS = ['#ff3b3b', '#FFC83D', '#2ee66b', '#ffffff', '#4aa8ff'];
  const draw = () => {
    const w = innerWidth, seg = mob ? 84 : 120, n = Math.ceil(w / seg) + 1, h = mob ? 34 : 44, sag = mob ? 14 : 20;
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', `0 0 ${w} ${h}`); svg.setAttribute('preserveAspectRatio', 'none');
    const wire = document.createElementNS(NS, 'path'); let d = `M0 0`;
    for (let i = 0; i < n; i++) d += ` Q${i * seg + seg / 2} ${sag * 2 - 2} ${(i + 1) * seg} 0`;
    wire.setAttribute('d', d); wire.setAttribute('class', 'w'); svg.append(wire);
    let k = 0;
    for (let i = 0; i < n; i++) for (const t of [.2, .5, .8]) {
      const x0 = i * seg, x2 = x0 + seg, cx = x0 + seg / 2, cy = sag * 2 - 2, u = 1 - t;
      const x = u * u * x0 + 2 * u * t * cx + t * t * x2, y = 2 * u * t * cy;
      const c = COLORS[k++ % COLORS.length], b = document.createElementNS(NS, 'g'); b.setAttribute('class', 'b'); b.style.color = c;
      const cap = document.createElementNS(NS, 'rect'); cap.setAttribute('x', x - 2); cap.setAttribute('y', y); cap.setAttribute('width', 4); cap.setAttribute('height', 4); cap.setAttribute('fill', '#2a2a2a');
      const bulb = document.createElementNS(NS, 'ellipse'); bulb.setAttribute('cx', x); bulb.setAttribute('cy', y + 9); bulb.setAttribute('rx', 4.6); bulb.setAttribute('ry', 6.4); bulb.setAttribute('fill', c);
      b.append(cap, bulb); svg.append(b);
    }
    lights.replaceChildren(svg);
  };
  draw(); let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(draw, 150); });

  // gorro no logo
  const logo = $('.logo');
  if (logo) {
    const hat = document.createElementNS(NS, 'svg'); hat.setAttribute('viewBox', '0 0 60 52'); hat.setAttribute('class', 'xm-hat'); hat.setAttribute('aria-hidden', 'true');
    hat.innerHTML = '<path d="M6 40C8 18 22 4 44 6c6 1 10 6 8 14-2 7 0 14 4 20z" fill="#D4202C"/><path d="M6 40C8 18 22 4 44 6c-14 4-26 14-32 34z" fill="#a8141f" opacity=".45"/><rect x="2" y="36" width="56" height="13" rx="6.5" fill="#fff"/><circle cx="50" cy="9" r="7" fill="#fff"/>';
    logo.append(hat);
  }

  // etiqueta no hero e rodapé
  const h1 = $('.hero h1');
  if (h1) { const p = document.createElement('p'); p.className = 'xm-tag'; p.innerHTML = '<i></i>Boas festas da equipe Fit One'; h1.before(p); }
  const ft = $('footer .wrap > span');
  if (ft) { const s = document.createElement('span'); s.className = 'xm-foot'; s.textContent = 'Feliz Natal! · '; ft.prepend(s); }

  // neve
  const cv = document.createElement('canvas'); cv.className = 'xm-snow'; cv.setAttribute('aria-hidden', 'true'); document.body.append(cv);
  const ctx = cv.getContext('2d'); let W = 0, H = 0, fl = [], raf = 0;
  const size = () => { const r = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * r; cv.height = H * r; ctx.setTransform(r, 0, 0, r, 0, 0); };
  const mk = (top) => ({ x: Math.random() * W, y: top ? -10 : Math.random() * H, r: .8 + Math.random() * 2.6, v: .5 + Math.random() * 1.2, ph: Math.random() * 6.28, a: .45 + Math.random() * .5 });
  size(); fl = Array.from({ length: mob ? 46 : 100 }, () => mk(false));
  addEventListener('resize', size);
  const step = () => {
    raf = requestAnimationFrame(step); if (!root.classList.contains('xm') || document.hidden) return;
    ctx.clearRect(0, 0, W, H);
    for (const f of fl) {
      f.y += f.v * (f.r > 2 ? 1.3 : 1); f.ph += .012; f.x += Math.sin(f.ph) * .45;
      if (f.y > H + 6) Object.assign(f, mk(true)); if (f.x > W + 6) f.x = -6; if (f.x < -6) f.x = W + 6;
      ctx.globalAlpha = f.a; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
    }
  };
  if (!rm) step();

})();
