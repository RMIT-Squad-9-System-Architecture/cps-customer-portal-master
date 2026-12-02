import { Diagram, render } from './lib.mjs';
import { Seq, State } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const size = (s) => { const m = s.match(/width="(\d+)" height="(\d+)"/); return [+m[1], +m[2]]; };

const s = new Seq({ title: 'J3 failure: Provider Portal or PMS does not answer', participants: [{ id: 'fe', name: 'Frontend' }, { id: 'gw', name: 'API Gateway' }, { id: 'ss', name: 'Search Service' }, { id: 'pp', name: 'Provider Portal or PMS' }], colW: 190, left: 20, external: ['pp'] });
s.msg('ss', 'pp', 'attempt 1: request with correlationId C', { kind: 'kafka' })
 .note(['ss'], 'No answer within 10 seconds')
 .divider('pause 2 s')
 .msg('ss', 'pp', 'attempt 2: new messageId, same C', { kind: 'kafka' })
 .divider('wait 10 s, pause 4 s')
 .msg('ss', 'pp', 'attempt 3: new messageId, same C', { kind: 'kafka' })
 .divider('wait 10 s, pause 8 s')
 .msg('ss', 'pp', 'attempt 4: new messageId, same C', { kind: 'kafka' })
 .note(['ss'], 'Still no answer after 10 s. Worst case 54 s, inside the 60 s of the gateway')
 .msg('ss', 'gw', '503 SEARCH_UNAVAILABLE, retryable true', { kind: 'ret' })
 .msg('gw', 'fe', 'same error object', { kind: 'ret' });
const [w, h] = size(s.toSVG()); render(s.toSVG(), out + 'w2-j3-timeout.png', w, h);
