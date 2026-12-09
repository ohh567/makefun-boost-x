// make.fun boost-posts entry (Node 22, standard library only).
// The entry is four quote posts on X from @ohh567_; this program only hands
// their addresses over: it reads POSTS.json at the repository root and writes
// the same bytes to the output directory, then exits 0. The house scores the
// posts themselves (reposts, quotes and likes on X), not anything here.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
const posts = readFileSync(join(botDir, 'POSTS.json'));
writeFileSync(join(outDir, 'POSTS.json'), posts);
