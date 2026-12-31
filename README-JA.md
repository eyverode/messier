<div align="center">
  <img src=".github/logo.svg" alt="Messier" width="96">
  <h1>Messier</h1>
  <p><strong>書きとめて、また探そう。</strong></p>
  <p>開いているすべてのタブのリンクを書きとめ、たくさんのリンクを一度に開き、拡張機能を ZIP や CRX で保存する Chrome 拡張機能です。アカウントも解析もありません。</p>

  <p>
    <a href="https://github.com/eyverode/messier/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/messier?style=flat-square&color=0b1012" alt="最新リリース"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Chrome, Edge, Brave">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/messier?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/messier/">ウェブサイト</a> ·
    <a href="https://github.com/eyverode/messier/releases/latest/download/messier.zip">ダウンロード</a> ·
    <a href="#デモ">映像を見る</a> ·
    <a href="#機能">機能</a> ·
    <a href="#インストール">インストール</a> ·
    <a href="https://github.com/eyverode/messier/issues">Issues</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · 日本語 · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Messier：書きとめて、また探そう。彗星が空を横切り、通り過ぎた星に番号が付いていく" width="100%">
</p>

## Messier を選ぶ理由

シャルル・メシエは、同じ見間違いをしないように、探している彗星ではないものすべてに番号を付けました。あなたのタブにも、そんな一覧があっていいはずです。Messier は、これまで3つの拡張機能が必要だったことを1つで行います。タブのリンクをコピーし、リンクの一覧を開き、拡張機能の中身を見ることです。

| | Messier | Open Multiple URLs | Copy All URLs (Free) | CRX Extractor/Downloader |
| --- | --- | --- | --- | --- |
| タブのリンクをコピー | **このウィンドウ、またはすべて** | いいえ | このウィンドウ | いいえ |
| タイトル付きの Markdown でコピー | **はい** | いいえ | いいえ | いいえ |
| たくさんのリンクを一度に開く | **はい** | はい | いいえ | いいえ |
| 見たときだけタブを読み込む | **はい** | はい | いいえ | いいえ |
| 拡張機能を ZIP や CRX で保存 | **はい** | いいえ | いいえ | はい |
| `.crx` ファイルを ZIP に変換 | **はい** | いいえ | いいえ | はい |
| 既存のタブグループを選ぶ | いいえ | **はい** | いいえ | いいえ |
| Firefox 版 | いいえ | **はい** | いいえ | **はい** |
| ストアからのインストールと更新 | いいえ | **はい** | **はい** | **はい** |

<sub>2026年12月28日に、Chrome 版 1.7.5、2.0、1.5.9 のコードで確認しました。Firefox を使う場合や、どれか1つだけ必要な場合は、元の拡張機能で十分です。</sub>

## 目次

- [Messier を選ぶ理由](#messier-を選ぶ理由)
- [機能](#機能)
- [デモ](#デモ)
- [スクリーンショット](#スクリーンショット)
- [インストール](#インストール)
- [使い方](#使い方)
- [ソースからのビルド](#ソースからのビルド)
- [補足](#補足)
- [貢献](#貢献)
- [ライセンス](#ライセンス)
- [謝辞](#謝辞)
- [Star History](#star-history)

## 機能

**コピー**
- このウィンドウ、またはすべてのウィンドウのリンクを1クリックでコピー
- 1行に1リンク、または各ページのタイトル付き Markdown リスト
- 同じアドレスを1回だけ数えることもできます

**開く**
- どんな文章でも貼り付けて、中のリンクをすべて開く
- 各ページは、そのタブを見るまで読み込みを待ちます。初期設定でオン
- 重複なし、逆順、シャッフル、1つのタブグループにまとめることも可能。リンクのない行は検索として開けます
- ページの文字を選択し、右クリックで中のリンクを開く
- ボタンに開くタブの数が表示され、30を超えるともう一度押すよう求めます

**保存**
- 持っている拡張機能を、1つでも複数でも、ストアの現在の版で保存
- 持っていないものは、ストアのページ、リンク、ID から保存
- Edge アドオンの拡張機能は CRX で保存されます
- 手元の `.crx` を、自分のコンピューター上で ZIP に変換

## デモ

https://github.com/user-attachments/assets/53587629-9600-4963-888e-638acba7b00c

<sub>24秒、英語音声。最初は消音なので、音を出してご覧ください。9言語の字幕付きは[ウェブサイト](https://eyver.top/p/messier/)で見られます。</sub>

## スクリーンショット

<table>
  <tr>
    <td colspan="2"><img src=".github/copy-en.webp" alt="このウィンドウ、またはすべてのウィンドウのリンクを1クリックでコピー" width="100%"><br>このウィンドウ、またはすべてのウィンドウのリンクを1クリックでコピー</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/open-en.webp" alt="どんな文章でも貼り付けて、中のリンクをすべて開く" width="100%"><br>どんな文章でも貼り付けて、中のリンクをすべて開く</td>
    <td width="50%" valign="top"><img src=".github/save-en.webp" alt="持っていないものは、ストアのページ、リンク、ID から保存" width="100%"><br>持っていないものは、ストアのページ、リンク、ID から保存</td>
  </tr>
</table>

## インストール

1. [**messier.zip**](https://github.com/eyverode/messier/releases/latest/download/messier.zip)（常に最新版）をダウンロードし、残しておくフォルダーに展開します。
2. `chrome://extensions`（Edge では `edge://extensions`）を開き、**デベロッパー モード**をオンにします。
3. **パッケージ化されていない拡張機能を読み込む**を押し、そのフォルダーを選びます。
4. `Alt+M` を押すか、アイコンをクリックします。

バージョン127以降が必要です。更新するには、新しい ZIP のファイルに置き換え、`chrome://extensions` で再読み込みします。ダウンロードの確認には、同じリリースの `SHA256SUMS.txt` と比べてください。

## 使い方

| したいこと | 方法 |
| --- | --- |
| このウィンドウ、またはすべてのウィンドウのリンクを1クリックでコピー | `Alt+M` → **Copy** → **Copy links** |
| どんな文章でも貼り付けて、中のリンクをすべて開く | `Alt+M` → **Open** → **Open links** |
| ページの文字を選択し、右クリックで中のリンクを開く | **Open the links in the selection** |
| 持っている拡張機能を、1つでも複数でも、ストアの現在の版で保存 | `Alt+M` → **Save** → **ZIP** / **CRX** |
| 手元の `.crx` を、自分のコンピューター上で ZIP に変換 | **Save** → **Turn a .crx file into a ZIP** |
| ショートカットを変更 | `chrome://extensions/shortcuts` |

## ソースからのビルド

ビルドは不要です。`extension` フォルダーを**パッケージ化されていない拡張機能を読み込む**で読み込みます。テストに必要なのは Node.js だけです。ウェブサイトは `site/` にあり、`node site/build.mjs` が `docs/` に書き出します。

```sh
git clone https://github.com/eyverode/messier.git
cd messier
node --test test/*.test.mjs
```

| 権限 | 用途 |
| --- | --- |
| `tabs`, `tabGroups` | タブのアドレスとタイトルを読み、新しいタブを開き、グループに名前を付ける |
| `search` | リンクではない行を検索する |
| `storage` | 設定と貼り付けた文章を、自分のコンピューターに記憶する |
| `management` | 保存できるように拡張機能を一覧にする。Messier が無効化、変更、削除することはありません |
| `activeTab`, `scripting` | クリックしたときだけ、今のページの上に Messier を表示する |
| `downloads`, `contextMenus` | ZIP や CRX の保存と、右クリックメニュー |
| `clients2.google.com`, `clients2.googleusercontent.com` | Google のストアから拡張機能を取得する |

## 補足

- **通信:** サーバーも解析もありません。拡張機能を保存するときだけ、Google または Microsoft のストアに接続します。開いたページは通常どおり読み込まれます。
- **タブの間に待ち時間はありません:** ページを開きすぎてサイトにブロックされる場合は、**Load when seen** をオンのままにしてください。
- **Chrome 自身のページ:** そこや新しいタブ、ストアには、どの拡張機能も入れません。その場合 Messier は Chrome の通常のポップアップで開きます。
- **他の人の拡張機能** のライセンスはそのままです。コピーを保存しても公開はできず、ストアが渡さないものは Messier も保存できません。
- **自動更新はありません:** Messier は Chrome ウェブストアにありません。表示は英語とスペイン語です。

## 貢献

不具合の報告、アイデア、修正を歓迎します。[CONTRIBUTING.md](CONTRIBUTING.md) をお読みください。脆弱性は [SECURITY.md](SECURITY.md) の説明に従い、非公開で報告してください。

## ライセンス

[MIT](LICENSE) © eyverode

## 謝辞

- [Open Multiple URLs](https://github.com/htrinter/Open-Multiple-URLs)、Copy All URLs (Free)、[CRX Extractor/Downloader](https://chromewebstore.google.com/detail/crx-extractordownloader/ajkhmmldknmfjnmeedkbkkojgobmljda) から着想を得ました。コードはゼロから書かれ、それらのコードは含みません。
- フォント: [Darker Grotesque](https://github.com/bettergui/DarkerGrotesque)、[OFL](extension/ui/darker-OFL.txt)。ウェブサイトのガラスのバーは tombanaszek1-sketch の liquid-glass を基にしています、[MIT](docs/liquid-glass-LICENSE.txt)。
- 映像の音楽: [Kevin MacLeod](https://incompetech.com/music/royalty-free/) の「Galactic Rap」、[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。短く編集し、声と効果音を重ねました。ナレーションは ElevenLabs で作成しました。

## Star History

<a href="https://www.star-history.com/?repos=eyverode%2Fmessier&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/messier&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/messier&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/messier&type=date&legend=bottom-right" />
 </picture>
</a>
