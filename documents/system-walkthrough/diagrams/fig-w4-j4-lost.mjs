import { Seq, render } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const WK = new URL('./.work-w4', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const fin = (s, name) => { const m = s.toSVG().match(/width="(\d+)" height="(\d+)"/); render(s.toSVG(), out + name, +m[1], +m[2], WK); console.log(name, m[1], m[2]); };
const s = new Seq({ title: 'J4 failures: broker down, answer or outcome lost', colW: 190, left: 20, participants: [{ id: 'or', name: 'Order Service' }, { id: 'db', name: 'Order Database' }, { id: 'pp', name: 'Provider Portal' }], external: ['pp'] });
s.msg('or', 'db', 'Commit order PAID, payment CAPTURED_HELD and the outbox row together')
 .note(['or', 'db'], 'The Kafka broker is down: the row waits in outbox_message')
 .msg('or', 'db', 'Outbox Relay finds the pending row when the broker is back')
 .msg('or', 'pp', 'rs.booking.create.request, key orderId', { kind: 'kafka' })
 .divider('No answer within 10 seconds')
 .msg('or', 'pp', 'Resend after 2 s: same orderId and correlationId, attempt 2', { kind: 'kafka' })
 .begin('alt', 'PP answers a resend')
 .msg('pp', 'or', 'rs.booking.create.response: the stored Booking', { kind: 'kafka' })
 .self('or', 'Order PENDING_APPROVAL, no second room held')
 .else('no answer after the fourth attempt')
 .self('or', 'Order stays PAID, waits for rs.booking.outcome')
 .end()
 .divider('A BOOKING_CONFIRMED outcome is overdue')
 .msg('or', 'pp', 'GET /bookings/{bookingId}?customerId={customerId} [REST over HTTPS, JSON]')
 .msg('pp', 'or', 'Booking with its current status', { kind: 'ret' });
fin(s, 'w4-j4-lost.png');
