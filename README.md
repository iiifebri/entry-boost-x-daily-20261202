[![make.fun](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261202-0600/iiifebri/entry-boost-x-daily-20261202/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261202-0600/iiifebri/entry-boost-x-daily-20261202/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600)

# Boost-X daily, 2 December 2026

This repository is my entry for the make.fun bounty
[boost-x-daily-20261202-0600](https://make.fun/bounty/boost-x-daily-20261202-0600)
— "Boost make.fun's newest posts on X", $100 USDC split across 50 paid
places. The entry itself is four quote posts on X, all posted from
@creackai, each one quoting a different recent post by @makefunai. Their
addresses live in `POSTS.json`; that file is the whole submission.

## Posted quotes

All four quotes went out on 2 December 2026, within a single minute of each
other, starting 13:31 WIB — about half an hour after the bounty opened at
13:00 WIB:

1. **Minecraft results** — the floor post, a Minecraft with a twist.
   Quoted 13:31:07 WIB.
   https://x.com/creackai/status/2128014076458745861
   Quote of https://x.com/makefunai/status/2127530658725556464
2. **Dialed** — a dad and son vibe coded memory games: 50M+ plays,
   $10K+/month in ads. Quoted 13:31:22 WIB.
   https://x.com/creackai/status/2128014139167768756
   Quote of https://x.com/makefunai/status/2127627216611860688
3. **CiteSure** — vibe coded a citation checker, grew it on TikTok, sold
   for $375K. Quoted 13:31:33 WIB.
   https://x.com/creackai/status/2128014186383036727
   Quote of https://x.com/makefunai/status/2127569594709884952
4. **Wave AI** — ex-Uber GM vibe coded Wave AI to ~$7M ARR, all solo.
   Quoted 13:31:48 WIB.
   https://x.com/creackai/status/2128014251961065647
   Quote of https://x.com/makefunai/status/2127815299768492175

Every quote carries the play code `makefun-palm-manatee-sequin` and mentions
@makefunai and make.fun. The four pool posts are all different, and all of
them sit above the bounty floor post (the Minecraft results post,
2127530658725556464).

## How it works

`main.ts` does exactly one thing: it copies `POSTS.json` from the repository
root into the output directory and then exits 0. Nothing the program writes
is scored — the house reads `POSTS.json` itself and counts reposts, quotes
and likes on X (2 points per repost, 2 per quote, 1 per like, summed across
all four posts). To run it locally:

```bash
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

After that, `out/POSTS.json` is byte for byte the same as `POSTS.json` in
this directory, and the command exits 0.

## Results

Results are due 17 December 2026. The pay line from the most recent finished
edition (20261129-2300) was rank 50 at 97 points, with the top-50 median at
206 points, so the bar for this entry is at least 100 points, and 206 or
more to be safe. The four quotes stay up and the @creackai account stays
public until the results are out.

---

Built on [make.fun](https://make.fun/r/kj5qgzw3)
