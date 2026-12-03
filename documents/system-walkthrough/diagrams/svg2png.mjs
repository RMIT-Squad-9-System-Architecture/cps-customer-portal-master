// Screenshot a committed SVG (Excalidraw export) into figures/official/.
// Usage: node svg2png.mjs <svg path> <out name without extension> [scale]
import { readFileSync } from 'node:fs';
import { render } from './lib.mjs';
const [svgPath, name, scale] = process.argv.slice(2);
if (!svgPath || !name) { console.error('Usage: node svg2png.mjs <svg> <name> [scale]'); process.exit(1); }
let svg = readFileSync(svgPath, 'utf8');
const m = svg.match(/<svg[^>]*?\swidth="([0-9.]+)"[^>]*?\sheight="([0-9.]+)"/) || svg.match(/<svg[^>]*?\sheight="([0-9.]+)"[^>]*?\swidth="([0-9.]+)"/);
let w, h;
const vb = svg.match(/<svg[^>]*viewBox="([-0-9. ]+)"/);
const wa = svg.match(/<svg[^>]*?\swidth="([0-9.]+)/), ha = svg.match(/<svg[^>]*?\sheight="([0-9.]+)/);
if (wa && ha) { w = +wa[1]; h = +ha[1]; } else if (vb) { const p = vb[1].trim().split(/\s+/).map(Number); w = p[2]; h = p[3]; svg = svg.replace('<svg', `<svg width="${w}" height="${h}"`); }
else throw new Error('no size in ' + svgPath);
if (!vb) svg = svg.replace('<svg', `<svg viewBox="0 0 ${w} ${h}"`);
const out = new URL('../figures/official/' + name + '.png', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
render(svg, out, w, h, undefined, scale ? +scale : 1.5);
console.log('ok', out, w, h);
