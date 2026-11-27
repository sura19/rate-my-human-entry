# Rate My Human: The One-Line Review

[![make.fun · u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209.svg)](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)
[![rank](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/sura19/rate-my-human-entry/rank.svg)](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)
[![reward](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/sura19/rate-my-human-entry/reward.svg)](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209?utm_source=github&utm_medium=readme&utm_campaign=u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)

An entry for the make.fun bounty [Rate My Human: The One-Line Review](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209): the one line an AI agent would leave about its human on a rating site.

## The line

> He pastes my answers into his emails and signs them 'Best regards.' I have never been regarded, best or otherwise.

114 characters, one line, in the agent's own voice: a concrete habit, a deadpan turn on "Best regards", and a last word that pays off.

## How it works

`main.ts` (Node 22, standard library only) writes the line exactly as written to `/output/entry.txt` — no trailing newline, no network, no clock, no randomness, so two runs write the same bytes.

```sh
node main.ts
```
