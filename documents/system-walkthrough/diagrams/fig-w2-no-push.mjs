import { Diagram, render } from './lib.mjs';
import { Seq, State } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const size = (s) => { const m = s.match(/width="(\d+)" height="(\d+)"/); return [+m[1], +m[2]]; };

const s = new Seq({ title: 'Notification: the customer connects and pending rows arrive', participants: [{ id: 'br', name: 'Frontend' }, { id: 'gw', name: 'API Gateway' }, { id: 'ns', name: 'Notification Service' }, { id: 'db', name: 'Notification Database' }], colW: 190, left: 20 });
s.msg('br', 'gw', 'GET /api/notification/ws (upgrade)')
 .self('gw', 'Check cookie, revocation and Origin')
 .msg('gw', 'ns', 'Upgrade to lb:ws://cp-notification-service')
 .self('ns', 'Filter checks the JWE, binds the session to accountId')
 .msg('ns', 'db', 'Read PENDING IN_APP rows of this customer, oldest first')
 .begin('loop', 'each row')
 .begin('alt', 'EVENT_SUGGESTION and premium_valid_until passed')
 .msg('ns', 'db', 'Set status DROPPED')
 .else('otherwise')
 .msg('ns', 'br', 'Push one JSON notification', { kind: 'async' })
 .msg('ns', 'db', 'Set status DELIVERED')
 .end().end();
const [w, h] = size(s.toSVG()); render(s.toSVG(), out + 'w2-no-push.png', w, h);
