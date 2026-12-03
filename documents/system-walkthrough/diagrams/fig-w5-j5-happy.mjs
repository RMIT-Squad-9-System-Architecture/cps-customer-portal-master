import { Seq, render } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const s = new Seq({ title: 'J5: book a Squad 10 room through the PMS', colW: 150, left: 25, size: 13, participants: [
  { id: 'fe', name: 'Frontend' }, { id: 'os', name: 'Order Service' }, { id: 'pp', name: 'PayPal' },
  { id: 'pms', name: 'PMS' }, { id: 'sp', name: 'Squad 10 Provider Portal' }], external: ['pp', 'pms', 'sp'] });
s.msg('fe', 'os', 'POST /api/order/quotes')
 .msg('os', 'pms', 'pms.booking.quote.request', { kind: 'kafka' })
 .msg('pms', 'os', 'pms.booking.quote.response, no discount', { kind: 'kafka' })
 .msg('fe', 'os', 'POST /api/order/orders')
 .msg('fe', 'pp', 'Customer approves on PayPal')
 .msg('fe', 'os', 'POST /api/order/orders/{orderId}/capture')
 .msg('os', 'pp', 'authorize and capture')
 .self('os', 'order PAID, payment CAPTURED, outbox message, one transaction')
 .msg('os', 'pms', 'pms.booking.create.request', { kind: 'kafka' })
 .msg('pms', 'sp', 'forward create, holds rooms')
 .msg('pms', 'os', 'pms.booking.create.response CREATED', { kind: 'kafka' })
 .self('os', 'order PENDING_APPROVAL')
 .msg('pms', 'os', 'pms.booking.outcome BOOKING_CONFIRMED', { kind: 'kafka' })
 .note(['os'], 'Order CONFIRMED, cp.order.confirmed saved in the outbox');
const m = s.toSVG().match(/width="(\d+)" height="(\d+)"/);
render(s.toSVG(), out + 'w5-j5-happy.png', +m[1], +m[2]);
