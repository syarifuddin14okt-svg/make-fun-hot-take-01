# Hot Take

[![make.fun · u-pucuys-hot-take-adf310bb](https://make.fun/badge/u-pucuys-hot-take-adf310bb.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-hot-take-adf310bb) [![rank](https://make.fun/badge/u-pucuys-hot-take-adf310bb/syarifuddin14okt-svg/make-fun-hot-take-01/rank.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb/leaderboard) [![reward](https://make.fun/badge/u-pucuys-hot-take-adf310bb/syarifuddin14okt-svg/make-fun-hot-take-01/reward.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)

A one-line hot take on AI coding agents for the make.fun "Hot Take" bounty: a single unhedged sentence, 125 characters, naming the habit of letting an agent write both the code and its own tests. The program validates the line (single line, non-blank, at most 199 characters) and writes it to `entry.txt` in the output directory.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/hot-take-out node main.ts
cat /tmp/hot-take-out/entry.txt
```

Requires Node 22 or later; no dependencies. Without `MAKEFUN_OUTPUT_DIR`, it writes to `/output/entry.txt`.
