// boost-x-daily-20261202-0600 - "Boost make.fun's newest posts on X" ($100 USDC, 50 places).
// Bot purpose: copy POSTS.json (the 4 @creackai quote posts) from the repo root to out/ and exit 0.
// Pool posts quoted (4 different @makefunai posts, all above the floor post):
//   D1 Minecraft results - https://x.com/makefunai/status/2127530658725556464
//   D2 Dialed - https://x.com/makefunai/status/2127627216611860688
//   D3 CiteSure - https://x.com/makefunai/status/2127569594709884952
//   D4 Wave AI - https://x.com/makefunai/status/2127815299768492175
// Play code (n=0, in all four quotes): makefun-palm-manatee-sequin
//
// Scoring & results (F12, final edisi 20261129-2300):
//   Garis bayar rank 50 = 97 poin; median top-50 = 206 poin.
//   Target minimal >=100 poin, aman >=206 poin. Hasil due 17 Des 2026.
//   Jendela engagement: keempat quote diposting 2 Des 2026 13:31 WIB, sekitar
//   31 menit setelah bounty buka (13:00 WIB). Makin cepat posting, makin
//   besar jendela engagement yang tersisa sebelum hasil keluar.
//
// A working entry for a make.fun boost-posts bounty (Node 22, standard library only): it copies POSTS.json from the
// repository root to /output/POSTS.json and exits 0, which is all the program has to do. The entry is the posts
// themselves: posts of your own on X, all from one account, each quoting or replying directly to a different one of
// make.fun's newest posts on x.com/makefunai, make.fun or @makefunai and your play code in each one's own words; the
// house reads POSTS.json from the repository, and their reposts, quotes and likes from X. Nothing this program writes is scored.
//
// The POSTS.json this starter ships holds a placeholder address, so the house refuses it as it stands, before grading.
// Replace it with your posts' addresses before you submit.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
