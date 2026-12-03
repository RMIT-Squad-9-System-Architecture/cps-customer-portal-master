import { Diagram, render } from './lib.mjs';
import { Seq, State } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const size = (s) => { const m = s.match(/width="(\d+)" height="(\d+)"/); return [+m[1], +m[2]]; };

const st = new State({ width: 780, height: 270, title: 'Sign-in circuit breaker (one per Identity Service instance)' });
st.state({ id: 'c', x: 30, y: 100, w: 150, h: 60, name: 'Closed', desc: 'sign-ins go to this instance' })
  .state({ id: 'o', x: 320, y: 100, w: 150, h: 60, name: 'Open', desc: 'instance skipped' })
  .state({ id: 'p', x: 610, y: 100, w: 150, h: 60, name: 'Probe', desc: '2 trial calls' });
st.edge({ from: 'c', to: 'o', label: ['50% of last 10', 'failed, or 80%', 'took over 2 s'], labelAt: [250, 130], labelWidth: 110 });
st.edge({ from: 'o', to: 'p', label: ['after 10 s'], labelAt: [540, 130], labelWidth: 80 });
st.edge({ from: 'p', to: 'c', via: [[685, 220], [105, 220]], label: ['both trial calls succeed'], labelAt: [390, 220], labelWidth: 200 });
render(st.toSVG(), out + 'w2-gw-breaker.png', 780, 270);
