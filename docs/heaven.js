// The night over the page: 45 things shining. number() writes M1, M2, M3… beside them, in Charles Messier's order: as they come.
const noise = (i, k) => { const x = Math.sin(i * 91.17 + k * 217.3) * 24634.6; return x - Math.floor(x); };
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const ALL = 45;

export function heaven(canvas, onCount = () => {}) {
  const g = canvas.getContext('2d'), host = canvas.parentElement;
  let W, H, small, size, stars, dust, start = 0, on = false, seen = true, raf = 0, told = -1;
  function lay() {
    const d = Math.min(2, devicePixelRatio || 1);
    W = host.clientWidth; H = host.clientHeight; small = W < 760;
    canvas.width = W * d; canvas.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    dust = Array.from({ length: small ? 260 : 900 }, (_, i) => [noise(i, 5) * W, noise(i, 6) * H, .35 + noise(i, 7) * 1.1]);
    stars = [];
    // Every star keeps room for its ring and its number. If the 45 don't fit, all of them get a little smaller
    for (size = small ? 19 : 26; size > 9; size--) {
      g.font = `700 ${size}px "Darker Grotesque", sans-serif`;
      const tag = g.measureText('M45').width, gap = size / 3, taken = []; stars = [];
      for (let k = 0; stars.length < ALL && k < 6000; k++) {
        const r = size * (.17 + noise(k, 3) ** 3 * (small ? .8 : 1.05)), x = (.04 + noise(k, 1) * .92) * W, y = (.05 + noise(k, 2) * (small ? .7 : .54)) * H;
        if (x < (small ? W : W * .4) && y < H * (small ? .385 : .46)) continue; // the sentence and its button go here
        if (small ? y < 130 : y < 158 && x > W * .4) continue; // and Cassiopeia, the header
        const tall = Math.max(r + gap, size * .4), box = [x - r - gap, y - tall, x + r + gap * 1.5 + tag, y + tall];
        if (box[0] < 6 || box[2] > W - 6 || taken.some(t => box[0] < t[2] + gap && t[0] < box[2] + gap && box[1] < t[3] + 2 && t[1] < box[3] + 2)) continue;
        taken.push(box); stars.push([x, y, r]);
      }
      if (stars.length === ALL) break;
    }
    stars.sort((a, b) => a[0] - b[0]);
    draw(performance.now());
  }
  function draw(now) {
    const ink = getComputedStyle(host).color, t = now / 1000, still = calm(), n = !on ? 0 : still ? stars.length : Math.min(stars.length, Math.floor((now - start) / 42) + 1);
    g.clearRect(0, 0, W, H); g.fillStyle = g.strokeStyle = ink;
    g.globalAlpha = .5; for (const [x, y, r] of dust) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    g.globalAlpha = 1; g.font = `700 ${size}px "Darker Grotesque", sans-serif`; g.lineWidth = 1.8;
    stars.forEach(([x, y, r], i) => {
      const lit = i < n, q = !lit ? 0 : still ? 1 : Math.min(1, (now - start - i * 42) / 260);
      g.beginPath(); g.arc(x, y, r * (lit || still ? 1 : 1 + Math.sin(t * 1.8 + i * 1.7) * .07), 0, 7); g.fill();
      if (!lit) return;
      g.beginPath(); g.arc(x, y, r + size / 3, -1.57, -1.57 + 6.283 * q); g.stroke();
      g.fillText('M' + (i + 1), x + r + size / 2, y + size / 4);
    });
    if (n !== told) onCount(told = n, stars.length);
  }
  const loop = now => { draw(now); raf = seen && !calm() ? requestAnimationFrame(loop) : 0; };
  const wake = () => { if (!raf) raf = requestAnimationFrame(loop); };
  lay();
  new ResizeObserver(lay).observe(host);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }).observe(host);
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', wake);
  document.fonts.ready.then(wake);
  return { number(yes) { on = yes; start = performance.now(); wake(); } };
}
