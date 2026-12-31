<div align="center">
  <img src=".github/logo.svg" alt="Messier" width="96">
  <h1>Messier</h1>
  <p><strong>적어 두고, 계속 찾으세요.</strong></p>
  <p>모든 탭의 링크를 적어 두고, 많은 링크를 한 번에 열고, 확장 프로그램을 ZIP이나 CRX로 저장하는 Chrome 확장 프로그램입니다. 계정도 분석도 없습니다.</p>

  <p>
    <a href="https://github.com/eyverode/messier/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/messier?style=flat-square&color=0b1012" alt="최신 릴리스"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Chrome, Edge, Brave">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/messier?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/messier/">웹사이트</a> ·
    <a href="https://github.com/eyverode/messier/releases/latest/download/messier.zip">다운로드</a> ·
    <a href="#데모">영상 보기</a> ·
    <a href="#기능">기능</a> ·
    <a href="#설치">설치</a> ·
    <a href="https://github.com/eyverode/messier/issues">이슈</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · 한국어 · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Messier: 적어 두고, 계속 찾으세요. 혜성이 하늘을 가로지르고, 지나친 별마다 번호를 받습니다" width="100%">
</p>

## 왜 Messier인가

샤를 메시에는 두 번 속지 않으려고, 하늘에서 찾던 혜성이 아닌 모든 것에 번호를 매겼습니다. 여러분의 탭에도 그런 목록이 필요합니다. Messier는 예전에 확장 프로그램 세 개가 필요하던 일을 한곳에서 합니다. 탭의 링크를 복사하고, 링크 목록을 열고, 확장 프로그램의 속을 들여다봅니다.

| | Messier | Open Multiple URLs | Copy All URLs (Free) | CRX Extractor/Downloader |
| --- | --- | --- | --- | --- |
| 탭의 링크 복사 | **이 창 또는 모든 창** | 아니요 | 이 창 | 아니요 |
| 제목이 있는 Markdown으로 복사 | **예** | 아니요 | 아니요 | 아니요 |
| 많은 링크를 한 번에 열기 | **예** | 예 | 아니요 | 아니요 |
| 볼 때만 탭 불러오기 | **예** | 예 | 아니요 | 아니요 |
| 확장 프로그램을 ZIP이나 CRX로 저장 | **예** | 아니요 | 아니요 | 예 |
| `.crx` 파일을 ZIP으로 변환 | **예** | 아니요 | 아니요 | 예 |
| 기존 탭 그룹 선택 | 아니요 | **예** | 아니요 | 아니요 |
| Firefox 버전 | 아니요 | **예** | 아니요 | **예** |
| 스토어에서 설치 및 업데이트 | 아니요 | **예** | **예** | **예** |

<sub>2026년 12월 28일 Chrome용 1.7.5, 2.0, 1.5.9 버전의 코드로 확인했습니다. Firefox를 쓰거나 한 가지 기능만 필요하다면 원래 확장 프로그램으로도 충분합니다.</sub>

## 목차

- [왜 Messier인가](#왜-messier인가)
- [기능](#기능)
- [데모](#데모)
- [스크린샷](#스크린샷)
- [설치](#설치)
- [사용법](#사용법)
- [소스에서 빌드](#소스에서-빌드)
- [참고](#참고)
- [기여](#기여)
- [라이선스](#라이선스)
- [감사의 말](#감사의-말)
- [Star History](#star-history)

## 기능

**복사**
- 이 창 또는 모든 창의 링크를 클릭 한 번으로 복사
- 한 줄에 링크 하나, 또는 각 페이지 제목이 있는 Markdown 목록
- 원하면 같은 주소는 한 번만 셉니다

**열기**
- 아무 글이나 붙여 넣고 그 안의 링크를 모두 열기
- 각 페이지는 해당 탭을 볼 때까지 기다립니다. 기본으로 켜져 있습니다
- 중복 제거, 역순, 섞기, 하나의 탭 그룹으로 묶기. 링크가 없는 줄은 검색으로 열 수 있습니다
- 페이지에서 글을 선택하고 오른쪽 클릭으로 링크 열기
- 버튼에 열릴 탭 수가 표시되고, 30개가 넘으면 한 번 더 누르도록 묻습니다

**저장**
- 가지고 있는 확장 프로그램을 하나 또는 여러 개, 스토어의 현재 버전으로 저장
- 없는 확장 프로그램은 스토어 페이지, 링크 또는 ID로 저장
- Edge 추가 기능의 확장 프로그램은 CRX로 저장됩니다
- 이미 있는 `.crx`를 내 컴퓨터에서 ZIP으로 변환

## 데모

https://github.com/user-attachments/assets/53587629-9600-4963-888e-638acba7b00c

<sub>24초, 영어 음성. 처음에는 음소거 상태이니 소리를 켜세요. 9개 언어 자막은 [웹사이트](https://eyver.top/p/messier/)에서 볼 수 있습니다.</sub>

## 스크린샷

<table>
  <tr>
    <td colspan="2"><img src=".github/copy-en.webp" alt="이 창 또는 모든 창의 링크를 클릭 한 번으로 복사" width="100%"><br>이 창 또는 모든 창의 링크를 클릭 한 번으로 복사</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/open-en.webp" alt="아무 글이나 붙여 넣고 그 안의 링크를 모두 열기" width="100%"><br>아무 글이나 붙여 넣고 그 안의 링크를 모두 열기</td>
    <td width="50%" valign="top"><img src=".github/save-en.webp" alt="없는 확장 프로그램은 스토어 페이지, 링크 또는 ID로 저장" width="100%"><br>없는 확장 프로그램은 스토어 페이지, 링크 또는 ID로 저장</td>
  </tr>
</table>

## 설치

1. 항상 최신 버전인 [**messier.zip**](https://github.com/eyverode/messier/releases/latest/download/messier.zip)을 내려받아 계속 보관할 폴더에 압축을 풉니다.
2. `chrome://extensions`(Edge는 `edge://extensions`)를 열고 **개발자 모드**를 켭니다.
3. **압축해제된 확장 프로그램을 로드합니다**를 누르고 그 폴더를 선택합니다.
4. `Alt+M`을 누르거나 아이콘을 클릭합니다.

버전 127 이상이 필요합니다. 업데이트하려면 새 ZIP의 파일로 바꾸고 `chrome://extensions`에서 새로고침하세요. 내려받은 파일을 확인하려면 같은 릴리스의 `SHA256SUMS.txt`와 비교하세요.

## 사용법

| 하고 싶은 일 | 방법 |
| --- | --- |
| 이 창 또는 모든 창의 링크를 클릭 한 번으로 복사 | `Alt+M` → **Copy** → **Copy links** |
| 아무 글이나 붙여 넣고 그 안의 링크를 모두 열기 | `Alt+M` → **Open** → **Open links** |
| 페이지에서 글을 선택하고 오른쪽 클릭으로 링크 열기 | **Open the links in the selection** |
| 가지고 있는 확장 프로그램을 하나 또는 여러 개, 스토어의 현재 버전으로 저장 | `Alt+M` → **Save** → **ZIP** / **CRX** |
| 이미 있는 `.crx`를 내 컴퓨터에서 ZIP으로 변환 | **Save** → **Turn a .crx file into a ZIP** |
| 단축키 바꾸기 | `chrome://extensions/shortcuts` |

## 소스에서 빌드

빌드할 것이 없습니다. **압축해제된 확장 프로그램을 로드합니다**로 `extension` 폴더를 불러오세요. 테스트에는 Node.js만 있으면 됩니다. 웹사이트는 `site/`에서 작성하고 `node site/build.mjs`가 `docs/`에 만듭니다.

```sh
git clone https://github.com/eyverode/messier.git
cd messier
node --test test/*.test.mjs
```

| 권한 | 용도 |
| --- | --- |
| `tabs`, `tabGroups` | 탭의 주소와 제목을 읽고, 새 탭을 열고, 그룹 이름을 정합니다 |
| `search` | 링크가 아닌 줄을 검색합니다 |
| `storage` | 설정과 붙여 넣은 글을 내 컴퓨터에 기억합니다 |
| `management` | 저장할 수 있도록 확장 프로그램을 나열합니다. Messier는 절대 끄거나 바꾸거나 제거하지 않습니다 |
| `activeTab`, `scripting` | 클릭할 때만 현재 페이지 위에 Messier를 표시합니다 |
| `downloads`, `contextMenus` | ZIP이나 CRX 저장과 오른쪽 클릭 메뉴 |
| `clients2.google.com`, `clients2.googleusercontent.com` | Google 스토어에서 확장 프로그램을 가져옵니다 |

## 참고

- **네트워크:** 서버도 분석도 없습니다. 확장 프로그램을 저장할 때만 Google이나 Microsoft 스토어에 연결합니다. 여는 페이지는 평소처럼 불러옵니다.
- **탭 사이에 대기 시간 없음:** 너무 많은 페이지를 열어 사이트가 차단하면 **Load when seen**을 켜 두세요.
- **Chrome 자체 페이지:** 그 페이지와 새 탭, 스토어에는 어떤 확장 프로그램도 들어갈 수 없습니다. 이때 Messier는 Chrome의 일반 팝업으로 열립니다.
- **다른 사람의 확장 프로그램** 은 라이선스가 그대로 유지됩니다. 사본을 저장했다고 배포할 수 있는 것은 아니며, 스토어가 주지 않는 것은 Messier도 저장할 수 없습니다.
- **자동 업데이트 없음:** Messier는 Chrome 웹 스토어에 없습니다. 영어와 스페인어를 지원합니다.

## 기여

버그 신고, 아이디어, 수정은 언제나 환영합니다. [CONTRIBUTING.md](CONTRIBUTING.md)를 읽어 주세요. 취약점은 [SECURITY.md](SECURITY.md)의 설명대로 비공개로 알려 주세요.

## 라이선스

[MIT](LICENSE) © eyverode

## 감사의 말

- [Open Multiple URLs](https://github.com/htrinter/Open-Multiple-URLs), Copy All URLs (Free), [CRX Extractor/Downloader](https://chromewebstore.google.com/detail/crx-extractordownloader/ajkhmmldknmfjnmeedkbkkojgobmljda)에서 영감을 받았습니다. 코드는 처음부터 새로 썼으며 그들의 코드는 포함하지 않습니다.
- 글꼴: [Darker Grotesque](https://github.com/bettergui/DarkerGrotesque), [OFL](extension/ui/darker-OFL.txt). 웹사이트의 유리 바는 tombanaszek1-sketch의 liquid-glass를 바탕으로 했습니다, [MIT](docs/liquid-glass-LICENSE.txt).
- 영상 음악: [Kevin MacLeod](https://incompetech.com/music/royalty-free/)의 “Galactic Rap”, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). 길이를 줄이고 음성 및 효과음과 섞었습니다. 내레이션은 ElevenLabs로 만들었습니다.

## Star History

<a href="https://www.star-history.com/?repos=eyverode%2Fmessier&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/messier&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/messier&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/messier&type=date&legend=bottom-right" />
 </picture>
</a>
