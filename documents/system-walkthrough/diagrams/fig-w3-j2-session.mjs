import { Seq, render } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const s = new Seq({ title: 'J2 session: refresh and sign-out', size: 14, colW: 156, left: 10, participants: [
 { id: 'fe', name: 'HttpUtil' }, { id: 'gw', name: 'API Gateway' }, { id: 'id', name: 'Identity Service' },
 { id: 'rv', name: 'Token Revocation Store' }, { id: 'sd', name: 'Account Shard Database' }] });
s.msg('fe', 'gw', 'Request with cp_access')
 .msg('gw', 'rv', 'Is the jti revoked?')
 .msg('gw', 'fe', '401', { kind: 'ret' })
 .msg('fe', 'gw', 'POST /sessions/refresh')
 .msg('gw', 'id', 'forward, cp_refresh')
 .begin('alt', 'refresh token not used before')
 .msg('id', 'sd', 'rotated_at, new token, same family')
 .msg('id', 'fe', 'New cookies, retry', { kind: 'ret' })
 .else('token already rotated or revoked')
 .msg('id', 'sd', 'Revoke the whole family')
 .msg('id', 'fe', '401, cookies cleared', { kind: 'ret' }).end()
 .divider('sign-out')
 .msg('fe', 'gw', 'DELETE /sessions/current')
 .msg('gw', 'id', 'forward')
 .msg('id', 'rv', 'revoked:{jti} with TTL')
 .msg('id', 'sd', 'revoked_at on the family sid');
const m = s.toSVG().match(/width="(\d+)" height="(\d+)"/);
render(s.toSVG(), out + 'w3-j2-session.png', +m[1], +m[2]);
