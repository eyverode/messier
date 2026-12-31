<div align="center">
  <img src=".github/logo.svg" alt="Messier" width="96">
  <h1>Messier</h1>
  <p><strong>Schreib es auf und such weiter.</strong></p>
  <p>Eine Chrome-Erweiterung, die die Links aller Tabs aufschreibt, viele auf einmal öffnet und Erweiterungen als ZIP oder CRX speichert. Ohne Konto und ohne Analyse.</p>

  <p>
    <a href="https://github.com/eyverode/messier/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/messier?style=flat-square&color=0b1012" alt="Neueste Version"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Chrome, Edge, Brave">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/messier?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/messier/">Website</a> ·
    <a href="https://github.com/eyverode/messier/releases/latest/download/messier.zip">Herunterladen</a> ·
    <a href="#demo">Film ansehen</a> ·
    <a href="#funktionen">Funktionen</a> ·
    <a href="#installation">Installation</a> ·
    <a href="https://github.com/eyverode/messier/issues">Issues</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · Deutsch · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Messier: Schreib es auf und such weiter. Ein Komet zieht über den Himmel, und jeder Stern, an dem er vorbeikommt, bekommt seine Nummer" width="100%">
</p>

## Warum Messier

Charles Messier nummerierte am Himmel alles, was nicht der gesuchte Komet war, um sich nicht zweimal täuschen zu lassen. Deine Tabs verdienen dieselbe Liste. Messier erledigt an einem Ort, wofür es sonst drei Erweiterungen brauchte: die Links deiner Tabs kopieren, eine Liste davon öffnen und in eine Erweiterung hineinsehen.

| | Messier | Open Multiple URLs | Copy All URLs (Free) | CRX Extractor/Downloader |
| --- | --- | --- | --- | --- |
| Links der Tabs kopieren | **Dieses Fenster oder alle** | Nein | Dieses Fenster | Nein |
| Als Markdown kopieren, mit Titeln | **Ja** | Nein | Nein | Nein |
| Viele Links auf einmal öffnen | **Ja** | Ja | Nein | Nein |
| Tab erst laden, wenn du ihn ansiehst | **Ja** | Ja | Nein | Nein |
| Erweiterung als ZIP oder CRX speichern | **Ja** | Nein | Nein | Ja |
| Eine `.crx`-Datei in ein ZIP umwandeln | **Ja** | Nein | Nein | Ja |
| Vorhandene Tabgruppe auswählen | Nein | **Ja** | Nein | Nein |
| Version für Firefox | Nein | **Ja** | Nein | **Ja** |
| Installation und Updates über einen Store | Nein | **Ja** | **Ja** | **Ja** |

<sub>Geprüft am 28. Dezember 2026 im Code der Versionen 1.7.5, 2.0 und 1.5.9 für Chrome. Wenn du Firefox nutzt oder nur eine der Aufgaben brauchst, sind die Originale eine gute Wahl.</sub>

## Inhalt

- [Warum Messier](#warum-messier)
- [Funktionen](#funktionen)
- [Demo](#demo)
- [Screenshots](#screenshots)
- [Installation](#installation)
- [Bedienung](#bedienung)
- [Aus dem Quellcode](#aus-dem-quellcode)
- [Hinweise](#hinweise)
- [Mitmachen](#mitmachen)
- [Lizenz](#lizenz)
- [Danksagung](#danksagung)
- [Star History](#star-history)

## Funktionen

**Kopieren**
- Kopiert mit einem Klick die Links dieses Fensters oder aller Fenster
- Ein Link pro Zeile oder eine Markdown-Liste mit dem Titel jeder Seite
- Dieselbe Adresse zählt auf Wunsch nur einmal

**Öffnen**
- Füge beliebigen Text ein und öffne jeden Link darin
- Jede Seite wartet, bis du ihren Tab ansiehst. Standardmäßig an
- Ohne Doppelte, umgekehrt, gemischt oder alle in einer Tabgruppe. Zeilen ohne Link können als Suche geöffnet werden
- Text auf einer Seite markieren, rechtsklicken und seine Links öffnen
- Der Knopf sagt, wie viele Tabs er öffnet, und fragt ab 30 noch einmal nach

**Speichern**
- Speichert deine Erweiterungen, eine oder mehrere, in der Version, die der Store heute hat
- Speichert eine, die du nicht hast, über ihre Store-Seite, einen Link oder eine ID
- Erweiterungen aus den Edge Add-ons werden als CRX gespeichert
- Wandelt eine vorhandene `.crx` auf deinem Computer in ein ZIP um

## Demo

https://github.com/user-attachments/assets/53587629-9600-4963-888e-638acba7b00c

<sub>24 Sekunden, auf Englisch. Startet stumm: Ton einschalten. Mit Untertiteln in neun Sprachen auf [der Website](https://eyver.top/p/messier/).</sub>

## Screenshots

<table>
  <tr>
    <td colspan="2"><img src=".github/copy-en.webp" alt="Kopiert mit einem Klick die Links dieses Fensters oder aller Fenster" width="100%"><br>Kopiert mit einem Klick die Links dieses Fensters oder aller Fenster</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/open-en.webp" alt="Füge beliebigen Text ein und öffne jeden Link darin" width="100%"><br>Füge beliebigen Text ein und öffne jeden Link darin</td>
    <td width="50%" valign="top"><img src=".github/save-en.webp" alt="Speichert eine, die du nicht hast, über ihre Store-Seite, einen Link oder eine ID" width="100%"><br>Speichert eine, die du nicht hast, über ihre Store-Seite, einen Link oder eine ID</td>
  </tr>
</table>

## Installation

1. Lade [**messier.zip**](https://github.com/eyverode/messier/releases/latest/download/messier.zip) herunter, immer die neueste Version, und entpacke es in einen Ordner, den du behältst.
2. Öffne `chrome://extensions` (`edge://extensions` in Edge) und schalte den **Entwicklermodus** ein.
3. Klicke auf **Entpackte Erweiterung laden** und wähle den Ordner.
4. Drücke `Alt+M` oder klicke auf das Symbol.

Benötigt Version 127 oder neuer. Zum Aktualisieren ersetzt du die Dateien durch die aus dem neuen ZIP und klickst in `chrome://extensions` auf Neu laden. Einen Download prüfst du mit `SHA256SUMS.txt` aus demselben Release.

## Bedienung

| Um … | Mach das |
| --- | --- |
| Kopiert mit einem Klick die Links dieses Fensters oder aller Fenster | `Alt+M` → **Copy** → **Copy links** |
| Füge beliebigen Text ein und öffne jeden Link darin | `Alt+M` → **Open** → **Open links** |
| Text auf einer Seite markieren, rechtsklicken und seine Links öffnen | **Open the links in the selection** |
| Speichert deine Erweiterungen, eine oder mehrere, in der Version, die der Store heute hat | `Alt+M` → **Save** → **ZIP** / **CRX** |
| Wandelt eine vorhandene `.crx` auf deinem Computer in ein ZIP um | **Save** → **Turn a .crx file into a ZIP** |
| Tastenkürzel ändern | `chrome://extensions/shortcuts` |

## Aus dem Quellcode

Es gibt nichts zu bauen: Lade den Ordner `extension` mit **Entpackte Erweiterung laden**. Die Tests brauchen nur Node.js. Die Website liegt in `site/`, und `node site/build.mjs` schreibt sie nach `docs/`.

```sh
git clone https://github.com/eyverode/messier.git
cd messier
node --test test/*.test.mjs
```

| Berechtigung | Wofür |
| --- | --- |
| `tabs`, `tabGroups` | Adresse und Titel deiner Tabs lesen, neue öffnen und ihre Gruppe benennen |
| `search` | Zeilen suchen, die keine Links sind |
| `storage` | Deine Optionen und den eingefügten Text auf deinem Computer merken |
| `management` | Deine Erweiterungen auflisten, damit du sie speichern kannst. Messier schaltet sie nie aus, ändert oder entfernt sie nie |
| `activeTab`, `scripting` | Messier über der aktuellen Seite zeigen, nur wenn du klickst |
| `downloads`, `contextMenus` | ZIP oder CRX speichern und das Rechtsklickmenü |
| `clients2.google.com`, `clients2.googleusercontent.com` | Die Erweiterung aus Googles Store holen |

## Hinweise

- **Netzwerk:** kein Server und keine Analyse. Es kontaktiert nur Googles oder Microsofts Store, wenn du eine Erweiterung speicherst. Geöffnete Seiten laden wie gewohnt.
- **Keine Pause zwischen Tabs:** Sperrt dich eine Website wegen zu vieler Seiten, lass **Load when seen** eingeschaltet.
- **Chromes eigene Seiten:** Dort, in neuen Tabs und im Store darf keine Erweiterung hinein. Messier öffnet sich dann im normalen Chrome-Popup.
- **Fremde Erweiterungen** behalten ihre Lizenz. Eine gespeicherte Kopie darfst du nicht einfach veröffentlichen, und was ein Store nicht herausgibt, kann Messier nicht speichern.
- **Keine automatischen Updates:** Messier ist nicht im Chrome Web Store. Es spricht Englisch und Spanisch.

## Mitmachen

Fehlerberichte, Ideen und Korrekturen sind willkommen: Lies [CONTRIBUTING.md](CONTRIBUTING.md). Sicherheitslücken meldest du vertraulich, wie [SECURITY.md](SECURITY.md) erklärt.

## Lizenz

[MIT](LICENSE) © eyverode

## Danksagung

- Angeregt von [Open Multiple URLs](https://github.com/htrinter/Open-Multiple-URLs), Copy All URLs (Free) und [CRX Extractor/Downloader](https://chromewebstore.google.com/detail/crx-extractordownloader/ajkhmmldknmfjnmeedkbkkojgobmljda). Der Code ist von Grund auf neu und enthält nichts von ihnen.
- Schrift: [Darker Grotesque](https://github.com/bettergui/DarkerGrotesque), [OFL](extension/ui/darker-OFL.txt). Die Glasleiste der Website ist aus liquid-glass von tombanaszek1-sketch abgeleitet, [MIT](docs/liquid-glass-LICENSE.txt).
- Filmmusik: „Galactic Rap“ von [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), gekürzt und mit Stimme und Effekten gemischt. Sprecherstimme mit ElevenLabs erzeugt.

## Star History

<a href="https://www.star-history.com/?repos=eyverode%2Fmessier&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/messier&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/messier&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/messier&type=date&legend=bottom-right" />
 </picture>
</a>
