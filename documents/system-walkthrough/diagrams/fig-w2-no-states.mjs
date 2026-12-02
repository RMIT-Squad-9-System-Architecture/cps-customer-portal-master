import { Diagram, render } from './lib.mjs';
import { Seq, State } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const size = (s) => { const m = s.match(/width="(\d+)" height="(\d+)"/); return [+m[1], +m[2]]; };

const st = new State({ width: 800, height: 560, title: 'Notification Service: states of notification and email_delivery' });
st.text({ x: 30, y: 80, text: 'notification.status', size: 14, weight: 'bold' });
st.start({ id: 's0', x: 40, y: 190 })
  .state({ id: 'pe', x: 90, y: 165, w: 130, h: 50, name: 'PENDING' })
  .state({ id: 'se', x: 400, y: 80, w: 130, h: 44, name: 'SENT' })
  .state({ id: 'fa', x: 400, y: 150, w: 130, h: 44, name: 'FAILED' })
  .state({ id: 'de', x: 400, y: 220, w: 130, h: 44, name: 'DELIVERED' })
  .state({ id: 'dr', x: 400, y: 290, w: 130, h: 44, name: 'DROPPED' })
  .state({ id: 're', x: 640, y: 220, w: 130, h: 44, name: 'READ' });
st.edge({ from: 's0', to: 'pe' });
st.edge({ from: 'pe', to: 'se', label: ['EMAIL accepted'], labelAt: [300, 135], labelWidth: 110 });
st.edge({ from: 'pe', to: 'fa', label: ['EMAIL last retry failed'], labelAt: [300, 190], labelWidth: 120 });
st.edge({ from: 'pe', to: 'de', label: ['IN_APP pushed'], labelAt: [300, 225], labelWidth: 110 });
st.edge({ from: 'pe', to: 'dr', label: ['Premium ended or', 'favorite removed'], labelAt: [290, 290], labelWidth: 120 });
st.edge({ from: 'de', to: 're', label: ['customer opens it'], labelAt: [585, 205], labelWidth: 90 });
st.text({ x: 30, y: 370, text: 'email_delivery.status', size: 14, weight: 'bold' });
st.start({ id: 't0', x: 40, y: 450 })
  .state({ id: 'qu', x: 90, y: 425, w: 130, h: 50, name: 'QUEUED' })
  .state({ id: 'es', x: 400, y: 395, w: 130, h: 44, name: 'SENT' })
  .state({ id: 'ef', x: 400, y: 470, w: 130, h: 44, name: 'FAILED' });
st.edge({ from: 't0', to: 'qu' });
st.edge({ from: 'qu', to: 'es', label: ['provider accepted'], labelAt: [310, 400], labelWidth: 100 });
st.edge({ from: 'qu', to: 'ef', label: ['attempt after the', '30-minute wait failed'], labelAt: [310, 495], labelWidth: 130 });
st.text({ x: 560, y: 430, text: 'An earlier failed attempt keeps QUEUED', size: 12 });
st.text({ x: 560, y: 448, text: 'and retries after 1, 5 and 30 minutes.', size: 12 });
render(st.toSVG(), out + 'w2-no-states.png', 800, 560);
