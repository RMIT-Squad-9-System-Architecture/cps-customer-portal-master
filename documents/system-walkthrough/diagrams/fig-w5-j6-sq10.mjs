import { Seq, render } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const s = new Seq({ title: 'J6: cancel a Squad 10 booking while the result is unknown', colW: 150, left: 25, size: 13, participants: [
  { id: 'fe', name: 'Frontend' }, { id: 'os', name: 'Order Service' }, { id: 'pms', name: 'PMS' },
  { id: 'sp', name: 'Squad 10 Provider Portal' }, { id: 'pay', name: 'PayPal' }], external: ['pms', 'sp', 'pay'] });
s.msg('fe', 'os', 'POST /api/order/orders/{orderId}/cancellation')
 .self('os', 'PAID to CANCELLATION_REQUESTED, outbox message')
 .msg('os', 'pms', 'pms.booking.cancel.request, key orderId', { kind: 'kafka' })
 .msg('pms', 'sp', 'forward cancel by key')
 .begin('alt', 'the booking exists')
 .msg('sp', 'pms', 'booking CANCELLED', { kind: 'ret' })
 .msg('pms', 'os', 'cancel.response CANCELLED', { kind: 'kafka' })
 .msg('os', 'pay', 'refund own capture, once')
 .else('no booking, BOOKING_NOT_FOUND with keyClosed true')
 .msg('pms', 'os', 'CANCELLED with booking null, CREATE_RESOLVED FAILED CANCELLED', { kind: 'kafka' })
 .msg('os', 'pay', 'refund own capture, once')
 .else('bare BOOKING_NOT_FOUND, Squad 10 for M1')
 .msg('pms', 'os', 'OUTCOME_UNKNOWN, PMS keeps resending', { kind: 'kafka' })
 .note(['os'], 'Order stays CANCELLATION_REQUESTED, no refund yet')
 .end();
const m = s.toSVG().match(/width="(\d+)" height="(\d+)"/);
render(s.toSVG(), out + 'w5-j6-sq10.png', +m[1], +m[2]);
