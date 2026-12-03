// W1 figures: neighbourhood of each service (w1-hood-*), Provider Portal and PMS topics, internal topics.
// Layout spec: centre box x=20..210 tall (rows * 64), neighbours x=580..760, one row per neighbour.
// Source: c4/01 section 4 (relationships), c4/07 section 3.
import { Diagram, render } from './lib.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const work = new URL('./.work-w1', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const P = 64, X0 = 210, X1 = 580, MID = 395, LS = 12.5;

function hood(file, center, kind, rows) {
  const W = 780, H = rows.length * P + 24, d = new Diagram({ width: W, height: H });
  d.box({ id: 'c', x: 20, y: 10, w: 190, h: rows.length * P, name: center, kind, nameSize: 15 });
  rows.forEach((r, i) => {
    const yc = 10 + i * P + P / 2;
    d.box({ id: 'n' + i, x: X1, y: yc - 26, w: 190, h: 52, name: r.n, kind: r.k, external: !!r.ext, nameSize: r.n.length > 24 ? 12.5 : 14 });
    const both = r.out && r.in;
    if (r.out) {
      const y = both ? yc - 9 : yc;
      d.edge({ fromPt: [X0, y], toPt: [X1, y] });
      d.text({ x: MID, y: y - 6, text: r.out, size: LS, anchor: 'middle' });
    }
    if (r.in) {
      const y = both ? yc + 9 : yc;
      d.edge({ fromPt: [X1, y], toPt: [X0, y] });
      d.text({ x: MID, y: both ? y + 17 : y - 6, text: r.in, size: LS, anchor: 'middle' });
    }
  });
  render(d.toSVG(), out + file, W, H, work);
}
const GW = (s) => ({ n: 'API Gateway', k: 'Edge service', in: 'Routes /api/' + s + '/**' });
const SD = { n: 'Service Discovery', k: 'Eureka', out: 'Registers on start-up, sends heartbeats' };
const TR = { n: 'Token Revocation Store', k: 'Redis', out: 'Checks token revocation' };

hood('w1-hood-identity.png', 'Identity Service x 2', 'Microservice', [
  GW('identity'), SD,
  { n: 'Token Revocation Store', k: 'Redis', out: 'Writes revoked tokens' },
  { n: 'Identity Cache', k: 'Redis', out: 'Reads/Writes shard routing, failed-login counters' },
  { n: 'Identity Directory and Account Shard 1, 2 Databases', k: 'PostgreSQL', out: 'Reads/Writes accounts' },
  { n: 'Notification Service', k: 'Microservice', out: 'Kafka cp.account.registered, cp.account.locked' },
  { n: 'Google Identity', k: 'Software System', ext: 1, out: 'Authenticates SSO users (OpenID Connect)' },
]);
hood('w1-hood-search.png', 'Search Service', 'Microservice', [
  GW('search'), SD, TR,
  { n: 'Search Cache', k: 'Redis', out: 'Reads/Writes cities, result pages' },
  { n: 'Provider Portal', k: 'Partner system', ext: 1, out: 'Kafka rs.search.*.request; REST cities', in: 'Kafka rs.search.*.response' },
  { n: 'PMS', k: 'Software System', ext: 1, out: 'Kafka pms.search.*.request', in: 'Kafka pms.search.*.response' },
]);
hood('w1-hood-order.png', 'Order Service', 'Microservice', [
  GW('order'), SD, TR,
  { n: 'Order Database', k: 'PostgreSQL', out: 'Reads/Writes orders, payments, outbox' },
  { n: 'PayPal', k: 'Software System', ext: 1, out: 'Authorizes, captures, refunds (REST)' },
  { n: 'Provider Portal', k: 'Partner system', ext: 1, out: 'Kafka rs.booking.*.request; REST status', in: 'Kafka rs.booking.*.response, outcome' },
  { n: 'PMS', k: 'Software System', ext: 1, out: 'Kafka pms.booking.*.request', in: 'Kafka pms.booking.*.response, outcome' },
  { n: 'Notification Service', k: 'Microservice', out: 'Kafka cp.order.confirmed, cp.order.cancelled' },
  { n: 'Premium Service', k: 'Microservice', in: 'Kafka cp.membership.changed' },
  { n: 'Review Service x 2', k: 'Microservice', in: 'Kafka cp.review.created, cp.review.archived' },
]);
hood('w1-hood-premium.png', 'Premium Service', 'Microservice', [
  GW('premium'), SD, TR,
  { n: 'Premium Database and Premium Cache', k: 'PostgreSQL, Redis', out: 'Reads/Writes memberships, events' },
  { n: 'PayPal', k: 'Software System', ext: 1, out: 'Creates, captures Premium payments' },
  { n: 'Provider Portal', k: 'Partner system', ext: 1, out: 'Kafka rs.event.favorite; REST cities', in: 'Kafka rs.event.notification' },
  { n: 'Notification Service', k: 'Microservice', out: 'Kafka cp.notification.requested' },
  { n: 'Order Service', k: 'Microservice', out: 'Kafka cp.membership.changed' },
]);
hood('w1-hood-review.png', 'Review Service x 2', 'Microservice', [
  GW('review'), SD, TR,
  { n: 'Review Routing, Review Shard 1 to 3 Databases', k: 'PostgreSQL', out: 'Reads/Writes reviews by providerId' },
  { n: 'Review Cache', k: 'Redis', out: 'Reads/Writes shard lookups, statistics' },
  { n: 'Provider Portal', k: 'Partner system', ext: 1, out: 'Kafka rs.rating.*.response, eligibility.request', in: 'Kafka rs.rating.*.request, eligibility.response' },
  { n: 'PMS', k: 'Software System', ext: 1, out: 'Kafka pms.rating.*.response', in: 'Kafka pms.rating.*.request' },
  { n: 'Order Service', k: 'Microservice', out: 'Kafka cp.review.created, cp.review.archived' },
]);
hood('w1-hood-notification.png', 'Notification Service', 'Microservice', [
  { n: 'API Gateway', k: 'Edge service', in: 'Routes /api/notification/**, WebSocket' }, SD, TR,
  { n: 'Notification Database', k: 'PostgreSQL', out: 'Reads/Writes notifications, inbox, emails' },
  { n: 'Email Provider', k: 'Software System', ext: 1, out: 'Sends emails (SMTP)' },
  { n: 'Identity Service x 2', k: 'Microservice', in: 'Kafka cp.account.registered, cp.account.locked' },
  { n: 'Premium Service', k: 'Microservice', in: 'Kafka cp.notification.requested' },
  { n: 'Order Service', k: 'Microservice', in: 'Kafka cp.order.confirmed, cp.order.cancelled' },
]);
hood('w1-topics-pp.png', 'Provider Portal', 'Partner system', [
  { n: 'Search Service', k: 'Microservice', out: 'rs.search.providers.response, rs.search.rooms.response', in: 'rs.search.providers.request, rs.search.rooms.request' },
  { n: 'Order Service', k: 'Microservice', out: 'rs.booking.*.response, rs.booking.outcome', in: 'rs.booking.quote/create/cancel.request' },
  { n: 'Premium Service', k: 'Microservice', out: 'rs.event.notification', in: 'rs.event.favorite' },
  { n: 'Review Service x 2', k: 'Microservice', out: 'rs.rating.*.request, eligibility.response', in: 'rs.rating.*.response, eligibility.request' },
]);
hood('w1-topics-pms.png', 'PMS', 'Software System', [
  { n: 'Search Service', k: 'Microservice', out: 'pms.search.*.response', in: 'pms.search.*.request' },
  { n: 'Order Service', k: 'Microservice', out: 'pms.booking.*.response, outcome', in: 'pms.booking.*.request' },
  { n: 'Review Service x 2', k: 'Microservice', out: 'pms.rating.*.request', in: 'pms.rating.*.response' },
]);

// internal cp.* topics: one row per topic family, producer left, consumer right
{
  const rows = [['Identity Service x 2', 'cp.account.registered, cp.account.locked', 'Notification Service'], ['Premium Service', 'cp.notification.requested', 'Notification Service'], ['Premium Service', 'cp.membership.changed', 'Order Service'], ['Review Service x 2', 'cp.review.created, cp.review.archived', 'Order Service'], ['Order Service', 'cp.order.confirmed, cp.order.cancelled', 'Notification Service']];
  const W = 780, H = rows.length * 70 + 24, d = new Diagram({ width: W, height: H });
  rows.forEach((r, i) => {
    const yc = 12 + i * 70 + 35;
    d.box({ id: 'a' + i, x: 14, y: yc - 26, w: 200, h: 52, name: r[0], nameSize: 14 });
    d.box({ id: 'b' + i, x: 566, y: yc - 26, w: 200, h: 52, name: r[2], nameSize: 14 });
    d.edge({ fromPt: [214, yc], toPt: [566, yc] });
    d.text({ x: 390, y: yc - 7, text: r[1], size: LS, anchor: 'middle' });
  });
  render(d.toSVG(), out + 'w1-topics-internal.png', W, H, work);
}
console.log('hoods done');
