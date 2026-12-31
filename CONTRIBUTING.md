# Contributing to Messier

Thanks for helping out! Bug reports, ideas, fixes and translations are all welcome.

## Issues and questions

- **Bugs, ideas and questions:** [open an issue](https://github.com/eyverode/messier/issues/new). For a bug, say what you did, what you expected and what happened, plus your system, your browser with its version, and Messier's version.
- If Messier misses a link or finds one that isn't there, paste the shortest text that shows it. If an extension won't save, send its public store address.
- **Leave out** private addresses. The links of your tabs can carry names, searches and access tokens.
- **Vulnerabilities** do not go in an issue. Report them in private, as the [security policy](SECURITY.md) explains.
- English, Spanish and Chinese are all fine.

Reports from **Windows, macOS, Edge and Brave** are especially useful, also when everything works.

## Before you start on code

- For anything small (a bug, a typo, a translation), go ahead and open a pull request.
- For anything large (a new job for the panel, a new permission, a change to how something works), open an issue first. That can save you work on something that might not fit.

## Building and checking

There is no build step for the extension: load the `extension` folder with **Load unpacked** and press reload in `chrome://extensions` after each change. The tests need Node.js and nothing else. They have to pass:

```sh
node --test test/*.test.mjs
```

The website is written in `site/`. After changing it, or anything it copies from `extension/` (the sounds, the font, the icon, the link finder), run:

```sh
node site/build.mjs
```

## Writing the change

- **No packages, no framework.** Plain JavaScript and CSS.
- **No new network requests.** Messier only contacts the Google and Microsoft stores, and only when someone saves an extension.
- **What a page, a store or a file says is not trusted.** Text goes in as text, never through `innerHTML`; file names are cleaned; `javascript:` and `data:` addresses are never opened.
- **Pure functions go in `extension/lib`**, with a test in `test/`.
- **A new permission** needs its reason in the pull request and in the README.
- **Text people see** is short, in English and Spanish: `extension/_locales` for the extension, `site/build.mjs` for the website.
- **Movement** respects “reduce motion”.
- **Not accepted:** getting paid or private extensions without permission, analytics, ads, or code copied from another extension without a license that allows it.

## Pull requests

- **One pull request, one change.** A fix and an unrelated cleanup are two pull requests.
- **Title:** what changes for the person using it, for example "Links in brackets keep their last letter". The same goes for commit messages, in English.
- **Description:** what was wrong or missing, what changed, what you checked and what you could not check. Add "Fixes #13" when it closes an issue, and a picture before and after for anything you can see.
- If it changes what the README says, change `README.md`. The other eight languages follow it: change the ones you speak and say which are left.

## License

By contributing, you agree that your contribution is licensed under the project's [MIT](LICENSE) license. Add only pictures, sounds and fonts you may share, with their license and author.
