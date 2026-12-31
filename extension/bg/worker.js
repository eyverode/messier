import { find, arrange } from '../lib/links.js';
import { target, address, unwrap, fileName } from '../lib/crx.js';

const t = chrome.i18n.getMessage;
const STORES = ['https://chromewebstore.google.com/detail/*', 'https://chrome.google.com/webstore/detail/*'];
const EDGE = ['https://microsoftedge.microsoft.com/addons/detail/*'];

chrome.runtime.onInstalled.addListener(() => chrome.contextMenus.removeAll(() => {
  const add = (id, contexts, documentUrlPatterns) => chrome.contextMenus.create({ id, title: t('menu_' + id), contexts, documentUrlPatterns });
  add('release', ['selection']);
  add('zip', ['page'], STORES);
  add('crx', ['page'], [...STORES, ...EDGE]);
}));

chrome.contextMenus.onClicked.addListener(async ({ menuItemId, selectionText }, tab) => {
  try {
    if (menuItemId === 'release') await release(arrange(find(selectionText ?? ''), { unique: true }), { lazy: true });
    else await crack(target(tab.url), menuItemId, tab.title);
  } catch {
    await chrome.action.setBadgeBackgroundColor({ color: '#d92d20' });
    await chrome.action.setBadgeText({ text: '!' });
    setTimeout(() => chrome.action.setBadgeText({ text: '' }), 4000);
  }
});

// The popup closes as soon as it loses focus, so the long jobs live here.
chrome.runtime.onMessage.addListener((m, sender, reply) => {
  if (sender.id !== chrome.runtime.id) return;
  const job = { release: () => release(m.items, m.options), crack: () => crackAll(m.items, m.format) }[m.do];
  if (!job) return;
  job().then(value => reply({ value }), e => reply({ error: e.message }));
  return true;
});

// Chrome draws its popup as a square window that nothing can round, so Messier floats over the page instead.
// Where Chrome lets no extension in (its own pages, the store) the normal popup opens.
chrome.action.onClicked.addListener(async tab => {
  const token = crypto.randomUUID();
  await chrome.storage.session.set({ panel: token });
  try {
    const [{ result }] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, func: float, args: [chrome.runtime.getURL('popup/popup.html') + '?panel=' + token] });
    if (result) return;
  } catch { /* a page extensions can't touch */ }
  await chrome.action.setPopup({ tabId: tab.id, popup: 'popup/popup.html' });
  try { await chrome.action.openPopup({ windowId: tab.windowId }); }
  finally { await chrome.action.setPopup({ tabId: tab.id, popup: '' }); }
});

/** Runs in the page. Shows the panel, or hides it if it was open. False if the page didn't let it load. */
function float(url) {
  if (globalThis.messierClose) { globalThis.messierClose(); return true; }
  return new Promise(done => {
    const host = document.createElement('div'), frame = document.createElement('iframe'), off = new AbortController(), { signal } = off;
    host.popover = 'manual';
    host.style.cssText = 'all:initial;position:fixed;inset:12px 12px auto auto;width:380px;height:0;margin:0;padding:0;border:0;background:none;overflow:visible;opacity:0;color-scheme:light dark';
    // Chrome freezes frames with no size, so it starts tall and unseen until it says how tall it is
    frame.style.cssText = 'display:block;width:380px;height:367px;max-height:calc(100vh - 24px);border:0;border-radius:28px;color-scheme:light dark;box-shadow:0 24px 60px -12px #050914a6,0 4px 14px #05091440';
    frame.allow = 'clipboard-write';
    frame.title = 'Messier';
    frame.src = url;
    const close = globalThis.messierClose = () => { off.abort(); delete globalThis.messierClose; host.remove(); };
    const late = setTimeout(() => { close(); done(false); }, 2500);
    addEventListener('message', e => {
      if (e.source !== frame.contentWindow || e.origin !== new URL(url).origin) return;
      if (e.data.close) return close();
      frame.style.height = e.data.height + 'px';
      if (host.style.opacity !== '0') return;
      clearTimeout(late);
      host.style.opacity = 1;
      frame.focus();
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        frame.style.transformOrigin = '88% 0';
        frame.animate([{ opacity: 0, transform: 'translateY(-10px) scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,1.2,.4,1)' });
      }
      done(true);
    }, { signal });
    addEventListener('pointerdown', close, { signal, capture: true }); // presses inside the frame never reach the page
    addEventListener('keydown', e => e.key === 'Escape' && close(), { signal, capture: true });
    document.addEventListener('visibilitychange', () => document.hidden && close(), { signal });
    host.attachShadow({ mode: 'closed' }).append(frame);
    document.documentElement.append(host);
    host.showPopover();
  });
}

async function release(items, { lazy, group } = {}) {
  const ids = [];
  let failed = 0;
  for (const { url, query } of items) {
    try {
      const wait = lazy && url && /^https?:/i.test(url);
      const tab = await chrome.tabs.create({ active: false, url: query ? 'about:blank' : wait ? chrome.runtime.getURL('wait/wait.html') + '#' + encodeURIComponent(url) : url });
      if (query) await chrome.search.query({ text: query, tabId: tab.id });
      ids.push(tab.id);
    } catch { failed++; } // an address Chrome refuses must not stop the rest
  }
  if (group && ids.length) await chrome.tabGroups.update(await chrome.tabs.group({ tabIds: ids }), { title: 'Messier', color: 'grey' });
  return { opened: ids.length, failed };
}

async function crackAll(items, format) {
  const queue = [...items], errors = [];
  const work = async () => { for (let x; (x = queue.shift());) await crack(x, format, x.name).catch(e => errors.push(e.message)); };
  await Promise.all([work(), work(), work(), work()]); // four at a time: fast, and only four packages in memory
  return { saved: items.length - errors.length, errors };
}

async function crack(where, format, title) {
  if (!where) throw new Error('no-target');
  const url = address(where, navigator.userAgent.match(/Chrom(?:e|ium)\/([\d.]+)/)[1]), name = fileName(title, where.id);
  // Edge redirects to a plain http address that an extension page can't read: Chrome downloads it by itself, as CRX
  if (where.store === 'edge') return chrome.downloads.download({ url, filename: name + '.crx' });
  const res = await fetch(url);
  if (!res.ok || res.status === 204) throw new Error('unavailable');
  let bytes = new Uint8Array(await res.arrayBuffer());
  const zip = unwrap(bytes); // also checks that it is a real package
  if (format === 'zip') bytes = zip;
  // shortcut: a data URL holds the whole package in memory, move to an offscreen Blob if packages over ~200 MB matter
  const data = await new Promise((ok, no) => {
    const r = new FileReader();
    r.onload = () => ok(r.result);
    r.onerror = () => no(r.error);
    r.readAsDataURL(new Blob([bytes], { type: format === 'zip' ? 'application/zip' : 'application/octet-stream' }));
  });
  return chrome.downloads.download({ url: data, filename: `${name}.${format}` });
}
