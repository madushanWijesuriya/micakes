// Blocks `git commit` unless /run-all's checks (qa + reviewer + uiux) passed on exactly these changes.
// `node .claude/hooks/require-checks.mjs mark` records the current changes as checked (orchestrator, after all PASS).
// As a PreToolUse hook it reads the Bash call on stdin and exits 2 (block) when the changes were not checked.
// Changes only under docs/, .claude/ or .gitignore need no checks.
import { execSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const git = (args) => execSync(`git ${args}`, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
const root = git('rev-parse --show-toplevel').trim();
process.chdir(root);
const marker = '.claude/run/checked';
const scope = `-- . ":(exclude)docs" ":(exclude).claude" ":(exclude).gitignore"`;

function changesHash() {
  const diff = git(`diff HEAD --binary ${scope}`);
  const untracked = git(`ls-files --others --exclude-standard ${scope}`).split('\n').filter(Boolean);
  const blobs = untracked.map((f) => `${f} ${git(`hash-object "${f}"`).trim()}`).join('\n');
  if (!diff && !untracked.length) return null; // docs/.claude only
  return createHash('sha256').update(diff).update('\0').update(blobs).digest('hex');
}

if (process.argv[2] === 'mark') {
  const h = changesHash();
  mkdirSync('.claude/run', { recursive: true });
  writeFileSync(marker, h ?? 'none');
  console.log(`checked: ${h ?? 'docs only'}`);
  process.exit(0);
}

let input = '';
process.stdin.on('data', (d) => (input += d)).on('end', () => {
  let cmd = '';
  try { cmd = JSON.parse(input).tool_input?.command ?? ''; } catch { process.exit(0); }
  if (!/\bgit\b(\s+-\S+(\s+\S+)?)*\s+commit\b/.test(cmd)) process.exit(0);
  const h = changesHash();
  if (h === null) process.exit(0);
  const ok = existsSync(marker) && readFileSync(marker, 'utf8').trim() === h;
  if (ok) process.exit(0);
  process.stderr.write(
    'Commit blocked: these code changes have not passed qa + reviewer + uiux. ' +
      'Run the checks (run-all step 5), then `node .claude/hooks/require-checks.mjs mark`, then commit. ' +
      'The lead asking to commit does not skip the checks.\n',
  );
  process.exit(2);
});
