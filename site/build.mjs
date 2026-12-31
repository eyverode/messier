// Writes docs/ (English, and Spanish in es/) from the texts below: node site/build.mjs
import { copyFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
const root = new URL('..', import.meta.url), at = p => new URL(p, root);
const REPO = 'https://github.com/eyverode/messier', SITE = 'https://eyver.top/messier/', ZIP = REPO + '/releases/latest/download/messier.zip';
const ISSUES = 'https://github.com/htrinter/Open-Multiple-URLs/issues/', LISTED = 'https://en.wikipedia.org/wiki/Messier_object';
const TRACKS = { en: 'English', zh: '简体中文', de: 'Deutsch', es: 'Español', fr: 'Français', ja: '日本語', ko: '한국어', pt: 'Português', ru: 'Русский' };

const T = {
  en: {
    desc: 'A free Chrome extension that writes down the links of all your tabs, opens many at once and saves extensions as ZIP or CRX.',
    skip: 'Skip to content', menu: 'Menu', close: 'Close', star: 'Star', film: 'Film', code: 'Code', catalogue: ['Your list', 'Open many', 'Extensions', 'Film', 'Requests', 'Limits', 'Install', 'Source code'], other: 'Español', otherHref: 'es/', get: 'Download',
    open: 'You have 45 things shining.', done: '45 links, in order. You can close them now.', on: 'Write them down', off: 'Wipe the numbers',
    lH: 'Write it down and keep looking.', lP: 'One click copies the link of every tab, in this window or in all of them: plain, or as Markdown with each page’s title.', lN: 'Messier keeps nothing inside. The list is text, and it’s yours.',
    tryL: 'Paste any mess and see what it finds', sample: 'Trip notes: the comet talk is at www.example.com/tickets, and Charles is here https://en.wikipedia.org/wiki/Charles_Messier. The nebula he got wrong: https://en.wikipedia.org/wiki/Crab_Nebula. Oh, and example.org! Don’t write to me@example.com', many: '$ links, in order', one: '1 link', none: 'No links yet',
    oH: 'Then open them all at once.', oP: 'Paste an email, a chat or a page of notes. Messier opens every link in it, and each page waits until you look at its tab, so fifty don’t load at the same time.', oN: 'It can also reverse them, shuffle them, put them in a tab group and search the lines that aren’t links.',
    sH: 'Look inside an extension.', sP: 'Every extension you have, with a ZIP and a CRX button. The ZIP is for opening and reading. A store page, a link or an ID works too.', sN: 'Got a .crx file already? It becomes a ZIP on your computer. From Edge Add-ons, you get the CRX.',
    fH: 'See the sky fill up.', fA: 'Film: Messier numbers the tabs, opens a list and saves an extension',
    aH: 'Two things people asked for.', aP: 'Both come from the issue list of Open Multiple URLs, one of the three extensions that inspired Messier.',
    q1: '“It will extract ‘text-align:center’ among the other normal results […] it will stuck or taking too long time to wait to get the results for a text with 2000 lines.”', q1by: 'roger125, issue 3', a1: 'Messier knows that’s styling, not a link. It reads 2,000 lines of a web page’s source in about 3 ms.', a1n: 'Median of 15 runs of the link finder in Node.js, on a laptop with a 1 GHz Core i5.',
    q2: '“It will give the user a visual advance warning if the browser is about to be overloaded with tabs.”', q2by: 'touwys, issue 44', a2: 'The button always says how many tabs it will open. Above 30, Messier asks you to press again.',
    nH: 'What it won’t do.', limits: ['Chrome keeps every extension out of its own pages, new tabs and its store. There Messier opens in Chrome’s normal popup.', 'It can’t save extensions you loaded by hand, or that a company installed from its own server: no store has them.', 'It doesn’t wait between one tab and the next. If a site blocks you for opening too many pages, keep “Load when seen” on.', 'It isn’t in the Chrome Web Store, so it doesn’t update by itself.', 'It has no server and no analytics. It only contacts Google’s or Microsoft’s store when you save an extension.'],
    iH: 'Four steps.', steps: [`Download <a href="${ZIP}">messier.zip</a> and unzip it in a folder you’ll keep.`, 'Open <code>chrome://extensions</code> and turn on Developer mode.', 'Choose “Load unpacked” and pick that folder.', 'Press <code>Alt+M</code>, or click the icon.'],
    dl: 'Download Messier', free: 'Free, open source, no account.', src: 'See the code',
    story: `Charles Messier was looking for comets. So as not to be fooled twice, he numbered everything that wasn’t one. Today <a href="${LISTED}">that list</a> is what we remember him for. The sign is Cassiopeia, which draws an M and is home to M103. And yes, “messier” is also what your tabs are.`,
    by: 'Made by', thanks: 'Font: Darker Grotesque, OFL', music: 'Credits',
  },
  es: {
    desc: 'Una extensión gratis para Chrome que apunta los enlaces de todas tus pestañas, abre muchos a la vez y guarda extensiones en ZIP o CRX.',
    skip: 'Ir al contenido', menu: 'Menú', close: 'Cerrar', star: 'Estrella', film: 'Video', code: 'Código', catalogue: ['Tu lista', 'Abrir muchos', 'Extensiones', 'Video', 'Peticiones', 'Límites', 'Instalar', 'Código fuente'], other: 'English', otherHref: '../', get: 'Descargar',
    open: 'Tienes 45 cosas brillando.', done: '45 enlaces, en orden. Ya puedes cerrar.', on: 'Apuntarlas', off: 'Borrar los números',
    lH: 'Apúntalo y sigue buscando.', lP: 'Un clic copia el enlace de cada pestaña, de esta ventana o de todas: en texto, o en Markdown con el título de cada página.', lN: 'Messier no guarda nada dentro. La lista es texto, y es tuya.',
    tryL: 'Pega cualquier lío y mira qué encuentra', sample: 'Notas del viaje: la charla del cometa está en www.example.com/entradas, y Charles, aquí https://es.wikipedia.org/wiki/Charles_Messier. La nebulosa con la que se confundió: https://es.wikipedia.org/wiki/Nebulosa_del_Cangrejo. ¡Ah, y example.org! No escribas a yo@example.com', many: '$ enlaces, en orden', one: '1 enlace', none: 'Aún no hay enlaces',
    oH: 'Y ábrelos todos de una vez.', oP: 'Pega un correo, un chat o una hoja de notas. Messier abre cada enlace que lleve, y cada página espera a que mires su pestaña: cincuenta no cargan al mismo tiempo.', oN: 'También puede ponerlos al revés, mezclarlos, agruparlos y buscar las líneas que no son enlaces.',
    sH: 'Mira una extensión por dentro.', sP: 'Todas las extensiones que tienes, con un botón ZIP y otro CRX. El ZIP es para abrirlo y leerlo. También sirve su página en la tienda, un enlace o un ID.', sN: '¿Ya tienes un archivo .crx? Se vuelve ZIP en tu computador. De la tienda de Edge recibes el CRX.',
    fH: 'Mira cómo se llena el cielo.', fA: 'Video en inglés con subtítulos: Messier numera las pestañas, abre una lista y guarda una extensión',
    aH: 'Dos cosas que la gente pidió.', aP: 'Las dos salen de la lista de incidencias de Open Multiple URLs, una de las tres extensiones que inspiraron a Messier. Están traducidas del inglés.',
    q1: '«Extrae “text-align:center” entre los demás resultados normales […] se atasca o tarda demasiado en dar los resultados de un texto de unas 2000 líneas.»', q1by: 'roger125, incidencia 3', a1: 'Messier sabe que eso es estilo, no un enlace. Lee 2.000 líneas del código de una página en unos 3 ms.', a1n: 'Mediana de 15 pasadas del buscador de enlaces en Node.js, en un portátil con un Core i5 de 1 GHz.',
    q2: '«Le dará al usuario un aviso visual previo si el navegador está a punto de sobrecargarse de pestañas.»', q2by: 'touwys, incidencia 44', a2: 'El botón siempre dice cuántas pestañas va a abrir. Con más de 30, Messier te pide que pulses otra vez.',
    nH: 'Lo que no hace.', limits: ['Chrome no deja entrar a las extensiones en sus páginas, en una pestaña nueva ni en su tienda. Ahí Messier se abre en la ventana normal de Chrome.', 'No guarda las extensiones que cargaste a mano ni las que una empresa instala desde su servidor: ninguna tienda las tiene.', 'No espera entre una pestaña y la siguiente. Si una web te bloquea por abrir muchas páginas, deja activado «Cargar al mirar».', 'No está en la Chrome Web Store, así que no se actualiza sola.', 'No tiene servidor ni analítica. Solo contacta con la tienda de Google o de Microsoft cuando guardas una extensión.'],
    iH: 'Cuatro pasos.', steps: [`Descarga <a href="${ZIP}">messier.zip</a> y descomprímelo en una carpeta que vayas a conservar.`, 'Abre <code>chrome://extensions</code> y activa el Modo de desarrollador.', 'Elige «Cargar descomprimida» y selecciona esa carpeta.', 'Pulsa <code>Alt+M</code> o haz clic en el icono.'],
    dl: 'Descargar Messier', free: 'Gratis, de código abierto y sin cuenta.', src: 'Ver el código',
    story: `Charles Messier buscaba cometas. Para no confundirse dos veces, numeraba todo lo que no lo era. Hoy <a href="${LISTED}">esa lista</a> es lo que recordamos de él. El signo es Casiopea, que dibuja una M y guarda el M103. En inglés, «messier» también es «más desordenado».`,
    by: 'Hecho por', thanks: 'Letra: Darker Grotesque, OFL', music: 'Créditos',
  },
};
const attr = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const film = existsSync(at('docs/film-en.en.vtt'));

// Every section has a clean address: /messier/film, never #film. A small page of the same name brings people here.
const ROUTES = ['list', 'open', 'extensions', 'film', 'requests', 'limits', 'install'];
// Where each one shines in the menu: left %, top %, size of the star
const SKY = [[7, 17, 30], [39, 10, 17], [69, 25, 23], [15, 45, 15], [45, 40, 26], [73, 57, 17], [9, 73, 21], [42, 70, 34]];

const page = (l, t, up) => `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; media-src 'self'; connect-src 'self'">
<title>Messier</title>
<meta name="description" content="${attr(t.desc)}">
<meta name="theme-color" content="#c4d3d6" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#0b1012" media="(prefers-color-scheme: dark)">
<meta property="og:title" content="Messier"><meta property="og:description" content="${attr(t.desc)}"><meta property="og:image" content="${SITE}og.jpg"><meta property="og:url" content="${SITE}${l === 'es' ? 'es/' : ''}"><meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${SITE}${l === 'es' ? 'es/' : ''}"><link rel="alternate" hreflang="en" href="${SITE}"><link rel="alternate" hreflang="es" href="${SITE}es/">
<link rel="icon" href="${up}icon.png"><link rel="preload" href="${up}darker.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${up}style.css">
</head>
<body>
<a class="skip" href="#content">${t.skip}</a>
<header class="cass"><a class="name" href="./"><img src="${up}icon.png" alt="" width="44" height="44"><span>Messier</span></a>
<nav><svg aria-hidden="true"><path/></svg>
<button type="button" class="star" style="--i:0;--y:1" popovertarget="sky"><span>${t.menu}</span></button>
<a class="star wide" style="--i:1;--y:0" href="film" data-go><span>${t.film}</span></a>
<a class="star" style="--i:2;--y:.72" href="${REPO}"><span><i>${t.code}</i> <b data-count></b></span></a>
<a class="star wide" style="--i:3;--y:.06" href="${t.otherHref}" lang="${l === 'en' ? 'es' : 'en'}"><span>${t.other}</span></a>
<a class="star go" style="--i:4;--y:.9" href="${ZIP}">${t.get}</a></nav></header>
<div id="sky" popover aria-label="${t.menu}"><canvas aria-hidden="true"></canvas><svg class="drawn" aria-hidden="true"></svg>
<ol>${t.catalogue.map((name, i) => `<li style="--x:${SKY[i][0]};--y:${SKY[i][1]};--r:${SKY[i][2]}px"><a href="${ROUTES[i] ?? REPO}"${ROUTES[i] ? ' data-go' : ''}><i></i><b>M${i + 1}</b><span>${name}</span>${ROUTES[i] ? '' : `<small>eyverode/messier <b data-count>${t.star}</b></small>`}</a></li>`).join('')}</ol>
<div class="edge"><a href="${t.otherHref}" lang="${l === 'en' ? 'es' : 'en'}">${t.other}</a><button type="button" popovertarget="sky" popovertargetaction="hide">${t.close}</button></div></div>
<main id="content">
<section class="night"><canvas aria-hidden="true"></canvas><h1 aria-label="Messier"><span id="name" aria-hidden="true">Messier</span></h1>
  <div class="ask"><p id="line" role="status" data-open="${t.open}" data-done="${t.done}">${t.open}</p><button class="go" id="number" data-on="${t.on}" data-off="${t.off}">${t.on}</button></div></section>
<section class="band dark two" data-route="list">
  <div><h2>${t.lH}</h2><p class="say">${t.lP}</p><p class="note">${t.lN}</p><div style="width:100%"><label for="text">${t.tryL}</label><textarea id="text" rows="5" spellcheck="false">${t.sample}</textarea></div></div>
  <div><p id="total" role="status" data-many="${t.many}" data-one="${t.one}" data-none="${t.none}"></p><ol class="list" id="list" tabindex="0" aria-labelledby="total"></ol></div>
</section>
<section class="band two" data-route="open"><div><h2>${t.oH}</h2></div><div><p class="say">${t.oP}</p><p class="note" style="margin-top:20px">${t.oN}</p></div></section>
<section class="band dark two" data-route="extensions"><div><h2>${t.sH}</h2></div><div><p class="say">${t.sP}</p><p class="note" style="margin-top:20px">${t.sN}</p></div></section>
<section class="band" id="film" data-route="film"><h2>${t.fH}</h2><div class="film"><video data-sonido controls muted playsinline preload="none" poster="${up}film-en.jpg" src="${up}film-en.mp4" aria-label="${t.fA}">${film ? Object.entries(TRACKS).map(([k, n]) => `<track kind="subtitles" srclang="${k}" label="${n}" src="${up}film-en.${k}.vtt">`).join('') : ''}</video></div></section>
<section class="band dark" data-route="requests"><div class="two"><div><h2>${t.aH}</h2></div><div><p class="say">${t.aP}</p></div></div><div class="asked">
  <figure><blockquote cite="${ISSUES}3">${t.q1}</blockquote><figcaption><a href="${ISSUES}3">${t.q1by}</a></figcaption><p>${t.a1}</p><figcaption>${t.a1n}</figcaption></figure>
  <figure><blockquote cite="${ISSUES}44">${t.q2}</blockquote><figcaption><a href="${ISSUES}44">${t.q2by}</a></figcaption><p>${t.a2}</p></figure></div></section>
<section class="band two" data-route="limits"><div><h2>${t.nH}</h2></div><ul class="plain">${t.limits.map(x => `<li>${x}</li>`).join('')}</ul></section>
<section class="band dark two" id="install" data-route="install"><div><h2>${t.iH}</h2><div class="actions"><a class="go" href="${ZIP}">${t.dl}</a><a href="${REPO}">${t.src}</a></div><p class="note">${t.free}</p></div><ol class="steps">${t.steps.map(x => `<li><span>${x}</span></li>`).join('')}</ol></section>
<section class="band end"><p class="say">${t.story}</p><img src="${up}icon.png" alt="" width="128" height="128"></section>
</main>
<footer><span>${t.by} <a href="https://eyver.top/">eyverode</a></span><a href="${REPO}/blob/main/LICENSE">MIT</a><a href="${up}darker-OFL.txt">${t.thanks}</a><a href="${REPO}/blob/main/README${l === 'es' ? '-ES' : ''}.md#${l === 'es' ? 'agradecimientos' : 'acknowledgements'}">${t.music}</a></footer>
<script src="${up}autoplay.js" data-acento="#c4d3d6" data-icono="#ffffff" data-fondo="#0b1012" defer></script>
<script type="module" src="${up}page.js"></script>
</body>
</html>
`;

mkdirSync(at('docs/es/'), { recursive: true });
writeFileSync(at('docs/index.html'), page('en', T.en, ''));
writeFileSync(at('docs/es/index.html'), page('es', T.es, '../'));
writeFileSync(at('docs/.nojekyll'), '');
for (const r of ROUTES) for (const dir of ['', 'es/']) writeFileSync(at(`docs/${dir}${r}.html`), `<!doctype html>
<html lang="${dir ? 'es' : 'en'}">
<meta charset="utf-8">
<title>Messier</title>
<link rel="canonical" href="${SITE}${dir}">
<meta property="og:title" content="Messier"><meta property="og:image" content="${SITE}og.jpg">
<script>try { sessionStorage.messierRoute = '${r}' } catch {} location.replace('./')</script>
<noscript><meta http-equiv="refresh" content="0;url=./"></noscript>
</html>
`);
for (const f of ['page.js', 'cassiopeia.js', 'heaven.js', 'autoplay.js', 'style.css']) copyFileSync(at('site/' + f), at('docs/' + f));
for (const f of ['ui/sound.js', 'ui/darker.woff2', 'ui/darker-OFL.txt', 'lib/links.js', 'icons/128.png']) copyFileSync(at('extension/' + f), at('docs/' + (f === 'icons/128.png' ? 'icon.png' : f.split('/')[1])));
