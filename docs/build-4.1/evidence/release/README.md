# Build 4.1 — release check of 2.1.0-beta.2 on a real Windows machine (AC-CLN-11)

Everything below was observed on the installer that is offered for download, installed over a running 2.1.0-beta.1,
and through the machine's public address. The step the build machine cannot do — the real call to Windows' Recycle
Bin — is the point of this check.

## The files

Built by the public repository's workflow, run #52 (47755295262), branch `main`, commit `3c84053a56`
(= private revision `3a5df109`; the app's code is `9ed60300`). Each file equals GitHub's artifact digest.

| File | Bytes | SHA-256 |
|---|---|---|
| `Muse4AI-2.1.0-beta.2-Setup-win-x64.exe` | 175 053 033 | `97d0af758f3d8b8a08cd248a65983c425d002fc1edbd084ead28c209cafd9a9b` |
| `Muse4AI-2.1.0-beta.2-win-x64.zip` | 172 615 629 | `7924c685c853d2ab856ec88ee4ebea7dbc8de33517451e97f57888dc094495b1` |
| `Muse4AI-2.1.0-beta.2-linux-x64.tar.gz` | 138 374 086 | `54d4ab011b7725c0b12617200860dbe248b4bf82864a92c2a8b0882d5d6ea93d` |

The same workflow started the Linux archive in a bare Ubuntu root (its smoke job passed).

## Install (07/12/2026 05:28–05:31 UTC)

- The Setup EXE on the machine has the SHA-256 above (read there after the copy).
- The app's data folder was copied aside first (37 files; the store file's hash equal in source and copy).
- Silent install over 2.1.0-beta.1: installer exit 0 after 30 s, the app reopened by itself, health ok, store schema 8
  (unchanged — this release adds no table or column), the public address's API description says `2.1.0-beta.2`.

## The app that did the deleting

The connected app that had made the 16 test files of the earlier film run (7 images, 9 videos, on real Muse)
connected again as itself through the consent page, asking only for “see” and “create”. The page now lists the second
permission as “create images, video, answers, extend video **and move its own results to the trash**”; no
“manage employees” box was shown or asked for. Its credential was revoked after the check.

## What was checked, file by file

For each of the 16 files (`cln11.jsonl`, one line per file; REST `DELETE /v1/assets/{id}` for 7, the MCP tool
`muse_delete_output` for 9), in this order:

1. **Before** — exactly one file in the user's folders has the output's size and SHA-256 (it lies in the Library
   folder), the app serves the same bytes (200), and the Recycle Bin has no entry from that path.
2. **The call**, through the public address — 200, `trashed: true`, `already_trashed: false`, the right `asset_id` and
   `job_id` (0.69–0.81 s).
3. **The folder** — no file with those bytes is left in the user's folders.
4. **Windows' Recycle Bin** (read from its own index files, `$I…`/`$R…`, for the signed-in user) — one new entry whose
   original location is the same folder and the same file name, whose recorded size is the output's, and whose kept
   content has the same SHA-256: the user can put it back.
5. **Download** — 410 `asset_gone`.
6. **The job** — still there, still `succeeded`, its output `available: false` with no download link.
7. **The same call again** — 200 `already_trashed: true`; the Recycle Bin gains nothing.

Result: **16 of 16 files passed all 8 checks** (128 checks). The Recycle Bin held 0 entries before and 16 after, all of
them these files; nothing else on the machine was moved. A file that is not in the film run's own list of ids would
have been refused by the helper before any call (there was none: the app owns exactly those 16).

The record line of the first file was written from the run's printed lines: its eight checks had run and printed
PASS, then a naming clash in the helper stopped the line from being saved (fixed before the second file).

## The request log names the app

In the installed app's own window (Settings › API & agent › API call log), read by eye from a picture of the window:
`12:40 · Kiểm phát hành b40 · DELETE /v1/assets/{id} · 200 · 422 ms` (12:40 there is 05:40 UTC), followed by
`GET /v1/assets/{id}/content · 410 asset_gone` and `POST /mcp · 200` — every visible row carries the connected app's
name. Before this release such rows showed “—” (Spec §8). The picture stays private (it shows part of a network
address).

## Run it again

`PYTHONPATH=… WORK=… python3 docs/build-4.1/evidence/lab/cln11.py inventory | locate | bin | one <n> [rest|mcp] | sweep`
(private lab helper: it needs the test machine and a connected app that owns finished outputs). The same rules are
checked without Windows by `desktop/test/api-trash-output.test.ts` and the `cleanup` phase of
`desktop/e2e/staff_api_e2e.py` — see `../regression/`.
