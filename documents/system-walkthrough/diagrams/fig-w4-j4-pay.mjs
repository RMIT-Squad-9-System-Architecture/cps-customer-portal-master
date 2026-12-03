import { Seq, render } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const WK = new URL('./.work-w4', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const fin = (s, name) => { const m = s.toSVG().match(/width="(\d+)" height="(\d+)"/); render(s.toSVG(), out + name, +m[1], +m[2], WK); console.log(name, m[1], m[2]); };
const s = new Seq({ title: 'J4 part 1: quote, checkout and payment', colW: 190, left: 20, participants: [{ id: 'fe', name: 'Frontend' }, { id: 'or', name: 'Order Service' }, { id: 'pa', name: 'PayPal' }, { id: 'pp', name: 'Provider Portal' }], external: ['pa', 'pp'] });
s.msg('fe', 'or', 'POST /api/order/quotes [REST over HTTPS, JSON]')
 .msg('or', 'pp', 'rs.booking.quote.request', { kind: 'kafka' })
 .msg('pp', 'or', 'rs.booking.quote.response (quote holds no room)', { kind: 'kafka' })
 .msg('or', 'fe', '201 Quote, saved in quote_snapshot', { kind: 'ret' })
 .msg('fe', 'or', 'POST /api/order/orders: order PAYMENT_PENDING, payment CREATED')
 .msg('or', 'pa', 'Create PayPal order, intent AUTHORIZE')
 .msg('pa', 'or', 'PayPal order created', { kind: 'ret' })
 .msg('fe', 'pa', 'Browser goes to PayPal, customer approves')
 .msg('fe', 'or', 'POST /api/order/orders/{orderId}/capture')
 .msg('or', 'pa', 'Authorize and capture into the platform account')
 .msg('pa', 'or', 'Capture confirmed', { kind: 'ret' })
 .self('or', 'One transaction: order PAID, payment CAPTURED_HELD, outbox row rs.booking.create.request');
fin(s, 'w4-j4-pay.png');
