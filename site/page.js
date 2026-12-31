import { heaven } from './heaven.js';
import { play } from './sound.js';
import { find, arrange } from './links.js';
import { constellation, sky } from './cassiopeia.js';

const $ = s => document.querySelector(s);
constellation($('.cass'));
sky($('#sky'));

// Clean addresses: /messier/film, and going back works
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const go = (route, behavior = calm.matches ? 'auto' : 'smooth') => {
  const to = document.querySelector(`[data-route="${route}"]`);
  if (!to) return scrollTo({ top: 0, behavior });
  to.tabIndex = -1; to.scrollIntoView({ behavior }); to.focus({ preventScroll: true });
};
for (const a of document.querySelectorAll('[data-go]')) a.onclick = e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  if ($('#sky').matches(':popover-open')) $('#sky').hidePopover();
  const route = a.getAttribute('href');
  if (a.href !== location.href) history.pushState(null, '', a.href);
  go(route);
};
onpopstate = () => go(location.pathname.split('/').pop());
let from = location.hash.slice(1);
try { from = sessionStorage.messierRoute || from; sessionStorage.removeItem('messierRoute'); } catch {}
if (document.querySelector(`[data-route="${CSS.escape(from)}"]`)) { history.replaceState(null, '', from); go(from, 'instant'); }

// GitHub stars, from a file on this same domain: the page asks nobody else
if (location.hostname === 'eyver.top') fetch('/stars.json').then(r => r.json()).then(({ messier: n }) => {
  if (n > 0) for (const b of document.querySelectorAll('[data-count]')) b.textContent = '★ ' + (n < 1000 ? n : (n / 1000).toFixed(1).replace('.0', '') + 'k');
}).catch(() => {});
let audio;
const sound = name => play(audio ??= new AudioContext(), name);

// The night: one press numbers everything that shines
const button = $('#number'), line = $('#line'), name = $('#name');
let on = false;
const night = heaven($('.night canvas'), n => { name.textContent = n ? 'M' + n : 'Messier'; });
button.onclick = () => {
  on = !on; night.number(on); sound(on ? 'copy' : 'undo');
  button.textContent = on ? button.dataset.off : button.dataset.on;
  line.textContent = on ? line.dataset.done : line.dataset.open;
};

// The list: the extension's own link finder, on whatever you paste
const text = $('#text'), list = $('#list'), total = $('#total');
function read() {
  const links = arrange(find(text.value), { unique: true });
  total.textContent = links.length === 1 ? total.dataset.one : links.length ? total.dataset.many.replace('$', links.length) : total.dataset.none;
  list.replaceChildren(...links.slice(0, 40).map(({ url }, i) => {
    const li = document.createElement('li'), b = document.createElement('b'), span = document.createElement('span');
    b.textContent = 'M' + (i + 1); span.textContent = url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
    li.append(b, span); return li;
  }));
}
text.oninput = read;
read();
