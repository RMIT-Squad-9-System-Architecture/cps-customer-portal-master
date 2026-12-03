import { Diagram, render } from './lib.mjs';
import { Seq, State } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const size = (s) => { const m = s.match(/width="(\d+)" height="(\d+)"/); return [+m[1], +m[2]]; };

const s = new Seq({ title: 'Gateway: one request from the browser to a service', participants: [{ id: 'br', name: 'Frontend' }, { id: 'gw', name: 'API Gateway' }, { id: 'tr', name: 'Token Revocation Store' }, { id: 'sd', name: 'Service Discovery x 2' }, { id: 'sv', name: 'Search Service (example)' }], colW: 156, left: 10, external: [] });
s.msg('br', 'gw', 'GET /api/search/providers with cp_access cookie')
 .self('gw', 'Count the request in the Rate Limit Store; 429 RATE_LIMITED if over the limit')
 .begin('opt', 'cookie present')
 .msg('gw', 'tr', 'Is this token ID revoked?')
 .msg('tr', 'gw', 'not revoked', { kind: 'ret' })
 .end()
 .msg('gw', 'sd', 'Which cp-search-service instances are UP?')
 .msg('sd', 'gw', 'instance list (copy refreshed every 5 s)', { kind: 'ret' })
 .begin('alt', 'an instance is UP')
 .msg('gw', 'sv', 'Route /api/search/** with the same cookie and X-Request-Id')
 .note(['sv'], 'Security Filter checks the JWE again')
 .msg('sv', 'br', '200 answer, back through the gateway', { kind: 'ret' })
 .else('no instance left')
 .msg('gw', 'br', '503 SERVICE_UNAVAILABLE, Retry-After 5', { kind: 'ret' })
 .end();
const [w, h] = size(s.toSVG()); render(s.toSVG(), out + 'w2-gw-checks.png', w, h);
