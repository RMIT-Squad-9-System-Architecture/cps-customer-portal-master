import { Seq, render } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const s = new Seq({ title: 'J2 failure: five wrong passwords, lock, reset', size: 14, colW: 156, left: 10, participants: [
 { id: 'fe', name: 'Auth Components' }, { id: 'id', name: 'Identity Service' }, { id: 'ic', name: 'Identity Cache' },
 { id: 'sd', name: 'Account Shard Database' }, { id: 'ns', name: 'Notification Service' }] });
s.note(['fe', 'id'], 'Requests pass the API Gateway as in the happy path')
 .msg('fe', 'id', 'Wrong password (attempts 1 to 4)')
 .msg('id', 'ic', 'Add time to identity:login:fail')
 .msg('id', 'fe', '401 INVALID_CREDENTIALS', { kind: 'ret' })
 .divider('5th failure within 60 seconds')
 .msg('id', 'ic', 'Add 5th failure')
 .msg('id', 'sd', 'LOCKED, account_lock, reset token, outbox')
 .msg('id', 'ns', 'cp.account.locked', { kind: 'kafka' })
 .divider('customer opens the reset link')
 .msg('fe', 'id', 'POST /password-resets')
 .msg('id', 'sd', 'New hash, lock released, refresh tokens revoked');
const m = s.toSVG().match(/width="(\d+)" height="(\d+)"/);
render(s.toSVG(), out + 'w3-j2-fail.png', +m[1], +m[2]);
