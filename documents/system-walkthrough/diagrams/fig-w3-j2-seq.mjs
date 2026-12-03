import { Seq, render } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const s = new Seq({ title: 'J2 happy path: sign in with a phone number', size: 14, colW: 156, left: 10, participants: [
 { id: 'fe', name: 'Auth Components' }, { id: 'gw', name: 'API Gateway' }, { id: 'id', name: 'Identity Service' },
 { id: 'ic', name: 'Identity Cache' }, { id: 'sd', name: 'Account Shard Database' }] });
s.msg('fe', 'gw', 'POST /api/identity/sessions')
 .msg('gw', 'id', 'CSRF, RL-1, breaker closed')
 .msg('id', 'ic', 'Read identity:route:phone')
 .msg('ic', 'id', '{shardId, customerId}', { kind: 'ret' })
 .msg('id', 'sd', 'Read customer_account')
 .self('id', 'Check the password hash')
 .msg('id', 'ic', 'Delete failure counter')
 .msg('id', 'sd', 'Insert refresh_token (LOCAL)')
 .self('id', 'Sign, then encrypt the JWE')
 .msg('id', 'fe', 'Set-Cookie cp_access, cp_refresh; accountId, role, displayName', { kind: 'ret' })
 .self('fe', 'Save the session in State Management');
const m = s.toSVG().match(/width="(\d+)" height="(\d+)"/);
render(s.toSVG(), out + 'w3-j2-seq.png', +m[1], +m[2]);
