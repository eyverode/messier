<div align="center">
  <img src=".github/logo.svg" alt="Messier" width="96">
  <h1>Messier</h1>
  <p><strong>Anote e continue procurando.</strong></p>
  <p>Uma extensão do Chrome que anota os links de todas as suas abas, abre muitos de uma vez e salva extensões em ZIP ou CRX. Sem conta e sem análise de uso.</p>

  <p>
    <a href="https://github.com/eyverode/messier/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/messier?style=flat-square&color=0b1012" alt="Última versão"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Chrome, Edge, Brave">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/messier?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/messier/">Site</a> ·
    <a href="https://github.com/eyverode/messier/releases/latest/download/messier.zip">Baixar</a> ·
    <a href="#demonstração">Ver o filme</a> ·
    <a href="#recursos">Recursos</a> ·
    <a href="#instalação">Instalação</a> ·
    <a href="https://github.com/eyverode/messier/issues">Issues</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · Português · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Messier: Anote e continue procurando. Um cometa cruza o céu e cada estrela por onde ele passa recebe seu número" width="100%">
</p>

## Por que Messier

Charles Messier numerava tudo o que havia no céu e não era o cometa que procurava, para não se enganar duas vezes. Suas abas merecem a mesma lista. O Messier faz em um só lugar o que antes pedia três extensões: copiar os links das abas, abrir uma lista de links e olhar uma extensão por dentro.

| | Messier | Open Multiple URLs | Copy All URLs (Free) | CRX Extractor/Downloader |
| --- | --- | --- | --- | --- |
| Copiar os links das abas | **Esta janela ou todas** | Não | Esta janela | Não |
| Copiar em Markdown, com títulos | **Sim** | Não | Não | Não |
| Abrir muitos links de uma vez | **Sim** | Sim | Não | Não |
| Carregar a aba só quando você olha para ela | **Sim** | Sim | Não | Não |
| Salvar uma extensão em ZIP ou CRX | **Sim** | Não | Não | Sim |
| Converter um arquivo `.crx` em ZIP | **Sim** | Não | Não | Sim |
| Escolher um grupo de abas existente | Não | **Sim** | Não | Não |
| Versão para Firefox | Não | **Sim** | Não | **Sim** |
| Instala e atualiza por uma loja | Não | **Sim** | **Sim** | **Sim** |

<sub>Conferido em 28 de dezembro de 2026 no código das versões 1.7.5, 2.0 e 1.5.9 para Chrome. Se você usa Firefox ou só precisa de uma das tarefas, as originais a fazem bem.</sub>

## Índice

- [Por que Messier](#por-que-messier)
- [Recursos](#recursos)
- [Demonstração](#demonstração)
- [Capturas](#capturas)
- [Instalação](#instalação)
- [Uso](#uso)
- [Compilar](#compilar)
- [Notas](#notas)
- [Contribuir](#contribuir)
- [Licença](#licença)
- [Agradecimentos](#agradecimentos)
- [Star History](#star-history)

## Recursos

**Copiar**
- Copia os links desta janela, ou de todas, com um clique
- Um link por linha, ou uma lista em Markdown com o título de cada página
- O mesmo endereço conta uma vez só, se você quiser

**Abrir**
- Cole qualquer texto e abra todos os links dele
- Cada página espera você olhar para a aba. Ativado por padrão
- Sem repetidos, ao contrário, embaralhados ou todos em um grupo de abas. Linhas sem link podem virar busca
- Selecione um texto na página, clique com o botão direito e abra os links
- O botão diz quantas abas vai abrir e, acima de 30, pede outro clique

**Salvar**
- Salva as extensões que você tem, uma ou várias de uma vez, na versão atual da loja
- Salva uma que você não tem pela página da loja, um link ou um ID
- Extensões da loja do Edge são salvas em CRX
- Converte em ZIP um `.crx` que você já tem, no seu computador

## Demonstração

https://github.com/user-attachments/assets/53587629-9600-4963-888e-638acba7b00c

<sub>24 segundos, em inglês. Começa sem som: ative-o. Com legendas em nove idiomas, no [site](https://eyver.top/p/messier/).</sub>

## Capturas

<table>
  <tr>
    <td colspan="2"><img src=".github/copy-en.webp" alt="Copia os links desta janela, ou de todas, com um clique" width="100%"><br>Copia os links desta janela, ou de todas, com um clique</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/open-en.webp" alt="Cole qualquer texto e abra todos os links dele" width="100%"><br>Cole qualquer texto e abra todos os links dele</td>
    <td width="50%" valign="top"><img src=".github/save-en.webp" alt="Salva uma que você não tem pela página da loja, um link ou um ID" width="100%"><br>Salva uma que você não tem pela página da loja, um link ou um ID</td>
  </tr>
</table>

## Instalação

1. Baixe [**messier.zip**](https://github.com/eyverode/messier/releases/latest/download/messier.zip), sempre a última versão, e descompacte em uma pasta que você vá manter.
2. Abra `chrome://extensions` (`edge://extensions` no Edge) e ative o **Modo do desenvolvedor**.
3. Clique em **Carregar sem compactação** e escolha essa pasta.
4. Pressione `Alt+M` ou clique no ícone.

Precisa da versão 127 ou mais recente. Para atualizar, troque os arquivos pelos do novo ZIP e recarregue em `chrome://extensions`. Para conferir um download, compare com o `SHA256SUMS.txt` da mesma versão.

## Uso

| Para… | Faça isto |
| --- | --- |
| Copia os links desta janela, ou de todas, com um clique | `Alt+M` → **Copy** → **Copy links** |
| Cole qualquer texto e abra todos os links dele | `Alt+M` → **Open** → **Open links** |
| Selecione um texto na página, clique com o botão direito e abra os links | **Open the links in the selection** |
| Salva as extensões que você tem, uma ou várias de uma vez, na versão atual da loja | `Alt+M` → **Save** → **ZIP** / **CRX** |
| Converte em ZIP um `.crx` que você já tem, no seu computador | **Save** → **Turn a .crx file into a ZIP** |
| Mudar o atalho | `chrome://extensions/shortcuts` |

## Compilar

Não há nada para compilar: carregue a pasta `extension` com **Carregar sem compactação**. Os testes só precisam do Node.js. O site é escrito em `site/` e `node site/build.mjs` o grava em `docs/`.

```sh
git clone https://github.com/eyverode/messier.git
cd messier
node --test test/*.test.mjs
```

| Permissão | Para quê |
| --- | --- |
| `tabs`, `tabGroups` | Ler o endereço e o título das abas, abrir novas e nomear o grupo |
| `search` | Buscar as linhas que não são links |
| `storage` | Lembrar suas opções e o texto colado, no seu computador |
| `management` | Listar suas extensões para você salvá-las. O Messier nunca as desliga, altera ou remove |
| `activeTab`, `scripting` | Mostrar o Messier sobre a página em que você está, só quando você clica |
| `downloads`, `contextMenus` | Salvar o ZIP ou o CRX, e o menu do botão direito |
| `clients2.google.com`, `clients2.googleusercontent.com` | Pegar a extensão na loja do Google |

## Notas

- **Rede:** sem servidor e sem análise de uso. Só contata a loja do Google ou da Microsoft quando você salva uma extensão. As páginas que você abre carregam como sempre.
- **Sem pausa entre abas:** se um site bloquear você por abrir muitas páginas, deixe **Load when seen** ativado.
- **Páginas do próprio Chrome:** nenhuma extensão entra nelas, em uma nova aba ou na loja. Ali o Messier abre no popup normal do Chrome.
- **Extensões de outras pessoas** mantêm a licença. Salvar uma cópia não permite publicá-la, e o Messier não salva o que a loja se recusa a entregar.
- **Sem atualização automática:** o Messier não está na Chrome Web Store. Fala inglês e espanhol.

## Contribuir

Relatos de erros, ideias e correções são bem-vindos: leia [CONTRIBUTING.md](CONTRIBUTING.md). Vulnerabilidades vão em privado, como explica [SECURITY.md](SECURITY.md).

## Licença

[MIT](LICENSE) © eyverode

## Agradecimentos

- Inspirado em [Open Multiple URLs](https://github.com/htrinter/Open-Multiple-URLs), Copy All URLs (Free) e [CRX Extractor/Downloader](https://chromewebstore.google.com/detail/crx-extractordownloader/ajkhmmldknmfjnmeedkbkkojgobmljda). O código foi escrito do zero e não inclui nada delas.
- Fonte: [Darker Grotesque](https://github.com/bettergui/DarkerGrotesque), [OFL](extension/ui/darker-OFL.txt). A barra de vidro do site foi adaptada de liquid-glass, de tombanaszek1-sketch, [MIT](docs/liquid-glass-LICENSE.txt).
- Música do filme: “Galactic Rap”, de [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), encurtada e mixada com voz e efeitos. Narração feita com ElevenLabs.

## Star History

<a href="https://www.star-history.com/?repos=eyverode%2Fmessier&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/messier&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/messier&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/messier&type=date&legend=bottom-right" />
 </picture>
</a>
