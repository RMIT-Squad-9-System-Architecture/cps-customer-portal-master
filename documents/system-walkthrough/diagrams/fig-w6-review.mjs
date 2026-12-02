import { Seq, render } from './flow.mjs';
import { Diagram } from './lib.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const save = (s, name) => { const W = s.toSVG().match(/width="(\d+)" height="(\d+)"/); render(s.toSVG(), out + name, +W[1], +W[2]); };
const P = { left: 20, size: 12 };
{
  const s = new Seq({ title: 'J10: write a review', ...P, colW: 150, participants: [{ id: 'fe', name: 'Frontend' }, { id: 'rs', name: 'Review Service' }, { id: 'rr', name: 'Review Routing Database' }, { id: 'sh', name: 'Review Shard Database' }, { id: 'or', name: 'Order Service' }] });
  s.msg('fe', 'rs', 'POST /api/review/reviews').self('rs', 'ask Provider Portal again (rs.booking.eligibility.*)').msg('rs', 'rr', 'find the shard of the provider')
    .msg('rr', 'rs', 'shard', { kind: 'ret' }).msg('rs', 'sh', 'one transaction: review, options, outbox_message')
    .msg('rs', 'rr', 'customer_review, shard_load +1').self('rs', 'delete review:stats in Review Cache').msg('rs', 'fe', 'review saved', { kind: 'ret' })
    .msg('sh', 'or', 'cp.review.created', { kind: 'kafka' }).note(['or'], 'add reviewed_provider_replica row');
  save(s, 'w6-seq-review-create.png');
}
{
  const s = new Seq({ title: 'J10: is the customer eligible to review?', ...P, colW: 190, participants: [{ id: 'fe', name: 'Frontend' }, { id: 'rs', name: 'Review Service' }, { id: 'pp', name: 'Provider Portal' }], external: ['pp'] });
  s.msg('fe', 'rs', 'GET /api/review/eligibility?providerId=').msg('rs', 'pp', 'rs.booking.eligibility.request', { kind: 'kafka' })
    .begin('alt', 'PP answers').msg('pp', 'rs', 'rs.booking.eligibility.response, same correlationId', { kind: 'kafka' }).msg('rs', 'fe', 'eligible or eligibleFrom date', { kind: 'ret' })
    .else('no answer in 10 seconds').self('rs', 'resend the request').msg('rs', 'fe', 'form not opened, text kept', { kind: 'ret' }).end();
  save(s, 'w6-seq-eligibility.png');
}
{
  const s = new Seq({ title: 'J10: Provider Portal asks for rating statistics', ...P, colW: 190, participants: [{ id: 'pp', name: 'Provider Portal' }, { id: 'rs', name: 'Review Service' }, { id: 'rc', name: 'Review Cache' }, { id: 'sh', name: 'Review Shard Database' }], external: ['pp'] });
  s.msg('pp', 'rs', 'rs.rating.statistics.request', { kind: 'kafka' }).msg('rs', 'rc', 'review:answered:{correlationId}?')
    .begin('alt', 'resend, answer stored').msg('rs', 'pp', 'same stored answer on .response', { kind: 'kafka' })
    .else('new request').msg('rs', 'rc', 'review:stats:{providerId}:{scope}?').msg('rs', 'sh', 'on a miss: calculate from the one shard').msg('rs', 'rc', 'cache 5 min, store answer 1 h')
    .msg('rs', 'pp', 'rs.rating.statistics.response', { kind: 'kafka' }).end();
  save(s, 'w6-seq-stats.png');
}
