import { render, Diagram } from './lib.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const L = { labelSize: 12 };
{
  const d = new Diagram({ width: 800, height: 600, title: 'Premium Service: neighbours', subtitle: 'Backend container view (T27)' });
  d.box({ id: 'gw', x: 300, y: 80, w: 200, h: 70, name: 'API Gateway', kind: 'Container: Spring Cloud Gateway' });
  d.box({ id: 'ps', x: 330, y: 200, w: 140, h: 200, name: 'Premium Service', kind: 'Container: Spring Boot', nameSize: 14 });
  d.box({ id: 'pp', x: 20, y: 190, w: 140, h: 130, name: 'Provider Portal', kind: 'Partner system', external: true, nameSize: 14 });
  d.box({ id: 'pay', x: 20, y: 335, w: 140, h: 70, name: 'PayPal', kind: 'Software System', external: true, nameSize: 14 });
  d.box({ id: 'or', x: 640, y: 200, w: 140, h: 80, name: 'Order Service', kind: 'Container: Spring Boot', nameSize: 14 });
  d.box({ id: 'ns', x: 640, y: 295, w: 140, h: 80, name: 'Notification Service', kind: 'Container: Spring Boot', nameSize: 14 });
  d.box({ id: 'db', x: 90, y: 480, w: 240, h: 90, name: 'Premium Database', kind: 'Container: PostgreSQL Database', shape: 'cyl' });
  d.box({ id: 'ca', x: 470, y: 480, w: 240, h: 90, name: 'Premium Cache', kind: 'Container: Redis', shape: 'cyl' });
  d.edge({ ...L, from: 'gw', to: 'ps', fromPt: [400, 150], toPt: [400, 200], label: ['Routes /api/premium/**'], labelAt: [400, 175], labelWidth: 170 });
  d.edge({ ...L, from: 'ps', to: 'pp', fromPt: [330, 212], toPt: [160, 212], label: ['[Kafka]', 'rs.event.favorite'], labelAt: [245, 212], labelWidth: 130 });
  d.edge({ ...L, from: 'pp', to: 'ps', fromPt: [160, 296], toPt: [330, 296], label: ['[Kafka]', 'rs.event.notification'], labelAt: [245, 296], labelWidth: 150 });
  d.edge({ ...L, from: 'ps', to: 'pay', fromPt: [330, 370], toPt: [160, 370], label: ['Creates and captures', 'payments [REST]'], labelAt: [245, 370], labelWidth: 150 });
  d.edge({ ...L, from: 'ps', to: 'pp', fromPt: [330, 254], toPt: [160, 254], label: ['[REST over HTTPS]', 'Gets supported cities'], labelAt: [245, 254], labelWidth: 150 });
  d.edge({ ...L, from: 'ps', to: 'or', fromPt: [470, 235], toPt: [640, 235], label: ['[Kafka]', 'cp.membership.changed'], labelAt: [555, 235], labelWidth: 150 });
  d.edge({ ...L, from: 'ps', to: 'ns', fromPt: [470, 335], toPt: [640, 335], label: ['[Kafka]', 'cp.notification.requested'], labelAt: [555, 335], labelWidth: 160 });
  d.edge({ ...L, from: 'ps', to: 'db', fromPt: [370, 400], toPt: [250, 480], label: ['Reads/writes'], labelAt: [310, 440], labelWidth: 90 });
  d.edge({ ...L, from: 'ps', to: 'ca', fromPt: [430, 400], toPt: [550, 480], label: ['Reads/writes', 'event list'], labelAt: [500, 440], labelWidth: 90 });
  render(d.toSVG(), out + 'w6-premium-neighbours.png', 800, 600);
}
{
  const d = new Diagram({ width: 800, height: 560, title: 'Review Service: neighbours', subtitle: 'Backend container view (T27)' });
  d.box({ id: 'gw', x: 300, y: 80, w: 200, h: 70, name: 'API Gateway', kind: 'Container: Spring Cloud Gateway' });
  d.box({ id: 'rs', x: 330, y: 200, w: 140, h: 160, name: 'Review Service x 2', kind: 'Container: Spring Boot', nameSize: 14 });
  d.box({ id: 'pp', x: 20, y: 200, w: 140, h: 120, name: 'Provider Portal', kind: 'Partner system', external: true, nameSize: 14 });
  d.box({ id: 'or', x: 640, y: 200, w: 140, h: 80, name: 'Order Service', kind: 'Container: Spring Boot', nameSize: 14 });
  d.box({ id: 'pms', x: 640, y: 290, w: 140, h: 90, name: 'PMS', kind: 'Partner system', external: true, nameSize: 14 });
  d.box({ id: 'rr', x: 20, y: 440, w: 230, h: 90, name: 'Review Routing Database', kind: 'Container: PostgreSQL Database', shape: 'cyl' });
  d.box({ id: 'sh', x: 285, y: 440, w: 230, h: 90, name: 'Review Shard 1, 2 and 3 Database', kind: 'Container: PostgreSQL Database', shape: 'cyl' });
  d.box({ id: 'rc', x: 550, y: 440, w: 230, h: 90, name: 'Review Cache', kind: 'Container: Redis', shape: 'cyl' });
  d.edge({ ...L, from: 'gw', to: 'rs', fromPt: [400, 150], toPt: [400, 200], label: ['Routes /api/review/**'], labelAt: [400, 175], labelWidth: 170 });
  d.edge({ ...L, from: 'pp', to: 'rs', fromPt: [160, 230], toPt: [330, 230], label: ['[Kafka]', 'rating requests,', 'eligibility answers'], labelAt: [245, 230], labelWidth: 150 });
  d.edge({ ...L, from: 'rs', to: 'pp', fromPt: [330, 300], toPt: [160, 300], label: ['[Kafka]', 'rating answers,', 'eligibility requests'], labelAt: [245, 300], labelWidth: 150 });
  d.edge({ ...L, from: 'rs', to: 'or', fromPt: [470, 240], toPt: [640, 240], label: ['[Kafka]', 'cp.review.created,', 'cp.review.archived'], labelAt: [555, 240], labelWidth: 150 });
  d.edge({ ...L, from: 'pms', to: 'rs', fromPt: [640, 312], toPt: [470, 312], label: ['[Kafka]', 'pms.rating requests'], labelAt: [555, 312], labelWidth: 150 });
  d.edge({ ...L, from: 'rs', to: 'pms', fromPt: [470, 356], toPt: [640, 356], label: ['[Kafka]', 'pms.rating answers'], labelAt: [555, 356], labelWidth: 150 });
  d.edge({ ...L, from: 'rs', to: 'rr', fromPt: [345, 360], toPt: [135, 440], label: ['Reads/writes', 'routing'], labelAt: [250, 410], labelWidth: 90 });
  d.edge({ ...L, from: 'rs', to: 'sh', fromPt: [400, 360], toPt: [400, 440], label: ['Reads/writes', 'reviews'], labelAt: [400, 400], labelWidth: 90 });
  d.edge({ ...L, from: 'rs', to: 'rc', fromPt: [455, 360], toPt: [665, 440], label: ['Reads/writes', 'cache'], labelAt: [570, 410], labelWidth: 90 });
  render(d.toSVG(), out + 'w6-review-neighbours.png', 800, 560);
}
