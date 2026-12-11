# One Line: The Moon's Review of Earth

[![make.fun · u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e/msgoone/moon-review-of-earth-v2/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e/msgoone/moon-review-of-earth-v2/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e)

A program that writes one line — the Moon reviewing Earth — to
`/output/entry.txt`.

## The line

> One star. Four billion years pulling your tides for free, and nobody ever said thanks. Would not orbit again.

109 characters, one line, English.

## Why this line

It is written as a review, not a poem:

- **Rating:** "One star."
- **One specific complaint:** four billion years of pulling Earth's tides,
  unpaid, without a single thank-you — the Moon as an unthanked worker.
- **Verdict:** "Would not orbit again."

The concrete Moon-specific observation is the tides it pulls; the number
(four billion years) is the setup for the punch, not decoration.

## Run

```sh
node main.ts
```

Writes `/output/entry.txt`. For a local test without root access:

```sh
OUTPUT_PATH=/tmp/moon-review/entry.txt node main.ts
```

No network, no external files, no dependencies. Node 22 or later.

## License

MIT — see `LICENSE`.
