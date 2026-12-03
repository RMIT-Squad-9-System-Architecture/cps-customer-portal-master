import { Seq, render } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const save = (s, name) => { const W = s.toSVG().match(/width="(\d+)" height="(\d+)"/); render(s.toSVG(), out + name, +W[1], +W[2]); };
const P = { left: 20, size: 12 };
{ // admin
  const s = new Seq({ title: 'J9: admin creates a regional event', ...P, colW: 190, participants: [{ id: 'fe', name: 'Frontend (admin)' }, { id: 'ss', name: 'Search Service' }, { id: 'ps', name: 'Premium Service' }, { id: 'ca', name: 'Premium Cache' }] });
  s.msg('fe', 'ss', 'GET /api/search/cities (Squad 9 cities)').msg('ss', 'fe', 'city list', { kind: 'ret' }).msg('fe', 'ps', 'POST /api/premium/admin/events')
    .self('ps', 'role ADMIN; city exists in city_replica; save regional_event PUBLISHED').msg('ps', 'ca', 'delete premium:events:published').msg('ps', 'fe', 'event created', { kind: 'ret' });
  save(s, 'w6-seq-admin-event.png');
}
{ // favorite
  const s = new Seq({ title: 'J9: favorite an event and get the suggestion', ...P, colW: 190, participants: [{ id: 'fe', name: 'Frontend' }, { id: 'ps', name: 'Premium Service' }, { id: 'pp', name: 'Provider Portal' }, { id: 'ns', name: 'Notification Service' }], external: ['pp'] });
  s.msg('fe', 'ps', 'POST /api/premium/events/{eventId}/favorite').self('ps', 'Premium active? one transaction: event_favorite ACTIVE, outbox_message')
    .msg('ps', 'fe', 'favorite saved', { kind: 'ret' }).msg('ps', 'pp', 'rs.event.favorite, action ADDED', { kind: 'kafka' })
    .note(['pp'], 'PP publishes at once if the event is on or starts within 60 days, otherwise at the 60-day mark')
    .msg('pp', 'ps', 'rs.event.notification, EventSuggestion', { kind: 'kafka' })
    .self('ps', 'skip repeat; lock favorite; ACTIVE and Premium valid?').self('ps', 'save suggestion FORWARDED, outbox_message')
    .msg('ps', 'ns', 'cp.notification.requested, EVENT_SUGGESTION', { kind: 'kafka' }).msg('ns', 'fe', 'WebSocket push, or inbox if offline', { kind: 'async' });
  save(s, 'w6-seq-favorite.png');
}
{ // withdrawal
  const s = new Seq({ title: 'J9: favorite removed while a suggestion waits', ...P, colW: 190, participants: [{ id: 'fe', name: 'Frontend' }, { id: 'ps', name: 'Premium Service' }, { id: 'pp', name: 'Provider Portal' }, { id: 'ns', name: 'Notification Service' }], external: ['pp'] });
  s.msg('fe', 'ps', 'DELETE /api/premium/events/{eventId}/favorite').self('ps', 'one transaction: favorite REMOVED, two outbox_message rows')
    .msg('ps', 'pp', 'rs.event.favorite, action REMOVED', { kind: 'kafka' }).msg('ps', 'ns', 'cp.notification.requested, EVENT_SUGGESTION_WITHDRAWN', { kind: 'kafka' })
    .self('ns', 'drop the matching waiting suggestion')
    .begin('opt', 'suggestion arrives after the removal').msg('pp', 'ps', 'rs.event.notification', { kind: 'kafka' }).self('ps', 'favorite is REMOVED: row saved as DROPPED, nothing sent').end();
  save(s, 'w6-seq-withdraw.png');
}
