import { $, $$, h, s, load, whenNear, num, pct, signed, clock, lines, barRows, dotRows, explained, columns, scatter, week, calendar, pick, legend, frame, tip, untip, stationMap, decode, lin, ticks, Exposure, chrome, settle, COLOR, NAME, INK, QUIET, GREY, DAYS, MONTHS, numbers, esc } from './site.js?v=903ae436';

const D = await load('page.json'), C = D.cities, KEYS = ['oslo', 'bergen', 'trondheim'];
chrome();
const by = f => KEYS.map(k => ({ key: k, name: NAME[k], color: COLOR[k], ...f(C[k], k) }));
const cityPick = (id, on) => pick($(id), KEYS.map(k => ({ name: NAME[k], color: COLOR[k], key: k })), it => on(it.key));

// ---------- hero
const WHERE = {
  oslo: ['Oslo, Saturday 11 July 2026, the night Norway met England', [{ t: 17 * 3600, label: 'Kick off in Miami' }, { t: 19.75 * 3600, label: 'Full time', right: true }]],
  bergen: ['Bergen, Thursday 18 June 2020, the busiest day it ever had', []],
  trondheim: ['Trondheim, Tuesday 27 August 2019, the busiest day it ever had', []] };
const hero = new Exposure($('.hero'), { seconds: 84, layout: (w, H) => w > 900 ? [{ x: w * .3, y: 78, w: w * .66, h: H - 220 }] : [{ x: 12, y: 120, w: w - 24, h: H * .46 }] });
cityPick('.heropick', async k => {
  $('.hero .where').textContent = WHERE[k][0];
  const [day, water] = await Promise.all([load(`day_${k}.json`), load(`water_${k}.json`)]);
  hero.show([{ day, water, color: COLOR[k], marks: WHERE[k][1], open: k === 'oslo' ? 13 : 8.5, fade: k === 'trondheim' ? .1 : .07 }]);
});
$('.heropick').style.cssText = '';
$('.heropick').classList.add('pick');

// ---------- football
for (const m of C.oslo.matches) {
  const z = -m.first / m.step, from = z - 8, to = z + 22, v = m.trips.slice(from, to), ref = m.usual.slice(from, to), k = Date.parse(m.kick.replace(' ', 'T') + 'Z');
  const at = i => new Date(k + (i - 8) * m.step * 6e4), lab = d => d.toISOString().slice(11, 16), box = h('div', { class: 'plot' });
  $('#matches').append(h('div', {}, h('h3', {}, `${m.opponent} ${m.score.replace(/ /g, '')}`), h('p', { class: 'sub', style: 'margin-bottom:6px' }, `${at(8).getUTCDate()} ${MONTHS[at(8).getUTCMonth()]}, kick off ${lab(at(8))}`), box));
  columns(box, { h: 190, top: 6, v, ref, y: { max: 700, ticks: [0, 200, 400, 600], fmt: num }, shade: [{ from: 8, to: 8 + m.hours * 60 / m.step }], x: [8, 16, 24].map(i => [i, lab(at(i))]), color: () => COLOR.oslo, tip: i => `<b>${lab(at(i))}</b><br>${num(v[i])} rides, usually ${num(ref[i])}`, aria: `Rides around the match against ${m.opponent}` });
}

// ---------- years
cityPick('#calpick', k => calendar($('#calendar'), C[k].daily, COLOR[k], { row: k === 'bergen' ? 30 : 34 }));
{
  const mid = q => q.distance.map(d => Math.min(5.6, d.from < .1 ? .4 : (d.from + Math.min(d.to, 6.2)) / 2));
  lines($('#left'), { series: by(c => ({ x: mid(c.left), y: c.left.distance.map(d => d.change), dots: true })), x: { dom: [.2, 5.8], ticks: [.4, 1, 2, 3, 4, 5], fmt: v => v === .4 ? '0.4' : v + ' km', tip: v => `${num(v, 1)} km` }, y: { dom: [-80, 0], ticks: [-80, -60, -40, -20, 0], fmt: v => pct(v) } });
}

// ---------- week
cityPick('#weekpick', k => { $('#weekgrid').closest('figure').querySelector('details.numbers')?.remove(); week($('#weekgrid'), C[k].week, COLOR[k]); });
{
  const x = [...Array(96).keys()].map(i => i / 4);
  lines($('#workday'), { h: 320, series: by(c => { const t = c.profiles.workday.reduce((a, b) => a + b); return { x, y: c.profiles.workday.map(v => v / t * 400) }; }), x: { dom: [0, 24], ticks: [0, 6, 9, 12, 16, 20, 24], fmt: v => String(v), tip: clock }, y: { dom: [0, 13], ticks: [0, 4, 8, 12], fmt: v => v + '%', tip: v => num(v, 1) + '%' } });
  const wk = C.oslo.term.weeks, date = w => new Date(Date.UTC(2026, 0, 1 + w * 7));
  lines($('#term'), { h: 320, series: by(c => ({ x: c.term.weeks, y: c.term.index })), x: { dom: [wk[0], wk.at(-1)], ticks: [26, 30, 34, 39], fmt: w => `${date(w).getUTCDate()} ${MONTHS[date(w).getUTCMonth()]}`, tip: w => `Week from ${date(w).getUTCDate()} ${MONTHS[date(w).getUTCMonth()]}` }, y: { dom: [40, 180], ticks: [50, 100, 150], fmt: num, base: 100 } });
}

// ---------- weather
const curve = (id, v, x, y, o = {}) => lines($(id), { series: by(c => ({ x: c.weather[v].x, y: c.weather[v].mid, lo: c.weather[v].lo, hi: c.weather[v].hi })), x, y, ...o });
curve('#temp', 'temp', { dom: [-10, 26], ticks: [-10, -5, 0, 5, 10, 15, 20, 25], fmt: v => (v < 0 ? '\u2212' : '') + Math.abs(v) + '°', tip: v => `${signed(v, 0) || 0} °C`.replace('+', '') }, { dom: [-80, 40], ticks: [-80, -60, -40, -20, 0, 20, 40], fmt: v => pct(v) });
curve('#rain', 'rain', { dom: [0, 32], ticks: [0, 5, 10, 15, 20, 25, 30], fmt: v => v + ' mm', tip: v => num(v, 1) + ' mm' }, { dom: [-80, 40], ticks: [-80, -60, -40, -20, 0, 20, 40], fmt: v => pct(v) });
dotRows($('#moments'), Object.keys(C.oslo.rain.slots).map(k => ({ name: k[0].toUpperCase() + k.slice(1).replace(/(\d+) to (\d+)/, (_, a, b) => `${a} to ${b}`), vs: KEYS.map(c => C[c].rain.slots[k]?.steady) })), { keys: KEYS.map(k => ({ name: NAME[k], color: COLOR[k] })), min: -60, max: 0, ticks: [-60, -40, -20, 0], fmt: v => pct(v), name: '38%' });
lines($('#spell'), { h: 280, series: by(c => ({ x: c.rain.spell.hours.map(q => q[0]), y: c.rain.spell.hours.map(q => q[1]) })), x: { dom: [-4, 7], ticks: [-4, -2, 0, 2, 4, 6], fmt: v => v === 0 ? 'rain begins' : signed(v) + ' h', tip: v => v === 0 ? 'The hour rain begins' : `${Math.abs(v)} hours ${v < 0 ? 'before' : 'after'}` }, y: { dom: [-30, 5], ticks: [-30, -20, -10, 0], fmt: v => pct(v) } });
explained($('#explained'), KEYS.map(k => [NAME[k], C[k].weather.explained, COLOR[k]]));

// ---------- 17 May
cityPick('#maypick', k => {
  const m = C[k].may17, ys = Object.keys(m), max = Math.max(...ys.flatMap(y => m[y])), g = h('div', { class: 'week', role: 'img', 'aria-label': 'Rides per hour on 17 May by year' });
  for (const y of ys) { g.append(h('b', {}, y)); m[y].forEach((v, i) => g.append(h('i', { style: `--c:${COLOR[k]};opacity:${v ? (.14 + .86 * v / max).toFixed(2) : 1};${v ? '' : 'background:#121211'}`, 'data-t': `<b>17 May ${y}, ${clock(i)}</b><br>${num(v)} rides` }))); }
  g.append(h('b')); for (let i = 0; i < 24; i++) g.append(h('span', {}, i % 6 ? '' : String(i)));
  g.onpointermove = e => { const t = e.target.dataset?.t; t ? tip(t, e.clientX, e.clientY) : untip(); }; g.onpointerleave = untip;
  $('#may').replaceChildren(g);
});
{
  const order = ['Maundy Thursday', 'Good Friday', 'Easter Monday', 'Ascension Day', 'Pentecost Monday', 'Labor Day'], nice = { 'Pentecost Monday': 'Whit Monday', 'Labor Day': 'Labour Day, 1 May' };
  dotRows($('#holidays'), order.map(n => ({ name: nice[n] || n, vs: KEYS.map(k => C[k].holidays.find(q => q.name === n)?.effect) })), { keys: KEYS.map(k => ({ name: NAME[k], color: COLOR[k] })), min: -70, max: 10, ticks: [-60, -40, -20, 0], fmt: v => pct(v), name: '40%' });
}

// ---------- hills
cityPick('#hillpick', k => {
  const c = C[k].hill, top = Math.max(...c.dots.map(d => d.elev));
  scatter($('#hill'), { color: COLOR[k], dots: c.dots.map(d => ({ x: d.elev, y: d.net, size: d.trips, name: d.name })), fit: { a: c.at_zero, b: c.per_10m / 10 }, x: { dom: [0, Math.ceil(top / 20) * 20], ticks: ticks(0, Math.ceil(top / 20) * 20, 5), fmt: v => v + ' m' }, y: { dom: [-60, 40], ticks: [-60, -40, -20, 0, 20, 40], fmt: v => signed(v) || '0' }, tip: d => `<b>${esc(d.name)}</b><br>${num(d.x)} m above the sea<br>Balance ${signed(d.y, 1)}` });
});
{
  const mid = b => (b.from + Math.min(b.to, 8)) / 2;
  lines($('#slope'), { h: 320, series: by(c => ({ x: c.slope.bands.map(mid), y: c.slope.bands.map(b => b.slower), dots: true })), x: { dom: [0, 5.6], ticks: [0, 1, 2, 3, 4, 5], fmt: v => v + '%', tip: v => `Average slope ${num(v, 1)}%`, label: 'Average slope between the two stations' }, y: { dom: [0, 50], ticks: [0, 10, 20, 30, 40, 50], fmt: v => pct(v) } });
}

// ---------- stations
const water = Object.fromEntries(KEYS.map(k => [k, load(`water_${k}.json`)]));
whenNear($('#typemap'), () => cityPick('#typepick', async k => {
  const c = C[k], w = await water[k], groups = c.types.groups, act = c.stations.filter(q => q.active && q.type >= 0), max = Math.max(...act.map(q => q.per_day)), lab = Object.fromEntries(groups.map(g => [g.id, g]));
  let on = null, dots = [];
  const look = () => dots.forEach(([d, q]) => d.setAttribute('opacity', on == null || q.type === on ? 1 : .12));
  stationMap($('#typemap'), { center: c.center, stations: act, water: w, paint: a => {
    dots = act.map((q, i) => { const [x, y] = a.xy(i), gain = lab[q.type].am_pull > 0, r = 2.6 + 8.5 * Math.sqrt(q.per_day / max), d = s('circle', { cx: x, cy: y, r, fill: gain ? COLOR[k] : '#000', stroke: gain ? '#000' : COLOR[k], 'stroke-width': gain ? 1 : 1.7 }); d.onpointermove = e => tip(`<b>${esc(q.name)}</b><br>${lab[q.type].label}<br>${num(q.per_day)} rides a day`, e.clientX, e.clientY); d.onpointerleave = untip; a.dots.append(d); return [d, q]; });
    look();
  }, aria: `Stations of ${NAME[k]} by group` });
  const host = $('#types'); host.replaceChildren();
  for (const g of groups) {
    const box = h('div', { class: 'plot' }), card = h('div', { onpointerenter: () => { on = g.id; look(); }, onpointerleave: () => { on = null; look(); } }, h('h3', {}, g.label), h('p', { class: 'sub', style: 'margin-bottom:8px' }, `${g.stations} stations, such as ${g.examples.slice(0, 2).join(' and ')}`), box);
    host.append(card);
    const x = [...Array(24).keys()];
    lines(box, { h: 180, legend: false, direct: false, table: false, m: { l: 34, t: 8 }, series: [{ name: 'Leaving', color: '#a6a6a3', dash: true, x, y: g.dep }, { name: 'Arriving', color: COLOR[k], x, y: g.arr }], x: { dom: [0, 23], ticks: [0, 6, 12, 18], fmt: String, tip: clock }, y: { dom: [0, 28], ticks: [0, 10, 20], fmt: v => v + '%', tip: v => num(v, 1) + '%' } });
  }
  host.parentElement.querySelector('.legend')?.remove(); legend(host, [['Arriving', COLOR[k]], ['Leaving', '#a6a6a3', 'dash']]);
}));
cityPick('#demandpick', k => barRows($('#demand'), C[k].demand.features.slice(0, 9).map(f => ({ name: f.name, v: f.effect, lo: f.lo, hi: f.hi })), { color: COLOR[k], fmt: v => pct(v), min: -35, max: 45, name: '40%' }));

// ---------- distance
lines($('#gravity'), { series: by(c => ({ x: c.gravity.curve.filter(q => q[0] < 5.01).map(q => q[0]), y: c.gravity.curve.filter(q => q[0] < 5.01).map(q => q[1]) })), x: { dom: [0, 5], ticks: [0, 1, 2, 3, 4, 5], fmt: v => v + ' km', tip: v => num(v, 1) + ' km' }, y: { dom: [0, 100], ticks: [0, 25, 50, 75, 100], fmt: num } });
{
  const e = (c, k, m = 1) => (Math.exp(c.gravity.coef[k] * m) - 1) * 100;
  dotRows($('#way'), [{ name: 'Cycling infrastructure all the way', note: 'against none', vs: KEYS.map(k => e(C[k], 'bike_share')) }, { name: 'Main road all the way', note: 'against none', vs: KEYS.map(k => e(C[k], 'main_share')) }, { name: '30 metres more of climbing and descending', vs: KEYS.map(k => e(C[k], 'hilly_10m', 3)) }], { keys: KEYS.map(k => ({ name: NAME[k], color: COLOR[k] })), min: -45, max: 60, ticks: [-40, -20, 0, 20, 40, 60], fmt: v => pct(v), name: '36%' });
}
barRows($('#open'), by(c => ({ v: c.openings.effect, lo: c.openings.lo, hi: c.openings.hi, note: `${c.openings.n} openings` })), { fmt: v => pct(v), min: -30, max: 10, name: '26%' });

// ---------- price list
legend($('#limits'), [['30 minutes', INK], ['45 minutes', '#8f8f8c', 'dash'], ['60 minutes, in the colour of the city', COLOR.oslo]]);
for (const k of KEYS) {
  const c = C[k].limits, ys = Object.keys(c['60']).map(Number), box = h('div', { class: 'plot' });
  $('#limits').append(h('div', {}, h('h3', {}, NAME[k]), box));
  const q = (m, color, dash) => ({ name: m + ' minutes', end: m + ' min', color, dash, x: ys, y: ys.map(y => c[m][y]) });
  lines(box, { h: 230, table: false, right: 52, legend: false, m: { l: 26, r: 58 }, series: [q('30', INK), q('45', '#8f8f8c', true), q('60', COLOR[k])], x: { dom: [ys[0], ys.at(-1)], ticks: [ys[0], 2022, 2026], fmt: String }, y: { dom: [.8, 2.4], ticks: [1, 1.5, 2], fmt: v => num(v, 1), tip: v => num(v, 2), base: 1 } });
}

// ---------- where is it going
const SLOTS = ['Workday night', 'Workday morning', 'Workday midday', 'Workday afternoon', 'Workday evening', 'Weekend night', 'Weekend morning', 'Weekend midday', 'Weekend afternoon', 'Weekend evening'];
const START = D.start;
whenNear($('#demo'), () => {
  let city, demo, from, redraw = () => {};
  const slot = $('#slot'), list = $('#demolist');
  const say = () => {
    const S = +slot.value, c = C[city], q = demo[from]?.[S], nm = Object.fromEntries(c.stations.map(v => [v.sid, v.name]));
    $('#slotname').textContent = SLOTS[S]; slot.setAttribute('aria-valuetext', SLOTS[S]);
    list.replaceChildren(h('h3', { style: 'margin:26px 0 10px' }, `From ${nm[from]}`));
    if (!q) { list.append(h('p', { class: 'small' }, 'Too few rides at this time. Try another hour or a bigger dot.')); return; }
    list.append(h('table', {}, h('thead', {}, h('tr', {}, h('th', {}, 'Likely end'), h('th', { class: 'n' }, 'Forecast'), h('th', { class: 'n' }, 'Real'))), h('tbody', {}, q.slice(1).map(([d, p, a]) => h('tr', {}, h('td', {}, d == from ? 'Back to the start' : nm[d]), h('td', { class: 'n' }, num(p) + '%'), h('td', { class: 'n' }, num(a) + '%'))))));
    list.append(h('p', { class: 'small', style: 'margin-top:10px' }, `${num(q[0])} rides left here at this time during the test.`));
  };
  cityPick('#demopick', async k => {
    city = k; const c = C[k]; const [dm, w] = await Promise.all([load(`demo_${k}.json`), water[k]]); demo = dm;
    from = c.stations.find(q => q.name === START[k])?.sid ?? +Object.keys(demo)[0];
    const st = c.stations.filter(q => q.active), ix = Object.fromEntries(st.map((q, i) => [q.sid, i])), max = Math.max(...st.map(q => q.per_day));
    redraw = stationMap($('#demo'), { center: c.center, stations: st, water: w, aria: `Where rides from a station of ${NAME[k]} are likely to end`, paint: a => {
      a.under.replaceChildren(); a.dots.replaceChildren(); a.over.replaceChildren();
      const q = demo[from]?.[+slot.value], [x0, y0] = a.xy(ix[from]);
      st.forEach((v, i) => { const [x, y] = a.xy(i), d = s('circle', { cx: x, cy: y, r: 2 + 4 * Math.sqrt(v.per_day / max), fill: demo[v.sid] ? '#8f8f8c' : '#3a3a38' }); const hit = s('circle', { cx: x, cy: y, r: 11, fill: 'transparent' }); hit.onclick = () => { if (!demo[v.sid]) return; from = v.sid; redraw(); }; hit.onpointermove = e => tip(`<b>${esc(v.name)}</b><br>${demo[v.sid] ? 'Click to start here' : 'Too few rides to test'}`, e.clientX, e.clientY); hit.onpointerleave = untip; a.dots.append(d, hit); });
      for (const [d, p] of (q || []).slice(1).reverse()) { if (ix[d] == null) continue; const [x1, y1] = a.xy(ix[d]); if (d == from) { a.under.append(s('circle', { cx: x0, cy: y0 - 13, r: 13, fill: 'none', stroke: COLOR[k], 'stroke-width': 1.5 + p / 4 })); continue; } const mx = (x0 + x1) / 2 - (y1 - y0) * .14, my = (y0 + y1) / 2 + (x1 - x0) * .14; a.under.append(s('path', { d: `M${x0} ${y0}Q${mx} ${my} ${x1} ${y1}`, fill: 'none', stroke: COLOR[k], 'stroke-width': 1.2 + p / 2.6, 'stroke-linecap': 'round', opacity: .9 })); a.over.append(s('circle', { cx: x1, cy: y1, r: 5, fill: COLOR[k], stroke: '#000', 'stroke-width': 1.5 })); }
      a.over.append(s('circle', { cx: x0, cy: y0, r: 6.5, fill: INK, stroke: '#000', 'stroke-width': 2 }));
      say();
    } });
  });
  slot.oninput = () => redraw();
});
{
  const M = [['random guess', 'Blind luck'], ['most popular station', 'Always the busiest stations'], ['habit of the origin', 'What usually leaves this stand'], ['habit at this moment', 'The same, for this time of the week'], ['habit, updated nightly', 'The same, refreshed every night'], [C.oslo.dest.models['habit and network'] ? 'habit and network' : 'neural network', 'Habit and neural network together']];
  dotRows($('#destladder'), M.map(([k, n]) => ({ name: n, vs: KEYS.map(c => C[c].dest.models[k]?.top5 * 100) })), { keys: KEYS.map(k => ({ name: NAME[k], color: COLOR[k] })), min: 0, max: 45, ticks: [0, 10, 20, 30, 40], fmt: v => num(v, v < 10 && v % 1 ? 1 : 0) + '%', name: '44%' });
}

// ---------- how many will leave
if ($('#fc')) {
  cityPick('#fcpick', k => {
    const q = C[k].forecast.sample.ahead_24, x = q.hour, first = x[0], days = [...new Set(x.map(v => Math.floor(v / 24)))];
    $('#fc').closest('figure').querySelectorAll('.legend, details.numbers').forEach(e => e.remove());
    lines($('#fc'), { h: 340, direct: false, series: [{ name: 'Reality', color: '#a6a6a3', x, y: q.city, width: 1.6 }, { name: 'Usual level', color: '#6f6f6c', dash: true, x, y: q['usual level'].city, width: 1.4 }, { name: 'Two graph forecast, one day ahead', color: COLOR[k], x, y: q['station and route graph'].city }], x: { dom: [first, x.at(-1)], ticks: days.map(d => d * 24 + 12), fmt: v => { const d = new Date(v * 36e5); return `${DAYS[(d.getUTCDay() + 6) % 7].slice(0, 3)} ${d.getUTCDate()}`; }, tip: v => { const d = new Date(v * 36e5); return `${DAYS[(d.getUTCDay() + 6) % 7]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}, ${clock(d.getUTCHours())}`; } }, y: { dom: [0, Math.max(...q.city, ...q['station and route graph'].city) * 1.06], ticks: ticks(0, Math.max(...q.city), 4), fmt: num } });
  });
  const R = [['same hour last week', 'Same hour last week'], ['usual level', 'Usual level'], ['boosted trees', 'Boosted trees'], ['network, no graph', 'Network, no graph'], ['station graph', 'Station graph'], ['station and route graph', 'Station and route graph']];
  for (const k of KEYS) {
    const f = C[k].forecast, box = h('div'), top = Math.ceil(f.ceiling * 10) * 10;
    $('#ladder').append(h('div', {}, h('h3', { style: 'margin-bottom:10px' }, NAME[k]), box, h('p', { class: 'small', style: 'margin-top:8px' }, `Ceiling ${num(f.ceiling * 100)}%`)));
    barRows(box, R.map(([m, n]) => ({ name: n, v: Math.max(0, f.models[m].r2 * 100), tip: `<b>${n}</b><br>${num(f.models[m].r2 * 100, 1)}% explained<br>Whole city off by ${num(f.models[m].city_miss)}%` })), { color: COLOR[k], min: 0, max: top, fmt: v => num(v, 1), name: '46%', val: '44px' });
    box.querySelectorAll('.track').forEach(t => t.append(h('div', { class: 'zero', style: `left:${f.ceiling * 100 / top * 100}%;background:repeating-linear-gradient(#8f8f8c 0 3px,transparent 3px 6px)` })));
  }
}
{
  const S = [['place in the city', 'Place in the city'], ['what is around', 'and what is around'], ['how busy the neighbours are', 'and how busy the neighbours are'], ['the streets', 'and the streets'], ['the streets, shuffled', 'streets handed out at random']];
  dotRows($('#newcomers'), S.map(([k, n]) => ({ name: n, vs: KEYS.map(c => C[c].newcomer.steps[k].r2 * 100) })), { keys: KEYS.map(k => ({ name: NAME[k], color: COLOR[k] })), min: 0, max: 50, ticks: [0, 10, 20, 30, 40, 50], fmt: v => num(v) + '%', name: '42%' });
}

settle();
