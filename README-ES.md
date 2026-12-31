<div align="center">
  <img src=".github/logo.svg" alt="Messier" width="96">
  <h1>Messier</h1>
  <p><strong>Apúntalo y sigue buscando.</strong></p>
  <p>Una extensión de Chrome que apunta los enlaces de todas tus pestañas, abre muchos a la vez y guarda extensiones en ZIP o CRX. Sin cuenta y sin analítica.</p>

  <p>
    <a href="https://github.com/eyverode/messier/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/messier?style=flat-square&color=0b1012" alt="Última versión"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Chrome, Edge, Brave">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/messier?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/messier/">Web</a> ·
    <a href="https://github.com/eyverode/messier/releases/latest/download/messier.zip">Descargar</a> ·
    <a href="#demo">Ver la película</a> ·
    <a href="#funciones">Funciones</a> ·
    <a href="#instalación">Instalación</a> ·
    <a href="https://github.com/eyverode/messier/issues">Incidencias</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · Español · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Messier: Apúntalo y sigue buscando. Un cometa cruza el cielo y cada estrella por la que pasa recibe su número" width="100%">
</p>

## Por qué Messier

Charles Messier numeraba todo lo que había en el cielo y no era el cometa que buscaba, para no confundirse dos veces. Tus pestañas merecen la misma lista. Messier hace en un solo sitio lo que antes pedía tres extensiones: copiar los enlaces de tus pestañas, abrir una lista de enlaces y mirar una extensión por dentro.

| | Messier | Open Multiple URLs | Copy All URLs (Free) | CRX Extractor/Downloader |
| --- | --- | --- | --- | --- |
| Copiar los enlaces de tus pestañas | **Esta ventana o todas** | No | Esta ventana | No |
| Copiar en Markdown, con títulos | **Sí** | No | No | No |
| Abrir muchos enlaces a la vez | **Sí** | Sí | No | No |
| Cargar una pestaña solo al mirarla | **Sí** | Sí | No | No |
| Guardar una extensión en ZIP o CRX | **Sí** | No | No | Sí |
| Convertir un archivo `.crx` en ZIP | **Sí** | No | No | Sí |
| Elegir un grupo de pestañas que ya existe | No | **Sí** | No | No |
| Versión para Firefox | No | **Sí** | No | **Sí** |
| Se instala y actualiza desde una tienda | No | **Sí** | **Sí** | **Sí** |

<sub>Comprobado el 28 de diciembre de 2026 en el código de las versiones 1.7.5, 2.0 y 1.5.9 para Chrome. Si usas Firefox o solo necesitas una de las tareas, las originales la hacen bien.</sub>

## Índice

- [Por qué Messier](#por-qué-messier)
- [Funciones](#funciones)
- [Demo](#demo)
- [Capturas](#capturas)
- [Instalación](#instalación)
- [Uso](#uso)
- [Compilar](#compilar)
- [Notas](#notas)
- [Colaborar](#colaborar)
- [Licencia](#licencia)
- [Agradecimientos](#agradecimientos)
- [Star History](#star-history)

## Funciones

**Copiar**
- Copia los enlaces de esta ventana, o de todas, con un clic
- Un enlace por línea, o una lista en Markdown con el título de cada página
- La misma dirección cuenta una sola vez, si quieres

**Abrir**
- Pega cualquier texto y abre todos los enlaces que lleve
- Cada página espera a que mires su pestaña. Activado por defecto
- Sin repetidos, al revés, mezclados o todos en un grupo de pestañas. Las líneas sin enlace pueden abrirse como búsqueda
- Selecciona texto en una página, haz clic derecho y abre sus enlaces
- El botón dice cuántas pestañas va a abrir y, con más de 30, te pide que pulses otra vez

**Guardar**
- Guarda las extensiones que tienes, una o varias a la vez, en la versión que hoy tiene la tienda
- Guarda una que no tienes con su página en la tienda, un enlace o un ID
- Las extensiones de la tienda de Edge se guardan en CRX
- Convierte en ZIP un `.crx` que ya tengas, en tu computador

## Demo

https://github.com/user-attachments/assets/53587629-9600-4963-888e-638acba7b00c

<sub>24 segundos, en inglés. Empieza sin sonido: actívalo. Con subtítulos en nueve idiomas, en [la web](https://eyver.top/p/messier/).</sub>

## Capturas

<table>
  <tr>
    <td colspan="2"><img src=".github/copy-en.webp" alt="Copia los enlaces de esta ventana, o de todas, con un clic" width="100%"><br>Copia los enlaces de esta ventana, o de todas, con un clic</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/open-en.webp" alt="Pega cualquier texto y abre todos los enlaces que lleve" width="100%"><br>Pega cualquier texto y abre todos los enlaces que lleve</td>
    <td width="50%" valign="top"><img src=".github/save-en.webp" alt="Guarda una que no tienes con su página en la tienda, un enlace o un ID" width="100%"><br>Guarda una que no tienes con su página en la tienda, un enlace o un ID</td>
  </tr>
</table>

## Instalación

1. Descarga [**messier.zip**](https://github.com/eyverode/messier/releases/latest/download/messier.zip), siempre la última versión, y descomprímelo en una carpeta que vayas a conservar.
2. Abre `chrome://extensions` (`edge://extensions` en Edge) y activa el **Modo de desarrollador**.
3. Pulsa **Cargar descomprimida** y elige esa carpeta.
4. Pulsa `Alt+M` o haz clic en el icono.

Necesita la versión 127 o posterior. Para actualizar, cambia los archivos por los del ZIP nuevo y pulsa recargar en `chrome://extensions`. Para comprobar una descarga, compárala con el `SHA256SUMS.txt` de la misma Release.

## Uso

| Para… | Haz esto |
| --- | --- |
| Copia los enlaces de esta ventana, o de todas, con un clic | `Alt+M` → **Copy** → **Copy links** |
| Pega cualquier texto y abre todos los enlaces que lleve | `Alt+M` → **Open** → **Open links** |
| Selecciona texto en una página, haz clic derecho y abre sus enlaces | **Open the links in the selection** |
| Guarda las extensiones que tienes, una o varias a la vez, en la versión que hoy tiene la tienda | `Alt+M` → **Save** → **ZIP** / **CRX** |
| Convierte en ZIP un `.crx` que ya tengas, en tu computador | **Save** → **Turn a .crx file into a ZIP** |
| Cambiar el atajo | `chrome://extensions/shortcuts` |

## Compilar

No hay nada que compilar: carga la carpeta `extension` con **Cargar descomprimida**. Las pruebas solo necesitan Node.js. La web se escribe en `site/` y `node site/build.mjs` la deja en `docs/`.

```sh
git clone https://github.com/eyverode/messier.git
cd messier
node --test test/*.test.mjs
```

| Permiso | Para qué |
| --- | --- |
| `tabs`, `tabGroups` | Leer la dirección y el título de tus pestañas, abrir otras y nombrar su grupo |
| `search` | Buscar las líneas que no son enlaces |
| `storage` | Recordar tus opciones y el texto que pegaste, en tu computador |
| `management` | Enseñar tus extensiones para que puedas guardarlas. Messier nunca las apaga, cambia ni elimina |
| `activeTab`, `scripting` | Mostrar Messier sobre la página en la que estás, solo cuando haces clic |
| `downloads`, `contextMenus` | Guardar el ZIP o el CRX, y el menú del clic derecho |
| `clients2.google.com`, `clients2.googleusercontent.com` | Pedir la extensión a la tienda de Google |

## Notas

- **Red:** sin servidor ni analítica. Solo contacta con la tienda de Google o de Microsoft cuando guardas una extensión. Las páginas que abres cargan como siempre.
- **Sin espera entre pestañas:** si una web te bloquea por abrir muchas páginas, deja activado **Cargar al mirar**.
- **Las páginas de Chrome:** ninguna extensión puede entrar en ellas, en una pestaña nueva ni en la tienda. Ahí Messier se abre en la ventana normal de Chrome.
- **Las extensiones de otros** conservan su licencia. Guardar una copia no te permite publicarla, y Messier no puede guardar lo que la tienda se niega a dar.
- **Sin actualizaciones automáticas:** Messier no está en la Chrome Web Store. Habla español e inglés.

## Colaborar

Los fallos, las ideas y los arreglos son bienvenidos: lee [CONTRIBUTING.md](CONTRIBUTING.md). Las vulnerabilidades van en privado, como explica [SECURITY.md](SECURITY.md).

## Licencia

[MIT](LICENSE) © eyverode

## Agradecimientos

- Inspirada en [Open Multiple URLs](https://github.com/htrinter/Open-Multiple-URLs), Copy All URLs (Free) y [CRX Extractor/Downloader](https://chromewebstore.google.com/detail/crx-extractordownloader/ajkhmmldknmfjnmeedkbkkojgobmljda). El código se escribió desde cero y no incluye nada de ellas.
- Letra: [Darker Grotesque](https://github.com/bettergui/DarkerGrotesque), [OFL](extension/ui/darker-OFL.txt). La barra de vidrio de la web está adaptada de liquid-glass, de tombanaszek1-sketch, [MIT](docs/liquid-glass-LICENSE.txt).
- Música de la película: «Galactic Rap», de [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), recortada y mezclada con voz y efectos. Narración hecha con ElevenLabs.

## Star History

<a href="https://www.star-history.com/?repos=eyverode%2Fmessier&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/messier&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/messier&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/messier&type=date&legend=bottom-right" />
 </picture>
</a>
