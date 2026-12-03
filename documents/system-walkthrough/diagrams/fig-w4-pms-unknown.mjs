import { Seq, render } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const WK = new URL('./.work-w4', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const fin = (s, name) => { const m = s.toSVG().match(/width="(\d+)" height="(\d+)"/); render(s.toSVG(), out + name, +m[1], +m[2], WK); console.log(name, m[1], m[2]); };
const s = new Seq({ title: 'Squad 10 room: create with an unknown result', colW: 190, left: 20, participants: [{ id: 'or', name: 'Order Service' }, { id: 'pm', name: 'PMS (Booking Relay)' }, { id: 'sq', name: 'Squad 10 Provider Portal' }, { id: 'pa', name: 'PayPal' }], external: ['pm', 'sq', 'pa'] });
s.msg('or', 'pm', 'pms.booking.create.request, order PAID, payment CAPTURED', { kind: 'kafka' })
 .msg('pm', 'sq', 'Forwards the create to the owning Provider Portal')
 .divider('No definitive answer after 7 seconds')
 .msg('pm', 'or', 'pms.booking.create.response: OUTCOME_UNKNOWN', { kind: 'kafka' })
 .self('or', 'Order stays PAID, no refund, no resend')
 .divider('Booking Relay asks again every minute')
 .msg('pm', 'sq', 'Resends the create with the same pmsBookingId')
 .msg('sq', 'pm', 'Definitive result', { kind: 'ret' })
 .begin('alt', 'CREATED')
 .msg('pm', 'or', 'pms.booking.outcome: CREATE_RESOLVED, CREATED', { kind: 'kafka' })
 .self('or', 'Order PENDING_APPROVAL')
 .else('FAILED')
 .msg('pm', 'or', 'pms.booking.outcome: CREATE_RESOLVED, FAILED', { kind: 'kafka' })
 .msg('or', 'pa', 'Refund own capture, once per order')
 .end();
fin(s, 'w4-pms-unknown.png');
