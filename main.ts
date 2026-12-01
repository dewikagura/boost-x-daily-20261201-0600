// Boost-X entry for boost-x-daily-20261201-0600 (Node 22, standard library only).
//
// What this program does, in its own words: it reads the list of the entrant's
// own X posts from POSTS.json at the repository root, checks that the list is
// well formed (an object with a "posts" array of one to four post addresses),
// and writes the same list, byte for byte deterministic, to /output/POSTS.json.
// Nothing it writes is scored — the house reads POSTS.json from the repository
// and the posts themselves from X. The program exits 0 on success and 1 on any
// malformed input, so a bad list fails loudly instead of passing silently.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR: string = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR: string = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One of the entrant's own posts, as X's Share button gives it.
const POST_ADDRESS = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[0-9]+$/;

function fail(message: string): never {
  console.error(`boost-x entry: ${message}`);
  process.exit(1);
}

const raw: string = (() => {
  try {
    return readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
  } catch (err) {
    fail(`could not read POSTS.json from ${BOT_DIR}: ${(err as Error).message}`);
  }
})();

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

const posts: unknown =
  parsed !== null && typeof parsed === 'object'
    ? (parsed as Record<string, unknown>).posts
    : undefined;

if (!Array.isArray(posts)) {
  fail('POSTS.json must be an object with a "posts" array');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`POSTS.json must name 1 to 4 posts, got ${posts.length}`);
}
for (const address of posts) {
  if (typeof address !== 'string' || !POST_ADDRESS.test(address)) {
    fail(`not a post address: ${String(address)}`);
  }
}
if (new Set(posts).size !== posts.length) {
  fail('POSTS.json names the same post twice');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const out: string = JSON.stringify({ posts }, null, 2) + '\n';
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), out, 'utf8');

// Round-trip check: what was written must parse back to the same list, so the
// two runs the grader does can never disagree about the bytes on disk.
const back: unknown = JSON.parse(readFileSync(join(OUTPUT_DIR, 'POSTS.json'), 'utf8'));
const backPosts: unknown =
  back !== null && typeof back === 'object'
    ? (back as Record<string, unknown>).posts
    : undefined;
if (
  !Array.isArray(backPosts) ||
  backPosts.length !== posts.length ||
  backPosts.some((address, i) => address !== posts[i])
) {
  fail('round-trip check failed: /output/POSTS.json does not match the input');
}
