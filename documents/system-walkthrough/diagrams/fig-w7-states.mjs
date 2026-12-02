// W7: every state machine of the CP data model, one figure each. Sources: sdd/09 8.1, 05 8.1, 14 8, 08 7.
import { State, render } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const LS = 13; // edge label size

function fig(name, title, W, H, build) {
  const d = new State({ width: W, height: H });
  const S = (id, x, y, text, o = {}) => d.state({ id, x, y, w: o.w || 160, h: o.h || 50, name: text, desc: o.desc });
  const E = (from, to, label, o = {}) => d.edge({ from, to, label: label ? [].concat(label) : undefined, labelSize: LS, labelWidth: o.lw || 130, ...o });
  build(d, S, E);
  render(d.toSVG(), out + name + '.png', W, H);
  console.log(name);
}

// 1. customer_order.status, main path
fig('w7-state-order-main', 'customer_order.status: from checkout to confirmation', 780, 420, (d, S, E) => {
  S('pf', 40, 70, 'PAYMENT_FAILED', { w: 170 });
  S('rj', 330, 70, 'REJECTED', { w: 170 });
  S('pp', 40, 210, 'PAYMENT_PENDING', { w: 170 });
  S('pd', 330, 210, 'PAID', { w: 170 });
  S('pa', 590, 210, 'PENDING_APPROVAL', { w: 170 });
  S('cf', 590, 340, 'CONFIRMED', { w: 170 });
  d.start({ id: 's', x: 125, y: 350 });
  E('s', 'pp', 'customer submits checkout', { lw: 140 });
  E('pp', 'pf', ['payment fails or', 'is not finished'], { lw: 140 });
  E('pp', 'pd', ['payment', 'captured'], { lw: 100 });
  E('pd', 'rj', ['PP refuses;', 'CP refunds'], { lw: 120 });
  E('pd', 'pa', ['PP accepts', 'the booking'], { lw: 100 });
  E('pa', 'cf', ['BOOKING_CONFIRMED', 'outcome'], { lw: 160 });
});

// 2. customer_order.status, cancellation
fig('w7-state-order-cancel', 'customer_order.status: cancellation', 780, 470, (d, S, E) => {
  S('pd', 440, 40, 'PAID', { w: 250 });
  S('c', 40, 190, 'PENDING_APPROVAL or CONFIRMED', { w: 270, h: 70, desc: 'Same moves for both states' });
  S('cr', 440, 190, 'CANCELLATION_REQUESTED', { w: 250, h: 70 });
  S('ca', 440, 350, 'CANCELLED', { w: 250 });
  E('pd', 'cr', ['partner room, create result unknown:', 'customer cancels at any time'], { lw: 230 });
  E('c', 'cr', ['customer cancels before', 'check-in'], { fromPt: [310, 210], toPt: [440, 210], labelAt: [375, 168], lw: 125 });
  E('cr', 'c', ['PP answers', 'CHECK_IN_REACHED'], { fromPt: [440, 242], toPt: [310, 242], labelAt: [375, 275], lw: 130 });
  E('cr', 'ca', ['Booking response', 'CANCELLED'], { fromPt: [565, 260], toPt: [565, 350], lw: 130 });
  E('c', 'ca', ['receptionist sends', 'BOOKING_CANCELLED'], { fromPt: [175, 260], via: [[175, 375]], toPt: [440, 375], labelAt: [310, 375], lw: 150 });
});

// 3. payment.status
fig('w7-state-payment', 'payment.status', 800, 560, (d, S, E) => {
  d.start({ id: 's1', x: 28, y: 125 });
  d.start({ id: 's2', x: 28, y: 470 });
  S('cr', 50, 100, 'CREATED', { w: 150 });
  S('au', 320, 100, 'AUTHORIZED', { w: 150 });
  S('ch', 600, 30, 'CAPTURED_HELD', { w: 170 });
  S('cp', 600, 170, 'CAPTURED', { w: 170 });
  S('fl', 185, 250, 'FAILED', { w: 150 });
  S('rp', 600, 320, 'REFUND_PENDING', { w: 170 });
  S('rf', 330, 320, 'REFUNDED', { w: 150 });
  S('rx', 600, 450, 'REFUND_FAILED', { w: 170 });
  S('si', 50, 445, 'SIMULATED_ISSUED', { w: 190 });
  E('s1', 'cr', null);
  E('s2', 'si', null);
  d.text({ x: 50, y: 520, text: 'Simplex only: a simulated order number is issued', size: 13 });
  E('cr', 'au', ['customer approves;', 'CP authorizes'], { lw: 120 });
  E('au', 'ch', ['Squad 9 room', '(ESCROW)'], { lw: 100 });
  E('au', 'cp', ['partner room', '(PARTNER_COLLECTED)'], { lw: 120, labelAt: [520, 195] });
  E('cr', 'fl', ['not finished,', 'NOT_APPROVED'], { lw: 110, labelAt: [100, 205] });
  E('au', 'fl', ['PayPal', 'declines'], { lw: 90, labelAt: [395, 205] });
  E('ch', 'rp', ['CP refunds its', 'own capture'], { fromPt: [770, 55], via: [[790, 55], [790, 345]], toPt: [770, 345], labelAt: [615, 285], lw: 110 });
  E('cp', 'rp', null, { fromPt: [685, 220], toPt: [685, 320] });
  E('rp', 'rf', ['PayPal answers'], { lw: 110 });
  E('rp', 'rx', ['PayPal answers', 'with an error'], { fromPt: [640, 370], toPt: [640, 450], labelAt: [575, 410], lw: 100 });
  E('rx', 'rp', 'retried', { fromPt: [730, 450], toPt: [730, 370], labelAt: [755, 410], lw: 60 });
});

// 4. funds_movement.status
fig('w7-state-funds', 'funds_movement.status', 780, 300, (d, S, E) => {
  d.start({ id: 's', x: 30, y: 125 });
  S('pe', 70, 100, 'PENDING', { w: 150 });
  S('su', 400, 40, 'SUCCEEDED', { w: 150 });
  S('fa', 400, 170, 'FAILED', { w: 150 });
  E('s', 'pe', 'row written', { lw: 80, labelAt: [50, 170] });
  E('pe', 'su', ['PP reports', 'success'], { lw: 110 });
  E('pe', 'fa', ['PP reports', 'failure'], { lw: 110 });
  E('fa', 'pe', ['receptionist retries,', 'new FUNDS_UPDATED'], { fromPt: [400, 205], via: [[145, 205]], toPt: [145, 150], labelAt: [270, 232], lw: 150 });
});

// 5. premium_purchase.status
fig('w7-state-purchase', 'premium_purchase.status', 780, 330, (d, S, E) => {
  d.start({ id: 's', x: 30, y: 125 });
  S('cr', 70, 100, 'CREATED', { w: 150 });
  S('ap', 350, 100, 'APPROVED', { w: 150 });
  S('ca', 615, 100, 'CAPTURED', { w: 150 });
  S('fa', 350, 240, 'FAILED', { w: 150 });
  E('s', 'cr', null);
  E('cr', 'ap', ['customer approves;', 'return page calls /capture'], { lw: 130, labelAt: [285, 78] });
  E('ap', 'ca', ['capture succeeds;', 'membership updated'], { lw: 120 });
  E('cr', 'fa', ['PayPal rejects, or payment', 'not finished'], { lw: 150, labelAt: [150, 235] });
  E('ap', 'fa', ['capture fails'], { lw: 100 });
});

// 6. regional_event.status
fig('w7-state-event', 'regional_event.status', 700, 240, (d, S, E) => {
  d.start({ id: 's', x: 30, y: 105 });
  S('pu', 70, 80, 'PUBLISHED', { w: 150 });
  S('ar', 430, 80, 'ARCHIVED', { w: 150 });
  E('s', 'pu', ['admin', 'creates'], { lw: 70, labelAt: [50, 150] });
  E('pu', 'ar', 'admin archives', { fromPt: [220, 95], toPt: [430, 95], labelAt: [325, 70], lw: 130 });
  E('ar', 'pu', 'admin restores', { fromPt: [430, 125], toPt: [220, 125], labelAt: [325, 152], lw: 130 });
});

// 7. event_favorite.status
fig('w7-state-favorite', 'event_favorite.status', 700, 200, (d, S, E) => {
  d.start({ id: 's', x: 30, y: 85 });
  S('ac', 70, 60, 'ACTIVE', { w: 150 });
  S('re', 430, 60, 'REMOVED', { w: 150 });
  E('s', 'ac', ['Premium customer', 'favorites'], { lw: 100, labelAt: [100, 135] });
  E('ac', 're', ['customer removes', 'the favorite'], { lw: 130 });
});

// 8. customer_account.status
fig('w7-state-account', 'customer_account.status', 780, 360, (d, S, E) => {
  d.start({ id: 's1', x: 30, y: 105 });
  d.start({ id: 's2', x: 400, y: 20 });
  S('pa', 70, 80, 'PENDING_ACTIVATION', { w: 190 });
  S('ac', 400, 80, 'ACTIVE', { w: 150 });
  S('lo', 400, 240, 'LOCKED', { w: 150 });
  E('s1', 'pa', ['local', 'registration'], { lw: 80, labelAt: [55, 165] });
  E('s2', 'ac', ['SSO registration', 'or admin seed'], { lw: 120, labelAt: [530, 45] });
  E('pa', 'ac', ['activation', 'link used'], { lw: 100 });
  E('ac', 'lo', ['fifth failure', 'within 60 s'], { fromPt: [440, 130], toPt: [440, 240], labelAt: [370, 185], lw: 100 });
  E('lo', 'ac', ['locked_until passed,', 'or reset link used'], { fromPt: [510, 240], toPt: [510, 130], labelAt: [620, 185], lw: 130 });
});

// 9. customer_directory.status
fig('w7-state-directory', 'customer_directory.status', 780, 360, (d, S, E) => {
  d.start({ id: 's', x: 30, y: 105 });
  S('pe', 70, 80, 'PENDING', { w: 150 });
  S('ac', 400, 80, 'ACTIVE', { w: 150 });
  S('mi', 400, 240, 'MIGRATING', { w: 150 });
  d.endMark({ id: 'e', x: 145, y: 300 });
  E('s', 'pe', ['step 2 of', 'registration'], { lw: 90, labelAt: [60, 165] });
  E('pe', 'ac', ['step 4, or the', 'clean-up job'], { lw: 110 });
  E('pe', 'e', ['clean-up job finds', 'no account'], { lw: 120, labelAt: [95, 230] });
  E('ac', 'mi', ['step 1 of a', 'shard move'], { fromPt: [440, 130], toPt: [440, 240], labelAt: [370, 185], lw: 100 });
  E('mi', 'ac', ['step 3 (new shard)', 'or rollback'], { fromPt: [510, 240], toPt: [510, 130], labelAt: [620, 185], lw: 120 });
});

// 10. shard_migration.status
fig('w7-state-migration', 'shard_migration.status', 780, 350, (d, S, E) => {
  d.start({ id: 's', x: 30, y: 85 });
  S('st', 60, 60, 'STARTED', { w: 140 });
  S('co', 290, 60, 'COPIED', { w: 140 });
  S('sw', 520, 60, 'SWITCHED', { w: 140 });
  S('cm', 520, 210, 'COMPLETED', { w: 140 });
  S('fa', 175, 210, 'FAILED', { w: 140 });
  E('s', 'st', null);
  E('st', 'co', ['target transaction', 'committed'], { lw: 110, labelSize: 12 });
  E('co', 'sw', ['directory points', 'to the target'], { lw: 110, labelSize: 12 });
  E('sw', 'cm', ['source rows', 'deleted'], { lw: 100 });
  E('st', 'fa', ['error before', 'the switch'], { lw: 100, labelAt: [95, 175] });
  E('co', 'fa', ['error before', 'the switch'], { lw: 100, labelAt: [330, 175] });
});

// 11. notification.status
fig('w7-state-notification', 'notification.status', 780, 460, (d, S, E) => {
  d.start({ id: 's', x: 30, y: 215 });
  S('pe', 60, 190, 'PENDING', { w: 140 });
  S('se', 330, 40, 'SENT', { w: 140 });
  S('fa', 330, 120, 'FAILED', { w: 140 });
  S('de', 330, 210, 'DELIVERED', { w: 140 });
  S('dr', 330, 330, 'DROPPED', { w: 140 });
  S('rd', 600, 210, 'READ', { w: 140 });
  E('s', 'pe', ['row created', 'from an event'], { lw: 100, labelAt: [90, 265] });
  E('pe', 'se', ['EMAIL accepted'], { lw: 120, labelAt: [215, 100], fromPt: [160, 190], toPt: [330, 65] });
  E('pe', 'fa', ['EMAIL last', 'retry failed'], { lw: 100, labelAt: [240, 165], fromPt: [200, 200], toPt: [330, 145] });
  E('pe', 'de', ['IN_APP pushed', 'over WebSocket'], { lw: 110 });
  E('pe', 'dr', ['premium_valid_until passed, or', 'favorite removed'], { lw: 160, fromPt: [150, 240], via: [[150, 355]], toPt: [330, 355], labelAt: [240, 400] });
  E('de', 'rd', ['customer opens it'], { lw: 160 });
});

// 12. email_delivery.status
fig('w7-state-email', 'email_delivery.status', 780, 340, (d, S, E) => {
  d.start({ id: 's', x: 30, y: 215 });
  S('qu', 70, 190, 'QUEUED', { w: 150 });
  S('se', 440, 80, 'SENT', { w: 150 });
  S('fa', 440, 260, 'FAILED', { w: 150 });
  E('s', 'qu', null);
  E('qu', 'se', ['provider accepted', 'the email'], { lw: 120, labelAt: [330, 140] });
  E('qu', 'fa', ['attempt after the', '30-minute wait failed'], { lw: 130, labelAt: [330, 300] });
  E('qu', 'qu', ['attempt failed: retry after', '1, 5 or 30 minutes'], { fromPt: [100, 190], via: [[100, 140], [190, 140]], toPt: [190, 190], labelAt: [145, 112], lw: 240 });
});
