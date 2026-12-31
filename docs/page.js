import { heaven } from './heaven.js';
import { play } from './sound.js';
import { find, arrange } from './links.js';
import { glass } from './glass.js';

const $ = s => document.querySelector(s);
document.querySelectorAll('.glass').forEach(el => glass(el));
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
