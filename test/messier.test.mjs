import test from 'node:test';
import assert from 'node:assert/strict';
import { find, arrange, write } from '../extension/lib/links.js';
import { target, targets, address, unwrap, fileName, storeOf } from '../extension/lib/crx.js';

const urls = (s, o) => find(s, o).map(i => i.url ?? '?' + i.query);
const ID = 'ddkjiahejlhfcafbddmgiahcphecmpfh';

test('finds links in any text', () => {
  assert.deepEqual(urls('See https://a.com/x, (www.b.org) and c.io/p?q=1.'), ['https://a.com/x', 'https://www.b.org', 'https://c.io/p?q=1']);
  assert.deepEqual(urls('https://en.wikipedia.org/wiki/Jay_(bird)'), ['https://en.wikipedia.org/wiki/Jay_(bird)']);
  assert.deepEqual(urls('write to me@site.com'), []);
  assert.deepEqual(urls('javascript:alert(1)\ndata:text/html,x'), []);
  assert.deepEqual(urls('chrome://extensions\nabout:blank'), ['chrome://extensions', 'about:blank']);
  assert.deepEqual(urls('blue jay\n\na.com', { search: true }), ['?blue jay', 'https://a.com']);
});
test('Markdown it writes, it reads back once', () => {
  const tabs = [{ title: 'a.com [x]', url: 'https://a.com/J_(b)' }, { title: '', url: 'https://b.com/' }];
  assert.deepEqual(urls(write(tabs, true)), ['https://a.com/J_%28b%29', 'https://b.com/']);
  assert.equal(write(tabs), 'https://a.com/J_(b)\nhttps://b.com/');
});
test('arranges without losing links', () => {
  const l = find('a.com\nb.com\na.com');
  assert.equal(arrange(l, { unique: true }).length, 2);
  assert.equal(arrange(l, { reverse: true, unique: true })[0].url, 'https://b.com');
  assert.equal(arrange(l, { shuffle: true }).length, 3);
});
test('knows the stores', () => {
  assert.deepEqual(target(ID), { id: ID, store: 'chrome' });
  assert.equal(target(`https://chromewebstore.google.com/detail/ublock/${ID}?hl=es`).store, 'chrome');
  assert.equal(target(`https://microsoftedge.microsoft.com/addons/detail/x/${ID}`).store, 'edge');
  assert.equal(target(`https://evil.com/detail/${ID}`), null);
  assert.match(address({ id: ID, store: 'chrome' }, '159.0'), /x=id%3Dddk/);
});
test('knows where an installed extension came from', () => {
  assert.equal(storeOf('https://clients2.google.com/service/update2/crx'), 'chrome');
  assert.equal(storeOf('https://edge.microsoft.com/extensionwebstorebase/v1/crx'), 'edge');
  assert.equal(storeOf('https://evil.com/clients2.google.com'), null);
  assert.equal(storeOf(undefined), null);
});
test('reads a pasted batch once each', () => {
  const other = 'a'.repeat(32), l = targets(`https://chromewebstore.google.com/detail/ublock-lite/${ID}?hl=es\n${ID}, ${other}\nhola https://microsoftedge.microsoft.com/addons/detail/x/${other}`);
  assert.deepEqual(l.map(x => x.store + x.id), ['chrome' + ID, 'chrome' + other, 'edge' + other]);
  assert.equal(targets(`https://chromewebstore.google.com/detail/ublock-lite/${ID}`)[0].name, 'ublock-lite');
  assert.equal(targets(`https://chromewebstore.google.com/detail/${ID}`)[0].name, '');
  assert.deepEqual(targets('just a name'), []);
});
test('unwraps CRX2 and CRX3 and refuses the rest', () => {
  const zip = [0x50, 0x4b, 3, 4, 9, 9, 9, 9], head = [0x43, 0x72, 0x32, 0x34];
  assert.deepEqual([...unwrap(Uint8Array.from([...head, 3, 0, 0, 0, 2, 0, 0, 0, 7, 7, ...zip]))], zip);
  assert.deepEqual([...unwrap(Uint8Array.from([...head, 2, 0, 0, 0, 1, 0, 0, 0, 2, 0, 0, 0, 7, 7, 7, ...zip]))], zip);
  assert.throws(() => unwrap(Uint8Array.from([...zip, ...zip])), /not-crx/);
  assert.throws(() => unwrap(Uint8Array.from([...head, 3, 0, 0, 0, 255, 255, 255, 255, ...zip])), /not-crx/);
});
test('safe file names', () => {
  assert.equal(fileName('uBlock Origin - Chrome Web Store', ID), 'uBlock-Origin');
  assert.equal(fileName('../../a:b', ID), 'a-b');
  assert.equal(fileName('', ID), ID);
});

test('the sky has room for every star and its number', async () => {
  const { PLACES } = await import('../extension/ui/sky.js');
  assert.equal(PLACES.length, 40);
  for (const [i, a] of PLACES.entries()) for (const b of PLACES.slice(0, i)) assert.ok(Math.abs(a.y - b.y) > 13 || Math.abs(a.x - b.x) > 32);
});
