#!/usr/bin/env node
// Builds the M1 Contribution Declaration (T31, issue #32) from the Canvas template
// TeamworkContribution.xlsx and the live GitHub data of the board.
//
// Usage (needs `gh` logged in and the exceljs package):
//   mkdir -p /tmp/xl && (cd /tmp/xl && npm i exceljs@4)
//   NODE_PATH=/tmp/xl/node_modules node build-contribution-declaration.js <template.xlsx> <out.xlsx>
//
// The Tasks sheet keeps the template's structure; only cells are filled.
// Two sheets are added: "GitHub evidence" (one row per member) and
// "PRs and issues" (one row per issue, pull request and review).

const { execFileSync } = require('child_process');
const ExcelJS = require('exceljs');

const ORG = 'RMIT-Squad-9-System-Architecture';
const CP = 'cps-customer-portal-master';
const CONTRACT = 'squad-9-room-scanner-api-contract';

// Roster order used in every official document (charter section 2).
const MEMBERS = [
  { login: 'trandat1305', name: 'Dat Tran Van', col: 'D' },
  { login: 'bnt-R', name: 'Bach Nguyen', col: 'G' },
  { login: 'damquan1001', name: 'Quan Le Dam', col: 'J' },
  { login: 'ddl0620', name: 'Lam Dao Duc', col: 'M' },
  { login: 'ngocbduong', name: 'Ngoc Duong Bao', col: 'P' },
];

// Template rows of each area (Tasks sheet). Front-end and Back-end Development stay empty in M1.
const AREAS = {
  erd: { rows: [6, 8], m1Banner: false },
  arch: { rows: [9, 17], m1Banner: false },
  ux: { rows: [19, 24], m1Banner: true },
  report: { rows: [39, 42], m1Banner: true },
};
const LABEL_AREA = {
  'data-model': 'erd',
  architecture: 'arch',
  'api-contract': 'arch',
  'ux-ui': 'ux',
  report: 'report',
  teamwork: 'report',
  minutes: 'report',
};
// Pull requests without a task code in their title that still belong to a task.
const PR_TASKS = { [`${CONTRACT}#3`]: ['T24'] };

const gh = (args) => execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 64 << 20 });
const ghJson = (args) => JSON.parse(gh(args));

const fmt = (iso) => {
  if (!iso) return '';
  const d = new Date(new Date(iso).getTime() + 7 * 3600e3); // Vietnam time
  return `${d.getUTCDate()}/${d.getUTCMonth() + 1}/${d.getUTCFullYear()}`;
};
const fmtDeadline = (ymd) => (ymd ? ymd.split('-').reverse().map(Number).join('/') : '');
const shortTitle = (t) => t.trim();
const taskCodes = (t) => [...new Set((t.match(/\bT\d{2}\b/g) || []))];

function fetchIssues() {
  const list = ghJson(['issue', 'list', '--repo', `${ORG}/${CP}`, '--state', 'all', '--limit', '300',
    '--json', 'number,title,state,closedAt,assignees,labels,body,url']);
  const byTask = {};
  for (const i of list) {
    const m = i.body && i.body.match(/<!-- task-id: (T\d+) -->/);
    if (!m) continue;
    const dl = i.body.match(/^\| T\d+ \|[^|]*\|[^|]*\| (\d{4}-\d{2}-\d{2}) \|/m);
    const labels = i.labels.map((l) => l.name);
    const area = labels.map((l) => LABEL_AREA[l]).find(Boolean);
    byTask[m[1]] = {
      task: m[1], number: i.number, title: shortTitle(i.title), state: i.state, closedAt: i.closedAt,
      assignees: i.assignees.map((a) => a.login), area, deadline: dl ? dl[1] : '', url: i.url,
      milestone2: labels.includes('enhancement'),
    };
  }
  return byTask;
}

function fetchPRs(repo) {
  const q = `query($cursor:String){repository(owner:"${ORG}",name:"${repo}"){pullRequests(first:100,after:$cursor){
    pageInfo{hasNextPage endCursor}
    nodes{number title url state createdAt mergedAt author{login}
      reviews(first:50){nodes{author{login} state submittedAt}}}}}}`;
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
  const prs = [...fetchPRs(CP), ...fetchPRs(CONTRACT)];
  const contrib = { [CP]: fetchContributors(CP), [CONTRACT]: fetchContributors(CONTRACT) };
  const generated = fmt(new Date().toISOString());

  // Items per member and area.
  const items = Object.fromEntries(MEMBERS.map((m) => [m.login, { erd: [], arch: [], ux: [], report: [] }]));
  const taskOrder = (t) => Number(t.slice(1));
  for (const t of Object.values(tasks).sort((a, b) => taskOrder(a.task) - taskOrder(b.task))) {
    if (t.milestone2 || !t.area) continue;
    for (const login of t.assignees) {
      if (!items[login]) continue;
      items[login][t.area].push({
        text: `${t.title} (#${t.number})`, target: fmtDeadline(t.deadline),
        done: t.state === 'CLOSED' ? fmt(t.closedAt) : '',
      });
    }
  }

  // Reviews: one entry per member and reviewed task, in the area of that task.
  const reviews = {}; // login -> task -> {prs:Set, first}
  for (const p of prs) {
    const codes = PR_TASKS[`${p.repo}#${p.number}`] || taskCodes(p.title);
    for (const r of p.reviews.nodes) {
      const login = r.author && r.author.login;
      if (!items[login] || login === (p.author && p.author.login)) continue;
      for (const code of codes) {
        if (!tasks[code] || !tasks[code].area || tasks[code].assignees.includes(login)) continue;
        const key = (reviews[login] ||= {});
        const e = (key[code] ||= { prs: new Set(), first: r.submittedAt });
        e.prs.add(p.repo === CP ? `#${p.number}` : `contract #${p.number}`);
        if (r.submittedAt < e.first) e.first = r.submittedAt;
      }
    }
  }
  for (const [login, byTask] of Object.entries(reviews)) {
    for (const code of Object.keys(byTask).sort((a, b) => taskOrder(a) - taskOrder(b))) {
      const t = tasks[code];
      const e = byTask[code];
      items[login][t.area].push({
        text: `Review of ${t.title} (PR ${[...e.prs].join(', ')})`,
        target: fmtDeadline(t.deadline), done: fmt(e.first),
      });
    }
  }

  // ---- Tasks sheet ----
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(tpl);
  const ws = wb.getWorksheet('Tasks');
  const setCell = (addr, value) => {
    const c = ws.getCell(addr);
    c.value = value;
    c.alignment = { ...(c.alignment || {}), wrapText: true, vertical: 'top' };
  };
  ws.getCell('D2').value = 'SQUAD 9 - TEAM 18 (CUSTOMER PORTAL)';
  const colOf = (letter, off) => String.fromCharCode(letter.charCodeAt(0) + off);
  for (const m of MEMBERS) {
    ws.getCell(`${m.col}3`).value = `Name: ${m.name} (GitHub: ${m.login})`;
    for (const [area, spec] of Object.entries(AREAS)) {
      const list = items[m.login][area];
      const [r0, r1] = spec.rows;
      const n = r1 - r0 + 1;
      // Spread the items evenly over the area's rows; extra items share a cell, one per line.
      const base = Math.floor(list.length / n);
      const extra = list.length % n;
      let start = 0;
      for (let k = 0; k < n; k++) {
        const size = base + (k < extra ? 1 : 0);
        const chunk = list.slice(start, start + size);
        start += size;
        if (!chunk.length) continue;
        const pre = spec.m1Banner ? 'M1: ' : '';
        setCell(`${m.col}${r0 + k}`, chunk.map((x) => pre + x.text).join('\n'));
        setCell(`${colOf(m.col, 1)}${r0 + k}`, chunk.map((x) => x.target || '-').join('\n'));
        setCell(`${colOf(m.col, 2)}${r0 + k}`, chunk.map((x) => x.done || 'open').join('\n'));
      }
    }
  }

  // ---- GitHub evidence sheet ----
  const ev = wb.addWorksheet('GitHub evidence');
  ev.columns = [
    { header: 'Member (full name)', width: 20 }, { header: 'GitHub username', width: 16 },
    { header: `Commits on main, ${CP} (as of ${generated})`, width: 22 },
    { header: `Commits on main, ${CONTRACT} (as of ${generated})`, width: 22 },
    { header: 'Board issues assigned (M1)', width: 14 }, { header: 'Pull requests authored (merged / open)', width: 18 },
    { header: 'Formal PR reviews given', width: 14 }, { header: 'Commits link', width: 70 },
    { header: 'Contributors screenshot (after the repos are public, from 18:00 on 3/12)', width: 30 },
  ];
  const evRows = {};
  for (const m of MEMBERS) {
    const mine = prs.filter((p) => p.author && p.author.login === m.login);
    const merged = mine.filter((p) => p.state === 'MERGED').length;
    const open = mine.filter((p) => p.state === 'OPEN').length;
    const assigned = Object.values(tasks).filter((t) => !t.milestone2 && t.assignees.includes(m.login)).length;
    const given = prs.reduce((s, p) => s + p.reviews.nodes.filter((r) => r.author && r.author.login === m.login && p.author && p.author.login !== m.login).length, 0);
    evRows[m.login] = { merged, open, given };
    ev.addRow([m.name, m.login, contrib[CP][m.login] || 0, contrib[CONTRACT][m.login] || 0, assigned,
      `${merged} / ${open}`, given, `https://github.com/${ORG}/${CP}/commits?author=${m.login}`, 'to attach']);
  }
  ev.addRow([]);
  ev.addRow(['No username contains both the first and the last name, so the full name is written next to each username (TW-E01).']);
  ev.getRow(1).font = { bold: true };
  ev.getRow(1).alignment = { wrapText: true, vertical: 'top' };

  // ---- PRs and issues sheet ----
  const li = wb.addWorksheet('PRs and issues');
  li.columns = [
    { header: 'Member', width: 16 }, { header: 'GitHub', width: 13 }, { header: 'Kind', width: 13 },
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
  }
  li.getRow(1).font = { bold: true };
  li.autoFilter = 'A1:I1';

  await wb.xlsx.writeFile(outFile);

  // Summary for the companion note.
  for (const m of MEMBERS) {
    const a = items[m.login];
    console.log(`${m.name}: ERD ${a.erd.length}, Architecture ${a.arch.length}, UX/UI ${a.ux.length}, Reporting ${a.report.length}; PRs merged/open ${evRows[m.login].merged}/${evRows[m.login].open}; reviews ${evRows[m.login].given}`);
  }
})();
