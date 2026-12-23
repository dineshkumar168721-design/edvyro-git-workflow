#!/usr/bin/env node
// conflict-lab.mjs: sets up a merge conflict on purpose, safely, so you can practise resolving one.
//   node tools/conflict-lab.mjs                  (inside your repository, on a clean main)
//   node tools/conflict-lab.mjs ../canteen-queue
// It makes two branches from main that change the same line of config/queue.json in two different ways:
//   lab/faster-counter    "averageServiceSeconds": 75
//   lab/slower-counter    "averageServiceSeconds": 120
// It commits once on each branch and goes back to main. It never pushes: you push both and open two pull requests.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const folder = path.resolve(process.argv[2] || '.');
const FILE = 'config/queue.json';
const LINE = /("averageServiceSeconds"\s*:\s*)\d+/;
const LAB = [
  { branch: 'lab/faster-counter', seconds: 75, message: 'Lower the average service time to 75 seconds', why: 'two counters are open at lunch' },
  { branch: 'lab/slower-counter', seconds: 120, message: 'Raise the average service time to 120 seconds', why: 'the new thali takes longer to serve' },
];

const git = (...args) => execFileSync('git', args, { cwd: folder, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
function stop(message) {
  console.error(`Stopped: ${message}`);
  process.exit(1);
}

if (!existsSync(folder)) stop(`${folder} does not exist.`);
let top = '';
try {
  top = git('rev-parse', '--show-toplevel');
} catch {
  stop(`${folder} is not a git repository (or Git is not installed).`);
}
const file = path.join(top, FILE);
if (!existsSync(file)) stop(`${FILE} is missing. Copy it from the pack's repo-starter folder and merge it into main first.`);
if (git('status', '--porcelain')) stop('there are uncommitted changes. Commit or discard them first (git status lists them).');
const current = git('rev-parse', '--abbrev-ref', 'HEAD');
if (current !== 'main') stop(`you are on ${current}. Switch to main first: git switch main`);
const existing = git('branch', '--list', 'lab/*').split('\n').map((b) => b.replace(/^[*+ ]+/, '').trim()).filter(Boolean);
if (existing.length) stop(`the lab branches already exist (${existing.join(', ')}). Delete them first: git branch -D ${existing.join(' ')}`);
const text = readFileSync(file, 'utf8');
if (!LINE.test(text)) stop(`${FILE} has no "averageServiceSeconds" line.`);

const made = [];
try {
  for (const lab of LAB) {
    git('switch', '-c', lab.branch, 'main');
    made.push(lab.branch);
    writeFileSync(file, text.replace(LINE, `$1${lab.seconds}`));
    git('add', FILE);
    git('commit', '-m', lab.message, '-m', `Why: ${lab.why}. Made by tools/conflict-lab.mjs for the merge conflict practice.`);
    console.log(`Made ${lab.branch}: averageServiceSeconds is now ${lab.seconds} there.`);
    git('switch', 'main');
  }
} catch (err) {
  const detail = String(err.stderr || err.message).trim().split('\n')[0];
  // Undo this run's half-made work, so running it again starts clean.
  let tidy = true;
  try {
    git('switch', '--discard-changes', 'main');
  } catch {
    tidy = false;
  }
  for (const branch of made) {
    try {
      git('branch', '-D', branch);
    } catch {
      tidy = false;
    }
  }
  stop(`git said: ${detail}\n${tidy ? 'Nothing was changed: the lab branches made by this run were removed again.'
    : 'Run git switch main, then git branch -D lab/faster-counter lab/slower-counter.'} If Git asked who you are, run `
    + 'git config --global user.name "Your Name" and git config --global user.email "you@example.com". Then run this again.');
}

console.log(`
Next steps (guides/merge-conflicts.md has pictures of each one):
  1. git push -u origin lab/faster-counter
     git push -u origin lab/slower-counter
  2. On GitHub, open a pull request for each branch into main.
  3. Review and merge the faster-counter pull request first.
  4. The slower-counter pull request now says it has conflicts. Resolve them on GitHub ("Resolve conflicts"), or on
     your computer: git switch lab/slower-counter, git merge origin/main, fix ${FILE}, git add, git commit, git push.
  5. Agree the real value with your reviewer, merge, and write the story in README under "Merge conflict story".`);
