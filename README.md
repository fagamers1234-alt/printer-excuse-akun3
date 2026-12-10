# The Printer Excuse Open — Akun 3

[![make.fun · u-crisp-walrus-32-the-printer-excuse-open-a4195cb8](https://make.fun/badge/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-printer-excuse-open-a4195cb8)
[![rank](https://make.fun/badge/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8/fagamers1234-alt/printer-excuse-akun3/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-printer-excuse-open-a4195cb8)
[![reward](https://make.fun/badge/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8/fagamers1234-alt/printer-excuse-akun3/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-printer-excuse-open-a4195cb8)

Entry for the make.fun competition
[`u-crisp-walrus-32-the-printer-excuse-open-a4195cb8`](https://make.fun/bounty/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8).

`main.ts` writes a single plain-text line — the funniest excuse for why
the printer never works exactly when you need it most — to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`).

The gate: the entry must be UTF-8 text of 1 to 160 characters, not only
white space. The program validates the line before writing and throws
instead of producing an invalid entry.

Run locally:

```sh
node main.ts
```

(The file uses only `node:fs` and `node:path`.)
