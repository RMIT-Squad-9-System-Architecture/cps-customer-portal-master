import { Diagram, render } from './lib.mjs';
import { Seq, State } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const size = (s) => { const m = s.match(/width="(\d+)" height="(\d+)"/); return [+m[1], +m[2]]; };

const s = new Seq({ title: 'J3 happy path: search in a Squad 9 city (Da Nang)', participants: [{ id: 'fe', name: 'Frontend' }, { id: 'gw', name: 'API Gateway' }, { id: 'ss', name: 'Search Service' }, { id: 'sc', name: 'Search Cache' }, { id: 'pp', name: 'Provider Portal' }], colW: 156, left: 10, external: ['pp'] });
s.msg('fe', 'gw', 'Search request: cityCode VN-DAD, words, filters, stay')
 .self('gw', 'Rate limit, token check if a cookie is present, find cp-search-service')
 .msg('gw', 'ss', 'Route /api/search/** (60 s timeout)')
 .self('ss', 'VN-DAD is in search:cities, so the source is the Provider Portal')
 .msg('ss', 'sc', 'Read search:providers:{criteriaHash}:first')
 .msg('sc', 'ss', 'miss', { kind: 'ret' })
 .begin('alt', 'miss')
 .msg('ss', 'pp', 'rs.search.providers.request, key cityCode', { kind: 'kafka' })
 .msg('pp', 'ss', 'rs.search.providers.response, same correlationId', { kind: 'kafka' })
 .msg('ss', 'sc', 'Store the page for 60 seconds')
 .else('hit')
 .note(['ss', 'sc'], 'The cached page is returned at once')
 .end()
 .msg('ss', 'fe', 'ProviderSearchResponse, back through the gateway', { kind: 'ret' });
const [w, h] = size(s.toSVG()); render(s.toSVG(), out + 'w2-j3-squad9.png', w, h);
