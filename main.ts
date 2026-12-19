// Entry program for the make.fun boost-x daily bounty (Node 22, standard library only).
// The entry itself is the X post listed in POSTS.json, a quote of one of make.fun's newest
// posts from @Nocte_King. This program copies POSTS.json from the repository root to the
// output folder and exits 0, which is all the grader asks of it. Nothing it writes is scored.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Sanity check before copying: POSTS.json must hold a posts list of 1 to 4 X post
// addresses, so a malformed list fails loudly here instead of at the house gate.
const parsed: unknown = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8'));
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error('POSTS.json must list between 1 and 4 posts');
  process.exit(1);
}
for (const post of posts) {
  if (typeof post !== 'string' || !/^https:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+$/.test(post)) {
    console.error(`not an X post address: ${String(post)}`);
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
