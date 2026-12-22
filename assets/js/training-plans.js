DC.define("training-plans", function (DCLogic) {
var SITE_CONFIG = window.SITE_CONFIG || {};
class Component extends DCLogic {
linkedRace() {
  const id = location.hash.slice(1).replace(/^preview-/, '');
  return ['5k', '10k', 'half', 'marathon'].includes(id) ? id : null;
}
componentDidMount() {
  this.selectLinked = () => {
    const dist = this.linkedRace();
    if (!dist) return;
    this.setState({ dist });
    if (location.hash.startsWith('#preview-')) {
      document.getElementById('preview-' + dist)?.focus();
    }
  };
  window.addEventListener('hashchange', this.selectLinked);
  if (location.hash.startsWith('#preview-')) this.selectLinked();
}
componentWillUnmount() { window.removeEventListener('hashchange', this.selectLinked); }
data() {
const S = (m, t, l) => ({ m: m, t: t, l: l });
return {
'5k': {
beg: { wed: 3, sun: 0, fri: 0,
spd: S(3, 'Strides & hill pick-ups', ['1.5 mi easy warm-up', '6 × 20 s uphill strides at fast-but-relaxed effort (RPE 7), walk back down', '1 mi easy cool-down']),
thr: S(4, 'Intro tempo intervals', ['1.5 mi easy warm-up', '2 × 5 min comfortably hard (RPE 6–7) with 2 min easy jog between', '1 mi easy cool-down']),
lng: S(4, 'Long run', ['Steady, conversational effort (RPE 3–4)', 'Take walk breaks every 10 min if needed. Time on feet is the goal']) },
int: { wed: 5, sun: 3, fri: 0,
spd: S(5.5, '5K-effort repeats', ['2 mi easy warm-up plus drills', '6 × 400 m at 5K effort (RPE 8) with 200 m jog recovery', '1.5 mi easy cool-down']),
thr: S(7, 'Threshold cruise intervals', ['2 mi easy warm-up', '3 × 8 min at threshold (RPE 7) with 2 min easy jog', '1.5 mi easy cool-down']),
lng: S(8, 'Progressive long run', ['First 6 mi easy (RPE 3–4)', 'Final 2 mi at moderate steady effort (RPE 5–6)']) },
adv: { wed: 7, sun: 5, fri: 5,
spd: S(7.5, 'VO2max intervals', ['2 mi easy warm-up plus drills', '5 × 1,000 m at 5K effort (RPE 8–9) with 90 s jog', '2 mi easy cool-down']),
thr: S(9, 'Double threshold blocks', ['2 mi easy warm-up', '2 × 15 min at threshold (RPE 7) with 3 min easy jog', '2 mi easy cool-down']),
lng: S(12, 'Long run with a steady finish', ['First 10 mi at easy aerobic effort (RPE 3–4)', 'Final 2 mi at steady effort (RPE 6)']) }
},
'10k': {
beg: { wed: 3.5, sun: 0, fri: 0,
spd: S(3, 'Hill sprints', ['1.5 mi easy warm-up', '6 × 30 s uphill sprints, hard but controlled (RPE 8), walk back down', '1 mi easy cool-down']),
thr: S(5, 'Steady tempo intervals', ['1.5 mi easy warm-up', '3 × 6 min comfortably hard (RPE 6–7) with 2 min easy jog', '1 mi easy cool-down']),
lng: S(5, 'Long run', ['Easy, conversational effort (RPE 3–4)', 'Practice fueling: water, plus a small snack on anything over 60 min']) },
int: { wed: 5, sun: 4, fri: 0,
spd: S(6.5, '5K–10K effort intervals', ['2 mi easy warm-up plus drills', '5 × 3 min at 5K–10K effort (RPE 8) with 2 min jog', '1.5 mi easy cool-down']),
thr: S(8, 'Threshold intervals', ['2 mi easy warm-up', '3 × 10 min at threshold (RPE 7) with 2 min easy jog', '1.5 mi easy cool-down']),
lng: S(10, 'Long run with a steady finish', ['First 8 mi easy (RPE 3–4)', 'Final 2 mi at steady 10K-adjacent effort (RPE 6)']) },
adv: { wed: 7, sun: 5, fri: 5,
spd: S(8.5, '1K repeats at 5K effort', ['2 mi easy warm-up plus drills', '6 × 1,000 m at 5K effort (RPE 8–9) with 90 s jog', '2 mi easy cool-down']),
thr: S(10, 'Long threshold blocks', ['2 mi easy warm-up', '2 × 20 min at threshold (RPE 7) with 3 min easy jog', '2 mi easy cool-down']),
lng: S(14, 'Long run with a steady finish', ['First 11 mi at easy aerobic effort (RPE 3–4)', 'Final 3 mi at steady effort (RPE 6)']) }
},
half: {
beg: { wed: 3.5, sun: 0, fri: 0,
spd: S(3.5, 'Strides & short hills', ['1.5 mi easy warm-up', '4 × 45 s hill repeats at hard effort (RPE 8), jog back down', '6 × 20 s relaxed strides on the flat', '1 mi easy cool-down']),
thr: S(5, 'Threshold intervals', ['1.5 mi easy warm-up', '2 × 10 min comfortably hard (RPE 6–7) with 3 min easy jog', '1 mi easy cool-down']),
lng: S(7, 'Long run', ['Easy aerobic effort (RPE 3–4)', 'Run/walk is fine, for example 9 min run and 1 min walk']) },
int: { wed: 5, sun: 4, fri: 0,
spd: S(7, '10K-effort repeats', ['2 mi easy warm-up plus drills', '5 × 800 m at 10K effort (RPE 8) with 400 m jog', '1.5 mi easy cool-down']),
thr: S(9, 'Threshold blocks', ['2 mi easy warm-up', '3 × 12 min at threshold (RPE 7) with 2 min easy jog', '1.5 mi easy cool-down']),
lng: S(12, 'Long run with race-effort finish', ['First 9 mi easy (RPE 3–4)', 'Final 3 mi at goal half marathon effort (RPE 6)']) },
adv: { wed: 8, sun: 6, fri: 5,
spd: S(10, 'Mile repeats at 10K effort', ['2 mi easy warm-up plus drills', '5 × 1 mile at 10K effort (RPE 8) with 2 min jog', '2 mi easy cool-down']),
thr: S(14, 'Half marathon-effort blocks', ['2 mi easy warm-up', '3 × 3 mi at half marathon to threshold effort (RPE 6–7) with 3 min jog', '2 mi easy cool-down']),
lng: S(16, 'Long run with race-effort finish', ['First 12 mi at easy aerobic effort (RPE 3–4)', 'Final 4 mi at goal half marathon effort (RPE 6–7)']) }
},
marathon: {
beg: { wed: 4, sun: 0, fri: 0,
spd: S(3.5, 'Strides & hill pick-ups', ['1.5 mi easy warm-up', '6 × 20 s hill strides (RPE 7), walk back down', '8 × 20 s relaxed strides on the flat', '1 mi easy cool-down']),
thr: S(5, 'Steady tempo', ['1.5 mi easy warm-up', '20 min steady at comfortably hard effort (RPE 6)', '1 mi easy cool-down']),
lng: S(10, 'Long run', ['Easy aerobic effort (RPE 3–4)', 'Fuel every 40–45 min and practice race-day nutrition', 'Walk breaks every 15 min are fine']) },
int: { wed: 6, sun: 5, fri: 0,
spd: S(6.5, '10K-effort intervals', ['2 mi easy warm-up plus drills', '8 × 2 min at 10K effort (RPE 8) with 90 s jog', '1.5 mi easy cool-down']),
thr: S(9.5, 'Marathon-effort progression', ['2 mi easy warm-up', '6 mi progressing from marathon effort to threshold (RPE 5 building to 7)', '1.5 mi easy cool-down']),
lng: S(16, 'Long run with marathon-effort finish', ['First 12 mi easy (RPE 3–4)', 'Final 4 mi at marathon effort (RPE 5–6)', 'Fuel every 40 min and rehearse race-day gear']) },
adv: { wed: 9, sun: 7, fri: 6,
spd: S(8.5, 'VO2max intervals', ['2 mi easy warm-up plus drills', '6 × 1,000 m at 5K–10K effort (RPE 8) with 90 s jog', '2 mi easy cool-down']),
thr: S(13, 'Marathon-effort blocks', ['2 mi easy warm-up', '2 × 4 mi at marathon effort (RPE 6) with a 1 mi float between', '2 mi easy cool-down']),
lng: S(20, 'Long run with marathon-effort finish', ['First 12 mi at easy aerobic effort (RPE 3–4)', 'Final 8 mi at marathon effort (RPE 6)', 'Fuel 60–90 g of carbohydrate per hour']) }
}
};
}
build(dist, lvl) {
const R = this.data()[dist][lvl];
const pace = { beg: 12, int: 9.5, adv: 8 }[lvl];
const mins = (mi) => Math.round(mi * pace / 5) * 5;
const easy = (mi, lines) => ({ type: 'easy', title: 'Easy aerobic run', meta: mi + ' mi · about ' + mins(mi) + ' min', lines: lines });
const EZ = lvl === 'beg'
? ['Conversational effort: full sentences, never gasping (RPE 3–4)', 'Walk breaks are welcome. Finish feeling like you could do more']
: ['Conversational effort: full sentences, never gasping (RPE 3–4)', 'Finish with 4 × 20 s relaxed strides'];
const PRE = { type: 'mob', title: 'Dynamic warm-up', meta: '10 min · before the run', lines: ['Leg swings × 12 each direction', 'A-skips and B-skips, 2 × 20 m', 'Walking lunge with rotation × 8 per side', 'Glute bridges × 12'] };
const MOB_MON = { type: 'mob', title: 'Mobility & recovery', meta: '20 min · no running', lines: ['Couch stretch (hip flexors), 2 × 45 s per side', '90/90 hip switches × 10', 'Thoracic rotations × 10 per side', 'Ankle rocks × 15 per side', 'Foam roll calves, quads and glutes, 60 s each'] };
const MOB_FRI = { type: 'mob', title: 'Post-lift mobility', meta: '10 min', lines: ['Hamstring floss × 10 per side', 'Figure-4 glute stretch, 60 s per side', 'Calf stretch, 60 s per side', 'Deep squat hold, 2 × 45 s'] };
const MOB_SAT = { type: 'mob', title: 'Post-run mobility', meta: '10 min · after the run', lines: ['5 min easy walk to bring heart rate down', 'Hip flexor and quad stretch, 60 s per side', 'Pigeon pose, 60 s per side', 'Legs up the wall, 3 min'] };
const STR = {
beg: { meta: '30 min · gym or home', lines: ['Goblet squat 3 × 10', 'Dumbbell Romanian deadlift 3 × 10', 'Reverse lunge 3 × 8 per leg', 'Glute bridge 3 × 12', 'Dead bug 3 × 8 per side', 'Load is moderate: stop 2 reps short of failure (RPE 6)'] },
int: { meta: '40 min · weights', lines: ['Back squat or trap-bar deadlift 4 × 6', 'Walking lunges 3 × 10 per leg', 'Single-leg Romanian deadlift 3 × 8 per leg', 'Standing and seated calf raises 3 × 12', 'Pallof press 3 × 10 per side', 'Load is challenging but clean (RPE 7)'] },
adv: { meta: '50 min · weights', lines: ['Trap-bar deadlift 4 × 5 (RPE 8)', 'Bulgarian split squat 3 × 6 per leg', 'Weighted step-ups 3 × 8 per leg', 'Nordic hamstring curl 3 × 5', 'Single-leg calf raise 3 × 12, slow tempo', 'Copenhagen plank 3 × 20 s per side'] }
}[lvl];
const PLYO = { type: 'str', title: 'Core & plyometrics', meta: '20 min · after the run', lines: ['Pogo hops 3 × 20', 'Box jumps 3 × 5, step down', 'Dead bug 3 × 10 per side', 'Side plank 3 × 40 s per side'] };
const sunBlock = R.sun
? easy(R.sun, ['Very easy recovery effort (RPE 2–3)', 'Flat route, shorter if the legs feel heavy'])
: { type: 'rest', title: 'Active recovery', meta: '30–40 min · optional', lines: ['Easy walk, spin or swim. No running', 'Keep it relaxed so Tuesday starts fresh'] };
const days = [
['MON', [MOB_MON]],
['TUE', [{ type: 'spd', title: R.spd.t, meta: '~' + R.spd.m + ' mi', lines: R.spd.l }, PRE]],
['WED', [easy(R.wed, EZ)].concat(lvl === 'adv' ? [PLYO] : [])],
['THU', [{ type: 'thr', title: R.thr.t, meta: '~' + R.thr.m + ' mi', lines: R.thr.l }, PRE]],
['FRI', (R.fri ? [easy(R.fri, ['Morning shake-out at easy effort (RPE 3)', 'Keep it short and relaxed before lifting later in the day'])] : []).concat([{ type: 'str', title: 'Strength training', meta: STR.meta, lines: STR.lines }, MOB_FRI])],
['SAT', [{ type: 'lng', title: R.lng.t, meta: R.lng.m + ' mi · about ' + mins(R.lng.m) + ' min', lines: R.lng.l }, MOB_SAT]],
['SUN', [sunBlock]]
];
return { R: R, days: days };
}
renderVals() {
const st = this.state || {};
const dist = st.dist || this.linkedRace() || 'marathon';
const lvl = st.lvl || 'int';
const DN = { '5k': '5K', '10k': '10K', half: 'Half Marathon', marathon: 'Marathon' };
const DB = {
'5k': 'Short, sharp and fast. Speed development and VO2max work sit at the center of the week.',
'10k': 'The balance of speed and endurance. Threshold work does most of the heavy lifting.',
half: 'Strength-endurance over 13.1 miles, with long runs that finish at race effort.',
marathon: 'Patience and durability. Long runs, marathon-effort work and fueling practice build the engine.'
};
const LN = { beg: 'Beginner', int: 'Intermediate', adv: 'Advanced' };
const LB = {
beg: 'New to structured training, or coming back after a break. Consistency comes first and walk breaks are welcome.',
int: 'Running three to five days a week and ready for real structure: quality sessions plus a progressive long run.',
adv: 'Experienced racers training five to six days a week and chasing a time goal.'
};
const TYPES = {
easy: ['Easy run', 'chip t-easy'], spd: ['Speed development', 'chip t-speed'], thr: ['Threshold', 'chip t-thr'],
lng: ['Long run', 'chip t-long'], str: ['Strength', 'chip t-str'], mob: ['Mobility', 'chip t-mob'], rest: ['Recovery', 'chip t-easy']
};
const built = this.build(dist, lvl);
const R = built.R;
const blocks = [];
let strN = 0, mobN = 0;
built.days.forEach((d) => {
d[1].forEach((b, i) => {
if (b.type === 'str') strN++;
if (b.type === 'mob') mobN++;
const o = { first: i === 0, day: d[0], rowCls: i === 0 ? 'row row-first' : 'row', chip: TYPES[b.type][1], type: TYPES[b.type][0], title: b.title, meta: b.meta };
for (let k = 1; k <= 8; k++) {
const v = b.lines[k - 1];
o['l' + k] = v || '';
o['has' + k] = !!v;
}
blocks.push(o);
});
});
const total = R.wed + R.spd.m + R.thr.m + R.lng.m + (R.sun || 0) + (R.fri || 0);
const runDays = 4 + (R.sun ? 1 : 0) + (R.fri ? 1 : 0);
const dists = [['5k', '3.1 mi'], ['10k', '6.2 mi'], ['half', '13.1 mi'], ['marathon', '26.2 mi']].map((p) => ({
key: p[0], name: DN[p[0]], sub: p[1] + ' · 16 weeks', cls: p[0] === dist ? 'pk pk-on' : 'pk', pressed: p[0] === dist,
pick: () => {
  this.setState({ dist: p[0] });
  if (this.linkedRace()) history.replaceState(null, '', '#preview-' + p[0]);
}
}));
const lvls = ['beg', 'int', 'adv'].map((k) => ({
name: LN[k], cls: k === lvl ? 'lv lv-on' : 'lv', pressed: k === lvl,
pick: () => this.setState({ lvl: k })
}));
return {
store: SITE_CONFIG.finalSurgeUrl, noStore: !SITE_CONFIG.finalSurgeUrl,
dists: dists, lvls: lvls, blocks: blocks,
title: DN[dist] + ' · ' + LN[lvl], distBlurb: DB[dist], levelName: LN[lvl], levelBlurb: LB[lvl],
miles: String(Math.round(total * 2) / 2), runDays: String(runDays), strN: String(strN), mobN: String(mobN)
};
}
}
return Component;
});
