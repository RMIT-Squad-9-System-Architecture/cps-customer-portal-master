import { State, render } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const s = new State({ width: 800, height: 300, title: 'customer_account.status' });
s.start({ id: 's0', x: 25, y: 150 }).start({ id: 's1', x: 420, y: 270 });
s.state({ id: 'p', x: 70, y: 120, w: 190, h: 60, name: 'PENDING_ACTIVATION' })
 .state({ id: 'a', x: 380, y: 120, w: 140, h: 60, name: 'ACTIVE' })
 .state({ id: 'l', x: 620, y: 120, w: 140, h: 60, name: 'LOCKED' });
s.edge({ from: 's0', to: 'p', label: ['local','registration'], labelWidth: 80, labelAt: [50,205] });
s.edge({ from: 'p', to: 'a', label: ['activation','link used'], labelWidth: 100, labelAt: [320,128] });
s.edge({ from: 's1', to: 'a', toPt: [420,180], label: ['Google sign-up','or admin seed'], labelWidth: 120, labelAt: [340,235] });
s.edge({ from: 'a', to: 'l', fromPt: [450,120], via: [[450,95],[690,95]], toPt: [690,120], label: ['5th failed login','within 60 s'], labelWidth: 110, labelAt: [570,82] });
s.edge({ from: 'l', to: 'a', fromPt: [690,180], via: [[690,215],[490,215]], toPt: [490,180], label: ['locked_until passed,','or reset link used'], labelWidth: 140, labelAt: [590,240] });
render(s.toSVG(), out + 'w3-identity-states.png', 800, 300);
