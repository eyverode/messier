<div align="center">
  <img src=".github/logo.svg" alt="Messier" width="96">
  <h1>Messier</h1>
  <p><strong>记下来，继续找。</strong></p>
  <p>一个 Chrome 扩展程序：记下所有标签页的链接，一次打开许多链接，还能把扩展程序保存为 ZIP 或 CRX。无需账号，没有统计分析。</p>

  <p>
    <a href="https://github.com/eyverode/messier/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/messier?style=flat-square&color=0b1012" alt="最新版本"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Chrome, Edge, Brave">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/messier?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/messier/">网站</a> ·
    <a href="https://github.com/eyverode/messier/releases/latest/download/messier.zip">下载</a> ·
    <a href="#演示">观看影片</a> ·
    <a href="#功能">功能</a> ·
    <a href="#安装">安装</a> ·
    <a href="https://github.com/eyverode/messier/issues">问题反馈</a>
  </p>

  <p><sub><a href="README.md">English</a> · 简体中文 · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Messier：记下来，继续找。一颗彗星划过天空，它经过的每颗星都得到编号" width="100%">
</p>

## 为什么选择 Messier

查尔斯·梅西耶把天空中所有不是彗星的东西都编了号，免得再次认错。你的标签页也值得有这样一份清单。以前要装三个扩展程序才能做的事，Messier 一个就够：复制标签页的链接、打开一串链接、查看扩展程序的内部。

| | Messier | Open Multiple URLs | Copy All URLs (Free) | CRX Extractor/Downloader |
| --- | --- | --- | --- | --- |
| 复制标签页的链接 | **当前窗口或所有窗口** | 否 | 当前窗口 | 否 |
| 复制为带标题的 Markdown | **是** | 否 | 否 | 否 |
| 一次打开许多链接 | **是** | 是 | 否 | 否 |
| 看到标签页时才加载 | **是** | 是 | 否 | 否 |
| 将扩展程序保存为 ZIP 或 CRX | **是** | 否 | 否 | 是 |
| 把 `.crx` 文件转成 ZIP | **是** | 否 | 否 | 是 |
| 选择已有的标签页分组 | 否 | **是** | 否 | 否 |
| Firefox 版本 | 否 | **是** | 否 | **是** |
| 从商店安装和更新 | 否 | **是** | **是** | **是** |

<sub>2026 年 12 月 28 日依据各自 Chrome 版 1.7.5、2.0 和 1.5.9 的代码核对。如果你使用 Firefox，或只需要其中一项功能，原来的扩展程序就很好用。</sub>

## 目录

- [为什么选择 Messier](#为什么选择-messier)
- [功能](#功能)
- [演示](#演示)
- [截图](#截图)
- [安装](#安装)
- [使用方法](#使用方法)
- [从源码构建](#从源码构建)
- [说明](#说明)
- [参与贡献](#参与贡献)
- [许可证](#许可证)
- [致谢](#致谢)
- [Star History](#star-history)

## 功能

**复制**
- 点一下，复制当前窗口或所有窗口的链接
- 每行一个链接，或带页面标题的 Markdown 列表
- 可以让相同的网址只算一次

**打开**
- 粘贴任意文字，打开其中的所有链接
- 每个页面都等你切换到它的标签页时才加载，默认开启
- 去重、倒序、打乱，或全部放进一个标签页分组；没有链接的行可以作为搜索打开
- 在网页上选中文字，点右键即可打开其中的链接
- 按钮会显示将打开多少个标签页，超过 30 个时会请你再按一次

**保存**
- 保存你已安装的扩展程序，可一次保存一个或多个，版本以商店当前版本为准
- 没有安装的，也可以用商店页面、链接或 ID 保存
- Edge 加载项商店的扩展程序保存为 CRX
- 在你的电脑上把已有的 `.crx` 转成 ZIP

## 演示

https://github.com/user-attachments/assets/53587629-9600-4963-888e-638acba7b00c

<sub>时长 24 秒，英语配音。默认静音播放，请打开声音。[网站上](https://eyver.top/p/messier/)有九种语言的字幕。</sub>

## 截图

<table>
  <tr>
    <td colspan="2"><img src=".github/copy-en.webp" alt="点一下，复制当前窗口或所有窗口的链接" width="100%"><br>点一下，复制当前窗口或所有窗口的链接</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/open-en.webp" alt="粘贴任意文字，打开其中的所有链接" width="100%"><br>粘贴任意文字，打开其中的所有链接</td>
    <td width="50%" valign="top"><img src=".github/save-en.webp" alt="没有安装的，也可以用商店页面、链接或 ID 保存" width="100%"><br>没有安装的，也可以用商店页面、链接或 ID 保存</td>
  </tr>
</table>

## 安装

1. 下载 [**messier.zip**](https://github.com/eyverode/messier/releases/latest/download/messier.zip)（始终是最新版本），解压到一个会一直保留的文件夹。
2. 打开 `chrome://extensions`（Edge 为 `edge://extensions`），开启**开发者模式**。
3. 点击**加载已解压的扩展程序**，选择该文件夹。
4. 按 `Alt+M`，或点击图标。

需要 127 或更高版本。更新时，用新 ZIP 中的文件替换旧文件，然后在 `chrome://extensions` 中重新加载。要核对下载的文件，请与同一版本的 `SHA256SUMS.txt` 比较。

## 使用方法

| 想要… | 这样做 |
| --- | --- |
| 点一下，复制当前窗口或所有窗口的链接 | `Alt+M` → **Copy** → **Copy links** |
| 粘贴任意文字，打开其中的所有链接 | `Alt+M` → **Open** → **Open links** |
| 在网页上选中文字，点右键即可打开其中的链接 | **Open the links in the selection** |
| 保存你已安装的扩展程序，可一次保存一个或多个，版本以商店当前版本为准 | `Alt+M` → **Save** → **ZIP** / **CRX** |
| 在你的电脑上把已有的 `.crx` 转成 ZIP | **Save** → **Turn a .crx file into a ZIP** |
| 更改快捷键 | `chrome://extensions/shortcuts` |

## 从源码构建

无需构建：用**加载已解压的扩展程序**载入 `extension` 文件夹即可。测试只需要 Node.js。网站写在 `site/` 中，由 `node site/build.mjs` 生成到 `docs/`。

```sh
git clone https://github.com/eyverode/messier.git
cd messier
node --test test/*.test.mjs
```

| 权限 | 用途 |
| --- | --- |
| `tabs`, `tabGroups` | 读取标签页的网址和标题，打开新标签页并为分组命名 |
| `search` | 搜索不是链接的行 |
| `storage` | 在你的电脑上记住选项和粘贴的文字 |
| `management` | 列出你的扩展程序以便保存。Messier 从不停用、修改或删除它们 |
| `activeTab`, `scripting` | 仅在你点击时，在当前页面上显示 Messier |
| `downloads`, `contextMenus` | 保存 ZIP 或 CRX，以及右键菜单 |
| `clients2.google.com`, `clients2.googleusercontent.com` | 从 Google 商店获取扩展程序 |

## 说明

- **网络：** 没有服务器，也没有统计分析。只有在你保存扩展程序时才会联系 Google 或 Microsoft 的商店。你打开的页面照常加载。
- **标签页之间没有延迟：** 如果某个网站因打开太多页面而屏蔽你，请保持 **Load when seen** 开启。
- **Chrome 自己的页面：** 任何扩展程序都不能进入这些页面、新标签页或商店。此时 Messier 会在 Chrome 的普通弹窗中打开。
- **他人的扩展程序** 仍受其许可证约束。保存副本并不代表可以发布；商店拒绝提供的，Messier 也无法保存。
- **不会自动更新：** Messier 不在 Chrome 应用商店中。界面支持英语和西班牙语。

## 参与贡献

欢迎反馈问题、提出想法和提交修复：请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。安全漏洞请按 [SECURITY.md](SECURITY.md) 的说明私下报告。

## 许可证

[MIT](LICENSE) © eyverode

## 致谢

- 灵感来自 [Open Multiple URLs](https://github.com/htrinter/Open-Multiple-URLs)、Copy All URLs (Free) 和 [CRX Extractor/Downloader](https://chromewebstore.google.com/detail/crx-extractordownloader/ajkhmmldknmfjnmeedkbkkojgobmljda)。代码从零编写，不含它们的任何代码。
- 字体：[Darker Grotesque](https://github.com/bettergui/DarkerGrotesque)，[OFL](extension/ui/darker-OFL.txt)。网站的玻璃导航栏改编自 tombanaszek1-sketch 的 liquid-glass，[MIT](docs/liquid-glass-LICENSE.txt)。
- 影片音乐：[Kevin MacLeod](https://incompetech.com/music/royalty-free/) 的 “Galactic Rap”，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，经过剪短并与旁白和音效混合。旁白由 ElevenLabs 制作。

## Star History

<a href="https://www.star-history.com/?repos=eyverode%2Fmessier&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/messier&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/messier&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/messier&type=date&legend=bottom-right" />
 </picture>
</a>
