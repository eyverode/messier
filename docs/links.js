// Finding, ordering and writing links. Pure functions, tested in test/.
const SCHEME = /^(https?|ftp|file|chrome|edge|brave|about|chrome-extension|view-source):/i; // never javascript: or data:
const FIND = /(?:\b(?:https?|ftp|file|chrome|edge|brave|chrome-extension):\/\/|\babout:|\bwww\.)[^\s<>"'`]+|(?<![@\w.-])(?:[a-z0-9-]+\.)+[a-z]{2,}(?:\/[^\s<>"'`]*)?(?![\w@])/gi;

// Drops the punctuation of the sentence around a link, but keeps balanced brackets: /wiki/Jay_(bird)
function trim(link) {
  for (;;) {
    const last = link.at(-1), open = { ')': '(', ']': '[', '}': '{' }[last];
    if (/[.,;:!?*…»”’]/.test(last) || (open && link.split(open).length < link.split(last).length)) link = link.slice(0, -1);
    else return link;
  }
}

function toUrl(text) {
  const url = SCHEME.test(text) ? text : 'https://' + text;
  return URL.canParse(url) ? url : null;
}

/** Links in `text`, in order. With `search`, lines without links come back as { query }. */
export function find(text, { search = false } = {}) {
  const out = [];
  for (const line of text.split(/\r\n?|\n/)) {
    // Markdown [title](url): only the address counts, or a title such as "monad.lat" would open twice
    const clean = line.replace(/\[(?:[^\[\]]|\[[^\]]*\])*\]\((?=\S+\))/g, ' (');
    const urls = (clean.match(FIND) ?? []).map(m => toUrl(trim(m))).filter(Boolean);
    if (urls.length) out.push(...urls.map(url => ({ url })));
    else if (search && line.trim()) out.push({ query: line.trim() });
  }
  return out;
}

export function arrange(items, { unique, reverse, shuffle } = {}) {
  let out = unique ? [...new Map(items.map(i => [i.url ?? '?' + i.query, i])).values()] : [...items];
  if (reverse) out.reverse();
  if (shuffle) for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export const write = (tabs, markdown) => tabs.map(({ title, url }) => markdown
  ? `- [${(title || url).replace(/[\[\]\\]/g, '\\$&')}](${url.replace(/\(/g, '%28').replace(/\)/g, '%29')})`
  : url).join('\n');
