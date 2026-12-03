#!/usr/bin/env node
// Builds the M1 Contribution Declaration (T31, issue #32) from the Canvas template
// TeamworkContribution.xlsx and the live GitHub data of the board.
//
// Usage (needs `gh` logged in with read access to the org project, and the exceljs package):
//   mkdir -p /tmp/xl && (cd /tmp/xl && npm i exceljs@4)
//   NODE_PATH=/tmp/xl/node_modules node build-contribution-declaration.js <template.xlsx> <out.xlsx>
//
// The Tasks sheet keeps the template's title, banners, areas and the list in column A.
// Each item gets its own row: rows are inserted inside an area when a member has more
// items than the template gives (cell A2: "You should add more based on your group's work"),
// and a Teamwork area is added below Reporting.
// Sheets added: "GitHub evidence" (one row per member), "PRs and issues" (one row per
// issue, pull request and review) and, when evidence/contributors-<repo>.png exist next to
// the output file, "Contributors screenshots" (Insights -> Contributors of each repo, TW-E01).

const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const ExcelJS = require('exceljs');

const ORG = 'RMIT-Squad-9-System-Architecture';
const CP = 'cps-customer-portal-master';
const CONTRACT = 'squad-9-room-scanner-api-contract';
const PMS = 'pms-master';
const REPOS = [CP, CONTRACT, PMS];
const REPO_TAG = { [CP]: '', [CONTRACT]: 'contract ', [PMS]: 'pms ' };
const BOARD = 4; // Customer-Portal-Board, org project number

// Roster order used in every official document (charter section 2).
const MEMBERS = [
  { login: 'trandat1305', name: 'Dat Tran Van', col: 'D' },
  { login: 'bnt-R', name: 'Bach Nguyen', col: 'G' },
  { login: 'damquan1001', name: 'Quan Le Dam', col: 'J' },
  { login: 'ddl0620', name: 'Lam Dao Duc', col: 'M' },
  { login: 'ngocbduong', name: 'Ngoc Duong Bao', col: 'P' },
];

// Areas of the Tasks sheet, top to bottom, with their rows in the template.
// Front-end and Back-end Development stay empty in M1. `team` is added below Reporting.
const AREAS = [
  { key: 'erd', name: 'ERD', rows: [6, 8] },
  { key: 'arch', name: 'Architecture', rows: [9, 17] },
  { key: 'ux', name: 'UX/UI', rows: [19, 24], m1Prefix: true },
  { key: 'fe', name: 'Front-end', rows: [25, 31], m1Prefix: true },
  { key: 'be', name: 'Back-end', rows: [32, 38], m1Prefix: true },
  { key: 'report', name: 'Reporting', rows: [39, 42], m1Prefix: true },
  { key: 'team', name: 'Teamwork', label: 'Teamwork', m1Prefix: true },
];
const BANNER_M2 = 18; // MILESTONE 2 banner row in the template, between arch and ux
const LABEL_AREA = {
  'data-model': 'erd',
  architecture: 'arch',
  'api-contract': 'arch',
  'ux-ui': 'ux',
  report: 'report',
  teamwork: 'team',
  minutes: 'team',
};
// Pull requests without a task code in their title that still belong to a task.
const PR_TASKS = {
  [`${CONTRACT}#3`]: ['T24'],
  [`${PMS}#1`]: ['T64'], // lecturer's PMS answers
  [`${PMS}#2`]: ['T64'], // partner squad and sub-regions
  [`${PMS}#4`]: ['T64'], // requirement PDFs of the PMS repo
};

// Wording an owner asked to add to their own row, by task code.
const TASK_NOTES = {
  T33: 'review part of the API contract', // Ngoc, before signing on 3/12
};

const gh = (args) => execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 64 << 20 });
const ghJson = (args) => JSON.parse(gh(args));

const fmt = (iso) => {
  if (!iso) return '';
  const d = new Date(new Date(iso).getTime() + 7 * 3600e3); // Vietnam time
  return `${d.getUTCDate()}/${d.getUTCMonth() + 1}/${d.getUTCFullYear()}`;
};
const fmtDeadline = (ymd) => (ymd ? ymd.split('-').reverse().map(Number).join('/') : '');
const taskCodes = (t) => [...new Set((t.match(/\bT\d{2}\b/g) || []))];
const taskOrder = (t) => Number(t.slice(1));
const prRef = (repo, n) => `${REPO_TAG[repo]}#${n}`;

function fetchIssues() {
  const list = ghJson(['issue', 'list', '--repo', `${ORG}/${CP}`, '--state', 'all', '--limit', '300',
    '--json', 'number,title,state,closedAt,assignees,labels,body,url,comments']);
  const byTask = {};
  for (const i of list) {
    const m = i.body && i.body.match(/<!-- task-id: (T\d+) -->/);
    if (!m) continue;
    const dl = i.body.match(/^\| T\d+ \|[^|]*\|[^|]*\| (\d{4}-\d{2}-\d{2}) \|/m);
    const labels = i.labels.map((l) => l.name);
    const area = labels.map((l) => LABEL_AREA[l]).find(Boolean);
    byTask[m[1]] = {
      task: m[1], number: i.number, title: i.title.trim(), state: i.state, closedAt: i.closedAt,
      assignees: i.assignees.map((a) => a.login), area, deadline: dl ? dl[1] : '', url: i.url,
      milestone2: labels.includes('enhancement'),
      comments: i.comments.map((c) => ({ login: c.author && c.author.login, at: c.createdAt })),
    };
  }
  return byTask;
}

// Board field "Peer reviewer" of every issue, by issue number.
function fetchPeerReviewers() {
  const q = `query($cursor:String){organization(login:"${ORG}"){projectV2(number:${BOARD}){items(first:100,after:$cursor){
    pageInfo{hasNextPage endCursor}
    nodes{content{... on Issue{number repository{name}}}
      fieldValueByName(name:"Peer reviewer"){... on ProjectV2ItemFieldSingleSelectValue{name}}}}}}}`;
  const out = {};
  let cursor = null;
  do {
    const args = ['api', 'graphql', '-f', `query=${q}`];
    if (cursor) args.push('-f', `cursor=${cursor}`);
    const page = ghJson(args).data.organization.projectV2.items;
    for (const n of page.nodes) {
      if (n.content && n.content.repository && n.content.repository.name === CP && n.fieldValueByName) {
        out[n.content.number] = n.fieldValueByName.name;
      }
    }
    cursor = page.pageInfo.hasNextPage ? page.pageInfo.endCursor : null;
  } while (cursor);
  return out;
}

function fetchPRs(repo) {
  const q = `query($cursor:String){repository(owner:"${ORG}",name:"${repo}"){pullRequests(first:50,after:$cursor){
    pageInfo{hasNextPage endCursor}
    nodes{number title url state createdAt mergedAt author{login}
      reviews(first:50){nodes{author{login} state submittedAt}}
      comments(first:100){nodes{author{login} createdAt}}}}}}`;
  const out = [];
  let cursor = null;
  do {
    const args = ['api', 'graphql', '-f', `query=${q}`];
    if (cursor) args.push('-f', `cursor=${cursor}`);
    const page = ghJson(args).data.repository.pullRequests;
    out.push(...page.nodes.map((p) => ({ ...p, repo })));
    cursor = page.pageInfo.hasNextPage ? page.pageInfo.endCursor : null;
  } while (cursor);
  return out;
}

function fetchContributors(repo) {
  try {
    return Object.fromEntries(ghJson(['api', `repos/${ORG}/${repo}/contributors`]).map((c) => [c.login, c.contributions]));
  } catch { return {}; }
}

(async () => {
  const [tpl, outFile] = process.argv.slice(2);
  if (!tpl || !outFile) { console.error('usage: build-contribution-declaration.js <template.xlsx> <out.xlsx>'); process.exit(1); }

  const tasks = fetchIssues();
  const peer = fetchPeerReviewers();
  for (const t of Object.values(tasks)) t.peer = peer[t.number] || '';
  const prs = REPOS.flatMap(fetchPRs);
  const contrib = Object.fromEntries(REPOS.map((r) => [r, fetchContributors(r)]));
  const generated = fmt(new Date().toISOString());
  const isMember = (login) => MEMBERS.some((m) => m.login === login);
  const codesOf = (p) => PR_TASKS[`${p.repo}#${p.number}`] || taskCodes(p.title);

  // Items per member and area.
  const items = Object.fromEntries(MEMBERS.map((m) => [m.login, Object.fromEntries(AREAS.map((a) => [a.key, []]))]));
  for (const t of Object.values(tasks).sort((a, b) => taskOrder(a.task) - taskOrder(b.task))) {
    if (t.milestone2 || !t.area) continue;
    for (const login of t.assignees) {
      if (!items[login]) continue;
      items[login][t.area].push({
        text: `${t.title} (#${t.number})${TASK_NOTES[t.task] ? `: ${TASK_NOTES[t.task]}` : ''}`, target: fmtDeadline(t.deadline),
        done: t.state === 'CLOSED' ? fmt(t.closedAt) : '',
      });
    }
  }

  // Reviews: one entry per member and reviewed task, in the area of that task.
  //  - a formal PR review by any member counts;
  //  - the board's Peer reviewer of the task also counts with a comment on a PR of the task
  //    or on the issue (TW-M02: review evidence "in the PR or in an issue comment").
  const reviews = {}; // login -> task -> {refs:Set, first, kinds:Set}
  const addReview = (login, code, ref, at, kind) => {
    const t = tasks[code];
    if (!isMember(login) || !t || !t.area || t.milestone2 || t.assignees.includes(login)) return;
    const e = ((reviews[login] ||= {})[code] ||= { refs: new Set(), first: at, kinds: new Set() });
    e.refs.add(ref);
    e.kinds.add(kind);
    if (at < e.first) e.first = at;
  };
  const commentReviews = []; // rows for the PRs and issues sheet
  for (const p of prs) {
    const author = p.author && p.author.login;
    for (const code of codesOf(p)) {
      for (const r of p.reviews.nodes) {
        const login = r.author && r.author.login;
        if (login && login !== author) addReview(login, code, `PR ${prRef(p.repo, p.number)}`, r.submittedAt, 'formal');
      }
      const t = tasks[code];
      if (!t || !t.peer || t.peer === author) continue;
      const cs = p.comments.nodes.filter((c) => c.author && c.author.login === t.peer).map((c) => c.createdAt).sort();
      if (cs.length) {
        addReview(t.peer, code, `PR ${prRef(p.repo, p.number)}`, cs[0], 'comment');
        commentReviews.push({ login: t.peer, repo: p.repo, number: p.number, title: `${p.title} (by ${author}; ${cs.length} comment(s), peer reviewer of ${code})`, state: p.state, at: cs[0], url: p.url });
      }
    }
  }
  for (const t of Object.values(tasks)) {
    if (!t.peer) continue;
    const cs = t.comments.filter((c) => c.login === t.peer).map((c) => c.at).sort();
    if (!cs.length) continue;
    addReview(t.peer, t.task, `issue #${t.number}`, cs[0], 'comment');
    commentReviews.push({ login: t.peer, repo: CP, number: t.number, title: `${t.title} (${cs.length} comment(s) on the issue, peer reviewer)`, state: t.state, at: cs[0], url: t.url });
  }
  for (const [login, byTask] of Object.entries(reviews)) {
    for (const code of Object.keys(byTask).sort((a, b) => taskOrder(a) - taskOrder(b))) {
      const t = tasks[code];
      const e = byTask[code];
      items[login][t.area].push({
        text: `Review of ${t.title} (${[...e.refs].join(', ')})`,
        target: fmtDeadline(t.deadline), done: fmt(e.first),
      });
    }
  }

  // ---- Tasks sheet ----
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(tpl);
  const ws = wb.getWorksheet('Tasks');

  // Keep the list in column A where the template has it, whatever rows are inserted.
  const colA = [];
  for (let r = 1; r <= ws.rowCount; r++) {
    const c = ws.getCell(`A${r}`);
    if (c.value !== null && c.value !== undefined && c.value !== '') colA.push({ r, value: c.value, style: { ...c.style } });
  }
  const blankAStyle = { ...ws.getCell(`A${ws.rowCount}`).style };
  const labelStyle = { ...ws.getCell('C39').style };

  // Unmerge everything; the merges are laid again after the rows are inserted.
  const headerMerges = [];
  for (const m of [...ws.model.merges]) {
    ws.unMergeCells(m);
    const top = Number(m.match(/\d+/)[0]);
    if (top <= 5) headerMerges.push(m);
  }
  // The template fixes row 10 at 13.5 pt, which cuts its text to one line.
  ws.getRow(10).height = undefined;

  // Rows each area needs: as many as the member with the most items, at least the template's.
  const need = {};
  for (const a of AREAS) {
    const most = Math.max(...MEMBERS.map((m) => items[m.login][a.key].length));
    const base = a.rows ? a.rows[1] - a.rows[0] + 1 : 0;
    need[a.key] = Math.max(base, most, a.rows ? 0 : 1);
  }
  // Insert from the bottom so the template rows above keep their numbers. 'i+' copies the
  // borders and fill of the row above, empty cells included (the template's area rows are empty).
  const blank = (n) => Array.from({ length: n }, () => []);
  const extraReport = need.report - 4;
  if (extraReport > 0) ws.insertRows(43, blank(extraReport), 'i+');
  ws.insertRows(43 + Math.max(0, extraReport), blank(need.team), 'i+');
  for (const a of [...AREAS].reverse()) {
    if (!a.rows || a.key === 'report') continue;
    const extra = need[a.key] - (a.rows[1] - a.rows[0] + 1);
    if (extra > 0) ws.insertRows(a.rows[1] + 1, blank(extra), 'i+');
  }

  // Final layout.
  let r = 6;
  const start = {};
  for (const a of AREAS) {
    if (a.key === 'ux') { // the MILESTONE 2 banner sits between Architecture and UX/UI
      ws.mergeCells(`C${r}:R${r}`);
      r += 1;
    }
    start[a.key] = r;
    ws.mergeCells(`C${r}:C${r + need[a.key] - 1}`);
    if (a.label) {
      ws.getCell(`C${r}`).value = a.label;
      ws.getCell(`C${r}`).style = labelStyle;
    }
    r += need[a.key];
  }
  const lastRow = r - 1;
  for (const m of headerMerges) ws.mergeCells(m);
  if (start.ux - 1 !== BANNER_M2 + (need.erd - 3) + (need.arch - 9)) throw new Error('banner moved unexpectedly');

  // Column A back to the template's rows.
  for (let k = 1; k <= Math.max(lastRow, ws.rowCount); k++) {
    const c = ws.getCell(`A${k}`);
    c.value = null;
    c.style = blankAStyle;
  }
  for (const a of colA) {
    const c = ws.getCell(`A${a.r}`);
    c.value = a.value;
    c.style = a.style;
  }

  const setCell = (addr, value) => {
    const c = ws.getCell(addr);
    c.value = value;
    c.alignment = { ...(c.alignment || {}), wrapText: true, vertical: 'top' };
  };
  ws.getCell('D2').value = 'SQUAD 9 - TEAM 18 (CUSTOMER PORTAL)';
  const colOf = (letter, off) => String.fromCharCode(letter.charCodeAt(0) + off);
  for (const m of MEMBERS) {
    ws.getCell(`${m.col}3`).value = `Name: ${m.name} (GitHub: ${m.login})`;
    for (const a of AREAS) {
      items[m.login][a.key].forEach((x, k) => {
        const row = start[a.key] + k;
        setCell(`${m.col}${row}`, (a.m1Prefix ? 'M1: ' : '') + x.text);
        setCell(`${colOf(m.col, 1)}${row}`, x.target || '-');
        setCell(`${colOf(m.col, 2)}${row}`, x.done || 'open');
      });
    }
  }

  // Contributors screenshots, taken by hand once the repos are public (TW-E02).
  const shotDir = path.join(path.dirname(path.resolve(outFile)), 'evidence');
  const shots = REPOS.map((repo) => ({ repo, file: path.join(shotDir, `contributors-${repo}.png`) })).filter((x) => fs.existsSync(x.file));
  const shotNote = shots.length ? `Sheet "Contributors screenshots" (${shots.map((x) => x.repo).join(', ')})` : 'to attach';

  // ---- GitHub evidence sheet ----
  const ev = wb.addWorksheet('GitHub evidence');
  ev.columns = [
    { header: 'Member (full name)', width: 20 }, { header: 'GitHub username', width: 16 },
    ...REPOS.map((repo) => ({ header: `Commits on main, ${repo} (as of ${generated})`, width: 20 })),
    { header: 'Board issues assigned (M1)', width: 14 }, { header: 'Pull requests authored, all three repos (merged / open)', width: 18 },
    { header: 'Formal PR reviews given', width: 14 }, { header: 'Review lines in Tasks (formal reviews and peer-reviewer comments)', width: 18 },
    { header: 'Commits links', width: 75 },
    { header: 'Contributors screenshot (after the repos are public, from 18:00 on 3/12)', width: 30 },
  ];
  const evRows = {};
  for (const m of MEMBERS) {
    const mine = prs.filter((p) => p.author && p.author.login === m.login);
    const merged = mine.filter((p) => p.state === 'MERGED').length;
    const open = mine.filter((p) => p.state === 'OPEN').length;
    const assigned = Object.values(tasks).filter((t) => !t.milestone2 && t.assignees.includes(m.login)).length;
    const given = prs.reduce((s, p) => s + p.reviews.nodes.filter((r) => r.author && r.author.login === m.login && p.author && p.author.login !== m.login).length, 0);
    const reviewLines = Object.keys(reviews[m.login] || {}).length;
    evRows[m.login] = { merged, open, given, reviewLines };
    const row = ev.addRow([m.name, m.login, ...REPOS.map((repo) => contrib[repo][m.login] || 0), assigned,
      `${merged} / ${open}`, given, reviewLines,
      REPOS.map((repo) => `https://github.com/${ORG}/${repo}/commits?author=${m.login}`).join('\n'), shotNote]);
    row.alignment = { wrapText: true, vertical: 'top' };
  }
  ev.addRow([]);
  ev.addRow(['No username contains both the first and the last name, so the full name is written next to each username (TW-E01).']);
  ev.getRow(1).font = { bold: true };
  ev.getRow(1).alignment = { wrapText: true, vertical: 'top' };

  // ---- PRs and issues sheet ----
  const li = wb.addWorksheet('PRs and issues');
  li.columns = [
    { header: 'Member', width: 16 }, { header: 'GitHub', width: 13 }, { header: 'Kind', width: 20 },
    { header: 'Repository', width: 30 }, { header: 'Number', width: 8 }, { header: 'Title', width: 80 },
    { header: 'State', width: 10 }, { header: 'Date (Vietnam time)', width: 14 }, { header: 'URL', width: 75 },
  ];
  for (const m of MEMBERS) {
    for (const t of Object.values(tasks).sort((a, b) => a.number - b.number)) {
      if (t.milestone2 || !t.assignees.includes(m.login)) continue;
      li.addRow([m.name, m.login, 'Issue (assigned)', CP, t.number, t.title, t.state.toLowerCase(),
        t.state === 'CLOSED' ? fmt(t.closedAt) : `due ${fmtDeadline(t.deadline)}`, t.url]);
    }
    for (const p of prs.filter((x) => x.author && x.author.login === m.login).sort((a, b) => a.createdAt.localeCompare(b.createdAt))) {
      li.addRow([m.name, m.login, 'Pull request', p.repo, p.number, p.title, p.state.toLowerCase(),
        p.mergedAt ? fmt(p.mergedAt) : fmt(p.createdAt), p.url]);
    }
    for (const p of prs) {
      if (!p.author || p.author.login === m.login) continue;
      const rs = p.reviews.nodes.filter((r) => r.author && r.author.login === m.login);
      if (!rs.length) continue;
      const first = rs.map((r) => r.submittedAt).sort()[0];
      li.addRow([m.name, m.login, 'Review', p.repo, p.number, `${p.title} (by ${p.author.login}; ${rs.map((r) => r.state.toLowerCase()).join(', ')})`,
        p.state.toLowerCase(), fmt(first), p.url]);
    }
    for (const c of commentReviews.filter((x) => x.login === m.login)) {
      li.addRow([m.name, m.login, 'Review (comment)', c.repo, c.number, c.title, c.state.toLowerCase(), fmt(c.at), c.url]);
    }
  }
  li.getRow(1).font = { bold: true };
  li.autoFilter = 'A1:I1';

  // ---- Contributors screenshots sheet ----
  if (shots.length) {
    const sh = wb.addWorksheet('Contributors screenshots');
    sh.getColumn(1).width = 120;
    let row = 1;
    for (const x of shots) {
      sh.getCell(`A${row}`).value = `${x.repo}: https://github.com/${ORG}/${x.repo}/graphs/contributors (file evidence/contributors-${x.repo}.png, taken ${fmt(fs.statSync(x.file).mtime.toISOString())})`;
      sh.getCell(`A${row}`).font = { bold: true };
      const id = wb.addImage({ filename: x.file, extension: 'png' });
      sh.addImage(id, { tl: { col: 0, row }, ext: { width: 896, height: 1120 } });
      row += 60;
    }
  }

  await wb.xlsx.writeFile(outFile);

  // Summary for the companion note.
  console.log(`Rows per area: ${AREAS.map((a) => `${a.name} ${start[a.key]}-${start[a.key] + need[a.key] - 1}`).join(', ')}`);
  for (const m of MEMBERS) {
    const a = items[m.login];
    const e = evRows[m.login];
    console.log(`${m.name}: ERD ${a.erd.length}, Architecture ${a.arch.length}, UX/UI ${a.ux.length}, Reporting ${a.report.length}, Teamwork ${a.team.length}; PRs merged/open ${e.merged}/${e.open}; formal reviews ${e.given}; review lines ${e.reviewLines}; commits ${REPOS.map((r) => contrib[r][m.login] || 0).join('/')}`);
  }
  const open = prs.filter((p) => p.state === 'OPEN' && isMember(p.author && p.author.login));
  console.log('Open PRs:', MEMBERS.map((m) => `${m.name}: ${open.filter((p) => p.author.login === m.login).map((p) => `${prRef(p.repo, p.number)} (${codesOf(p).join(', ')})`).join(', ')}`).join(' | '));
})();
