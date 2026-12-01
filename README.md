# Boost-X daily 20261201-0600

[![make.fun](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/dewikagura/boost-x-daily-20261201-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/dewikagura/boost-x-daily-20261201-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)

An entry for [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261201-0600)
(`boost-x-daily-20261201-0600`, $100, 50 paid places, closes 2 Dec 2026 13:00 WIB).

## The posts

Four posts by [@kzomedo](https://x.com/kzomedo) on X, each one quoting or
replying directly to a different post of [@makefunai](https://x.com/makefunai),
all carrying `make.fun` and the play code `makefun-tarragon-lemur-camp`:

1. https://x.com/kzomedo/status/2127713372565283192
2. https://x.com/kzomedo/status/2127714081381761307
3. https://x.com/kzomedo/status/2127714360558842128
4. https://x.com/kzomedo/status/2127715283892887901

The score is 2 points for each repost and each quote and 1 point for each like
across all four posts, as the house reads them at the deadline.

## The program

`main.ts` (Node 22, standard library only) reads `POSTS.json` from the
repository root, checks the list is well formed (one to four post addresses,
no duplicates), and writes the same list deterministically to
`/output/POSTS.json`. Nothing it writes is scored — the house reads
`POSTS.json` from this repository and the posts themselves from X.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It finishes with exit code 0 and `out/POSTS.json` holds the four addresses.
