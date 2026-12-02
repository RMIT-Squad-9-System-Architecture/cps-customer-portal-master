import { Seq, render } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const WK = new URL('./.work-w4', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const fin = (s, name) => { const m = s.toSVG().match(/width="(\d+)" height="(\d+)"/); render(s.toSVG(), out + name, +m[1], +m[2], WK); console.log(name, m[1], m[2]); };
const s = new Seq({ title: 'J4 failures: payment declined, room gone', colW: 190, left: 20, participants: [{ id: 'fe', name: 'Frontend' }, { id: 'or', name: 'Order Service' }, { id: 'pa', name: 'PayPal' }, { id: 'pp', name: 'Provider Portal' }], external: ['pa', 'pp'] });
s.msg('fe', 'or', 'POST /api/order/orders/{orderId}/capture')
 .msg('or', 'pa', 'Authorize and capture')
 .begin('alt', 'PayPal declines')
 .msg('pa', 'or', 'Declined with a reason', { kind: 'ret' })
 .self('or', 'Order PAYMENT_FAILED, payment FAILED, failure_message saved')
 .msg('or', 'fe', 'PayPal reason shown, Try again', { kind: 'ret' })
 .else('PayPal captures, then the room is gone')
 .msg('or', 'pp', 'rs.booking.create.request', { kind: 'kafka' })
 .msg('pp', 'or', 'rs.booking.create.response: NOT_ENOUGH_ROOMS', { kind: 'kafka' })
 .self('or', 'Order REJECTED with rejection_code')
 .msg('or', 'pa', 'Refund own capture')
 .self('or', 'Payment REFUND_PENDING, then REFUNDED')
 .end();
fin(s, 'w4-j4-fail.png');
