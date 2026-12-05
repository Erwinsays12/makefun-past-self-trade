# One Line to Your Past Self Before That Trade

[![make.fun](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966.svg)](https://make.fun/c/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/Erwinsays12/makefun-past-self-trade/rank.svg)](https://make.fun/c/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
[![reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966/Erwinsays12/makefun-past-self-trade/reward.svg)](https://make.fun/c/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)

Entry for the [One Line to Your Past Self Before That Trade](https://make.fun/c/u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966) bounty on [make.fun](https://make.fun/).

## What it does

`main.ts` writes exactly one line to `/output/entry.txt`: the warning the
entrant wishes they could send back to their past self, moments before the
one trade they would undo — selling ETH at $89 to buy a coin named after a
dog wearing a hat.

The line was picked by an internal head-to-head tournament over a pool of
12 candidate lines, judged by the competition's own rubric: a message to
the past self before a specific trade, the sharpest stop, the funniest /
most painfully true, and specific about a real situation, number, or
moment. The winning line:

> You are about to sell your ETH at $89 to buy a coin named after a dog wearing a hat. Don't. Just don't.

## Run

```sh
node main.ts
```

The program is deterministic: no clock, no network, no input. It validates
its own output the way the sealed scorer does (UTF-8 text, 1–280
characters, not only whitespace, exactly one line) before writing it.

## License

MIT — see [LICENSE](LICENSE).
