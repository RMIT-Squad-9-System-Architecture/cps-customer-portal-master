import { Seq, render } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const s = new Seq({ title: 'J1 happy path: register and activate', size: 14, colW: 132, left: 4, participants: [
 { id: 'fe', name: 'Auth Components' }, { id: 'gw', name: 'API Gateway' }, { id: 'id', name: 'Identity Service' },
 { id: 'dd', name: 'Identity Directory Database' }, { id: 'sd', name: 'Account Shard Database' }, { id: 'ns', name: 'Notification Service' }], external: [] });
s.msg('fe', 'gw', 'POST /api/identity/registrations')
 .msg('gw', 'id', 'CSRF, RL-2, route')
 .self('id', 'Validate fields')
 .msg('id', 'dd', 'Reserve: PENDING, 2 identifiers')
 .msg('id', 'sd', 'Account, profile, token, outbox')
 .msg('id', 'dd', 'Directory ACTIVE')
 .msg('id', 'fe', 'Registered, check email', { kind: 'ret' })
 .msg('id', 'ns', 'cp.account.registered', { kind: 'kafka' })
 .divider('customer opens the link')
 .msg('fe', 'gw', 'POST /api/identity/activations')
 .msg('gw', 'id', 'forward')
 .msg('id', 'sd', 'Token used, account ACTIVE')
 .msg('id', 'fe', 'Account active', { kind: 'ret' });
const m = s.toSVG().match(/width="(\d+)" height="(\d+)"/);
render(s.toSVG(), out + 'w3-j1-seq.png', +m[1], +m[2]);
