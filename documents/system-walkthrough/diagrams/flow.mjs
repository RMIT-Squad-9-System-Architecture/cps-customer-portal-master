// Sequence and state diagram primitives, built on lib.mjs. Black and grey only.
// Sequence: participants in columns, numbered messages top to bottom.
// State: rounded states, start and end markers, labelled transitions.
import { esc, wrap, Diagram, render } from './lib.mjs';
export { render, esc, wrap };

const FONT = 'Arial, Helvetica, sans-serif';
const CW = 0.56;

export class Seq {
  // participants: [{id, name, kind?}]  colW: distance between lifelines
  constructor({ title, participants, colW = 170, left = 40, top = 70, size = 12, external = [] }) {
    Object.assign(this, { title, participants, colW, left, top, size });
    this.ext = new Set(external);
    this.items = [];
    this.n = 0;
  }
  x(id) {
    const i = this.participants.findIndex((p) => p.id === id);
    if (i < 0) throw new Error('unknown participant ' + id);
    return this.left + this.colW / 2 + i * this.colW;
  }
  // kind: sync (solid), ret (dashed), kafka (thick with topic tag), async (solid open head)
  msg(from, to, label, { kind = 'sync', num = true } = {}) {
    const number = kind === 'ret' || !num ? null : ++this.n;
    this.items.push({ t: 'msg', from, to, label, kind, number });
    return this;
  }
  self(id, label) { this.items.push({ t: 'self', id, label, number: ++this.n }); return this; }
  note(ids, text) { this.items.push({ t: 'note', ids: [].concat(ids), text }); return this; }
  divider(text) { this.items.push({ t: 'div', text }); return this; }
  begin(type, label) { this.items.push({ t: 'fb', type, label }); return this; } // alt, opt, loop, par
  else(label) { this.items.push({ t: 'fe', label }); return this; }
  end() { this.items.push({ t: 'ff' }); return this; }
  toSVG() {
    const S = this.size, lh = S + 4;
    const W = this.left * 2 + this.colW * this.participants.length;
    let y = this.top + 46;
    const out = [], frames = [], stack = [];
    const lifeTop = this.top + 36;
    const span = (a, b) => Math.abs(this.x(a) - this.x(b));
    for (const it of this.items) {
      if (it.t === 'msg') {
        const x1 = this.x(it.from), x2 = this.x(it.to);
        const maxW = Math.max(60, Math.abs(x2 - x1) - 14);
        const lines = wrap((it.number ? it.number + '. ' : '') + it.label, maxW, S);
        const ty = y + lines.length * lh;
        const dash = it.kind === 'ret' ? ' stroke-dasharray="6 4"' : '';
        const sw = it.kind === 'kafka' ? 2.6 : 1.3;
        const dir = x2 > x1 ? 1 : -1;
        const mx = (x1 + x2) / 2;
        lines.forEach((t, i) => out.push(`<text x="${mx}" y="${y + (i + 1) * lh - 4}" font-family="${FONT}" font-size="${S}" text-anchor="middle" fill="#111"${it.kind === 'ret' ? ' font-style="italic"' : ''}>${esc(t)}</text>`));
        out.push(`<line x1="${x1}" y1="${ty + 2}" x2="${x2 - dir * 1}" y2="${ty + 2}" stroke="#222" stroke-width="${sw}"${dash} marker-end="url(#${it.kind === 'ret' || it.kind === 'async' ? 'open' : 'arrow'})"/>`);
        if (it.kind === 'kafka') out.push(`<rect x="${Math.min(x1, x2) + 2}" y="${ty - 6}" width="0" height="0"/>`);
        y = ty + 14;
      } else if (it.t === 'self') {
        const x = this.x(it.id);
        const lines = wrap(it.number + '. ' + it.label, this.colW - 30, S);
        const h = Math.max(lines.length * lh, 18);
        out.push(`<polyline points="${x},${y + 2} ${x + 26},${y + 2} ${x + 26},${y + h + 2} ${x + 1},${y + h + 2}" fill="none" stroke="#222" stroke-width="1.3" marker-end="url(#arrow)"/>`);
        lines.forEach((t, i) => out.push(`<text x="${x + 32}" y="${y + (i + 1) * lh - 4 + 4}" font-family="${FONT}" font-size="${S}" fill="#111">${esc(t)}</text>`));
        y += h + 16;
      } else if (it.t === 'note') {
        const xs = it.ids.map((i) => this.x(i));
        const x1 = Math.min(...xs) - 70, x2 = Math.max(...xs) + 70;
        const lines = wrap(it.text, x2 - x1 - 16, S);
        const h = lines.length * lh + 10;
        out.push(`<rect x="${x1}" y="${y}" width="${x2 - x1}" height="${h}" rx="3" fill="#f2f2f2" stroke="#888" stroke-width="1"/>`);
        lines.forEach((t, i) => out.push(`<text x="${x1 + 8}" y="${y + 6 + (i + 1) * lh - 4}" font-family="${FONT}" font-size="${S}" fill="#222">${esc(t)}</text>`));
        y += h + 12;
      } else if (it.t === 'div') {
        out.push(`<line x1="${this.left}" y1="${y + 8}" x2="${W - this.left}" y2="${y + 8}" stroke="#999" stroke-dasharray="2 4"/>`);
        const w = it.text.length * S * CW + 20;
        out.push(`<rect x="${W / 2 - w / 2}" y="${y}" width="${w}" height="18" fill="#fff"/><text x="${W / 2}" y="${y + 13}" font-family="${FONT}" font-size="${S}" font-weight="bold" text-anchor="middle" fill="#333">${esc(it.text)}</text>`);
        y += 30;
      } else if (it.t === 'fb') {
        stack.push({ type: it.type, label: it.label, y0: y, seps: [] });
        y += 24;
      } else if (it.t === 'fe') {
        stack[stack.length - 1].seps.push({ y, label: it.label });
        y += 22;
      } else if (it.t === 'ff') {
        const f = stack.pop();
        frames.push({ ...f, y1: y + 2, depth: stack.length });
        y += 14;
      }
    }
    const H = y + 20;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`;
    s += `<defs><marker id="arrow" viewBox="0 0 10 10" refX="9.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#222"/></marker><marker id="open" viewBox="0 0 10 10" refX="9.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10" fill="none" stroke="#222" stroke-width="1.4"/></marker></defs>`;
    s += `<rect width="${W}" height="${H}" fill="#fff"/>`;
    if (this.title) s += `<text x="${this.left}" y="30" font-family="${FONT}" font-size="18" font-weight="bold" fill="#111">${esc(this.title)}</text>`;
    // frames behind
    for (const f of frames.sort((a, b) => b.depth - a.depth)) {
      const fx = this.left - 10 + f.depth * 6, fw = W - 2 * (this.left - 10) - f.depth * 12;
      s += `<rect x="${fx}" y="${f.y0}" width="${fw}" height="${f.y1 - f.y0}" fill="none" stroke="#777" stroke-width="1"/>`;
      const tw = f.type.length * 7 + 14;
      s += `<path d="M${fx},${f.y0} h${tw} v14 l-6,6 h${-(tw - 6)} z" fill="#e6e6e6" stroke="#777"/><text x="${fx + 6}" y="${f.y0 + 14}" font-family="${FONT}" font-size="11" font-weight="bold" fill="#111">${esc(f.type)}</text>`;
      s += `<text x="${fx + tw + 8}" y="${f.y0 + 15}" font-family="${FONT}" font-size="${this.size}" fill="#222">${esc(f.label ? '[' + f.label + ']' : '')}</text>`;
      for (const sp of f.seps) {
        s += `<line x1="${fx}" y1="${sp.y}" x2="${fx + fw}" y2="${sp.y}" stroke="#777" stroke-dasharray="6 4"/><text x="${fx + 8}" y="${sp.y + 15}" font-family="${FONT}" font-size="${this.size}" fill="#222">${esc('[' + sp.label + ']')}</text>`;
      }
    }
    // lifelines and heads
    this.participants.forEach((p) => {
      const x = this.x(p.id);
      s += `<line x1="${x}" y1="${lifeTop}" x2="${x}" y2="${H - 10}" stroke="#aaa" stroke-width="1" stroke-dasharray="4 4"/>`;
      const bw = this.colW - 16;
      const nl = wrap(p.name, bw - 12, 12);
      const bh = Math.max(34, nl.length * 15 + 12);
      s += `<rect x="${x - bw / 2}" y="${this.top}" width="${bw}" height="${bh}" rx="6" fill="${this.ext.has(p.id) ? '#e8e8e8' : '#fff'}" stroke="#222" stroke-width="1.3"/>`;
      nl.forEach((t, i) => { s += `<text x="${x}" y="${this.top + 17 + i * 15}" font-family="${FONT}" font-size="12" font-weight="bold" text-anchor="middle" fill="#111">${esc(t)}</text>`; });
    });
    s += out.join('') + '</svg>';
    return s;
  }
}

export class State extends Diagram {
  state({ id, x, y, w = 140, h = 50, name, desc }) { return this.box({ id, x, y, w, h, name, desc, nameSize: 13, descSize: 11 }); }
  start({ id, x, y }) {
    this.nodes.set(id, { x: x - 8, y: y - 8, w: 16, h: 16, shape: 'rect' });
    this.extra.push(`<circle cx="${x}" cy="${y}" r="8" fill="#111"/>`);
    return this;
  }
  endMark({ id, x, y }) {
    this.nodes.set(id, { x: x - 11, y: y - 11, w: 22, h: 22, shape: 'rect' });
    this.extra.push(`<circle cx="${x}" cy="${y}" r="10" fill="#fff" stroke="#111" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="6" fill="#111"/>`);
    return this;
  }
}
