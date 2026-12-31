// Holds a link until its tab is looked at. Only web addresses: anyone could write another one after the #.
const url = decodeURIComponent(location.hash.slice(1));
if (/^https?:\/\//i.test(url)) {
  document.title = url.replace(/^https?:\/\/(www\.)?/i, '');
  const a = document.getElementById('a');
  a.href = a.textContent = url;
  const go = () => document.visibilityState === 'visible' && location.replace(url);
  document.addEventListener('visibilitychange', go);
  go();
}
