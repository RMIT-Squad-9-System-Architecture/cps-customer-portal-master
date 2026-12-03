import { Seq, render } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const WK = new URL('./.work-w4', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const fin = (s, name) => { const m = s.toSVG().match(/width="(\d+)" height="(\d+)"/); render(s.toSVG(), out + name, +m[1], +m[2], WK); console.log(name, m[1], m[2]); };
const s = new Seq({ title: 'J4 part 2: booking, approval and notification', colW: 190, left: 20, participants: [{ id: 'or', name: 'Order Service' }, { id: 'pp', name: 'Provider Portal' }, { id: 'nt', name: 'Notification Service' }, { id: 'em', name: 'Email Provider' }], external: ['pp', 'em'] });
s.n = 9;
s.msg('or', 'pp', 'rs.booking.create.request, key orderId (sent by Outbox Relay)', { kind: 'kafka' })
 .msg('pp', 'or', 'rs.booking.create.response: Booking PENDING_APPROVAL, rooms held', { kind: 'kafka' })
 .self('or', 'Order PENDING_APPROVAL, booking_id and stay_snapshot saved')
 .divider('Receptionist approves')
 .msg('pp', 'or', 'rs.booking.outcome: BOOKING_CONFIRMED', { kind: 'kafka' })
 .self('or', 'Order CONFIRMED, booking_outcome row, outbox row cp.order.confirmed')
 .msg('or', 'nt', 'cp.order.confirmed', { kind: 'kafka' })
 .msg('nt', 'em', 'Confirmation email [SMTP]')
 .divider('Check-in day, branch time zone')
 .msg('pp', 'or', 'rs.booking.outcome: FUNDS_UPDATED, ESCROW_RELEASE', { kind: 'kafka' })
 .self('or', 'funds_movement row ESCROW_RELEASE saved');
fin(s, 'w4-j4-book.png');
