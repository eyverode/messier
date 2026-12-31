<div align="center">
  <img src=".github/logo.svg" alt="Messier" width="96">
  <h1>Messier</h1>
  <p><strong>Note-le et continue à chercher.</strong></p>
  <p>Une extension Chrome qui note les liens de tous tes onglets, en ouvre beaucoup à la fois et enregistre des extensions en ZIP ou CRX. Sans compte ni statistiques.</p>

  <p>
    <a href="https://github.com/eyverode/messier/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/messier?style=flat-square&color=0b1012" alt="Dernière version"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Chrome, Edge, Brave">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/messier?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/messier/">Site</a> ·
    <a href="https://github.com/eyverode/messier/releases/latest/download/messier.zip">Télécharger</a> ·
    <a href="#démo">Voir le film</a> ·
    <a href="#fonctions">Fonctions</a> ·
    <a href="#installation">Installation</a> ·
    <a href="https://github.com/eyverode/messier/issues">Tickets</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · français · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Messier : Note-le et continue à chercher. Une comète traverse le ciel et chaque étoile qu’elle croise reçoit son numéro" width="100%">
</p>

## Pourquoi Messier

Charles Messier numérotait tout ce qui, dans le ciel, n'était pas la comète qu'il cherchait, pour ne pas s'y tromper deux fois. Tes onglets méritent la même liste. Messier fait en un seul endroit ce qui demandait trois extensions : copier les liens de tes onglets, ouvrir une liste de liens et regarder dans une extension.

| | Messier | Open Multiple URLs | Copy All URLs (Free) | CRX Extractor/Downloader |
| --- | --- | --- | --- | --- |
| Copier les liens des onglets | **Cette fenêtre ou toutes** | Non | Cette fenêtre | Non |
| Copier en Markdown, avec les titres | **Oui** | Non | Non | Non |
| Ouvrir beaucoup de liens à la fois | **Oui** | Oui | Non | Non |
| Charger un onglet seulement quand on le regarde | **Oui** | Oui | Non | Non |
| Enregistrer une extension en ZIP ou CRX | **Oui** | Non | Non | Oui |
| Convertir un fichier `.crx` en ZIP | **Oui** | Non | Non | Oui |
| Choisir un groupe d'onglets existant | Non | **Oui** | Non | Non |
| Version Firefox | Non | **Oui** | Non | **Oui** |
| S'installe et se met à jour depuis une boutique | Non | **Oui** | **Oui** | **Oui** |

<sub>Vérifié le 28 décembre 2026 dans le code des versions 1.7.5, 2.0 et 1.5.9 pour Chrome. Si tu utilises Firefox ou n'as besoin que d'une de ces tâches, les originales la font bien.</sub>

## Sommaire

- [Pourquoi Messier](#pourquoi-messier)
- [Fonctions](#fonctions)
- [Démo](#démo)
- [Captures](#captures)
- [Installation](#installation)
- [Utilisation](#utilisation)
- [Compiler](#compiler)
- [Notes](#notes)
- [Contribuer](#contribuer)
- [Licence](#licence)
- [Remerciements](#remerciements)
- [Star History](#star-history)

## Fonctions

**Copier**
- Copie en un clic les liens de cette fenêtre ou de toutes
- Un lien par ligne, ou une liste Markdown avec le titre de chaque page
- La même adresse ne compte qu'une fois, si tu veux

**Ouvrir**
- Colle n'importe quel texte et ouvre tous ses liens
- Chaque page attend que tu regardes son onglet. Activé par défaut
- Sans doublons, à l'envers, mélangés ou tous dans un groupe d'onglets. Les lignes sans lien peuvent devenir des recherches
- Sélectionne du texte dans une page, fais un clic droit et ouvre ses liens
- Le bouton dit combien d'onglets il va ouvrir et, au-delà de 30, te demande d'appuyer encore

**Enregistrer**
- Enregistre tes extensions, une ou plusieurs à la fois, dans la version actuelle de la boutique
- Enregistre celle que tu n'as pas avec sa page en boutique, un lien ou un ID
- Les extensions d'Edge Add-ons sont enregistrées en CRX
- Convertit en ZIP un `.crx` que tu as déjà, sur ton ordinateur

## Démo

https://github.com/user-attachments/assets/53587629-9600-4963-888e-638acba7b00c

<sub>24 secondes, en anglais. La vidéo démarre sans le son : activez-le. Avec des sous-titres en neuf langues sur [le site](https://eyver.top/p/messier/).</sub>

## Captures

<table>
  <tr>
    <td colspan="2"><img src=".github/copy-en.webp" alt="Copie en un clic les liens de cette fenêtre ou de toutes" width="100%"><br>Copie en un clic les liens de cette fenêtre ou de toutes</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/open-en.webp" alt="Colle n'importe quel texte et ouvre tous ses liens" width="100%"><br>Colle n'importe quel texte et ouvre tous ses liens</td>
    <td width="50%" valign="top"><img src=".github/save-en.webp" alt="Enregistre celle que tu n'as pas avec sa page en boutique, un lien ou un ID" width="100%"><br>Enregistre celle que tu n'as pas avec sa page en boutique, un lien ou un ID</td>
  </tr>
</table>

## Installation

1. Télécharge [**messier.zip**](https://github.com/eyverode/messier/releases/latest/download/messier.zip), toujours la dernière version, et décompresse-le dans un dossier que tu garderas.
2. Ouvre `chrome://extensions` (`edge://extensions` dans Edge) et active le **Mode développeur**.
3. Clique sur **Charger l'extension non empaquetée** et choisis ce dossier.
4. Appuie sur `Alt+M` ou clique sur l'icône.

Il faut la version 127 ou plus récente. Pour mettre à jour, remplace les fichiers par ceux du nouveau ZIP et recharge dans `chrome://extensions`. Pour vérifier un téléchargement, compare-le au `SHA256SUMS.txt` de la même version.

## Utilisation

| Pour… | Fais ceci |
| --- | --- |
| Copie en un clic les liens de cette fenêtre ou de toutes | `Alt+M` → **Copy** → **Copy links** |
| Colle n'importe quel texte et ouvre tous ses liens | `Alt+M` → **Open** → **Open links** |
| Sélectionne du texte dans une page, fais un clic droit et ouvre ses liens | **Open the links in the selection** |
| Enregistre tes extensions, une ou plusieurs à la fois, dans la version actuelle de la boutique | `Alt+M` → **Save** → **ZIP** / **CRX** |
| Convertit en ZIP un `.crx` que tu as déjà, sur ton ordinateur | **Save** → **Turn a .crx file into a ZIP** |
| Changer le raccourci | `chrome://extensions/shortcuts` |

## Compiler

Rien à compiler : charge le dossier `extension` avec **Charger l'extension non empaquetée**. Les tests n'ont besoin que de Node.js. Le site s'écrit dans `site/` et `node site/build.mjs` le place dans `docs/`.

```sh
git clone https://github.com/eyverode/messier.git
cd messier
node --test test/*.test.mjs
```

| Autorisation | Pour quoi faire |
| --- | --- |
| `tabs`, `tabGroups` | Lire l'adresse et le titre de tes onglets, en ouvrir et nommer leur groupe |
| `search` | Rechercher les lignes qui ne sont pas des liens |
| `storage` | Retenir tes options et le texte collé, sur ton ordinateur |
| `management` | Lister tes extensions pour que tu puisses les enregistrer. Messier ne les désactive, ne les modifie et ne les supprime jamais |
| `activeTab`, `scripting` | Afficher Messier sur la page en cours, seulement quand tu cliques |
| `downloads`, `contextMenus` | Enregistrer le ZIP ou le CRX, et le menu du clic droit |
| `clients2.google.com`, `clients2.googleusercontent.com` | Demander l'extension à la boutique de Google |

## Notes

- **Réseau :** ni serveur ni statistiques. Il ne contacte la boutique de Google ou de Microsoft que lorsque tu enregistres une extension. Les pages ouvertes se chargent comme d'habitude.
- **Pas de pause entre les onglets :** si un site te bloque pour trop de pages, laisse **Load when seen** activé.
- **Les pages de Chrome :** aucune extension ne peut y entrer, ni dans un nouvel onglet, ni dans la boutique. Messier s'ouvre alors dans la fenêtre normale de Chrome.
- **Les extensions des autres** gardent leur licence. Enregistrer une copie ne t'autorise pas à la publier, et Messier ne peut pas enregistrer ce que la boutique refuse de donner.
- **Pas de mise à jour automatique :** Messier n'est pas sur le Chrome Web Store. Il parle anglais et espagnol.

## Contribuer

Bugs, idées et corrections sont les bienvenus : lis [CONTRIBUTING.md](CONTRIBUTING.md). Les failles se signalent en privé, comme l'explique [SECURITY.md](SECURITY.md).

## Licence

[MIT](LICENSE) © eyverode

## Remerciements

- Inspirée par [Open Multiple URLs](https://github.com/htrinter/Open-Multiple-URLs), Copy All URLs (Free) et [CRX Extractor/Downloader](https://chromewebstore.google.com/detail/crx-extractordownloader/ajkhmmldknmfjnmeedkbkkojgobmljda). Le code a été écrit de zéro et ne contient rien d'elles.
- Police : [Darker Grotesque](https://github.com/bettergui/DarkerGrotesque), [OFL](extension/ui/darker-OFL.txt). La barre de verre du site est adaptée de liquid-glass, de tombanaszek1-sketch, [MIT](docs/liquid-glass-LICENSE.txt).
- Musique du film : « Galactic Rap » de [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), raccourcie et mixée avec voix et effets. Narration réalisée avec ElevenLabs.

## Star History

<a href="https://www.star-history.com/?repos=eyverode%2Fmessier&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/messier&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/messier&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/messier&type=date&legend=bottom-right" />
 </picture>
</a>
