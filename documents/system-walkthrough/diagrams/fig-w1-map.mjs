// W1 figures: system map (w1-map), context view (w1-context), entry path (w1-entry).
// Spec (px, canvas 760 wide, text >= 12.5 px). Sources: c4/01 sections 3-4, c4/07 sections 2-3.
import { Diagram, render } from './lib.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const work = new URL('./.work-w1', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const R = (d, n, w, h) => render(d.toSVG(), out + n, w, h, work);
const B = (d, o) => d.box({ nameSize: 14, descSize: 12.5, ...o });

// ---- w1-map: one-page system map
{
  const W = 760, H = 580, d = new Diagram({ width: W, height: H });
  B(d, { id: 'fe', x: 240, y: 16, w: 280, h: 62, name: 'Frontend', desc: 'React app for customers and admins' });
  B(d, { id: 'gw', x: 200, y: 124, w: 240, h: 62, name: 'API Gateway', desc: 'Single entry, token check, rate limits' });
  B(d, { id: 'sd', x: 560, y: 124, w: 180, h: 62, name: 'Service Discovery', desc: 'Eureka' });
  d.boundary({ id: 'grp', x: 14, y: 250, w: 732, h: 150, name: 'Microservices', kind: 'Microservice Group' });
  const sv = [['Identity Service', 'x 2'], ['Search Service', ''], ['Order Service', ''], ['Premium Service', ''], ['Review Service', 'x 2'], ['Notification Service', '']];
  sv.forEach((s, i) => B(d, { id: 's' + i, x: 26 + i * 120, y: 270, w: 112, h: 64, name: s[0], desc: s[1], nameSize: 13 }));
  B(d, { id: 'pp', x: 140, y: 490, w: 180, h: 60, name: 'Provider Portal', kind: 'Partner system', external: true });
  B(d, { id: 'pms', x: 390, y: 490, w: 180, h: 60, name: 'PMS', kind: 'Software System', external: true });
  B(d, { id: 'pay', x: 590, y: 490, w: 160, h: 60, name: 'PayPal', kind: 'Software System', external: true });
  d.edge({ from: 'fe', to: 'gw', fromPt: [320, 78], toPt: [320, 124], label: ['REST, WebSocket'], labelAt: [430, 101], labelSize: 12.5, labelWidth: 150 });
  d.edge({ fromPt: [440, 155], toPt: [560, 155], label: ['Looks up instances'], labelAt: [500, 140], labelSize: 12.5, labelWidth: 100 });
  d.edge({ fromPt: [320, 186], toPt: [320, 250], label: ['Routes /api/<service>/**'], labelAt: [450, 218], labelSize: 12.5, labelWidth: 200 });
  d.edge({ fromPt: [650, 250], toPt: [650, 186], label: ['Registers, heartbeats'], labelAt: [650, 218], labelSize: 12.5, labelWidth: 120 });
  d.edge({ fromPt: [230, 400], toPt: [230, 490], label: ['Kafka rs.*, REST'], labelAt: [330, 445], labelSize: 12.5, labelWidth: 140 });
  d.edge({ fromPt: [480, 400], toPt: [480, 490], label: ['Kafka pms.*'], labelAt: [550, 445], labelSize: 12.5, labelWidth: 120 });
  d.edge({ fromPt: [670, 400], toPt: [670, 490], label: ['REST'], labelAt: [700, 445], labelSize: 12.5, labelWidth: 60 });
  R(d, 'w1-map.png', W, H);
}

// ---- w1-context
{
  const W = 760, H = 560, d = new Diagram({ width: W, height: H });
  B(d, { id: 'cu', x: 14, y: 10, w: 130, h: 96, shape: 'person', name: 'Customer', kind: 'Person' });
  B(d, { id: 'ad', x: 14, y: 126, w: 130, h: 96, shape: 'person', name: 'Admin', kind: 'Person' });
  B(d, { id: 'fe', x: 270, y: 60, w: 200, h: 90, name: 'Frontend', kind: 'Software System', desc: 'React web app' });
  d.boundary({ id: 'be', x: 14, y: 270, w: 732, h: 130, name: 'Backend', kind: 'Software System' });
  B(d, { id: 'gw', x: 30, y: 285, w: 220, h: 60, name: 'API Gateway', kind: 'Edge service' });
  B(d, { id: 'sd', x: 270, y: 285, w: 220, h: 60, name: 'Service Discovery', kind: 'Platform service' });
  B(d, { id: 'ms', x: 510, y: 285, w: 220, h: 60, name: 'Six microservices', kind: 'Microservice Group' });
  const ex = [['Provider Portal', 'Partner system', 'Kafka rs.*, REST'], ['PMS', 'Software System', 'Kafka pms.*'], ['PayPal', 'Software System', 'REST'], ['Google Identity', 'Software System', 'OpenID Connect'], ['Email Provider', 'Software System', 'SMTP']];
  ex.forEach((e, i) => {
    const x = 100 + i * 132, cx = x + 59;
    B(d, { id: 'x' + i, x, y: 470, w: 118, h: 80, name: e[0], kind: e[1], external: true, nameSize: 13 });
    d.edge({ fromPt: [cx, 400], toPt: [cx, 470], label: [e[2]], labelAt: [cx, 435], labelSize: 12.5, labelWidth: 100 });
  });
  d.edge({ fromPt: [144, 58], toPt: [270, 95], via: [[207, 58], [207, 95]], label: ['HTTPS'], labelAt: [207, 76], labelSize: 12.5, labelWidth: 60 });
  d.edge({ fromPt: [144, 174], toPt: [270, 120], via: [[207, 174], [207, 120]], label: ['HTTPS'], labelAt: [207, 147], labelSize: 12.5, labelWidth: 60 });
  d.edge({ fromPt: [370, 150], toPt: [370, 270], label: ['API calls'], labelAt: [370, 210], labelSize: 12.5, labelWidth: 80 });
  R(d, 'w1-context.png', W, H);
}

// ---- w1-entry
{
  const W = 760, H = 480, d = new Diagram({ width: W, height: H });
  const rows = [['/api/identity/**', 'Identity Service'], ['/api/search/**', 'Search Service'], ['/api/order/**', 'Order Service'], ['/api/premium/**', 'Premium Service'], ['/api/review/**', 'Review Service'], ['/api/notification/**', 'Notification Service']];
  const y0 = 20, p = 70;
  B(d, { id: 'gw', x: 315, y: y0, w: 130, h: p * 6 - 10, name: 'API Gateway', kind: 'Edge service' });
  const left = [['Frontend', 'Software System', 'REST, WebSocket', 'in'], ['Rate Limit Store', 'Redis', 'Reads/Writes request counters', 'out'], ['Token Revocation Store', 'Redis', 'Checks token revocation', 'out'], ['Service Discovery', 'Eureka', 'Looks up healthy instances', 'out']];
  left.forEach((l, i) => {
    const yc = y0 + i * p + 30;
    B(d, { id: 'l' + i, x: 8, y: yc - 28, w: 150, h: 56, name: l[0], kind: l[1], nameSize: 13 });
    const a = l[3] === 'in' ? [[158, yc], [315, yc]] : [[315, yc], [158, yc]];
    d.edge({ fromPt: a[0], toPt: a[1], label: [l[2]], labelAt: [236, yc - 22], labelSize: 12.5, labelWidth: 150 });
  });
  rows.forEach((r, i) => {
    const yc = y0 + i * p + 30;
    B(d, { id: 'r' + i, x: 602, y: yc - 28, w: 150, h: 56, name: r[1], nameSize: 13 });
    d.edge({ fromPt: [445, yc], toPt: [602, yc], label: ['Routes ' + r[0]], labelAt: [523, yc - 22], labelSize: 12.5, labelWidth: 150 });
  });
  R(d, 'w1-entry.png', W, H);
}
console.log('map done');
