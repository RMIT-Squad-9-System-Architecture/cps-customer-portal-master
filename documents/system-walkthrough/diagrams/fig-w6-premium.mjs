import { Seq, State, render } from './flow.mjs';
import { Diagram } from './lib.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const save = (s, name) => { const W = s.toSVG().match(/width="(\d+)" height="(\d+)"/); render(s.toSVG(), out + name, +W[1], +W[2]); };
const P = (cols) => ({ colW: cols, left: 20, size: 12 });

// buy premium
{
  const s = new Seq({ title: 'J8: buy Premium', ...P(150), participants: [{ id: 'fe', name: 'Frontend' }, { id: 'gw', name: 'API Gateway' }, { id: 'ps', name: 'Premium Service' }, { id: 'pay', name: 'PayPal' }, { id: 'or', name: 'Order Service' }], external: ['pay'] });
  s.msg('fe', 'gw', 'POST /api/premium/purchases').msg('gw', 'ps', 'token checked, then routed').msg('ps', 'pay', 'create order, USD 100.00').msg('pay', 'ps', 'order created', { kind: 'ret' })
    .self('ps', 'save premium_purchase CREATED').msg('ps', 'fe', 'purchaseId; browser goes to PayPal', { kind: 'ret' })
    .msg('fe', 'pay', 'customer approves').msg('fe', 'ps', 'POST /purchases/{purchaseId}/capture')
    .self('ps', 'CREATED -> APPROVED').msg('ps', 'pay', 'capture').msg('pay', 'ps', 'capture result', { kind: 'ret' })
    .self('ps', 'one transaction: CAPTURED, membership PREMIUM, outbox_message').msg('ps', 'or', 'cp.membership.changed', { kind: 'kafka' })
    .msg('ps', 'fe', 'membership is Premium', { kind: 'ret' });
  save(s, 'w6-seq-buy.png');
}
// state purchase
{
  const st = new State({ width: 780, height: 300, title: 'premium_purchase.status' });
  st.start({ id: 's0', x: 40, y: 110 }).state({ id: 'c', x: 80, y: 85, w: 140, name: 'CREATED' }).state({ id: 'a', x: 330, y: 85, w: 140, name: 'APPROVED' }).state({ id: 'k', x: 600, y: 85, w: 150, name: 'CAPTURED' }).state({ id: 'f', x: 330, y: 215, w: 140, name: 'FAILED' });
  st.edge({ from: 's0', to: 'c' }).edge({ from: 'c', to: 'a', label: ['capture called'], labelWidth: 100 }).edge({ from: 'a', to: 'k', label: ['capture succeeds'], labelWidth: 110 })
    .edge({ from: 'a', to: 'f', label: ['capture fails'], labelAt: [400, 190], labelWidth: 90 })
    .edge({ from: 'c', to: 'f', via: [[150, 240]], label: ['PayPal rejects, new purchase, or 3-hour job'], labelAt: [200, 262], labelWidth: 170 });
  save(st, 'w6-state-purchase.png');
}
// expiry
{
  const s = new Seq({ title: 'J8: Premium expires', ...P(190), participants: [{ id: 'ps', name: 'Premium Service (Expiry Job)' }, { id: 'or', name: 'Order Service' }, { id: 'ns', name: 'Notification Service' }, { id: 'fe', name: 'Frontend' }] });
  s.self('ps', 'daily: Expiry Job ends plans whose period has passed').self('ps', 'one transaction: membership ends, two outbox_message rows')
    .msg('ps', 'or', 'cp.membership.changed, reason EXPIRED', { kind: 'kafka' }).msg('ps', 'ns', 'cp.notification.requested, MEMBERSHIP_EXPIRED, EMAIL', { kind: 'kafka' })
    .self('or', 'update membership_replica (older changedAt ignored)').self('ns', 'send the expiry email')
    .msg('fe', 'ps', 'GET /api/premium/membership').msg('ps', 'fe', 'Standard, offer to buy again', { kind: 'ret' });
  save(s, 'w6-seq-expiry.png');
}
