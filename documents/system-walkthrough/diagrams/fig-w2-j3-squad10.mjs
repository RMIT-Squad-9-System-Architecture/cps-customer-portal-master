import { Diagram, render } from './lib.mjs';
import { Seq, State } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const size = (s) => { const m = s.match(/width="(\d+)" height="(\d+)"/); return [+m[1], +m[2]]; };

const s = new Seq({ title: 'J3 happy path: search in a Squad 10 city (Tokyo) through the PMS', participants: [{ id: 'fe', name: 'Frontend' }, { id: 'gw', name: 'API Gateway' }, { id: 'ss', name: 'Search Service' }, { id: 'sc', name: 'Search Cache' }, { id: 'pm', name: 'PMS (Listing Search)' }], colW: 156, left: 10, external: ['pm'] });
s.msg('fe', 'gw', 'Search request: cityCode JP-TYO, words, filters, stay')
 .msg('gw', 'ss', 'Route /api/search/** after the same checks')
 .self('ss', 'JP-TYO is in search:pms:cities. Drop checkIn, checkOut and rooms (K70)')
 .msg('ss', 'sc', 'Read search:pms:providers:{listingHash}:first')
 .msg('sc', 'ss', 'miss', { kind: 'ret' })
 .begin('alt', 'miss')
 .msg('ss', 'pm', 'pms.search.providers.request, squadCode SQUAD-9', { kind: 'kafka' })
 .msg('pm', 'ss', 'pms.search.providers.response, squadCode SQUAD-10 on each provider', { kind: 'kafka' })
 .msg('ss', 'sc', 'Store the page for 60 seconds')
 .end()
 .msg('ss', 'fe', 'ProviderSearchResponse with partnerSquad cities marked', { kind: 'ret' })
 .note(['fe'], 'Cards say: Availability is checked when you book');
const [w, h] = size(s.toSVG()); render(s.toSVG(), out + 'w2-j3-squad10.png', w, h);
