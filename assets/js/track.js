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
fmtS(s) { return s < 60 ? s.toFixed(1) : Math.floor(s / 60) + ':' + (s % 60).toFixed(1).padStart(4, '0'); }
fmtMile(s) { const r = Math.round(s); return Math.floor(r / 60) + ':' + String(r % 60).padStart(2, '0'); }
racing() { return !!(this.hover || this.kb || this.tapped); }
sync() { const r = this.racing(); if (r !== !!(this.state && this.state.racing)) this.setState({ racing: r }); }
componentDidMount() {
this.EASY = 1609.34 / 450; // 7:30 per mile, cruising
this.RACE = 1609.34 / 253; // 4:13 per mile, Mason's mile PR
this.C = 12;               // time compression: a 4:13-pace lap plays in about 5 s
this.d = 0; this.v = this.EASY; this.simT = 0; this.lapStart = 0; this.last = 0; this.paceAt = 0;
this.splits = ['-', '-', '-']; this.lastLap = '-';
this.place();
this.reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
if (this.reduce) {
const lap = 253 * 400 / 1609.34;
this.setState({ still: true, pace: '4:13', s1: this.fmtS(lap / 4), s2: this.fmtS(lap / 2), s3: this.fmtS(lap * 3 / 4), lastLap: this.fmtS(lap) });
return;
}
const loop = (t) => { this.step(t); this.raf = requestAnimationFrame(loop); };
this.raf = requestAnimationFrame(loop);
}
componentWillUnmount() { cancelAnimationFrame(this.raf); }
step(t) {
const dt = this.last ? Math.min(0.05, (t - this.last) / 1000) : 0;
this.last = t;
if (!dt) return;
const target = this.racing() ? this.RACE : this.EASY;
this.v += (target - this.v) * (1 - Math.exp(-dt / 0.6));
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
if (t - this.paceAt > 150) { this.paceAt = t; const p = this.fmtMile(1609.34 / this.v); if (p !== (this.state && this.state.pace)) changed = true; this.pace = p; }
if (changed) this.setState({ pace: this.pace, s1: this.splits[0], s2: this.splits[1], s3: this.splits[2], lastLap: this.lastLap });
}
renderVals() {
const s = this.state || {};
if (!this.dotRef) this.dotRef = (el) => { this.dot = el; if (el) this.place(); };
const hint = s.still ? 'Even splits for a 4:13 mile. Motion is off because your device prefers reduced motion.'
: s.racing ? 'Racing a lap at 4:13 mile pace' : 'Hover or tap the track to race a lap at 4:13 mile pace';
return {
dotRef: this.dotRef, hint: hint,
pace: s.pace || '7:30', s1: s.s1 || '-', s2: s.s2 || '-', s3: s.s3 || '-', lastLap: s.lastLap || '-',
pEnter: (e) => { if (e.pointerType === 'mouse') { this.hover = true; this.sync(); } },
pLeave: (e) => { if (e.pointerType === 'mouse') { this.hover = false; this.sync(); } },
pDown: (e) => { this.ptrAt = performance.now(); this.ptrType = e.pointerType; },
click: () => { if (this.ptrType && this.ptrType !== 'mouse') { this.tapped = !this.tapped; this.sync(); } this.ptrType = null; },
focus: () => { this.kb = performance.now() - (this.ptrAt || 0) > 600; this.sync(); },
blur: () => { this.kb = false; this.tapped = false; this.sync(); }
};
}
}
return Component;
});
