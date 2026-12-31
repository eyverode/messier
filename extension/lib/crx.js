// Chrome extension packages: which one a page is about, and the ZIP inside a CRX.
const ID = /(?<![a-z0-9])[a-p]{32}(?![a-z0-9])/;

/** { id, store } from a store address or a bare ID; null if there is none. */
export function target(text) {
  text = text.trim();
  if (ID.test(text) && text.length === 32) return { id: text, store: 'chrome' };
  if (!URL.canParse(text)) return null;
  const { hostname, pathname } = new URL(text), id = pathname.match(ID)?.[0];
  if (!id) return null;
  if (hostname === 'chromewebstore.google.com' || (hostname === 'chrome.google.com' && pathname.startsWith('/webstore/'))) return { id, store: 'chrome' };
  if (hostname === 'microsoftedge.microsoft.com' && pathname.startsWith('/addons/')) return { id, store: 'edge' };
  return null;
}

/** Every extension named in a pasted batch, once each, with the name its address carries. */
export function targets(text) {
  const found = new Map();
  for (const word of text.split(/[\s,;<>"']+/)) {
    const where = target(word);
    if (where) found.set(where.store + where.id, { ...where, name: word.match(/\/([^/]+)\/[a-p]{32}/)?.[1].replace(/^detail$/, '') ?? '' });
  }
  return [...found.values()];
}

/** Which store an installed extension updates from; null if it was loaded by hand or comes from elsewhere. */
export const storeOf = updateUrl => ({ 'clients2.google.com': 'chrome', 'edge.microsoft.com': 'edge' })[URL.canParse(updateUrl ?? '') ? new URL(updateUrl).hostname : ''] ?? null;

export function address({ id, store }, version) {
  const x = encodeURIComponent(`id=${id}&installsource=ondemand&uc`);
  return store === 'edge'
    ? `https://edge.microsoft.com/extensionwebstorebase/v1/crx?response=redirect&prod=chromiumcrx&prodchannel=&x=${x}`
    : `https://clients2.google.com/service/update2/crx?response=redirect&prodversion=${version}&acceptformat=crx2,crx3&x=${x}`;
}

/** The ZIP bytes inside a CRX2 or CRX3. Throws if it is not one. */
export function unwrap(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (bytes.length < 16 || view.getUint32(0) !== 0x43723234) throw new Error('not-crx'); // "Cr24"
  const kind = view.getUint32(4, true);
  const start = kind === 2 ? 16 + view.getUint32(8, true) + view.getUint32(12, true) : kind === 3 ? 12 + view.getUint32(8, true) : Infinity;
  if (start + 4 > bytes.length || view.getUint32(start) !== 0x504b0304) throw new Error('not-crx'); // "PK\3\4"
  return bytes.subarray(start);
}

/** Store tab title -> a safe file name. */
export function fileName(title, id) {
  const name = (title ?? '').replace(/ [-–] (Chrome Web Store|Microsoft Edge Add.*|[^-–]*Chrome[^-–]*)$/i, '')
    .replace(/[\p{C}\\/:*?"<>|~%]+/gu, ' ').trim().replace(/\s+/g, '-').replace(/^[.-]+|[.-]+$/g, '').slice(0, 80);
  return name || id;
}
