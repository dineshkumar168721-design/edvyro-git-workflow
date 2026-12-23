#!/usr/bin/env node
// check-repo.mjs: checks your Task 1 repository and says what is still missing.
//   node tools/check-repo.mjs                      (inside your repository)
//   node tools/check-repo.mjs ../canteen-queue     (or give the folder)
//   node tools/check-repo.mjs --online             (also asks GitHub about protection, pull requests and releases)
//   node tools/check-repo.mjs --md                 (a Markdown table to paste into your write-up)
// It only reads: it never commits, pushes or changes a setting. Run "git fetch --all --tags" first, so the merges and
// tags made on GitHub are here too. --online needs a public repository; GITHUB_TOKEN (optional) raises GitHub's limit
// of 60 questions an hour.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const VALUE_OPTIONS = new Set(['--github', '--api']);
const option = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const positional = args.filter((a, i) => !a.startsWith('--') && !VALUE_OPTIONS.has(args[i - 1]));
const folder = path.resolve(positional[0] || '.');
const online = args.includes('--online') || Boolean(option('--github'));
const results = [];
const add = (status, check, detail) => results.push({ status, check, detail });

function git(...gitArgs) {
  return execFileSync('git', gitArgs, { cwd: folder, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64 * 1024 * 1024 }).trim();
}
function tryGit(...gitArgs) {
  try {
    return git(...gitArgs);
  } catch {
    return null;
  }
}
const lines = (text) => (text || '').split('\n').filter(Boolean);

if (!existsSync(folder)) {
  console.error(`${folder} does not exist.`);
  process.exit(2);
}
if (tryGit('--version') === null) {
  console.error('git was not found. Install Git, open a new terminal and try again.');
  process.exit(2);
}
const root = tryGit('rev-parse', '--show-toplevel');
if (!root) {
  console.error(`${folder} is not inside a git repository. Run this in your repository, or give its folder.`);
  process.exit(2);
}
const read = (rel) => {
  const p = path.join(root, rel);
  return existsSync(p) ? readFileSync(p, 'utf8') : null;
};

// ---- branch and remote
const branches = lines(tryGit('branch', '--all', '--format=%(refname:short)'));
const ref = branches.includes('origin/main') ? 'origin/main' : branches.includes('main') ? 'main' : null;
if (ref) add('PASS', 'Main branch', `checking ${ref}`);
else if (branches.some((b) => b === 'master' || b === 'origin/master')) add('WARN', 'Main branch', 'the branch is called master: rename it to main (git branch -m master main)');
else add('FAIL', 'Main branch', 'no main branch yet: make the first commit on main and push it');

const remote = tryGit('remote', 'get-url', 'origin');
if (!remote) add('FAIL', 'GitHub remote', 'no remote called origin: create the repository on GitHub and push to it');
else if (/github\.com[:/]/i.test(remote)) add('PASS', 'GitHub remote', remote.replace(/\/\/[^@/]+@/, '//'));
else add('WARN', 'GitHub remote', 'origin does not point at github.com');

// ---- files
const readme = read('README.md');
const SECTIONS = [
  ['how to run it', /^#{1,3}\s.*\b(run|start|use|install)/im],
  ['how we work (branches and pull requests)', /^#{1,3}\s.*\b(work|workflow|contribut|branch)/im],
  ['the merge conflict story', /^#{1,3}\s.*conflict/im],
  ['releases', /^#{1,3}\s.*\b(release|version|changelog)/im],
];
if (!readme) add('FAIL', 'README', 'README.md is missing');
else {
  const missing = SECTIONS.filter(([, re]) => !re.test(readme)).map(([name]) => name);
  const unfinished = (readme.match(/_Write this section[^_]*_/g) || []).length;
  if (missing.length) add('FAIL', 'README', `no section about: ${missing.join('; ')}`);
  else if (unfinished) add('WARN', 'README', `${unfinished} section(s) still say "Write this section"`);
  else add('PASS', 'README', 'has run, how-we-work, conflict and release sections');
}

const ignore = read('.gitignore');
if (!ignore) add('FAIL', '.gitignore', '.gitignore is missing');
else {
  const want = [['node_modules', /node_modules/], ['.env', /^\.env\b/m], ['OS files (.DS_Store or Thumbs.db)', /\.DS_Store|Thumbs\.db/i]];
  const missing = want.filter(([, re]) => !re.test(ignore)).map(([name]) => name);
  add(missing.length ? 'WARN' : 'PASS', '.gitignore', missing.length ? `add: ${missing.join(', ')}` : 'ignores node_modules, .env and OS files');
}

const TEMPLATES = ['.github/pull_request_template.md', '.github/PULL_REQUEST_TEMPLATE.md', 'docs/pull_request_template.md', 'pull_request_template.md'];
const template = TEMPLATES.find((t) => existsSync(path.join(root, t)));
add(template ? 'PASS' : 'FAIL', 'Pull request template', template || 'add .github/pull_request_template.md (see templates/ in the pack)');
add(read('CHANGELOG.md') ? 'PASS' : 'WARN', 'CHANGELOG.md', read('CHANGELOG.md') ? 'present' : 'missing: add one so each release lists its changes');

// ---- history: pull requests, branch names, direct commits
const prOf = (subject) => {
  const merge = /^Merge pull request #(\d+) from (\S+)/.exec(subject);
  if (merge) return { number: Number(merge[1]), branch: merge[2].replace(/^[^/]+\//, '') };
  const squash = /\(#(\d+)\)\s*$/.exec(subject);
  return squash ? { number: Number(squash[1]), branch: null } : null;
};
const history = lines(tryGit('log', '--first-parent', '--format=%H%x09%P%x09%s', ref || 'HEAD')).map((row) => {
  const [hash, parents, ...rest] = row.split('\t');
  return { hash, parents: parents.split(' ').filter(Boolean), subject: rest.join('\t') };
});
const merged = history.map((c) => ({ ...c, pr: prOf(c.subject) })).filter((c) => c.pr);
const numbers = [...new Set(merged.map((c) => c.pr.number))].sort((a, b) => a - b);
if (numbers.length >= 3) add('PASS', 'Merged pull requests', `${numbers.length} in the history of ${ref}: #${numbers.join(', #')}`);
else {
  add('FAIL', 'Merged pull requests', `${numbers.length} found; the task needs at least 3. "Rebase and merge" leaves no number in the history: `
    + 'use "Create a merge commit" or "Squash and merge", or check with --online.');
}
const named = merged.map((c) => c.pr.branch).filter(Boolean);
if (named.length) {
  const odd = named.filter((b) => !/^(feature|fix|docs|chore|test|refactor|ci|build|perf|style|lab)\/[a-z0-9][a-z0-9._-]*$/.test(b));
  add(odd.length ? 'WARN' : 'PASS', 'Branch names', odd.length ? `not type/short-name: ${odd.join(', ')}` : `${named.length} merged branch(es), all named type/short-name`);
} else if (merged.length) add('INFO', 'Branch names', 'squash merges do not record the branch name: list your branches in the record');

const oldestPr = history.findLastIndex((c) => prOf(c.subject));
if (oldestPr >= 0) {
  const direct = history.slice(0, oldestPr).filter((c) => c.parents.length < 2 && !prOf(c.subject));
  add(direct.length ? 'WARN' : 'PASS', 'Changes through pull requests', direct.length
    ? `${direct.length} commit(s) reached main without a pull request after the first one, e.g. "${direct[0].subject}". Protect main.`
    : 'every change after the first pull request came through one');
}

// ---- a resolved conflict: a merge whose two parents clash when merged again
const canMergeTree = tryGit('merge-tree', '--write-tree', '--name-only', '--no-messages', 'HEAD', 'HEAD') !== null;
let conflict = null;
if (canMergeTree) {
  for (const row of lines(tryGit('rev-list', '--merges', '--parents', ref || 'HEAD')).slice(0, 300)) {
    const [hash, first, second] = row.split(' ');
    if (!second) continue;
    try {
      execFileSync('git', ['merge-tree', '--write-tree', '--name-only', '--no-messages', first, second], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    } catch (err) {
      if (err.status === 1) {
        conflict = { hash, files: lines(String(err.stdout || '')).slice(1) };
        break;
      }
    }
  }
}
if (conflict) add('PASS', 'Resolved merge conflict', `merge ${conflict.hash.slice(0, 7)} resolved a conflict in ${conflict.files.join(', ') || 'a file'}`);
else if (!canMergeTree) add('INFO', 'Resolved merge conflict', 'this check needs Git 2.38 or newer; update Git, and explain the conflict in README');
else add('WARN', 'Resolved merge conflict', 'no merge in the history resolved a conflict. Run tools/conflict-lab.mjs; if you rebased instead, say so in README.');

// ---- release tags
const tags = lines(tryGit('for-each-ref', 'refs/tags', '--format=%(refname:short)%09%(objecttype)')).map((row) => row.split('\t'));
const versions = tags.filter(([name]) => /^v\d+\.\d+\.\d+$/.test(name));
if (!versions.length) {
  add('FAIL', 'Release tag', tags.length ? `tags found (${tags.map(([n]) => n).join(', ')}), but none like v0.1.0`
    : 'no tags here: make a release such as v0.1.0, then run git fetch --tags');
} else {
  const annotated = versions.filter(([, type]) => type === 'tag').map(([n]) => n);
  add('PASS', 'Release tag', `${versions.map(([n]) => n).join(', ')}${annotated.length ? ` (annotated: ${annotated.join(', ')})` : ' (lightweight, made on GitHub: fine when the release has notes)'}`);
}

// ---- commit messages
const VAGUE = /^(update[sd]?|fix(e[sd])?|changes?|wip|minor|test(ing)?|commit|stuff|misc|done|final|edit(s|ed)?|asdf+|\.+)$/i;
const subjects = lines(tryGit('log', '--no-merges', '--format=%s', ref || 'HEAD'));
if (!subjects.length) add('FAIL', 'Commit messages', 'no commits yet');
else {
  const bad = subjects.filter((s) => VAGUE.test(s.trim()) || s.trim().split(/\s+/).length < 2 || s.length > 72);
  const share = bad.length / subjects.length;
  add(share > 0.2 ? 'WARN' : 'PASS', 'Commit messages', bad.length
    ? `${bad.length} of ${subjects.length} are vague, one word or over 72 characters, e.g. "${bad[0].slice(0, 60)}"`
    : `${subjects.length} commits, all specific and 72 characters or fewer`);
}

// ---- secrets, big files, uncommitted work
const tracked = (tryGit('ls-files', '-z') || '').split('\0').filter(Boolean);
const envFiles = tracked.filter((f) => /(^|\/)\.env(\.|$)/.test(f) && !f.endsWith('.env.example'));
const PLACEHOLDER = /^(pass(word)?|pw|secret|changeme\w*|example|x+|\*+|<[^>]*>|\$\{[^}]*\}|your[-_]\w*)$/i;
const PATTERNS = [
  ['a private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['an AWS access key', /\bAKIA[0-9A-Z]{16}\b/],
  ['a GitHub token', /\bgh[pousr]_[A-Za-z0-9]{36,}\b/],
];
const leaks = [];
for (const file of tracked) {
  const full = path.join(root, file);
  let text;
  try {
    text = readFileSync(full);
  } catch {
    continue;
  }
  if (text.length > 1024 * 1024 || text.includes(0)) continue;
  const s = text.toString('utf8');
  for (const [what, re] of PATTERNS) if (re.test(s)) leaks.push(`${what} in ${file}`);
  for (const m of s.matchAll(/[a-z][a-z0-9+.-]*:\/\/[^\s:@/]+:([^\s@/]{3,})@/gi)) {
    if (!PLACEHOLDER.test(m[1])) leaks.push(`a password inside an address in ${file}`);
  }
}
if (envFiles.length || leaks.length) {
  add('FAIL', 'Secrets', [envFiles.length ? `.env file(s) committed: ${envFiles.join(', ')}` : '', ...new Set(leaks)].filter(Boolean).join('; ')
    + '. Remove them, change the password or key, and add .env to .gitignore.');
} else add('PASS', 'Secrets', 'no .env file, key or password found in the tracked files');

try {
  const objects = tryGit('rev-list', '--objects', '--all');
  const out = objects ? execFileSync('git', ['cat-file', '--batch-check=%(objecttype) %(objectsize) %(rest)'],
    { cwd: root, input: `${objects}\n`, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }) : '';
  const big = lines(out).map((row) => row.split(' ')).filter(([type, size]) => type === 'blob' && Number(size) > 5 * 1024 * 1024)
    .map(([, size, ...name]) => `${name.join(' ')} (${(Number(size) / 1048576).toFixed(1)} MB)`);
  add(big.length ? 'WARN' : 'PASS', 'Large files', big.length ? `over 5 MB in the history: ${big.slice(0, 3).join(', ')}` : 'nothing over 5 MB in the history');
} catch {
  add('INFO', 'Large files', 'could not list the history objects');
}

const dirty = lines(tryGit('status', '--porcelain'));
add(dirty.length ? 'WARN' : 'PASS', 'Working tree', dirty.length ? `${dirty.length} uncommitted change(s): commit them on a branch or discard them` : 'clean');

// ---- online: what only GitHub knows
async function askGitHub() {
  const slug = option('--github') || (/github\.com[:/]([^/\s]+\/[^/\s]+?)(?:\.git)?\/?$/i.exec(remote || '') || [])[1];
  if (!slug) {
    add('FAIL', 'GitHub (online)', 'cannot tell which repository: give --github owner/name');
    return;
  }
  const api = (option('--api') || 'https://api.github.com').replace(/\/+$/, '');
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'check-repo-script' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const get = async (p) => {
    const res = await fetch(`${api}${p}`, { headers, signal: AbortSignal.timeout(15000) });
    if ((res.status === 403 || res.status === 429) && res.headers.get('x-ratelimit-remaining') === '0') {
      throw new Error('GitHub\'s limit of questions per hour is used up: wait an hour, or set GITHUB_TOKEN');
    }
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`GitHub answered ${res.status} for ${p}`);
    return res.json();
  };
  const repo = await get(`/repos/${slug}`);
  if (!repo) {
    add('FAIL', 'Public repository', `${slug} was not found: is it public, and is the name right?`);
    return;
  }
  add(repo.private ? 'FAIL' : 'PASS', 'Public repository', repo.private ? 'the repository is private; the task asks for a public one' : repo.html_url);
  const branch = repo.default_branch || 'main';
  if (branch !== 'main') add('WARN', 'Default branch', `GitHub's default branch is ${branch}; the task uses main`);
  const rules = (await get(`/repos/${slug}/rules/branches/${encodeURIComponent(branch)}`)) || [];
  const types = new Set(rules.map((r) => r.type));
  const prRule = rules.find((r) => r.type === 'pull_request');
  if (prRule) {
    const approvals = prRule.parameters?.required_approving_review_count ?? 0;
    const extras = [types.has('non_fast_forward') ? 'force pushes blocked' : '', types.has('deletion') ? 'deletion blocked' : ''].filter(Boolean);
    add('PASS', 'Main is protected', `a ruleset requires pull requests on ${branch} (${approvals} approval${approvals === 1 ? '' : 's'} needed)${extras.length ? `, ${extras.join(', ')}` : ''}`);
  } else {
    const info = await get(`/repos/${slug}/branches/${encodeURIComponent(branch)}`);
    if (info?.protected) add('PASS', 'Main is protected', `${branch} has a branch protection rule`);
    else add('FAIL', 'Main is protected', `nothing requires pull requests on ${branch}: add a ruleset (guides/protect-main.md)`);
  }
  if (types.has('required_status_checks')) add('INFO', 'Required checks', 'status checks are already required (that is Task 2)');

  const pulls = ((await get(`/repos/${slug}/pulls?state=closed&per_page=50`)) || []).filter((p) => p.merged_at);
  add(pulls.length >= 3 ? 'PASS' : 'FAIL', 'Merged pull requests (GitHub)', `${pulls.length} merged`);
  const words = (body) => String(body || '').replace(/<!--[\s\S]*?-->/g, '').replace(/^#+.*$/gm, '').replace(/^\s*[-*]\s*\[[ xX]?\].*$/gm, '').trim();
  const thin = pulls.filter((p) => words(p.body).length < 40).map((p) => `#${p.number}`);
  if (pulls.length) add(thin.length ? 'WARN' : 'PASS', 'Pull request descriptions', thin.length ? `too short, or still the empty template: ${thin.join(', ')}` : 'every merged pull request explains itself');
  const recent = pulls.slice(0, 5);
  let reviewed = 0;
  for (const p of recent) {
    const reviews = (await get(`/repos/${slug}/pulls/${p.number}/reviews`)) || [];
    const notes = (await get(`/repos/${slug}/pulls/${p.number}/comments`)) || [];
    const talk = (await get(`/repos/${slug}/issues/${p.number}/comments`)) || [];
    if (reviews.length || notes.length || talk.length) reviewed += 1;
  }
  if (recent.length) {
    add(reviewed >= Math.min(3, recent.length) ? 'PASS' : 'WARN', 'Reviews', `${reviewed} of the ${recent.length} most recent merged pull requests have a review or a comment`);
  }
  const releases = ((await get(`/repos/${slug}/releases?per_page=20`)) || []).filter((r) => !r.draft);
  const withNotes = releases.filter((r) => String(r.body || '').trim().length >= 40);
  if (!releases.length) add('FAIL', 'Release (GitHub)', 'no published release yet');
  else add(withNotes.length ? 'PASS' : 'WARN', 'Release (GitHub)', withNotes.length ? `${withNotes[0].tag_name} has release notes` : `${releases[0].tag_name} has no real notes yet`);
}

if (online) {
  try {
    await askGitHub();
  } catch (err) {
    add('FAIL', 'GitHub (online)', err.cause?.code || err.message);
  }
}

if (args.includes('--md')) {
  console.log('| Check | Result | Detail |\n|---|---|---|');
  for (const r of results) console.log(`| ${r.check} | ${r.status} | ${r.detail.replace(/\|/g, '\\|')} |`);
} else {
  for (const r of results) console.log(`${r.status.padEnd(5)} ${r.check}: ${r.detail}`);
}
const fails = results.filter((r) => r.status === 'FAIL').length;
const warns = results.filter((r) => r.status === 'WARN').length;
console.log(`\n${fails} FAIL, ${warns} WARN. ${fails ? 'Fix the FAIL lines before you submit.' : warns ? 'Fix or explain each WARN in your record.' : 'Ready to submit.'}`);
process.exitCode = fails ? 1 : 0;
