// W7: data model figures (directory sharding, copies through Kafka) and M2 figures (machines, build order).
// Sources: sdd/15 sections 2 to 5, sdd/13, c4/01, Common Requirements DEP-U01 to DEP-U05.
import { Diagram, render } from './lib.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const done = (d, name, W, H) => { render(d.toSVG(), out + name + '.png', W, H); console.log(name); };
const E = (d, e) => d.edge({ labelSize: 12, labelWidth: 150, ...e });

// ---- 1. Directory sharding in the two sharded services
{
  const W = 780, H = 700, d = new Diagram({ width: W, height: H });
  const row = (y0, svc, cache, cacheDesc, dir, dirDesc, shardNames, grp, p) => {
    d.box({ id: p + 'svc', x: 20, y: y0 + 60, w: 170, h: 60, name: svc, kind: 'Spring Boot', nameSize: 14 });
    d.box({ id: p + 'cache', x: 260, y: y0 + 4, w: 250, h: 82, name: cache, kind: 'Redis', desc: cacheDesc, shape: 'cyl', nameSize: 14, descSize: 12 });
    d.box({ id: p + 'dir', x: 260, y: y0 + 112, w: 250, h: 100, name: dir, kind: 'PostgreSQL', desc: dirDesc, shape: 'cyl', nameSize: 14, descSize: 12 });
    d.boundary({ id: p + 'grp', x: 530, y: y0 + 0, w: 240, h: 76 * shardNames.length + 40, name: grp, dashed: true });
    shardNames.forEach((n, i) => d.box({ id: p + 'sh' + i, x: 545, y: y0 + 10 + i * 76, w: 210, h: 66, name: n, kind: 'PostgreSQL', shape: 'cyl', nameSize: 14 }));
    E(d, { from: p + 'svc', to: p + 'cache', label: ['1. route lookup'], labelAt: [225, y0 + 40], labelWidth: 70 });
    E(d, { from: p + 'svc', to: p + 'dir', label: ['2. on a miss'], labelAt: [225, y0 + 130], labelWidth: 70 });
    const gb = y0 + 76 * shardNames.length + 40;
    E(d, { from: p + 'svc', to: p + 'grp', fromPt: [95, y0 + 120], via: [[95, y0 + 250], [735, y0 + 250]], toPt: [735, gb], label: ['3. reads or writes only that shard'], labelAt: [330, y0 + 250], labelWidth: 240 });
  };
  row(20, 'Review Service x 2', 'Review Cache', 'review:shard:{providerId}', 'Review Routing Database', 'provider_directory, shard_load', ['Review Shard 1', 'Review Shard 2', 'Review Shard 3'], 'shard key provider_id', 'r');
  row(350, 'Identity Service x 2', 'Identity Cache', 'identity:route:email:*, phone:*', 'Identity Directory Database', 'customer_directory, login_identifier, country_shard_map', ['Account Shard 1', 'Account Shard 2'], 'shard key country_code', 'i');
  done(d, 'w7-dm-sharding', W, H);
}

// ---- 2. Copies of data held by other services
{
  const W = 780, H = 450, d = new Diagram({ width: W, height: H });
  d.box({ id: 'rv', x: 30, y: 60, w: 170, h: 70, name: 'Review Service', desc: 'owns review', nameSize: 14 });
  d.box({ id: 'os', x: 305, y: 60, w: 170, h: 90, name: 'Order Service', desc: 'membership_replica, reviewed_provider_replica', nameSize: 14 });
  d.box({ id: 'ns', x: 580, y: 60, w: 170, h: 90, name: 'Notification Service', desc: 'notification.payload', nameSize: 14 });
  d.box({ id: 'pp', x: 30, y: 300, w: 170, h: 70, name: 'Provider Portal', external: true, nameSize: 14 });
  d.box({ id: 'ps', x: 305, y: 290, w: 170, h: 90, name: 'Premium Service', desc: 'owns membership; city_replica, event_suggestion_replica', nameSize: 14 });
  d.box({ id: 'is', x: 580, y: 300, w: 170, h: 70, name: 'Identity Service', nameSize: 14 });
  E(d, { from: 'rv', to: 'os', label: ['cp.review.created', 'cp.review.archived'], labelAt: [252, 80] });
  E(d, { from: 'ps', to: 'os', label: ['cp.membership.changed'], labelWidth: 100, labelAt: [335, 215] });
  E(d, { from: 'os', to: 'ns', label: ['cp.order.confirmed', 'cp.order.cancelled'], labelAt: [527, 80] });
  E(d, { from: 'is', to: 'ns', label: ['cp.account.registered', 'cp.account.locked'], labelWidth: 170 });
  E(d, { from: 'ps', to: 'ns', label: ['cp.notification.requested'], labelWidth: 190, labelAt: [545, 170] });
  E(d, { from: 'pp', to: 'ps', fromPt: [200, 320], toPt: [305, 320], label: ['rs.event.notification'], labelAt: [252, 300], labelWidth: 120 });
  E(d, { from: 'pp', to: 'ps', fromPt: [200, 355], toPt: [305, 355], dashed: true, label: ['REST, 24 hours'], labelAt: [252, 382], labelWidth: 110 });
  done(d, 'w7-dm-copies', W, H);
}

// ---- 3. Machines of DEP-U01 to DEP-U05
{
  const W = 780, H = 470, d = new Diagram({ width: W, height: H });
  d.boundary({ id: 'cp', x: 10, y: 10, w: 470, h: 360, name: 'Customer Portal (Team 18), Machines 1 to 3' });
  d.box({ id: 'm1', x: 30, y: 40, w: 205, h: 110, name: 'Machines 1 and 2', desc: 'Backend microservices; their databases and caches may sit here (DEP-U02). Which service runs on which machine: not stated', nameSize: 14, descSize: 12 });
  d.box({ id: 'm3', x: 30, y: 200, w: 205, h: 90, name: 'Machine 3', desc: 'Frontend, apart from the backend machines (DEP-U03)', nameSize: 14, descSize: 12 });
  d.boundary({ id: 'sh', x: 500, y: 10, w: 270, h: 440, name: 'Shared machines' });
  d.box({ id: 'm4', x: 520, y: 40, w: 230, h: 200, name: 'Machine 4', desc: 'One Kafka broker; one API Gateway per team behind an Edge Proxy; Eureka x 2 shared, one user per team (DEP-U04, K76)', nameSize: 14, descSize: 12 });
  d.box({ id: 'm5', x: 520, y: 290, w: 230, h: 100, name: 'Machine 5', desc: 'Property Management System and its database (DEP-U05)', nameSize: 14, descSize: 12 });
  E(d, { from: 'm3', to: 'm4', label: ['HTTPS to api-cp'], labelAt: [370, 235], labelWidth: 140 });
  E(d, { from: 'm4', to: 'm1', label: ['routes /api/**', 'and Kafka'], labelAt: [370, 120], labelWidth: 130 });
  E(d, { from: 'm5', to: 'm4', label: ['pms.* topics', 'over SASL'], labelAt: [635, 265], labelWidth: 130 });
  d.text({ x: 20, y: 420, text: 'Kubernetes (DEP-U06) is a bonus requirement.', size: 12 });
  done(d, 'w7-m2-machines', W, H);
}

// ---- 4. Build order from the dependencies stated in the docs
{
  const W = 780, H = 520, d = new Diagram({ width: W, height: H });
  d.box({ id: 'inf', x: 150, y: 20, w: 480, h: 70, name: 'Shared infrastructure', desc: 'Kafka and topics, Eureka, API Gateway, Redis stores, databases, contract envelope', nameSize: 14, descSize: 12 });
  d.box({ id: 'id', x: 30, y: 140, w: 210, h: 64, name: 'Identity Service', desc: 'issues the JWE every service checks', nameSize: 14, descSize: 12 });
  d.box({ id: 'se', x: 285, y: 140, w: 210, h: 64, name: 'Search Service', desc: 'needs only PP and the PMS', nameSize: 14, descSize: 12 });
  d.box({ id: 'rv', x: 540, y: 140, w: 210, h: 64, name: 'Review Service', desc: 'needs only PP topics', nameSize: 14, descSize: 12 });
  d.box({ id: 'pr', x: 30, y: 280, w: 210, h: 64, name: 'Premium Service', desc: 'needs the token, PayPal and PP', nameSize: 14, descSize: 12 });
  d.box({ id: 'or', x: 250, y: 400, w: 210, h: 64, name: 'Order Service', desc: 'consumes membership and review events', nameSize: 14, descSize: 12 });
  d.box({ id: 'no', x: 590, y: 400, w: 180, h: 64, name: 'Notification Service', desc: 'consumes five cp.* topics', nameSize: 14, descSize: 12 });
  E(d, { from: 'inf', to: 'se', label: ['first'], labelWidth: 60 });
  E(d, { from: 'inf', to: 'id', label: ['first'], labelWidth: 60 });
  E(d, { from: 'inf', to: 'rv', label: ['first'], labelWidth: 60 });
  E(d, { from: 'id', to: 'pr', label: ['token check'], labelWidth: 100 });
  E(d, { from: 'pr', to: 'or', label: ['cp.membership.changed'], labelWidth: 150 });
  E(d, { from: 'rv', to: 'or', label: ['cp.review.*'], labelWidth: 100, labelAt: [500, 300] });
  E(d, { from: 'or', to: 'no', label: ['cp.order.*'], labelWidth: 90 });
  E(d, { from: 'id', to: 'no', label: ['cp.account.*'], labelWidth: 100, labelAt: [330, 262] });
  done(d, 'w7-m2-buildorder', W, H);
}
