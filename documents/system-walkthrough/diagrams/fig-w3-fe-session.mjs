import { Seq, render } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const s = new Seq({ title: 'Frontend: restore the session after a reload', size: 14, colW: 156, left: 10, participants: [
 { id: 'mn', name: 'Main' }, { id: 'au', name: 'Auth Components' }, { id: 'ht', name: 'HttpUtil' },
 { id: 'be', name: 'Backend' }, { id: 'sm', name: 'State Management' }] });
s.msg('mn', 'au', 'Restore the session')
 .msg('au', 'ht', 'GET /api/identity/me')
 .msg('ht', 'be', 'Make API Calls with the cookie')
 .begin('alt', 'session valid')
 .msg('be', 'au', 'accountId, role, displayName', { kind: 'ret' })
 .msg('au', 'sm', 'Save the session')
 .else('401 after one refresh')
 .msg('be', 'au', 'Cookies cleared', { kind: 'ret' })
 .self('au', 'Continue as guest on public routes').end();
const m = s.toSVG().match(/width="(\d+)" height="(\d+)"/);
render(s.toSVG(), out + 'w3-fe-session.png', +m[1], +m[2]);
