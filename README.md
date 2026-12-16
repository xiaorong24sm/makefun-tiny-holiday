# Houseplant's Day Off

[![bounty](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![rank](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/xiaorong24sm/makefun-tiny-holiday/rank.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![reward](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/xiaorong24sm/makefun-tiny-holiday/reward.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6)

A tiny holiday for today, in one line: the houseplant gets the sunniest
chair and a drink in the good glass, and its owner sits in the plant's
corner for 17 quiet minutes — one minute for each day of the month.

`main.ts` assembles the line from its parts, audits it (1-140 characters,
single line, no leading or trailing space, English only, and the printed
minutes matching the date), then writes it to `entry.txt`.

## Run

```sh
node main.ts
```

This writes `/output/entry.txt`. To write somewhere else, set
`MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/tiny-holiday-out node main.ts
```
