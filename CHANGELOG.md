# Changelog

All notable changes to Muse4AI, newest first. Downloads and the Vietnamese notes:
[muse4ai.andrewbabo.com/download](https://muse4ai.andrewbabo.com/download) · [Tiếng Việt](https://muse4ai.andrewbabo.com/vi/download).

<!-- Generated from content/site.ts (RELEASES) by `bun scripts/changelog.ts`. Edit the release notes there, not here. -->

## 2.1.0-beta.2 — 2026-12-07

- For AI agents: an agent can now tidy up after itself. With DELETE /v1/assets/{id} or the MCP tool muse_delete_output, a key or a connected app moves a result it created to your computer's Recycle Bin. Nothing is erased for good: you can put the file back from the Recycle Bin, and the task stays in the queue.
- An agent can only remove its own results. Files made by another key, by you in the app or by an employee's task are out of its reach, and so is a video that a running extension chain still needs. No new permission is added: this is part of “create”, and a read-only key cannot do it.
- Settings › API & agent › API call log now shows the name of a connected app on each of its calls instead of “—”, so you can see who created or removed what.
- Updating from 2.1.0-beta.1 keeps your accounts, employees, queue and library. This version does not change the app's data, so you can still go back to 2.1.0-beta.1 from Settings › About.

Installer `muse4ai-setup-win-x64.exe` · 175.1 MB · SHA-256 `97D0AF758F3D8B8A08CD248A65983C425D002FC1EDBD084EAD28C209CAFD9A9B`

Linux x64 archive (experimental) `muse4ai-linux-x64.tar.gz` · 138.4 MB · SHA-256 `54d4ab011b7725c0b12617200860dbe248b4bf82864a92c2a8b0882d5d6ea93d`

## 2.1.0-beta.1 — 2026-12-07

- New: Muse employees. Give the identity, memory and skills that live in a Muse account a name, and Muse4AI keeps a copy of them on your computer: backups you can restore, files you can read and edit, and a ZIP you can export or import.
- Assign tasks to an employee and follow each one by its task code (such as V-0001): status, result, follow-up messages in the same conversation, cancel and run again. One employee can work on several tasks at once, up to the account's “Maximum concurrent jobs” setting (1–20, default 10).
- Move an employee to another of your Muse accounts in seven checked steps: the target account is backed up first, you choose Load on top or Clean, then load, every file is read back and compared, and you can undo. Old conversations stay in the old account. This is for moving your own work between your own accounts, not for getting around Muse's limits or terms.
- For AI agents: new REST routes and MCP tools for employees and tasks, behind a separate “staff” permission that you grant per key or per connected app, plus a muse4ai command line for Windows and Linux.
- An experimental Linux build (x64, tar.gz) is now on the download page. It is the same app; signing in to Muse on Linux needs a screen and has not been tested by us with the real Muse yet.
- Accounts whose Muse machine was asleep no longer pause themselves after a few failed connections: the app wakes the machine, waits for it, and replaces a hidden Muse page that failed to load when the app started.
- Connecting an agent without a key (OAuth) no longer stops with 403 on the approval page. MCP clients now get caching hints for the tool list, and the app's built-in browser engine is updated to Electron 45.5.0.
- Updating keeps your accounts, queue and library. The first start upgrades the app's data once and makes a backup first; after that, “go back to the previous version” is not offered for 2.0.0-beta.35, because that version cannot read the upgraded data.

Installer `muse4ai-setup-win-x64.exe` · 174.9 MB · SHA-256 `939939A16E0E8AD03322727FF572160E31C17C6A0B6AF6B8B7A05BE22080C109`

Linux x64 archive (experimental) `muse4ai-linux-x64.tar.gz` · 138.0 MB · SHA-256 `c17e7a694efb2299443391b2f1b706979075985fc1efc907e8d4ab569641f863`

## 2.0.0-beta.35 — 2026-11-10

- When one Muse account cannot connect, new jobs now go to your healthy accounts first. A job that has not been sent yet waits at most about a minute and a half, then moves to another account by itself — no more jobs stuck on “Preparing”.
- For AI agents: the REST API now also accepts request_id in the body (same as MCP), so one recipe works on both.

Installer `muse4ai-setup-win-x64.exe` · 171.8 MB · SHA-256 `D485A6A635257183DC7821E4636B7472242017E06A54FA71C0DDB59F6A519151`

## 2.0.0-beta.34 — 2026-11-06

- Muse4AI now checks for new versions by itself. When one is out, open Settings › About and choose Download and install: it downloads, checks the file, installs and opens again in about a minute — your accounts, queue and library stay as they are.
- If a new version gives you trouble, go back to the previous one from the same screen. The app only offers this when that version can still read your data.
- Muse4AI now appears in Windows Settings › Apps. Uninstalling opens a small window in your language: your image and video library is always kept, and you choose whether to keep accounts and settings for later.
- Pages opened from the Muse window now show each site's own icon on their tabs.

Installer `muse4ai-setup-win-x64.exe` · 171.8 MB · SHA-256 `B59214CAEDCF71C45F68DDC9ADFE0CCD405F8B9F941E07286A561D844B4655C5`

## 2.0.0-beta.33 — 2026-11-06

- If Muse4AI is open when you install, setup now closes it for you (the normal way, like choosing Quit) and carries on — no need to quit first.
- When setup cannot finish, it now tells you the real reason. It also works on computers where it is started from the newer PowerShell 7.
- A friendlier first screen in the installer, and the app's built-in browser engine (Electron 45.2.1) and other parts are updated to their latest patch releases.

Installer `muse4ai-setup-win-x64.exe` · 171.7 MB · SHA-256 `C650505DD6BFFC6EDCE6E8ED3FB5843C62412CEDD43E3BCFFAFEF2E6E69C2C48`

## 2.0.0-beta.32 — 2026-11-04

- When adding an account, each proxy now says which accounts already use it. Sharing a proxy is allowed — you just see it clearly.
- In the Muse sign-in window, small pop-ups (like a tool's Connect or OAuth step) and links that open a new page now show up — the window itself stays as clean as before.

## 2.0.0-beta.31 — 2026-11-03

- Settings › API & agent now shows a no-key OAuth setup, and OAuth also works through your own domain, not only the temporary tunnel.

## 2.0.0-beta.30 — 2026-11-03

- Agents can now connect with OAuth: you approve each app by typing the 6-digit code shown in the Muse4AI window, and can disconnect it any time.

## 2.0.0-beta.29 — 2026-11-03

- The installer now shows the app's own mascot art and friendly bilingual steps — no command window.
- A video made through HTTP/API can now be extended, and every step follows the video's own path.

## 2.0.0-beta.28 — 2026-11-03

- Extend always follows the source video's path: agents calling REST or MCP never have to change an account setting.

## 2.0.0-beta.27 — 2026-11-03

- The Extend button and the API say why a video cannot be extended before you click.
- A video conversation now reports its extend steps and its newest video.

## 2.0.0-beta.24 — 2026-11-02

- New name: Muse4AI (your data and settings stay where they were).
- Installer and app in English and Vietnamese.

## 2.0.0-beta.23 — 2026-11-02

- Queue shows a picture and the prompt for every job, with a quick preview on hover.
- The whole app is available in English and Vietnamese; English is the default.
- Faster Queue filtering and smooth scrolling with thousands of jobs.

## 2.0.0-beta.19 — 2026-11-02

- Answers in Ask are shown as tidy articles (headings, lists, tables).
- Muse4AI now works with Muse only; support for another site was removed.
