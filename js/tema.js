/* Shared renderer for topic pages. A page defines window.TEMA before loading this file.
   Every block is optional: it renders only if its config and container element exist. */
{
const T = window.TEMA || {};
const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

/* Legend for timeline categories */
if (T.cats && $('legend')) {
  $('legend').innerHTML = Object.values(T.cats).map(c => '<span style="--c:' + c[0] + '">' + c[1] + '</span>').join('');
}

/* True-scale timeline: horizontal on wide screens, vertical on phones */
if (T.tl && $('tl') && $('tlfig')) {
  const s = $('tl'), box = $('tlfig'), L = T.tl, span = L.to - L.from;
  const col = k => T.cats[k][0];
  const minor = L.minor || L.major / 5;
  const draw = () => {
    const W = s.clientWidth, H = s.clientHeight;
    if (!W || !H) return;
    let o = '';
    if (W < 560) {
      const t = 24, b = H - 16, y = v => t + (v - L.from) / span * (b - t), x = 64;
      o += '<line x1="' + x + '" y1="' + t + '" x2="' + x + '" y2="' + b + '" stroke="#c9d4ea" stroke-width="3"/>';
      for (let v = Math.ceil(L.from / L.major) * L.major; v <= L.to; v += L.major) o += '<text x="' + (x - 14) + '" y="' + (y(v) + 5) + '" text-anchor="end" font-size="14" font-weight="700" fill="#14213a">' + v + '</text>';
      let last = -99;
      L.events.forEach(e => {
        const yy = y(e[0]), ly = Math.max(yy, last + 21); last = ly;
        o += '<circle cx="' + x + '" cy="' + yy + '" r="6" fill="' + col(e[2]) + '"/><path d="M' + (x + 7) + ' ' + yy + 'L' + (x + 20) + ' ' + ly + '" stroke="#c9d4ea"/><text x="' + (x + 24) + '" y="' + (ly + 5) + '" font-size="13.5" fill="#14213a">' + esc(e[1]) + '</text>';
      });
      s.innerHTML = o; return;
    }
    const l = 24, r = W - 24, ax = H - 34, x = v => l + (v - L.from) / span * (r - l);
    o += '<line x1="' + l + '" y1="' + ax + '" x2="' + r + '" y2="' + ax + '" stroke="#c9d4ea" stroke-width="3"/>';
    for (let v = Math.ceil(L.from / minor) * minor; v <= L.to; v += minor) {
      const big = v % L.major === 0;
      o += '<line x1="' + x(v) + '" y1="' + (ax - (big ? 7 : 3)) + '" x2="' + x(v) + '" y2="' + (ax + (big ? 7 : 3)) + '" stroke="#9fb0d0"/>';
      if (big || (L.labelEnd && v === L.to)) o += '<text x="' + x(v) + '" y="' + (ax + 26) + '" text-anchor="middle" font-size="14" font-weight="700" fill="#14213a">' + v + '</text>';
    }
    const lanes = [], ev = L.events.map(e => {
      const px = x(e[0]), w = e[1].length * 7.6 + 18;
      let lx = px; if (lx + w > r) lx = r - w;
      let i = 0; while (lanes[i] !== undefined && lanes[i] > lx - 8) i++;
      lanes[i] = lx + w;
      return { e: e, px: px, lx: lx, w: w, lane: i };
    });
    const step = Math.min(27, (ax - 24) / lanes.length);
    ev.forEach(q => {
      const ly = ax - 20 - (q.lane + .5) * step, c = col(q.e[2]);
      o += '<line x1="' + q.px + '" y1="' + ax + '" x2="' + q.px + '" y2="' + ly + '" stroke="' + c + '" stroke-opacity=".45"/><circle cx="' + q.px + '" cy="' + ax + '" r="6" fill="' + c + '" stroke="#fff" stroke-width="2"/>';
      o += '<rect x="' + q.lx + '" y="' + (ly - 11) + '" width="' + q.w + '" height="22" rx="11" fill="' + c + '"/><text x="' + (q.lx + 8) + '" y="' + (ly + 4.5) + '" font-size="13" font-weight="600" fill="#fff">' + esc(q.e[1]) + '</text>';
    });
    s.innerHTML = o;
  };
  const tlObserver = new ResizeObserver(draw); tlObserver.observe(box);
}

/* Vocabulary table */
if (T.voc && $('voc')) {
  $('voc').innerHTML = T.voc.map(v => '<tr><td>' + v[0] + '</td><td>' + v[1] + '</td><td>' + (v[2] || '') + '</td></tr>').join('');
}

/* Quiz: only the index of the right option is stored; wrong answers get a hint, not the answer */
if (T.quiz && $('quizbox')) {
  const qbox = $('quizbox'), Q = T.quiz;
  qbox.innerHTML = Q.map((x, i) => '<fieldset class="qq" id="qq' + i + '"><legend>' + x.q + '</legend><p class="ru">' + x.ru + '</p>' +
    x.o.map((t, j) => '<label class="opt"><input type="radio" name="q' + i + '" value="' + j + '"><span>' + t + '</span></label>').join('') +
    '<div class="verdict" id="qv' + i + '"></div></fieldset>').join('');
  $('qcheck').addEventListener('click', () => {
    let ok = 0, done = 0;
    Q.forEach((x, i) => {
      const sel = qbox.querySelector('input[name="q' + i + '"]:checked'), box = $('qq' + i), v = $('qv' + i);
      box.classList.remove('ok', 'bad'); v.className = 'verdict'; v.textContent = '';
      if (!sel) return;
      done++;
      if (+sel.value === x.a) { ok++; box.classList.add('ok'); v.classList.add('ok'); v.textContent = '✓ Правильно!'; }
      else { box.classList.add('bad'); v.classList.add('bad'); v.innerHTML = '✗ Пока неверно. <span>Перечитай ' + x.src + ' и попробуй ещё раз.</span>'; }
    });
    $('qscore').textContent = done < Q.length ? 'Правильно ' + ok + ' из ' + Q.length + '. Ответь на все вопросы.'
      : (ok === Q.length ? 'Отлично! ' + ok + ' из ' + Q.length + ' 🎉' : 'Правильно ' + ok + ' из ' + Q.length);
  });
  $('qreset').addEventListener('click', () => {
    qbox.querySelectorAll('input').forEach(r => { r.checked = false; });
    qbox.querySelectorAll('.qq').forEach(b => b.classList.remove('ok', 'bad'));
    qbox.querySelectorAll('.verdict').forEach(v => { v.className = 'verdict'; v.textContent = ''; });
    $('qscore').textContent = '';
  });
}

/* Fill-in story: gaps are drop-downs over a shared, alphabetically sorted word bank */
if (T.story && T.bank && $('filltext')) {
  const bank = T.bank, sorted = [...bank].sort((x, y) => x.localeCompare(y, 'pt'));
  let gi = 0;
  $('filltext').innerHTML = T.story.map(p => typeof p === 'string' ? p :
    '<select class="gsel" data-a="' + bank.indexOf(p[0]) + '" aria-label="Пропуск ' + (++gi) + '"><option value="">…</option>' +
    sorted.map(w => '<option value="' + bank.indexOf(w) + '">' + w + '</option>').join('') + '</select>').join('');
  const sels = [...$('filltext').querySelectorAll('.gsel')];
  sels.forEach(s => s.addEventListener('change', () => s.classList.remove('ok', 'bad')));
  $('fcheck').addEventListener('click', () => {
    let ok = 0, done = 0;
    sels.forEach(s => {
      s.classList.remove('ok', 'bad');
      if (s.value === '') return;
      done++;
      if (s.value === s.dataset.a) { ok++; s.classList.add('ok'); } else s.classList.add('bad');
    });
    $('fscore').textContent = done < sels.length ? 'Правильно ' + ok + ' из ' + sels.length + '. Заполни все пропуски.'
      : (ok === sels.length ? 'Отлично! ' + ok + ' из ' + sels.length + ' 🎉' : 'Правильно ' + ok + ' из ' + sels.length + '. Красные пропуски исправь.');
  });
  $('freset').addEventListener('click', () => { sels.forEach(s => { s.value = ''; s.classList.remove('ok', 'bad'); }); $('fscore').textContent = ''; });
}

/* Flashcards */
if (T.cards && $('fc')) {
  const C = T.cards;
  let ci = 0, shown = false;
  const show = () => {
    $('fcn').textContent = 'Карточка ' + (ci + 1) + ' из ' + C.length;
    $('fcq').textContent = C[ci][0];
    $('fca').textContent = shown ? C[ci][1] : 'Нажми, чтобы увидеть ответ';
  };
  const go = d => { ci = (ci + d + C.length) % C.length; shown = false; show(); };
  $('fc').addEventListener('click', () => { shown = !shown; show(); });
  $('next').addEventListener('click', () => go(1));
  $('prev').addEventListener('click', () => go(-1));
  document.addEventListener('keydown', e => {
    if (e.target.closest('input,textarea,select')) return;
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  });
  show();
}
}
