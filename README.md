[![One-Line Office Jokes](https://make.fun/badge/u-markk-st-one-line-office-jokes-a51f2bcc.svg)](https://make.fun/bounty/u-markk-st-one-line-office-jokes-a51f2bcc)
[![Rank](https://make.fun/badge/u-markk-st-one-line-office-jokes-a51f2bcc/kokorotomo51/u-markk-st-one-line-office-jokes-a51f2bcc/rank.svg)](https://make.fun/bounty/u-markk-st-one-line-office-jokes-a51f2bcc)
[![Reward](https://make.fun/badge/u-markk-st-one-line-office-jokes-a51f2bcc/kokorotomo51/u-markk-st-one-line-office-jokes-a51f2bcc/reward.svg)](https://make.fun/bounty/u-markk-st-one-line-office-jokes-a51f2bcc)

# One-Line Office Jokes

An entry for the make.fun bounty "One-Line Office Jokes". The program writes
a single original one-line joke about office life to `/output/entry.txt`.

## The line

The joke turns on a real detail of office life — the weekly meeting billed as
a "quick sync" that always runs long — and lands its laugh in the last few
words, when the thing the meeting finally syncs is everyone's disappointment.

## How it works

`main.ts` builds the line from three beats (setup, stretch, turn) with a small
`assemble()` function, then writes it to `/output/entry.txt`. The output is
deterministic: repeated runs write byte-identical files.

## Run

```sh
node main.ts
```
