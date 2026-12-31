<div align="center">
  <img src=".github/logo.svg" alt="Messier" width="96">
  <h1>Messier</h1>
  <p><strong>Write it down and keep looking.</strong></p>
  <p>A Chrome extension that writes down the links of all your tabs, opens many at once and saves extensions as ZIP or CRX. No account and no analytics.</p>

  <p>
    <a href="https://github.com/eyverode/messier/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/messier?style=flat-square&color=0b1012" alt="Latest release"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Chrome, Edge, Brave">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/messier?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/messier/">Website</a> ·
    <a href="https://github.com/eyverode/messier/releases/latest/download/messier.zip">Download</a> ·
    <a href="#demo">Watch the film</a> ·
    <a href="#features">Features</a> ·
    <a href="#installation">Installation</a> ·
    <a href="https://github.com/eyverode/messier/issues">Issues</a>
  </p>

  <p><sub>English · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Messier: Write it down and keep looking. A comet crosses the sky and every star it passes gets its number" width="100%">
</p>

## Why Messier

Charles Messier numbered everything in the sky that was not the comet he was after, so as not to be fooled twice. Your tabs deserve the same list. Messier does in one place what used to take three extensions: copy the links of your tabs, open a list of them and look inside an extension.

| | Messier | Open Multiple URLs | Copy All URLs (Free) | CRX Extractor/Downloader |
| --- | --- | --- | --- | --- |
| Copy the links of your tabs | **This window or all of them** | No | This window | No |
| Copy as Markdown, with titles | **Yes** | No | No | No |
| Open many links at once | **Yes** | Yes | No | No |
| Load a tab only when you look at it | **Yes** | Yes | No | No |
| Save an extension as ZIP or CRX | **Yes** | No | No | Yes |
| Turn a `.crx` file into a ZIP | **Yes** | No | No | Yes |
| Choose an existing tab group | No | **Yes** | No | No |
| Firefox version | No | **Yes** | No | **Yes** |
| Installs and updates from a store | No | **Yes** | **Yes** | **Yes** |

<sub>Checked on 28 December 2026 in the code of versions 1.7.5, 2.0 and 1.5.9 for Chrome. If you use Firefox or only need one of the jobs, the originals do it well.</sub>

## Table of contents

- [Why Messier](#why-messier)
- [Features](#features)
- [Demo](#demo)
- [Screenshots](#screenshots)
- [Installation](#installation)
- [Usage](#usage)
- [Building from source](#building-from-source)
- [Notes](#notes)
- [Contributing](#contributing)
- [License](#license)
- [Acknowledgements](#acknowledgements)
- [Star History](#star-history)

## Features

**Copy**
- Copy the links of this window, or of all your windows, in one click
- One link per line, or a Markdown list with the title of each page
- The same address counts once, if you want

**Open**
- Paste any text and open every link in it
- Each page waits until you look at its tab. On by default
- No repeats, reverse, shuffle, or all in one tab group. Lines without a link can open as a search
- Select text on a page, right-click and open its links
- The button says how many tabs it will open, and above 30 it asks you to press again

**Save**
- Save the extensions you have, one or several at once, in the version the store has today
- Save one you don’t have from its store page, a link or an ID
- Extensions from Edge Add-ons are saved as CRX
- Turn a `.crx` you already have into a ZIP, on your computer

## Demo

https://github.com/user-attachments/assets/53587629-9600-4963-888e-638acba7b00c

<sub>24 seconds. It starts muted: turn the sound on. With subtitles in nine languages, on [the website](https://eyver.top/p/messier/).</sub>

## Screenshots

<table>
  <tr>
    <td colspan="2"><img src=".github/copy-en.webp" alt="Copy the links of this window, or of all your windows, in one click" width="100%"><br>Copy the links of this window, or of all your windows, in one click</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/open-en.webp" alt="Paste any text and open every link in it" width="100%"><br>Paste any text and open every link in it</td>
    <td width="50%" valign="top"><img src=".github/save-en.webp" alt="Save one you don’t have from its store page, a link or an ID" width="100%"><br>Save one you don’t have from its store page, a link or an ID</td>
  </tr>
</table>

## Installation

1. Download [**messier.zip**](https://github.com/eyverode/messier/releases/latest/download/messier.zip), always the latest version, and unzip it in a folder you will keep.
2. Open `chrome://extensions` (`edge://extensions` in Edge) and turn on **Developer mode**.
3. Press **Load unpacked** and pick the unzipped folder.
4. Press `Alt+M` or click the icon.

It needs version 127 or later. To update, replace the files with those of the new ZIP and press reload in `chrome://extensions`. To check a download, compare it with `SHA256SUMS.txt` from the same release.

## Usage

| To… | Do this |
| --- | --- |
| Copy the links of this window, or of all your windows, in one click | `Alt+M` → **Copy** → **Copy links** |
| Paste any text and open every link in it | `Alt+M` → **Open** → **Open links** |
| Select text on a page, right-click and open its links | **Open the links in the selection** |
| Save the extensions you have, one or several at once, in the version the store has today | `Alt+M` → **Save** → **ZIP** / **CRX** |
| Turn a `.crx` you already have into a ZIP, on your computer | **Save** → **Turn a .crx file into a ZIP** |
| Change the shortcut | `chrome://extensions/shortcuts` |

## Building from source

There is nothing to build: load the `extension` folder with **Load unpacked**. The tests need Node.js and nothing else. The website is written in `site/`, and `node site/build.mjs` writes it to `docs/`.

```sh
git clone https://github.com/eyverode/messier.git
cd messier
node --test test/*.test.mjs
```

| Permission | What for |
| --- | --- |
| `tabs`, `tabGroups` | Read the address and title of your tabs, open new ones and name their group |
| `search` | Search the lines that are not links |
| `storage` | Remember your options and the text you pasted, on your computer |
| `management` | List your extensions so you can save them. Messier never turns them off, changes them or removes them |
| `activeTab`, `scripting` | Show Messier over the page you are on, only when you click it |
| `downloads`, `contextMenus` | Save the ZIP or CRX, and the right-click menu |
| `clients2.google.com`, `clients2.googleusercontent.com` | Get the extension from Google’s store |

## Notes

- **Network:** no server and no analytics. It only contacts Google’s or Microsoft’s store when you save an extension. The pages you open load as usual.
- **No delay between tabs:** if a site blocks you for opening many pages, keep **Load when seen** on.
- **Chrome’s own pages:** no extension can enter them, a new tab or the store. There Messier opens in Chrome’s normal popup.
- **Other people’s extensions** keep their license. Saving a copy does not let you publish it, and Messier cannot save what a store refuses to give.
- **No automatic updates:** Messier is not in the Chrome Web Store. It speaks English and Spanish.

## Contributing

Bug reports, ideas and fixes are welcome: read [CONTRIBUTING.md](CONTRIBUTING.md). Vulnerabilities go in private, as [SECURITY.md](SECURITY.md) explains.

## License

[MIT](LICENSE) © eyverode

## Acknowledgements

- Inspired by [Open Multiple URLs](https://github.com/htrinter/Open-Multiple-URLs), Copy All URLs (Free) and [CRX Extractor/Downloader](https://chromewebstore.google.com/detail/crx-extractordownloader/ajkhmmldknmfjnmeedkbkkojgobmljda). The code was written from scratch and includes none of theirs.
- Font: [Darker Grotesque](https://github.com/bettergui/DarkerGrotesque), [OFL](extension/ui/darker-OFL.txt). The glass bar of the website is adapted from liquid-glass, by tombanaszek1-sketch, [MIT](docs/liquid-glass-LICENSE.txt).
- Film music: “Galactic Rap” by [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), shortened and mixed with voice and sound effects. Narration made with ElevenLabs.

## Star History

<a href="https://www.star-history.com/?repos=eyverode%2Fmessier&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/messier&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/messier&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/messier&type=date&legend=bottom-right" />
 </picture>
</a>
