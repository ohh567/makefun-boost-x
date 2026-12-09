// Entry program for the make.fun "Boost make.fun's newest posts on X" bounty.
// Node 22, standard library only, no network access.
// What this entry really is: four quote posts on X from @ohh567_, each quoting
// a different post by @makefunai and carrying make.fun plus the play code.
// This program does the one mechanical job the grader asks of it: it takes
// POSTS.json from the repository root and places an identical copy in the
// output directory, then exits with code 0. The house scores the posts on X,
// not anything this program writes.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function handOverPosts(): void {
  const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
  const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const sourceFile = join(sourceDir, 'POSTS.json');
  const targetFile = join(targetDir, 'POSTS.json');

  if (!existsSync(sourceFile)) {
    console.error(`POSTS.json not found in ${sourceDir}`);
    process.exit(1);
  }
  mkdirSync(targetDir, { recursive: true });
  const content = readFileSync(sourceFile, 'utf8');
  writeFileSync(targetFile, content);
}

handOverPosts();
