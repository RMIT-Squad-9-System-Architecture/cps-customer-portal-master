import { Seq, render } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const s = new Seq({ title: 'J6: cancel a Squad 9 booking before the check-in day', colW: 150, left: 25, size: 13, participants: [
  { id: 'fe', name: 'Frontend' }, { id: 'os', name: 'Order Service' }, { id: 'pp', name: 'Provider Portal' },
  { id: 'pay', name: 'PayPal' }, { id: 'ns', name: 'Notification Service' }], external: ['pp', 'pay'] });
s.msg('fe', 'os', 'POST /api/order/orders/{orderId}/cancellation')
 .self('os', 'CANCELLATION_REQUESTED, outbox message')
 .msg('os', 'pp', 'rs.booking.cancel.request', { kind: 'kafka' })
 .begin('alt', 'today is before checkIn')
 .msg('pp', 'pay', 'escrow refund of the held payment')
 .msg('pp', 'os', 'rs.booking.cancel.response CANCELLED, funds PENDING', { kind: 'kafka' })
 .self('os', 'order CANCELLED')
 .msg('os', 'ns', 'cp.order.cancelled', { kind: 'kafka' })
 .msg('pp', 'os', 'rs.booking.outcome FUNDS_UPDATED ESCROW_REFUND', { kind: 'kafka' })
 .else('check-in day reached')
 .msg('pp', 'os', 'error CHECK_IN_REACHED', { kind: 'kafka' })
 .note(['os'], 'Order returns to CONFIRMED or PENDING_APPROVAL')
 .end();
const m = s.toSVG().match(/width="(\d+)" height="(\d+)"/);
render(s.toSVG(), out + 'w5-j6-sq9.png', +m[1], +m[2]);
