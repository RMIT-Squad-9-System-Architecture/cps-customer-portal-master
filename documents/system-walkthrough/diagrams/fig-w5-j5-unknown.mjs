import { Seq, render } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const s = new Seq({ title: 'J5 failure: the result of the create is unknown', colW: 190, size: 13, participants: [
  { id: 'os', name: 'Order Service' }, { id: 'pms', name: 'PMS' }, { id: 'sp', name: 'Squad 10 Provider Portal' }], external: ['pms', 'sp'] });
s.msg('os', 'pms', 'pms.booking.create.request, attempt 1', { kind: 'kafka' })
 .msg('pms', 'sp', 'forward create')
 .note(['pms', 'sp'], 'No definitive answer within 7 seconds')
 .msg('pms', 'os', 'create.response, status OK, OUTCOME_UNKNOWN', { kind: 'kafka' })
 .self('os', 'order stays PAID, no resend, no refund')
 .divider('every minute for 30 minutes, then about every 10 minutes')
 .msg('pms', 'sp', 'resend create, same pmsBookingId and deadlineAt')
 .msg('sp', 'pms', 'stored result CREATED', { kind: 'ret' })
 .msg('pms', 'os', 'pms.booking.outcome CREATE_RESOLVED CREATED', { kind: 'kafka' })
 .self('os', 'first definitive result: PENDING_APPROVAL')
 .note(['os'], 'After 30 minutes without a result the order page offers: keep waiting, or cancel for a refund');
const m = s.toSVG().match(/width="(\d+)" height="(\d+)"/);
render(s.toSVG(), out + 'w5-j5-unknown.png', +m[1], +m[2]);
