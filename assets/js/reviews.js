DC.define("reviews", function (DCLogic) {
var SITE_CONFIG = window.SITE_CONFIG || {};
// Athlete testimonials: edit a quote, or add a line in the same shape, and the carousel updates.
const testimonials = [
{ name: 'Sarah M.', ev: 'Marathon', q: 'Mason’s 1:1 coaching took me from struggling just to finish a race to running sub-3:30 in the marathon.' },
{ name: 'Jackson T.', ev: '5K', q: 'Mason’s coaching helped me drop my 5K down to 15:50 while actually feeling stronger week to week.' },
{ name: 'Kendall R.', ev: 'Half Marathon', q: 'His plans made me so much more confident about my training and why I’m doing every single workout.' },
{ name: 'Derek H.', ev: '10K / Half', q: 'No guesswork, no junk mileage—just structured training built around my schedule and fitness.' },
{ name: 'Elena P.', ev: 'Marathon', q: 'Having clear paces and purpose behind every session completely changed how I race.' }
];

class Component extends DCLogic {
items() { return testimonials; }
perView() {
const m = (q) => typeof window !== 'undefined' && window.matchMedia && window.matchMedia(q).matches;
return m('(min-width: 1120px)') ? 3 : m('(min-width: 760px)') ? 2 : 1;
}
maxIndex() { return Math.max(0, this.items().length - this.perView()); }
index() { return Math.min((this.state && this.state.i) || 0, this.maxIndex()); }
go(step, wrap) {
const max = this.maxIndex();
let i = this.index() + step;
if (i > max) i = wrap ? 0 : max;
if (i < 0) i = wrap ? max : 0;
this.setState({ i: i, dx: 0, dragging: false });
}
componentDidMount() {
this.onResize = () => this.forceUpdate();
window.addEventListener('resize', this.onResize);
const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce) this.timer = setInterval(() => { if (!this.hover && !this.focused && !this.drag) this.go(1, true); }, 6000);
}
componentWillUnmount() { clearInterval(this.timer); window.removeEventListener('resize', this.onResize); }
renderVals() {
const s = this.state || {};
const n = this.perView(), i = this.index(), list = this.items();
const dots = [];
for (let k = 0; k <= this.maxIndex(); k++) {
dots.push({ label: 'Show reviews ' + (k + 1) + ' to ' + (k + n), current: k === i, cls: k === i ? 'rv-pip rv-pip-on' : 'rv-pip', pick: () => this.setState({ i: k }) });
}
return {
reviews: list.map((r, k) => ({ name: r.name, ev: r.ev, q: r.q, label: (k + 1) + ' of ' + list.length })),
dots: dots,
tx: 'calc(' + (-i) + ' * (100% + 24px) / ' + n + ' + ' + (s.dx || 0) + 'px)',
trackCls: s.dragging ? 'rv-track rv-drag' : 'rv-track',
prev: () => this.go(-1, true),
next: () => this.go(1, true),
hIn: () => { this.hover = true; },
hOut: () => { this.hover = false; },
fIn: () => { this.focused = true; },
fOut: () => { this.focused = false; },
down: (e) => {
if (e.pointerType === 'mouse' && e.button !== 0) return;
this.drag = { x: e.clientX, w: e.currentTarget.clientWidth };
try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) { /* capture is optional */ }
this.setState({ dragging: true, dx: 0 });
},
move: (e) => { if (this.drag) this.setState({ dx: e.clientX - this.drag.x }); },
up: () => {
if (!this.drag) return;
const lim = Math.min(80, this.drag.w / n * 0.2), dx = s.dx || 0;
this.drag = null;
if (dx <= -lim) this.go(1, false); else if (dx >= lim) this.go(-1, false); else this.setState({ dragging: false, dx: 0 });
}
};
}
}
return Component;
});
