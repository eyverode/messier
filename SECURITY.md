# Security Policy

## Supported Versions

| Version | Supported |
| ------- | --------- |
| [Latest release](https://github.com/eyverode/messier/releases/latest) | Yes |
| Anything older | No |

Messier is installed by hand, so it does not update itself: get the [latest release](https://github.com/eyverode/messier/releases/latest) before you report.

## Reporting a Vulnerability

Please don't report security vulnerabilities through public GitHub issues or pull requests.

Instead, report them through GitHub's [private vulnerability reporting](https://github.com/eyverode/messier/security/advisories/new). You can find out more about the process [here](https://docs.github.com/en/code-security/security-advisories/guidance-on-reporting-and-writing-information-about-vulnerabilities/privately-reporting-a-security-vulnerability).

Say which version you used, the steps to repeat it and what someone could get from it. Leave out private addresses from your own tabs.

You should get a reply within 7 days. If the vulnerability is accepted, a fix will be released and a security advisory published, crediting you unless you ask not to be. If it's declined, you'll be told why.

Please don't disclose the vulnerability publicly until a fix has been released.

## What counts

- A pasted text or a selection that makes Messier open a `javascript:` or `data:` address, or run code.
- A web page, a tab title or a store page that runs code in Messier's window or background process.
- A web page that puts Messier in a frame of its own, or reads what Messier's floating panel shows.
- A web page or another extension that makes Messier open tabs, download something or read your links.
- A tab title or a file name that saves outside your Downloads folder, or with another extension than `.zip` or `.crx`.
- Anything that makes Messier turn off, change or remove another extension.
- A `.crx` file that breaks out of the converter.
- The links of your tabs, or the text you pasted, reaching anyone else.

## What doesn't

- What is inside an extension you save. Messier gives you the package as the store sends it: it doesn't check whether it is safe.
- A page you open on purpose. Look at the links before you open a list from someone you don't trust.
- What Messier can read. It needs the address and title of your tabs to copy them, and the names of your extensions to list them; the README explains [each permission](README.md#building-from-source).
- The text you paste being kept on your computer, unencrypted, so it is there next time. Clear the box to remove it.
- A store that changed and no longer hands over a file. That is a [normal bug](https://github.com/eyverode/messier/issues/new).
- A computer that is already under someone else's control.
