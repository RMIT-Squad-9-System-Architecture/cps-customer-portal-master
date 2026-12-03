// Small SVG builder for C4-style diagrams and low-fi wireframes (black and grey only).
import { writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

export const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const CW = 0.56; // approximate average char width ratio for Arial
export function wrap(text, maxW, size) {
  if (!text) return [];
  const out = [];
  for (const para of String(text).split('\n')) {
    const words = para.split(/\s+/).filter(Boolean);
    let line = '';
    for (const w of words) {
      const t = line ? line + ' ' + w : w;
      if (t.length * size * CW > maxW && line) { out.push(line); line = w; } else line = t;
    }
    if (line) out.push(line);
    if (!words.length) out.push('');
  }
  return out;
}

const FONT = "Arial, Helvetica, sans-serif";

export class Diagram {
  constructor({ width, height, title, subtitle }) {
    Object.assign(this, { width, height, title, subtitle });
    this.nodes = new Map();
    this.back = []; // boundaries, groups
    this.front = []; // boxes
    this.edges = [];
    this.extra = [];
  }
  boundary({ id, x, y, w, h, name, kind, dashed = false }) {
    if (id) this.nodes.set(id, { x, y, w, h, shape: 'rect' });
    this.back.push({ x, y, w, h, name, kind, dashed });
    return this;
  }
  box({ id, x, y, w, h, name, kind, desc, shape = 'rect', external = false, nameSize = 15, descSize = 12 }) {
    this.nodes.set(id, { x, y, w, h, shape });
    this.front.push({ id, x, y, w, h, name, kind, desc, shape, external, nameSize, descSize });
    return this;
  }
  edge(e) { this.edges.push(e); return this; }
  text({ x, y, text, size = 12, weight = 'normal', anchor = 'start', italic = false }) {
    this.extra.push(`<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}"${italic ? ' font-style="italic"' : ''} fill="#111">${esc(text)}</text>`);
    return this;
  }
  legend({ x, y, w, title = 'Legend', lines }) {
    const size = 12, lh = 16;
    let rows = [];
    for (const l of lines) rows.push(...wrap(l, w - 20, size).map((t, i) => (i === 0 ? '• ' : '  ') + t));
    const h = 34 + rows.length * lh + 8;
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#fff" stroke="#555" stroke-width="1"/>`;
    s += `<text x="${x + 10}" y="${y + 22}" font-family="${FONT}" font-size="14" font-weight="bold" fill="#111">${esc(title)}</text>`;
    rows.forEach((t, i) => { s += `<text x="${x + 10}" y="${y + 42 + i * lh}" font-family="${FONT}" font-size="${size}" fill="#222" xml:space="preserve">${esc(t)}</text>`; });
    this.extra.push(s);
    return h;
  }
  anchor(id, toward) {
    const n = this.nodes.get(id);
    if (!n) throw new Error('unknown node ' + id);
    const cx = n.x + n.w / 2, cy = n.y + n.h / 2;
    const dx = toward[0] - cx, dy = toward[1] - cy;
    if (dx === 0 && dy === 0) return [cx, cy];
    const hw = n.w / 2, hh = n.h / 2;
    const t = Math.min(dx !== 0 ? hw / Math.abs(dx) : Infinity, dy !== 0 ? hh / Math.abs(dy) : Infinity);
    return [cx + dx * t, cy + dy * t];
  }
  center(id) { const n = this.nodes.get(id); return [n.x + n.w / 2, n.y + n.h / 2]; }
  renderBox(b) {
    let s = '';
    const { x, y, w, h } = b;
    const fill = b.external ? '#e8e8e8' : '#ffffff';
    if (b.shape === 'cyl') {
      const ry = 9;
      s += `<path d="M${x},${y + ry} a${w / 2},${ry} 0 0,0 ${w},0 a${w / 2},${ry} 0 0,0 ${-w},0 v${h - 2 * ry} a${w / 2},${ry} 0 0,0 ${w},0 v${-(h - 2 * ry)}" fill="${fill}" stroke="#222" stroke-width="1.3"/>`;
    } else if (b.shape === 'person') {
      const r = 18;
      s += `<circle cx="${x + w / 2}" cy="${y + r}" r="${r}" fill="${fill}" stroke="#222" stroke-width="1.3"/>`;
      s += `<rect x="${x}" y="${y + 2 * r + 4}" width="${w}" height="${h - 2 * r - 4}" rx="18" fill="${fill}" stroke="#222" stroke-width="1.3"/>`;
    } else {
      s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="#222" stroke-width="1.3"/>`;
    }
    const top = b.shape === 'person' ? y + 44 : (b.shape === 'cyl' ? y + 12 : y);
    const height = b.shape === 'person' ? h - 44 : (b.shape === 'cyl' ? h - 12 : h);
    const pad = 10;
    const nameLines = wrap(b.name, w - 2 * pad, b.nameSize);
    const kindLines = b.kind ? wrap('[' + b.kind + ']', w - 2 * pad, 11) : [];
    const descLines = wrap(b.desc, w - 2 * pad, b.descSize);
    const lhN = b.nameSize + 3, lhK = 14, lhD = b.descSize + 3;
    const total = nameLines.length * lhN + kindLines.length * lhK + (descLines.length ? 6 + descLines.length * lhD : 0);
    let cy = top + (height - total) / 2 + b.nameSize - 2;
    const cx = x + w / 2;
    for (const t of nameLines) { s += `<text x="${cx}" y="${cy}" font-family="${FONT}" font-size="${b.nameSize}" font-weight="bold" text-anchor="middle" fill="#111">${esc(t)}</text>`; cy += lhN; }
    for (const t of kindLines) { s += `<text x="${cx}" y="${cy - 2}" font-family="${FONT}" font-size="11" text-anchor="middle" fill="#333">${esc(t)}</text>`; cy += lhK; }
    if (descLines.length) cy += 6;
    for (const t of descLines) { s += `<text x="${cx}" y="${cy - 2}" font-family="${FONT}" font-size="${b.descSize}" text-anchor="middle" fill="#222">${esc(t)}</text>`; cy += lhD; }
    return s;
  }
  renderBoundary(b) {
    let s = `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="10" fill="none" stroke="#444" stroke-width="${b.dashed ? 1.3 : 1.1}"${b.dashed ? ' stroke-dasharray="7 5"' : ''}/>`;
    const lx = b.x + 10, ly = b.y + b.h - 26;
    s += `<text x="${lx}" y="${ly}" font-family="${FONT}" font-size="14" font-weight="bold" fill="#111">${esc(b.name)}</text>`;
    if (b.kind) s += `<text x="${lx}" y="${ly + 15}" font-family="${FONT}" font-size="11" fill="#333">${esc('[' + b.kind + ']')}</text>`;
    return s;
  }
  renderEdge(e) {
    const via = e.via || [];
    const p1 = e.fromPt || this.anchor(e.from, via.length ? via[0] : (e.toPt || this.center(e.to)));
    const p2 = e.toPt || this.anchor(e.to, via.length ? via[via.length - 1] : p1);
    const pts = [p1, ...via, p2];
    let s = `<polyline points="${pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="#333" stroke-width="1.3"${e.dashed ? ' stroke-dasharray="6 4"' : ''} marker-end="url(#arrow)"/>`;
    if (e.label && e.label.length) {
      let lx, ly;
      if (e.labelAt) [lx, ly] = e.labelAt;
      else {
        let best = 0, bi = 0;
        for (let i = 0; i < pts.length - 1; i++) {
          const L = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
          if (L > best) { best = L; bi = i; }
        }
        const t = e.labelT ?? 0.5;
        lx = pts[bi][0] + (pts[bi + 1][0] - pts[bi][0]) * t;
        ly = pts[bi][1] + (pts[bi + 1][1] - pts[bi][1]) * t;
      }
      const size = e.labelSize || 11;
      const maxW = e.labelWidth || 220;
      const lines = [];
      for (const l of e.label) lines.push(...wrap(l, maxW, size));
      const lh = size + 3;
      const wpx = Math.min(maxW, Math.max(...lines.map((t) => t.length * size * CW))) + 10;
      const hpx = lines.length * lh + 6;
      s += `<rect x="${(lx - wpx / 2).toFixed(1)}" y="${(ly - hpx / 2).toFixed(1)}" width="${wpx.toFixed(1)}" height="${hpx}" fill="#fff" fill-opacity="0.92" stroke="none"/>`;
      lines.forEach((t, i) => {
        const isProto = /^\[.*\]$/.test(t.trim()) || t.trim().startsWith('[');
        s += `<text x="${lx.toFixed(1)}" y="${(ly - hpx / 2 + 3 + size + i * lh).toFixed(1)}" font-family="${FONT}" font-size="${size}" text-anchor="middle" fill="${isProto ? '#333' : '#111'}"${isProto ? ' font-style="italic"' : ''}>${esc(t)}</text>`;
      });
    }
    return s;
  }
  toSVG() {
    let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${this.width}" height="${this.height}" viewBox="0 0 ${this.width} ${this.height}">`;
    s += `<defs><marker id="arrow" viewBox="0 0 10 10" refX="9.5" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#333"/></marker></defs>`;
    s += `<rect x="0" y="0" width="${this.width}" height="${this.height}" fill="#fff"/>`;
    if (this.title) s += `<text x="30" y="42" font-family="${FONT}" font-size="24" font-weight="bold" fill="#111">${esc(this.title)}</text>`;
    if (this.subtitle) s += `<text x="30" y="66" font-family="${FONT}" font-size="13" fill="#444">${esc(this.subtitle)}</text>`;
    for (const b of this.back) s += this.renderBoundary(b);
    for (const e of this.edges) if (!e.over) s += this.renderEdge(e);
    for (const b of this.front) s += this.renderBox(b);
    for (const e of this.edges) if (e.over) s += this.renderEdge(e);
    s += this.extra.join('');
    s += '</svg>';
    return s;
  }
}

// ---------- wireframes ----------
export class Wire {
  constructor({ width, height, title, subtitle }) {
    Object.assign(this, { width, height, title, subtitle });
    this.parts = [];
  }
  raw(s) { this.parts.push(s); return this; }
  text({ x, y, text, size = 13, weight = 'normal', anchor = 'start', fill = '#111', italic = false }) {
    return this.raw(`<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}"${italic ? ' font-style="italic"' : ''} xml:space="preserve">${esc(text)}</text>`);
  }
  para({ x, y, w, text, size = 12, lh = 16, fill = '#333' }) {
    wrap(text, w, size).forEach((t, i) => this.text({ x, y: y + i * lh, text: t, size, fill }));
    return this;
  }
  rect({ x, y, w, h, fill = '#fff', stroke = '#555', r = 6, dashed = false, sw = 1.2 }) {
    return this.raw(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dashed ? ' stroke-dasharray="6 4"' : ''}/>`);
  }
  line({ x1, y1, x2, y2, stroke = '#bbb', sw = 1 }) {
    return this.raw(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"/>`);
  }
  screen({ x, y, w, h, url, label, mobile = false }) {
    if (label) this.text({ x, y: y - 12, text: label, size: 15, weight: 'bold' });
    this.rect({ x, y, w, h, fill: '#fff', stroke: '#333', r: mobile ? 22 : 8, sw: 1.6 });
    if (mobile) {
      this.rect({ x: x + w / 2 - 40, y: y + 10, w: 80, h: 8, fill: '#ddd', stroke: '#ddd', r: 4 });
      return { x: x + 14, y: y + 30, w: w - 28, h: h - 44 };
    }
    this.rect({ x, y, w, h: 34, fill: '#efefef', stroke: '#333', r: 8, sw: 1.6 });
    this.raw(`<rect x="${x + 1}" y="${y + 20}" width="${w - 2}" height="14" fill="#efefef"/>`);
    [0, 1, 2].forEach((i) => this.raw(`<circle cx="${x + 16 + i * 16}" cy="${y + 17}" r="5" fill="#bbb"/>`));
    this.rect({ x: x + 70, y: y + 7, w: w - 90, h: 20, fill: '#fff', stroke: '#bbb', r: 10, sw: 1 });
    this.text({ x: x + 82, y: y + 21, text: url || '', size: 11, fill: '#555' });
    return { x: x + 16, y: y + 50, w: w - 32, h: h - 66 };
  }
  navbar({ x, y, w, items = [], right = '' }) {
    this.rect({ x, y, w, h: 40, fill: '#f4f4f4', stroke: '#ccc', r: 4, sw: 1 });
    this.text({ x: x + 12, y: y + 26, text: 'RoomScanner', size: 15, weight: 'bold' });
    let cx = x + 150;
    for (const it of items) { this.text({ x: cx, y: y + 25, text: it, size: 12, fill: '#333' }); cx += it.length * 7 + 26; }
    if (right) this.text({ x: x + w - 12, y: y + 25, text: right, size: 12, anchor: 'end', fill: '#333' });
    return this;
  }
  input({ x, y, w, label, value = '', placeholder = '', h = 32, error = '' }) {
    if (label) this.text({ x, y: y - 6, text: label, size: 12, fill: '#333' });
    this.rect({ x, y, w, h, fill: '#fff', stroke: error ? '#111' : '#999', r: 5, sw: error ? 2 : 1.2 });
    if (value) this.text({ x: x + 10, y: y + h / 2 + 5, text: value, size: 13 });
    else if (placeholder) this.text({ x: x + 10, y: y + h / 2 + 5, text: placeholder, size: 13, fill: '#999', italic: true });
    if (error) this.text({ x, y: y + h + 15, text: '⚠ ' + error, size: 11, fill: '#111', italic: true });
    return this;
  }
  select({ x, y, w, label, value = '', h = 32 }) {
    this.input({ x, y, w, label, value, h });
    this.text({ x: x + w - 18, y: y + h / 2 + 5, text: '▾', size: 14, fill: '#555' });
    return this;
  }
  button({ x, y, w, h = 34, text, primary = false }) {
    this.rect({ x, y, w, h, fill: primary ? '#2b2b2b' : '#fff', stroke: '#2b2b2b', r: 6, sw: 1.3 });
    this.text({ x: x + w / 2, y: y + h / 2 + 5, text, size: 13, anchor: 'middle', weight: 'bold', fill: primary ? '#fff' : '#111' });
    return this;
  }
  image({ x, y, w, h, label = '' }) {
    this.rect({ x, y, w, h, fill: '#f2f2f2', stroke: '#aaa', r: 4, sw: 1 });
    this.line({ x1: x, y1: y, x2: x + w, y2: y + h, stroke: '#ccc' });
    this.line({ x1: x + w, y1: y, x2: x, y2: y + h, stroke: '#ccc' });
    if (label) this.text({ x: x + w / 2, y: y + h / 2 + 4, text: label, size: 11, anchor: 'middle', fill: '#777' });
    return this;
  }
  chip({ x, y, text, selected = false, h = 26 }) {
    const w = text.length * 7 + 26;
    this.rect({ x, y, w, h, fill: selected ? '#2b2b2b' : '#fff', stroke: '#555', r: h / 2, sw: 1.1 });
    this.text({ x: x + w / 2, y: y + h / 2 + 4, text: (selected ? '✓ ' : '') + text, size: 11.5, anchor: 'middle', fill: selected ? '#fff' : '#222' });
    return w;
  }
  checkbox({ x, y, text, checked = false }) {
    this.rect({ x, y, w: 14, h: 14, fill: checked ? '#2b2b2b' : '#fff', stroke: '#555', r: 2, sw: 1.1 });
    if (checked) this.text({ x: x + 2, y: y + 12, text: '✓', size: 12, fill: '#fff' });
    this.text({ x: x + 22, y: y + 12, text, size: 12 });
    return this;
  }
  tabs({ x, y, items, active = 0 }) {
    let cx = x;
    items.forEach((t, i) => {
      const w = t.length * 7.2 + 30;
      this.rect({ x: cx, y, w, h: 32, fill: i === active ? '#2b2b2b' : '#f4f4f4', stroke: '#555', r: 5, sw: 1 });
      this.text({ x: cx + w / 2, y: y + 21, text: t, size: 12.5, anchor: 'middle', fill: i === active ? '#fff' : '#222', weight: i === active ? 'bold' : 'normal' });
      cx += w + 6;
    });
    return this;
  }
  stars({ x, y, value = 0, size = 18, gap = 4 }) {
    for (let i = 0; i < 5; i++) {
      const cx = x + i * (size + gap) + size / 2, cy = y + size / 2, R = size / 2, r = R * 0.45;
      let pts = [];
      for (let k = 0; k < 10; k++) {
        const ang = -Math.PI / 2 + k * Math.PI / 5, rad = k % 2 === 0 ? R : r;
        pts.push((cx + rad * Math.cos(ang)).toFixed(1) + ',' + (cy + rad * Math.sin(ang)).toFixed(1));
      }
      this.raw(`<polygon points="${pts.join(' ')}" fill="${i < value ? '#2b2b2b' : '#fff'}" stroke="#2b2b2b" stroke-width="1"/>`);
    }
    return this;
  }
  badge({ x, y, text }) {
    const w = text.length * 6.6 + 16;
    this.rect({ x, y, w, h: 20, fill: '#e6e6e6', stroke: '#777', r: 10, sw: 1 });
    this.text({ x: x + w / 2, y: y + 14, text, size: 11, anchor: 'middle', fill: '#111', weight: 'bold' });
    return w;
  }
  callout({ x, y, n }) {
    this.raw(`<circle cx="${x}" cy="${y}" r="11" fill="#111"/>`);
    return this.text({ x, y: y + 4, text: String(n), size: 12, anchor: 'middle', fill: '#fff', weight: 'bold' });
  }
  notes({ x, y, w, title = 'Annotations', items }) {
    const size = 12, lh = 16;
    let rows = [];
    items.forEach((it, i) => wrap(it, w - 44, size).forEach((t, j) => rows.push({ n: j === 0 ? i + 1 : null, t })));
    const h = 36 + rows.length * lh + 10;
    this.rect({ x, y, w, h, fill: '#fafafa', stroke: '#777', r: 6, sw: 1 });
    this.text({ x: x + 12, y: y + 22, text: title, size: 14, weight: 'bold' });
    rows.forEach((r, i) => {
      const ry = y + 44 + i * lh;
      if (r.n) { this.raw(`<circle cx="${x + 22}" cy="${ry - 4}" r="8" fill="#111"/>`); this.text({ x: x + 22, y: ry, text: String(r.n), size: 10, anchor: 'middle', fill: '#fff', weight: 'bold' }); }
      this.text({ x: x + 38, y: ry, text: r.t, size });
    });
    return h;
  }
  toSVG() {
    let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${this.width}" height="${this.height}" viewBox="0 0 ${this.width} ${this.height}">`;
    s += `<rect x="0" y="0" width="${this.width}" height="${this.height}" fill="#fff"/>`;
    if (this.title) s += `<text x="30" y="40" font-family="${FONT}" font-size="22" font-weight="bold" fill="#111">${esc(this.title)}</text>`;
    if (this.subtitle) s += `<text x="30" y="62" font-family="${FONT}" font-size="13" fill="#444">${esc(this.subtitle)}</text>`;
    s += this.parts.join('') + '</svg>';
    return s;
  }
}

// ---------- rendering ----------
// Firefox path: set the FIREFOX environment variable if Firefox is installed somewhere else.
const FIREFOX = process.env.FIREFOX || {
  win32: 'C:\\Program Files\\Mozilla Firefox\\firefox.exe',
  darwin: '/Applications/Firefox.app/Contents/MacOS/firefox',
}[process.platform] || 'firefox';

// Default work folder for the HTML, SVG and Firefox profile: diagram-tools/.work, never attachments/.
export const DEFAULT_WORK = path.join(path.dirname(fileURLToPath(import.meta.url)), '.work');

// Git Bash passes paths like /c/Users/...; Firefox on Windows needs C:\Users\...
export function nativePath(p) {
  if (process.platform === 'win32' && /^\/[A-Za-z]\//.test(p)) p = p[1].toUpperCase() + ':' + p.slice(2);
  return path.resolve(p);
}

// scale: device pixel ratio of the PNG (2 = print quality). Override with the SCALE environment variable.
export function render(svg, outPng, width, height, workDir = DEFAULT_WORK, scale = Number(process.env.SCALE || 2)) {
  // Scale by enlarging the SVG itself: Firefox screenshots ignore devPixelsPerPx.
  svg = svg.replace(/^<svg([^>]*?) width="([0-9.]+)" height="([0-9.]+)"/, (m, a, w, h) => `<svg${a} width="${w * scale}" height="${h * scale}"`);
  width = Math.round(width * scale); height = Math.round(height * scale);
  outPng = nativePath(outPng);
  workDir = nativePath(workDir || DEFAULT_WORK);
  mkdirSync(workDir, { recursive: true });
  mkdirSync(path.dirname(outPng), { recursive: true });
  const html = path.join(workDir, path.basename(outPng).replace(/\.png$/, '.html'));
  writeFileSync(html, `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;background:#fff;overflow:hidden}</style></head><body>${svg}</body></html>`, 'utf8');
  const svgFile = html.replace(/\.html$/, '.svg');
  writeFileSync(svgFile, svg, 'utf8');
  const profile = path.join(workDir, 'ff-profile');
  if (!existsSync(profile)) mkdirSync(profile, { recursive: true });
  if (existsSync(outPng)) rmSync(outPng);
  const url = pathToFileURL(html).href;
  execFileSync(FIREFOX, ['-headless', '-no-remote', '-profile', profile, `--window-size=${width},${height}`, '--screenshot', outPng, url], { stdio: 'pipe', timeout: 120000 });
  if (!existsSync(outPng)) throw new Error('screenshot not written: ' + outPng);
  return outPng;
}
