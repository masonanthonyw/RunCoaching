DC.define("track", function (DCLogic) {
var SITE_CONFIG = window.SITE_CONFIG || {};
class Component extends DCLogic {
pos(d) {
const L = 84.39, CUR = 115.61, XL = 164.976, XR = 435.024, CY = 165, R = 119.36;
d = ((d % 400) + 400) % 400;
if (d < CUR) { const t = d / CUR * Math.PI; return [XR + R * Math.sin(t), CY + R * Math.cos(t)]; }
d -= CUR;
if (d < L) return [XR - d / L * (XR - XL), CY - R];
d -= L;
if (d < CUR) { const t = d / CUR * Math.PI; return [XL - R * Math.sin(t), CY - R * Math.cos(t)]; }
d -= CUR;
return [XL + d / L * (XR - XL), CY + R];
}
place() {
if (!this.dot) return;
const p = this.pos(this.d || 0);
this.dot.setAttribute('transform', 'translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')');
}
fmtS(s) {
  const tenths = Math.round(s * 10);
  if (tenths < 600) return (tenths / 10).toFixed(1);
  return Math.floor(tenths / 600) + ':' + ((tenths % 600) / 10).toFixed(1).padStart(4, '0');
}
racing() { return this.reduce || !!(this.hover || this.tapped); }
sync() {
  const racing = this.racing();
  if (racing === this.state.racing) return;
  // A pace switch starts a fresh timed lap. Never mix the two efforts in a split.
  this.d = this.simT = this.lapStart = this.last = 0;
  this.v = racing ? this.RACE : this.EASY;
  this.pace = racing ? '4:13' : '7:30';
  this.splits = ['-', '-', '-'];
  this.lastLap = '-';
  this.setState({ racing, pace: this.pace, s1: '-', s2: '-', s3: '-', lastLap: '-' });
}
componentDidMount() {
this.EASY = 1609.344 / 450; // 7:30 per mile, cruising
this.RACE = 1609.344 / 253; // 4:13 per mile, Mason's mile PR
this.C = 12;               // time compression: a 4:13-pace lap plays in about 5 s
this.last = 0;
this.motion = window.matchMedia('(prefers-reduced-motion: reduce)');
this.inView = !('IntersectionObserver' in window);
this.loop = (t) => {
  this.step(t);
  this.raf = requestAnimationFrame(this.loop);
};
this.schedule = () => {
  cancelAnimationFrame(this.raf);
  this.last = 0;
  if (!document.hidden && this.inView && !this.reduce && !this.state.paused) {
    this.raf = requestAnimationFrame(this.loop);
  }
};
this.updateMotion = () => {
  this.reduce = this.motion.matches;
  this.tapped = this.hover = false;
  this.d = this.simT = this.lapStart = 0;
  this.v = this.EASY;
  this.splits = ['-', '-', '-'];
  this.pace = '7:30';
  this.lastLap = '-';
  const split = (m) => this.reduce ? this.fmtS(m / this.RACE) : '-';
  this.setState({ still: this.reduce, racing: this.reduce, pace: this.reduce ? '4:13' : '7:30',
    s1: split(100), s2: split(200), s3: split(300), lastLap: split(400) });
  this.schedule();
};
this.motion.addEventListener('change', this.updateMotion);
document.addEventListener('visibilitychange', this.schedule);
if (!this.inView) {
  this.observer = new IntersectionObserver(([entry]) => {
    this.inView = entry.isIntersecting;
    this.schedule();
  });
  this.observer.observe(this.dot.closest('.trk'));
}
this.updateMotion();
}
componentWillUnmount() {
  cancelAnimationFrame(this.raf);
  this.observer?.disconnect();
  this.motion.removeEventListener('change', this.updateMotion);
  document.removeEventListener('visibilitychange', this.schedule);
}
step(t) {
const dt = this.last ? Math.min(0.05, (t - this.last) / 1000) : 0;
this.last = t;
if (!dt) return;
const ds = this.v * this.C * dt, dts = this.C * dt, d0 = this.d, t0 = this.simT;
this.d += ds; this.simT += dts;
let changed = false;
[100, 200, 300, 400].forEach((b) => {
if (d0 < b && this.d >= b) {
const split = t0 + (b - d0) / ds * dts - this.lapStart;
if (b < 400) this.splits[b / 100 - 1] = this.fmtS(split);
else { this.lapStart += split; this.lastLap = this.fmtS(split); this.splits = ['-', '-', '-']; }
changed = true;
}
});
if (this.d >= 400) this.d -= 400;
this.place();
if (changed) this.setState({ pace: this.pace, s1: this.splits[0], s2: this.splits[1], s3: this.splits[2], lastLap: this.lastLap });
}
renderVals() {
const s = this.state || {};
if (!this.dotRef) this.dotRef = (el) => { this.dot = el; if (el) this.place(); };
const hint = s.still ? '4:13 mile pace · even splits for 400 m'
  : s.paused ? 'Lap paused'
  : s.racing ? (this.tapped ? '4:13 mile pace · tap to return to easy pace' : 'Racing at 4:13 mile pace') : 'Hover, tap or press Enter to race at 4:13 pace';
return {
still: !!s.still, canMove: !s.still, race: !!s.racing,
trackLabel: s.still ? '400 m at 4:13 mile pace' : '400 m track. Toggle 4:13 mile pace.',
pauseLabel: s.paused ? 'Resume' : 'Pause',
pause: () => {
  this.setState({ paused: !s.paused });
  this.schedule();
},
dotRef: this.dotRef, hint: hint,
pace: s.pace || '7:30', s1: s.s1 || '-', s2: s.s2 || '-', s3: s.s3 || '-', lastLap: s.lastLap || '-',
pEnter: (e) => { if (!this.reduce && !s.paused && e.pointerType === 'mouse') { this.hover = true; this.sync(); } },
pLeave: () => {
  if (!this.hover) return;
  if (s.paused) this.tapped = true;
  this.hover = false;
  this.sync();
},
click: () => {
  if (this.reduce) return;
  this.tapped = !this.tapped;
  this.hover = false;
  this.sync();
  this.forceUpdate();
  if (s.paused) { this.setState({ paused: false }); this.schedule(); }
}
};
}
}
return Component;
});
