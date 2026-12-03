import { Seq, render } from './flow.mjs';
const out = new URL('../figures/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const s = new Seq({ title: 'J1 failure: instance stops during registration', size: 14, colW: 190, left: 20, participants: [
 { id: 'id', name: 'Identity Service' }, { id: 'dd', name: 'Identity Directory Database' }, { id: 'sd', name: 'Account Shard Database' }, { id: 'jb', name: 'Clean-up job' }] });
s.msg('id', 'dd', 'Reserve, lease 2 minutes')
 .msg('id', 'sd', 'Write account rows')
 .note(['id'], 'The instance stops before the directory becomes ACTIVE')
 .divider('after lease_until')
 .msg('jb', 'dd', 'Find PENDING past lease')
 .msg('jb', 'sd', 'Does the account exist?')
 .begin('alt', 'account exists').msg('jb', 'dd', 'Directory ACTIVE').else('no account').msg('jb', 'dd', 'Delete reservation').end();
const m = s.toSVG().match(/width="(\d+)" height="(\d+)"/);
render(s.toSVG(), out + 'w3-j1-fail.png', +m[1], +m[2]);
