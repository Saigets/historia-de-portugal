{
const P = window.PT;
const $ = id => document.getElementById(id);
const eraOf = id => P.eras.find(e => e.id === id);
const icon = (name, extra) => '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || '') + '>' + (P.icons[name] || '') + '</svg>';
const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
let cur = 0;

/* Timeline */
$('track').innerHTML = P.periods.map((p, i) => {
  const c = eraOf(p.era).c;
  return '<button class="ep" type="button" role="tab" id="ep-' + p.id + '" data-i="' + i + '" style="--c:' + c + '" aria-selected="false">' +
    (p.research ? '<span class="star" title="Есть изыскание">★</span>' : '') +
    '<span class="ic">' + icon(p.icon) + '</span><span class="y">' + p.y + '</span><span class="n">' + p.n + '</span></button>';
}).join('');
$('eras').innerHTML = P.eras.map(e => {
  const n = P.periods.filter(p => p.era === e.id).length;
  return '<span style="flex:' + n + ';background:' + e.c + '" title="' + e.n + '"></span>';
}).join('');
const btns = [...document.querySelectorAll('.ep')];
btns.forEach(b => b.addEventListener('click', () => select(+b.dataset.i, true)));
$('tlprev').addEventListener('click', () => select(Math.max(0, cur - 1), true));
$('tlnext').addEventListener('click', () => select(Math.min(P.periods.length - 1, cur + 1), true));
$('track').addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') { select(Math.min(P.periods.length - 1, cur + 1), true); btns[cur].focus(); e.preventDefault(); }
  if (e.key === 'ArrowLeft') { select(Math.max(0, cur - 1), true); btns[cur].focus(); e.preventDefault(); }
});

/* Period description */
function renderDetail() {
  const p = P.periods[cur], era = eraOf(p.era);
  const chips = p.places.map(k => '<span class="chip">' + esc(P.places[k][0]) + '</span>').join('');
  $('detail').style.setProperty('--c', era.c);
  $('detail').innerHTML =
    '<div class="when">' + era.n + ' · ' + p.y + '</div>' +
    '<h2>' + p.n + '</h2><div class="pt">' + p.pt + '</div>' +
    '<p>' + p.text + '</p>' +
    '<h3>Главное</h3><ul>' + p.facts.map(f => '<li>' + f + '</li>').join('') + '</ul>' +
    '<h3>На карте</h3><div class="chips">' + chips + '</div>' +
    (p.research ? '<a class="go" href="' + p.research + '">★ Открыть изыскание</a>' : '') +
    '<div class="pager">' +
    (cur > 0 ? '<button class="pg" type="button" data-go="-1">← ' + P.periods[cur - 1].n + '</button>' : '') +
    (cur < P.periods.length - 1 ? '<button class="pg" type="button" data-go="1">' + P.periods[cur + 1].n + ' →</button>' : '') +
    '</div>';
  $('detail').querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => select(cur + +b.dataset.go, true)));
}

function select(i, user) {
  cur = i;
  btns.forEach((b, j) => b.setAttribute('aria-selected', j === i ? 'true' : 'false'));
  const t = $('track'), b = btns[i];
  t.scrollTo({ left: b.offsetLeft - t.clientWidth / 2 + b.offsetWidth / 2, behavior: user ? 'smooth' : 'auto' });
  renderDetail(); drawMap();
  if (user) history.replaceState(null, '', '#' + P.periods[i].id);
}

/* Map */
const svg = $('map'), fig = $('mapfig');
function drawMap() {
  const W = svg.clientWidth, H = svg.clientHeight;
  if (!W || !H) return;
  const p = P.periods[cur], col = eraOf(p.era).c, on = new Set(p.places);
  const k = 0.77, lat0 = 42.2, lat1 = 36.95, lon0 = -9.55, lon1 = -6.2;
  const narrow = W < 520, side = narrow ? 120 : 210;
  const s = Math.min((W - side) / ((lon1 - lon0) * k), (H - 40) / (lat0 - lat1));
  const mw = (lon1 - lon0) * k * s, ox = Math.max(narrow ? 118 : 130, W - mw - (narrow ? 4 : 150)), oy = (H - (lat0 - lat1) * s) / 2;
  const X = lon => ox + (lon - lon0) * k * s, Y = lat => oy + (lat0 - lat) * s;
  const pts = a => a.map(q => X(q[1]).toFixed(1) + ',' + Y(q[0]).toFixed(1)).join(' ');
  let o = '';
  o += '<text x="' + (ox - 20) + '" y="' + (Y(39.9)) + '" text-anchor="end" font-size="13" font-style="italic" style="fill:var(--mute);stroke:none">Oceano Atlântico</text>';
  if (W - X(-6.95) > 96) o += '<text x="' + (W - 14) + '" y="' + Y(38.3) + '" text-anchor="end" font-size="13" letter-spacing="2" style="fill:var(--mute);stroke:none">ESPANHA</text>';
  o += '<polygon points="' + pts(P.outline) + '" style="fill:var(--land);stroke:var(--coast)" stroke-width="1.5" stroke-linejoin="round"/>';
  P.rivers.forEach(r => { o += '<polyline points="' + pts(r[1]) + '" fill="none" style="stroke:var(--river)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>'; });
  const rl = [['Douro', 41.24, -7.9], ['Tejo', 39.55, -8.25], ['Guadiana', 37.9, -7.62], ['Mondego', 40.33, -8.2]];
  if (!narrow) rl.forEach(r => { o += '<text x="' + X(r[2]) + '" y="' + Y(r[1]) + '" font-size="12" font-style="italic" style="fill:var(--river)">' + r[0] + '</text>'; });
  /* Island insets */
  const iw = 104, ih = 64, ix = 12;
  const inset = (key, y, draw) => {
    const hl = on.has(key);
    o += '<g><rect x="' + ix + '" y="' + y + '" width="' + iw + '" height="' + ih + '" rx="6" style="fill:var(--bg);stroke:' + (hl ? col : 'var(--line)') + '" stroke-width="' + (hl ? 3 : 1) + '"/>' + draw(ix, y, hl) +
      '<text x="' + (ix + 8) + '" y="' + (y + ih - 8) + '" font-size="13" font-weight="' + (hl ? 700 : 500) + '" style="fill:var(--ink);stroke:none">' + P.places[key][0] + '</text></g>';
  };
  const yb = H - ih - 14;
  inset('acores', yb - ih - 10, (x, y, hl) => [[14, 22], [24, 26], [30, 20], [38, 24], [44, 18], [58, 28], [70, 24], [86, 14], [90, 18]].map(q => '<ellipse cx="' + (x + q[0]) + '" cy="' + (y + q[1]) + '" rx="4" ry="2.5" style="fill:' + (hl ? col : 'var(--coast)') + '"/>').join(''));
  inset('madeira', yb, (x, y, hl) => '<ellipse cx="' + (x + 44) + '" cy="' + (y + 22) + '" rx="22" ry="7" style="fill:' + (hl ? col : 'var(--coast)') + '"/><circle cx="' + (x + 80) + '" cy="' + (y + 14) + '" r="3" style="fill:' + (hl ? col : 'var(--coast)') + '"/>');
  /* All places as quiet dots */
  Object.keys(P.places).forEach(key => {
    const q = P.places[key]; if (!q[1] || on.has(key)) return;
    o += '<circle cx="' + X(q[2]) + '" cy="' + Y(q[1]) + '" r="3" style="fill:var(--coast)" opacity=".7"/>';
  });
  /* Places of the selected period, labels pushed down to avoid overlaps */
  const boxes = [];
  p.places.map(key => P.places[key]).filter(q => q[1]).sort((a, b) => b[1] - a[1]).forEach(q => {
    const x = X(q[2]), y = Y(q[1]), name = q[0];
    let left = q[2] < -8.8; const tw = name.length * 7.4;
    if (!left && x + 14 + tw > W - 6) left = true;
    if (left && x - 14 - tw < 6) left = false;
    const bx = left ? x - 13 - tw : x + 13; let ly = y;
    while (boxes.some(b => bx < b[0] + b[2] && b[0] < bx + tw && Math.abs(b[1] - ly) < 17)) ly += 17;
    boxes.push([bx, ly, tw]);
    o += '<circle class="pulse" cx="' + x + '" cy="' + y + '" r="16" fill="' + col + '" opacity=".18"/>';
    o += '<circle cx="' + x + '" cy="' + y + '" r="7" fill="' + col + '" stroke="#fff" stroke-width="2.5"/>';
    o += '<text x="' + (left ? x - 13 : x + 13) + '" y="' + (ly + 4.5) + '" text-anchor="' + (left ? 'end' : 'start') + '" font-size="14" font-weight="700" style="fill:var(--ink)">' + esc(name) + '</text>';
  });
  /* Period badge in the corner */
  o += '<g transform="translate(' + (W - 62) + ',14)"><circle cx="24" cy="24" r="24" fill="' + col + '"/><g transform="translate(10,10) scale(.875)" color="#fff">' + icon(p.icon).replace('<svg', '<svg width="32" height="32"') + '</g></g>';
  svg.innerHTML = o;
}
const ro = new ResizeObserver(drawMap); ro.observe(fig);

/* Geography and research cards */
$('geo').innerHTML = P.geo.map(g => '<div class="card"><div class="k">' + g.k + '</div><p>' + g.t + '</p></div>').join('');
$('research').innerHTML = P.research.map(r => r.file
  ? '<a class="card rcard" href="' + r.file + '"><span class="ic">' + icon(r.icon) + '</span><span><h3>' + r.n + '</h3><p>' + r.d + '</p></span></a>'
  : '<div class="card rcard soon"><span class="ic">' + icon(r.icon) + '</span><span><h3>' + r.n + '</h3><p>' + r.d + '</p></span></div>').join('');

/* Start: period from the URL hash, or the 18th century */
const fromHash = () => P.periods.findIndex(p => p.id === location.hash.slice(1));
window.addEventListener('hashchange', () => { const i = fromHash(); if (i >= 0 && i !== cur) select(i, false); });
const h = fromHash();
select(h >= 0 ? h : P.periods.findIndex(p => p.id === 'seculo-xviii'), false);
}
