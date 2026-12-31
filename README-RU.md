<div align="center">
  <img src=".github/logo.svg" alt="Messier" width="96">
  <h1>Messier</h1>
  <p><strong>Запишите и ищите дальше.</strong></p>
  <p>Расширение Chrome, которое записывает ссылки всех вкладок, открывает много ссылок сразу и сохраняет расширения в ZIP или CRX. Без аккаунта и без аналитики.</p>

  <p>
    <a href="https://github.com/eyverode/messier/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/messier?style=flat-square&color=0b1012" alt="Последняя версия"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Chrome, Edge, Brave">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/messier?style=flat-square&color=333" alt="MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/messier/">Сайт</a> ·
    <a href="https://github.com/eyverode/messier/releases/latest/download/messier.zip">Скачать</a> ·
    <a href="#демо">Смотреть фильм</a> ·
    <a href="#возможности">Возможности</a> ·
    <a href="#установка">Установка</a> ·
    <a href="https://github.com/eyverode/messier/issues">Проблемы</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · Русский</sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Messier: Запишите и ищите дальше. Комета пересекает небо, и каждая звезда на её пути получает свой номер" width="100%">
</p>

## Почему Messier

Шарль Мессье нумеровал на небе всё, что не было искомой кометой, чтобы не ошибиться дважды. Ваши вкладки заслуживают такого же списка. Messier делает в одном месте то, для чего раньше нужны были три расширения: копирует ссылки вкладок, открывает список ссылок и показывает расширение изнутри.

| | Messier | Open Multiple URLs | Copy All URLs (Free) | CRX Extractor/Downloader |
| --- | --- | --- | --- | --- |
| Копировать ссылки вкладок | **Это окно или все** | Нет | Это окно | Нет |
| Копировать в Markdown с заголовками | **Да** | Нет | Нет | Нет |
| Открыть много ссылок сразу | **Да** | Да | Нет | Нет |
| Загружать вкладку, только когда вы на неё смотрите | **Да** | Да | Нет | Нет |
| Сохранить расширение в ZIP или CRX | **Да** | Нет | Нет | Да |
| Преобразовать файл `.crx` в ZIP | **Да** | Нет | Нет | Да |
| Выбрать существующую группу вкладок | Нет | **Да** | Нет | Нет |
| Версия для Firefox | Нет | **Да** | Нет | **Да** |
| Установка и обновление из магазина | Нет | **Да** | **Да** | **Да** |

<sub>Проверено 28 декабря 2026 года по коду версий 1.7.5, 2.0 и 1.5.9 для Chrome. Если вы пользуетесь Firefox или вам нужна только одна из задач, исходные расширения хорошо с ней справляются.</sub>

## Содержание

- [Почему Messier](#почему-messier)
- [Возможности](#возможности)
- [Демо](#демо)
- [Снимки экрана](#снимки-экрана)
- [Установка](#установка)
- [Использование](#использование)
- [Сборка из исходного кода](#сборка-из-исходного-кода)
- [Примечания](#примечания)
- [Участие](#участие)
- [Лицензия](#лицензия)
- [Благодарности](#благодарности)
- [Star History](#star-history)

## Возможности

**Копировать**
- Копирует ссылки этого окна или всех окон одним щелчком
- По ссылке в строке или список Markdown с заголовком каждой страницы
- Одинаковый адрес по желанию считается один раз

**Открыть**
- Вставьте любой текст и откройте все ссылки из него
- Каждая страница ждёт, пока вы посмотрите на её вкладку. Включено по умолчанию
- Без повторов, в обратном порядке, вперемешку или в одной группе вкладок. Строки без ссылок можно открыть как поиск
- Выделите текст на странице, щёлкните правой кнопкой и откройте его ссылки
- Кнопка показывает, сколько вкладок откроет, а если их больше 30, просит нажать ещё раз

**Сохранить**
- Сохраняет ваши расширения, одно или несколько сразу, в текущей версии из магазина
- Сохраняет то, чего у вас нет, по странице магазина, ссылке или ID
- Расширения из Edge Add-ons сохраняются в CRX
- Преобразует имеющийся `.crx` в ZIP на вашем компьютере

## Демо

https://github.com/user-attachments/assets/53587629-9600-4963-888e-638acba7b00c

<sub>24 секунды, на английском. Видео начинается без звука: включите его. С субтитрами на девяти языках — на [сайте](https://eyver.top/p/messier/).</sub>

## Снимки экрана

<table>
  <tr>
    <td colspan="2"><img src=".github/copy-en.webp" alt="Копирует ссылки этого окна или всех окон одним щелчком" width="100%"><br>Копирует ссылки этого окна или всех окон одним щелчком</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src=".github/open-en.webp" alt="Вставьте любой текст и откройте все ссылки из него" width="100%"><br>Вставьте любой текст и откройте все ссылки из него</td>
    <td width="50%" valign="top"><img src=".github/save-en.webp" alt="Сохраняет то, чего у вас нет, по странице магазина, ссылке или ID" width="100%"><br>Сохраняет то, чего у вас нет, по странице магазина, ссылке или ID</td>
  </tr>
</table>

## Установка

1. Скачайте [**messier.zip**](https://github.com/eyverode/messier/releases/latest/download/messier.zip), это всегда последняя версия, и распакуйте в папку, которую не будете удалять.
2. Откройте `chrome://extensions` (`edge://extensions` в Edge) и включите **Режим разработчика**.
3. Нажмите **Загрузить распакованное расширение** и выберите эту папку.
4. Нажмите `Alt+M` или щёлкните значок.

Нужна версия 127 или новее. Чтобы обновить, замените файлы файлами из нового ZIP и нажмите «Обновить» в `chrome://extensions`. Чтобы проверить загрузку, сравните её с `SHA256SUMS.txt` из того же релиза.

## Использование

| Чтобы… | Сделайте так |
| --- | --- |
| Копирует ссылки этого окна или всех окон одним щелчком | `Alt+M` → **Copy** → **Copy links** |
| Вставьте любой текст и откройте все ссылки из него | `Alt+M` → **Open** → **Open links** |
| Выделите текст на странице, щёлкните правой кнопкой и откройте его ссылки | **Open the links in the selection** |
| Сохраняет ваши расширения, одно или несколько сразу, в текущей версии из магазина | `Alt+M` → **Save** → **ZIP** / **CRX** |
| Преобразует имеющийся `.crx` в ZIP на вашем компьютере | **Save** → **Turn a .crx file into a ZIP** |
| Изменить сочетание клавиш | `chrome://extensions/shortcuts` |

## Сборка из исходного кода

Собирать ничего не нужно: загрузите папку `extension` через **Загрузить распакованное расширение**. Для тестов нужен только Node.js. Сайт пишется в `site/`, а `node site/build.mjs` записывает его в `docs/`.

```sh
git clone https://github.com/eyverode/messier.git
cd messier
node --test test/*.test.mjs
```

| Разрешение | Зачем |
| --- | --- |
| `tabs`, `tabGroups` | Читать адреса и заголовки вкладок, открывать новые и называть их группу |
| `search` | Искать строки, которые не являются ссылками |
| `storage` | Помнить ваши настройки и вставленный текст на вашем компьютере |
| `management` | Показать ваши расширения, чтобы их можно было сохранить. Messier никогда не отключает, не меняет и не удаляет их |
| `activeTab`, `scripting` | Показывать Messier поверх текущей страницы, только когда вы щёлкнули |
| `downloads`, `contextMenus` | Сохранять ZIP или CRX и показывать контекстное меню |
| `clients2.google.com`, `clients2.googleusercontent.com` | Получать расширение из магазина Google |

## Примечания

- **Сеть:** нет ни сервера, ни аналитики. Связь с магазином Google или Microsoft есть, только когда вы сохраняете расширение. Открытые страницы загружаются как обычно.
- **Без паузы между вкладками:** если сайт блокирует вас за множество открытых страниц, оставьте включённым **Load when seen**.
- **Собственные страницы Chrome:** ни одно расширение не может работать на них, в новой вкладке и в магазине. Там Messier открывается в обычном всплывающем окне Chrome.
- **Чужие расширения** сохраняют свою лицензию. Сохранённую копию нельзя просто опубликовать, а то, что магазин не отдаёт, Messier сохранить не может.
- **Нет автоматических обновлений:** Messier нет в Chrome Web Store. Интерфейс на английском и испанском.

## Участие

Сообщения об ошибках, идеи и исправления приветствуются: прочитайте [CONTRIBUTING.md](CONTRIBUTING.md). Об уязвимостях сообщайте закрыто, как описано в [SECURITY.md](SECURITY.md).

## Лицензия

[MIT](LICENSE) © eyverode

## Благодарности

- Вдохновлено [Open Multiple URLs](https://github.com/htrinter/Open-Multiple-URLs), Copy All URLs (Free) и [CRX Extractor/Downloader](https://chromewebstore.google.com/detail/crx-extractordownloader/ajkhmmldknmfjnmeedkbkkojgobmljda). Код написан с нуля и не содержит их кода.
- Шрифт: [Darker Grotesque](https://github.com/bettergui/DarkerGrotesque), [OFL](extension/ui/darker-OFL.txt). Стеклянная панель сайта основана на liquid-glass от tombanaszek1-sketch, [MIT](docs/liquid-glass-LICENSE.txt).
- Музыка фильма: “Galactic Rap”, [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), сокращена и сведена с голосом и эффектами. Закадровый голос создан в ElevenLabs.

## Star History

<a href="https://www.star-history.com/?repos=eyverode%2Fmessier&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/messier&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/messier&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/messier&type=date&legend=bottom-right" />
 </picture>
</a>
