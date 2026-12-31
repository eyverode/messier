// The sky. One star per open tab; copying them numbers them M1, M2, M3… like Charles Messier's list.
const NS = 'http://www.w3.org/2000/svg', W = 380, H = 150, MOST = 40;
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const noise = (i, k) => { const x = Math.sin(i * 91.17 + k * 217.3) * 24634.6; return x - Math.floor(x); };
/** Where the first MOST stars go: always the same sky, no two touching. */
export const PLACES = (() => {
  const out = [];
  for (let k = 0; out.length < MOST && k < 20000; k++) {
    const gap = k < 6000 ? 30 : 20, x = 16 + noise(k, 1) * (W - 50), y = 16 + noise(k, 2) * (H - 34), r = 1.6 + noise(k, 3) ** 3 * 7;
    // a number needs 44 px to its right
    if (out.every(s => Math.hypot(s.x - x, s.y - y) > gap && (Math.abs(s.y - y) > 13 || Math.abs(s.x - x) > (k < 6000 ? 46 : 32)))) out.push({ x, y, r });
  }
  return out;
})();
const DUST = Array.from({ length: 90 }, (_, i) => `<circle cx="${(noise(i, 5) * W).toFixed(1)}" cy="${(noise(i, 6) * H).toFixed(1)}" r="${(.3 + noise(i, 7) * .6).toFixed(2)}"/>`).join('');

/** Puts the sky inside `host` and returns its svg. */
export function mount(host) {
  host.innerHTML = `<svg class="sky" viewBox="0 0 ${W} ${H}" aria-hidden="true" fill="currentColor"><g opacity=".45">${DUST}</g><g class="stars"></g></svg>`;
  return host.firstChild;
}

/** Shows `n` stars, one per tab. */
export function count(svg, n) {
  const layer = svg.querySelector('.stars'), all = Math.min(n, MOST);
  while (layer.childElementCount > all) layer.lastChild.remove();
  for (let i = layer.childElementCount; i < all; i++) {
    const { x, y, r } = PLACES[i], g = document.createElementNS(NS, 'g');
    g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    g.innerHTML = `<circle class="s" r="${r.toFixed(2)}"/><circle class="o" r="${(r + 4).toFixed(2)}" fill="none" stroke="currentColor" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" transform="rotate(-90)"/><text x="${(r + 7).toFixed(1)}" y="4" opacity="0">M${i + 1}</text>`;
    layer.append(g);
    if (!calm()) g.firstChild.animate([{ transform: 'scale(0)' }, { transform: 'none' }], { duration: 420, delay: Math.min(i * 12, 400), easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
  }
  for (const e of layer.querySelectorAll('.o,text')) e.getAnimations().forEach(a => a.cancel());
}
const stars = svg => [...svg.querySelectorAll('.stars > g')];
const go = (el, frames, duration, delay = 0) => el.animate(frames, { duration: calm() ? 1 : duration, delay: calm() ? 0 : delay, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' });

/** Copy: circles each star and writes its number. */
export function gather(svg) {
  stars(svg).forEach((g, i) => {
    const at = i * Math.min(38, 900 / stars(svg).length);
    go(g.querySelector('.o'), [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], 420, at);
    go(g.querySelector('text'), [{ opacity: 0 }, { opacity: 1 }], 240, at + 140);
  });
}

/** Open: the new stars come out from the middle. */
export function release(svg, n) {
  count(svg, 0);
  count(svg, n);
  stars(svg).forEach((g, i) => { const { x, y } = PLACES[i]; go(g.querySelector('.s'), [{ transform: `translate(${W / 2 - x}px,${H - y}px) scale(.2)` }, { transform: 'none' }], 800, i * 14); });
}

/** Save an extension: the biggest star opens a ring with its format. */
export function crack(svg, label) {
  const all = stars(svg), big = PLACES.slice(0, all.length).reduce((b, s, i) => (s.r > PLACES[b].r && s.x < W - 90 ? i : b), 0), g = all[big];
  if (!g) return;
  g.querySelector('text').textContent = label;
  go(g.querySelector('.o'), [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], 600);
  go(g.querySelector('text'), [{ opacity: 0 }, { opacity: 1 }], 300, 200);
}
