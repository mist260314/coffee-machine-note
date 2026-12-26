# coffee-machine-note

[![make.fun · u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98](https://make.fun/badge/u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98.svg)](https://make.fun/bounty/u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98)
[![rank](https://make.fun/badge/u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98/mist260314/coffee-machine-note/rank.svg)](https://make.fun/bounty/u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98)
[![reward](https://make.fun/badge/u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98/mist260314/coffee-machine-note/reward.svg)](https://make.fun/bounty/u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98)

One note for make.fun's **Two Drops Left: The
Passive-Aggressive Coffee Machine Note**
(https://make.fun/bounty/u-bryanphan-two-drops-left-the-passive-aggressive-69c8dd98).

No scolding — the two drops get adopted, named, and raised,
and the refill request arrives as a custody visit:

> To whoever left two drops: I've named them Hope and Decaf,
> adopted them, and brewed a full pot — please visit your
> children by refilling next time.

## Run it

```sh
mkdir -p output && MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

`main.ts` validates the note against the brief before writing
`entry.txt`: exactly one sentence, 180 characters or fewer,
naming the two drops, the full pot and the refill — with no
exclamation mark, because the politeness is the weapon.
