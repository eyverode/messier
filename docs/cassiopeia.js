// The header is Cassiopeia, the M in the logo: five stars, five places to go. Scroll and they line up into a bar.
const NS = 'http://www.w3.org/2000/svg', R = [9, 6, 7.5, 5.5, 0];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const make = (tag, set) => { const el = document.createElementNS(NS, tag); for (const k in set) el.setAttribute(k, set[k]); return el; };

export function constellation(head) {
  const nav = head.querySelector('nav'), svg = nav.querySelector('svg'), path = svg.querySelector('path'), stars = [...nav.querySelectorAll('.star')];
  const dots = R.map(r => make('circle', { r })), rings = R.map(r => make('circle', { r: r + 7, class: 'ring', pathLength: 1 }));
  svg.append(...dots, ...rings);
  let k = -1, w = 0;
  function draw() {
    const now = Math.min(1, scrollY / Math.min(260, innerHeight * .35)), wide = nav.clientWidth;
    if (now === k && wide === w) return;
    k = now; w = wide;
    head.style.setProperty('--k', k);
    const css = getComputedStyle(nav), edge = parseFloat(css.getPropertyValue('--e')), amp = parseFloat(css.getPropertyValue('--amp'));
    const at = stars.map((s, i) => [edge + i * (w - 2 * edge) / 4, 22 + s.style.getPropertyValue('--y') * amp * (1 - k)]);
    path.setAttribute('d', 'M' + at.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L'));
    at.forEach(([x, y], i) => { for (const c of [dots[i], rings[i]]) { c.setAttribute('cx', x); c.setAttribute('cy', y); } });
  }
  addEventListener('scroll', () => requestAnimationFrame(draw), { passive: true });
  new ResizeObserver(() => { k = -1; draw(); }).observe(nav);
  stars.forEach((s, i) => {
    for (const on of ['pointerenter', 'focus']) s.addEventListener(on, () => rings[i].classList.add('on'));
    for (const off of ['pointerleave', 'blur']) s.addEventListener(off, () => rings[i].classList.remove('on'));
  });
  draw();
}

// The menu is a whole sky. The stars you go over get joined, so everyone draws their own constellation.
export function sky(panel) {
  const drawn = panel.querySelector('.drawn'), canvas = panel.querySelector('canvas'), links = [...panel.querySelectorAll('ol a')];
  let last = null;
  const middle = a => { const b = a.querySelector('i').getBoundingClientRect(), p = panel.getBoundingClientRect(); return [b.left - p.left + b.width / 2, b.top - p.top + b.height / 2]; };
  const join = a => {
    if (a === last) return;
    if (last) {
      const [x1, y1] = middle(last), [x2, y2] = middle(a);
      drawn.append(make('line', { x1, y1, x2, y2, pathLength: 1 }));
      if (drawn.childElementCount > 7) drawn.firstChild.remove();
    }
    last = a;
  };
  for (const a of links) { a.addEventListener('pointerenter', e => e.pointerType === 'mouse' && join(a)); a.addEventListener('focus', () => a.matches(':focus-visible') && join(a)); }
  function dust() {
    const d = Math.min(2, devicePixelRatio || 1), w = panel.clientWidth, h = panel.clientHeight, g = canvas.getContext('2d');
    canvas.width = w * d; canvas.height = h * d; g.scale(d, d); g.fillStyle = getComputedStyle(panel).color; g.globalAlpha = .5;
    const noise = (i, k) => { const x = Math.sin(i * 57.31 + k * 131.7) * 24634.6; return x - Math.floor(x); };
    for (let i = 0; i < w * h / 1500; i++) { g.beginPath(); g.arc(noise(i, 1) * w, noise(i, 2) * h, .35 + noise(i, 3) ** 2 * 1.3, 0, 7); g.fill(); }
  }
  // The page's scrollbar goes away while the sky is open: its width stays as a margin, so nothing jumps
  panel.addEventListener('beforetoggle', e => { if (e.newState === 'open') document.documentElement.style.setProperty('--bar', innerWidth - document.documentElement.clientWidth + 'px'); });
  panel.addEventListener('toggle', e => { drawn.replaceChildren(); last = null; if (e.newState === 'open') dust(); });
  addEventListener('resize', () => { drawn.replaceChildren(); last = null; if (panel.matches(':popover-open')) dust(); });
}
