'use strict'
const $ = (s) => document.querySelector(s),
  Chess = exports.Chess
const esc = (v) =>
  String(v).replace(
    /[&<>"']/g,
    (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[x],
  )
const color = (c) => (c === 'w' ? 'White' : 'Black'),
  other = (c) => (c === 'w' ? 'b' : 'w')
const built = 40 + extra.length
function migrate(d) {
  if (!d.catalog) {
    for (let u of d.users) {
      u.stats = Object.fromEntries(
        Object.entries(u.stats).map(([i, t]) => [+i >= 40 ? +i + built - 40 : i, t]),
      )
      if (u.session?.id >= 40) u.session.id += built - 40
    }
    d.catalog = built
  }
  return d
}
const key = 'openingCoach1',
  modes = ['Learn', 'Practice', 'Test'],
  names = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' }
const fresh = (name) => ({ name, stats: {}, session: null })
let data = JSON.parse(localStorage.getItem(key) || 'null') || {
  version: 1,
  users: [fresh('Player 1')],
  active: 0,
  custom: [],
  coords: true,
  history: true,
  speed: 550,
  sound: false,
  theme: 0,
  sudden: false,
}
migrate(data)
let lines = [],
  page = 'Home',
  filter = 'All',
  s,
  game,
  chosen = '',
  flash = '',
  timer,
  drag,
  animation,
  ctx
const user = () => data.users[data.active],
  line = () => lines[s.id],
  stat = (i) => user().stats[i],
  own = () => line().side
const day = () => {
  let d = new Date()
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000
}
function save() {
  try {
    FamilySync.persist()
  } catch (e) {
    modal('Storage full', '<p>Changes could not be saved. Export a backup before closing the app.</p>')
  }
}
function populate() {
  lines = []
  for (let [name, side, tip, ...pairs] of library)
    for (let i = 0; i < pairs.length; i += 2)
      lines.push({ name, side, tip, variation: pairs[i], moves: pairs[i + 1].split(' ') })
  lines.push(...extra, ...data.custom)
}
function compile(l) {
  if (l.seq) return l.seq
  let g = new Chess()
  let seq = l.moves.map((san) => {
    let m = g.move(san, { strict: true })
    return {
      from: m.from,
      to: m.to,
      san: m.san,
      promotion: m.promotion,
      color: m.color,
      piece: m.piece,
      captured: m.captured,
    }
  })
  Object.defineProperty(l, 'seq', { value: seq })
  return seq
}
const family = (i) =>
  lines.map((l, j) => j).filter((j) => (i >= built ? j === i : lines[j].name === lines[i].name && j < built))
const positions = (l) =>
  compile(l)
    .map((m, i) => (m.color === l.side ? i : -1))
    .filter((i) => i >= 0)
function restore() {
  s = user().session
  game = new Chess()
  if (s) for (let m of compile(line()).slice(0, s.ply)) game.move(m)
  chosen = flash = ''
  drag = null
  animation = null
}
function start(id, mode = 'Practice', shuffle = false, review = null, depth = 0) {
  let l = lines[id],
    all = positions(l)
  let targets = review || all.slice(0, depth || all.length)
  user().session = {
    id,
    mode,
    shuffle,
    review: !!review,
    targets,
    ply: targets[0],
    marks: [],
    miss: 0,
    hint: 0,
    errors: 0,
    hints: 0,
    done: false,
    message: '',
    depth,
    started: Date.now(),
    sudden: mode === 'Test' && data.sudden,
  }
  restore()
  save()
  go('Train')
}
function shuffle(i, mode = 'Practice', depth = 0) {
  let ids = family(i)
  start(ids[Math.floor(Math.random() * ids.length)], mode, true, null, depth)
}
function restart() {
  if (s.shuffle) shuffle(s.id, s.mode, s.depth)
  else start(s.id, s.mode, false, s.review ? s.targets : null, s.depth)
}
function resume() {
  if (!s) start(0, 'Learn')
  else if (s.done) restart()
  else go('Train')
}
function go(p) {
  cancelPuzzleLoad()
  if (page === 'Studio') stopStudio()
  if (p === 'Train' && !s) {
    start(0, 'Learn')
    return
  }
  closeModal()
  page = p
  FamilySync.navigate()
  chosen = flash = ''
  drag = null
  render()
  scrollTo(0, 0)
}
function render() {
  clearTimeout(timer)
  document.documentElement.style.setProperty('--light', ['#eae9d4', '#eaedf2', '#f0d8b4'][data.theme])
  document.documentElement.style.setProperty('--dark', ['#729377', '#71889e', '#ad805e'][data.theme])
  $('nav').innerHTML = ['Home', 'Openings', 'Train', 'Puzzles', 'Studio', 'Progress']
    .map(
      (n) =>
        `<button class="${(page === n && !(n === 'Studio' && lab?.type === 'puzzle')) || (n === 'Puzzles' && lab?.type === 'puzzle') ? 'on' : ''}" onclick="go('${n}')">${navGlyph(n)}${n}</button>`,
    )
    .join('')
  $('#profile').innerHTML =
    `<span class="avatar">${esc(user().name[0].toUpperCase())}</span><b>${esc(user().name)}</b>${icon('gear')}`
  $('main').innerHTML =
    page === 'Puzzles'
      ? puzzleMenu()
      : page === 'Family'
        ? familyBoard()
        : page === 'Studio'
          ? studioHTML()
          : page === 'Train'
            ? training()
            : page === 'Openings'
              ? openings()
              : page === 'Progress'
                ? progressPage()
                : home()
  document.body.classList.toggle('playing', !!$('.board'))
  if (page === 'Train') {
    let el = $('.moves')
    if (el) el.scrollTop = el.scrollHeight
    if (waiting()) timer = setTimeout(reply, data.speed)
    if (animation) {
      let { from, to } = animation,
        a = $('#sq' + from),
        b = $('#sq' + to),
        p = b && b.querySelector('svg')
      if (p && a && p.animate && data.speed)
        p.animate(
          [
            {
              transform:
                'translate(' + (a.offsetLeft - b.offsetLeft) + 'px,' + (a.offsetTop - b.offsetTop) + 'px)',
            },
            { transform: 'none' },
          ],
          { duration: Math.min(data.speed, 180), easing: 'ease-out' },
        )
      animation = null
    }
  }
}
function modal(title, html) {
  $('#overlay').innerHTML =
    `<section role="dialog" aria-modal="true" class="card stack modal"><div class="row between"><h2>${esc(title)}</h2><button class="close" aria-label="Close" onclick="closeModal()">${icon('wrong')}</button></div>${html}</section>`
  document.body.style.overflow = 'hidden'
}
function closeModal() {
  $('#overlay').innerHTML = ''
  document.body.style.overflow = ''
}
function backApp() {
  if ($('#overlay').innerHTML) closeModal()
  else if (lab?.type === 'puzzle') go('Puzzles')
  else if (page === 'Studio' && lab) studio()
  else if (page !== 'Home') go('Home')
  else return false
  return true
}
$('#overlay').onclick = (e) => {
  if (e.target === $('#overlay')) closeModal()
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') backApp()
})
function waiting() {
  return !s.done && s.ply !== s.targets[s.marks.length]
}
function expected() {
  return compile(line())[s.ply]
}
function square(i, side) {
  let j = side === 'b' ? 63 - i : i
  return 'abcdefgh'[j % 8] + (8 - Math.floor(j / 8))
}
function grid(g, side, mini = false) {
  let html = '',
    teaching = !mini && page === 'Studio' && ['deep', 'course'].includes(lab?.type),
    m = teaching ? (lab.type === 'course' ? lab.course.guideMove() : deep.guideMove()) : mini || page === 'Studio' || s.done || waiting() ? null : expected(),
    last = page === 'Studio' ? lab?.last : mini || !s.ply ? null : compile(line())[s.ply - 1]
  for (let i = 0; i < 64; i++) {
    let q = square(i, side),
      p = g.get(q),
      cl = 'sq ' + ((i + Math.floor(i / 8)) % 2 ? 'dark' : 'light')
    if (mini) {
      html += '<div class="' + cl + '">' + sprite(p) + '</div>'
      continue
    }
    if (last && (last.from === q || last.to === q)) cl += ' last'
    if (chosen === q) cl += ' picked'
    if (flash === q) cl += ' wrong'
    if (
      m &&
      (teaching || s.mode === 'Learn' || s.hint) &&
      (m.from === q || ((teaching || s.hint === 2 || s.mode === 'Learn') && m.to === q))
    )
      cl += ' hint'
    html += `<button class="${cl}" data-q="${q}" id="sq${q}" aria-label="${q} ${p ? color(p.color) + ' ' + names[p.type] : 'empty'}">${sprite(p)}${data.coords && i % 8 === 0 ? '<span class="rank">' + q[1] + '</span>' : ''}${data.coords && i >= 56 ? '<span class="file">' + q[0] + '</span>' : ''}</button>`
  }
  if (m && (teaching || s.mode === 'Learn' || s.hint === 2)) {
    function xy(q) {
      let x = 'abcdefgh'.indexOf(q[0]),
        y = 8 - Number(q[1])
      return side === 'b' ? [7.5 - x, 7.5 - y] : [x + 0.5, y + 0.5]
    }
    let [x, y] = xy(m.from),
      [u, v] = xy(m.to),
      a = Math.atan2(v - y, u - x)
    html +=
      '<svg viewBox="0 0 8 8" style="position:absolute;width:100%;height:100%;inset:0;pointer-events:none;opacity:.84"><g transform="translate(' +
      u +
      ' ' +
      v +
      ') rotate(' +
      (a * 180) / Math.PI +
      ')" fill="#cc7413"><path d="M-.07 0L-.47 -.235V-.077H-' +
      (Math.hypot(v - y, u - x) - 0.26) +
      'V.077H-.47V.235Z"/></g></svg>'
  }
  return html
}
const previews = new Map()
function mini(i) {
  if (!previews.has(i)) {
    let g = new Chess(),
      l = lines[i]
    for (let m of compile(l).slice(0, 7)) g.move(m)
    previews.set(i, '<div class="mini">' + grid(g, l.side, true) + '</div>')
  }
  return previews.get(i)
}
function redraw() {
  if (page === 'Studio') {
    if (lab && $('.board')) $('.board').innerHTML = grid(lab.g, lab.side)
    return
  }
  if ($('.board')) $('.board').innerHTML = grid(game, own())
}
document.addEventListener('pointerdown', (e) => {
  let el = e.target.closest('[data-q]')
  if (
    !el ||
    !e.isPrimary ||
    (page === 'Studio' ? !lab || lab.busy || lab.done || lab.type === 'quiz' : s.done || waiting())
  )
    return
  let q = el.dataset.q
  drag = {
    q,
    x: e.clientX,
    y: e.clientY,
    p: (page === 'Studio' ? lab.g.get(q)?.color === lab.g.turn() : game.get(q)?.color === own())
      ? el.querySelector('svg')
      : null,
  }
  if (data.sound && !ctx && window.AudioContext) ctx = new AudioContext()
})
document.addEventListener('pointermove', (e) => {
  if (!drag || !drag.p || !e.isPrimary) return
  let dx = e.clientX - drag.x,
    dy = e.clientY - drag.y
  drag.p.style.cssText = 'z-index:3;transform:translate(' + dx + 'px,' + dy + 'px)'
})
document.addEventListener('pointercancel', () => {
  drag = null
  redraw()
})
document.addEventListener('pointerup', (e) => {
  if (!drag || !e.isPrimary) return
  let d = drag
  drag = null
  if (d.p) d.p.style.cssText = ''
  let q = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-q]')?.dataset.q
  if (!q) return
  if (q !== d.q) {
    if (!d.p) return
    chosen = d.q
  }
  tap(q)
})
document.addEventListener('click', (e) => {
  if (e.detail === 0 && e.target.dataset.q) tap(e.target.dataset.q)
})
function tap(q) {
  if (page === 'Studio') return labTap(q)
  if (s.done || waiting()) return
  if (game.get(q)?.color === own()) {
    chosen = chosen === q ? '' : q
    flash = ''
    redraw()
    return
  }
  if (!chosen) return
  let from = chosen
  chosen = ''
  let legal = game.moves({ square: from, verbose: true }).filter((m) => m.to === q)
  if (legal.length > 1) {
    modal(
      'Promote pawn',
      legal
        .map(
          (m) =>
            `<button class="btn" onclick="closeModal();attempt('${from}','${q}','${m.promotion}')">${names[m.promotion]}</button>`,
        )
        .join(''),
    )
    return
  }
  attempt(from, q)
}
function sound(freq) {
  if (!data.sound || !ctx) return
  let o = ctx.createOscillator(),
    g = ctx.createGain()
  o.frequency.value = freq
  g.gain.value = 0.06
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.11)
  o.connect(g)
  g.connect(ctx.destination)
  o.start()
  o.stop(ctx.currentTime + 0.12)
}
function attempt(from, to, promotion) {
  let m = expected()
  if (m.from === from && m.to === to && m.promotion === promotion) {
    advance()
    return
  }
  let candidate = game
    .moves({ square: from, verbose: true })
    .find((v) => v.to === to && v.promotion === promotion)
  s.errors++
  s.miss++
  flash = to
  s.message = candidate
    ? candidate.san + ' is legal, but this line calls for a different move.'
    : 'That move is illegal. Try again.'
  sound(170)
  if (s.mode === 'Practice' && s.miss >= 2) s.hint = Math.max(s.hint, s.miss >= 3 ? 2 : 1)
  if (s.sudden) {
    s.marks.push(false)
    finish(true)
    return
  }
  save()
  render()
  let t = s
  setTimeout(() => {
    if (t === s && !drag) {
      flash = ''
      redraw()
    }
  }, 500)
}
function hint() {
  if (s.done || waiting()) return
  s.hints++
  s.hint = 2
  if (s.sudden) {
    s.marks.push(false)
    finish(true)
    return
  }
  save()
  render()
}
function play(m) {
  game.move(m)
  s.ply++
  animation = m
  chosen = flash = ''
  sound(m.color === own() ? 550 : 390)
}
function advance() {
  if (s.done || waiting()) return
  s.marks.push(!s.miss && !s.hint)
  s.miss = s.hint = 0
  s.message = ''
  play(expected())
  if (
    s.marks.length === s.targets.length &&
    (s.review || s.ply === line().moves.length || (s.depth && s.marks.length < positions(line()).length))
  ) {
    finish()
    return
  }
  if (s.review) {
    s.ply = s.targets[s.marks.length]
    restore()
  }
  save()
  render()
}
function reply() {
  if (!waiting()) return
  play(expected())
  if (s.marks.length === s.targets.length) {
    finish()
    return
  }
  save()
  render()
}
const pct = (n, d) => (n === d ? 100 : Math.floor((n * 100) / d))
function score() {
  return pct(s.marks.filter(Boolean).length, s.targets.length)
}
function full() {
  return !s.review && s.mode !== 'Learn' && s.targets.length === positions(line()).length
}
function finish(fail = false) {
  s.done = true
  s.fail = fail
  s.ended = Date.now()
  if (full()) {
    const e = { kind: 'line', line: s.id, score: score(), targets: s.targets, marks: s.marks, day: day() }
    applyLine(user(), e)
    FamilySync.record(e)
  }
  save()
  render()
  results()
}
function bars() {
  return (
    '<div class="progress">' +
    s.targets
      .map(
        (_, k) =>
          '<i class="' +
          (k < s.marks.length
            ? s.marks[k] || s.mode === 'Learn'
              ? 'good'
              : 'bad'
            : k === s.marks.length
              ? s.miss || s.hint
                ? 'bad'
                : 'current'
              : '') +
          '"></i>',
      )
      .join('') +
    '</div>'
  )
}
function results() {
  let elapsed = Math.max(0, Math.round((s.ended - s.started) / 1000)),
    learn = s.mode === 'Learn',
    bad = s.targets.filter((p, k) => s.marks[k] === false)
  modal(
    s.fail
      ? 'Sudden death'
      : learn
        ? 'Lesson complete'
        : score() === 100
          ? 'Perfect run!'
          : 'Training complete',
    `
 <div class="result"><h3>${esc(line().name)}</h3><p>${esc(line().variation)}</p><div class="big gold">${learn ? '✓' : score() + '%'}</div>${bars()}</div>
 <small style="text-align:center">Elapsed · ${Math.floor(elapsed / 60)}m ${elapsed % 60}s</small>
 <p>${learn ? 'Try this line from memory in Practice.' : s.marks.filter(Boolean).length + ' of ' + s.targets.length + ' correct on the first try · ' + s.errors + ' mistakes · ' + s.hints + ' hints'}</p>
 ${!full() && !learn ? '<p>Short drills and reviews do not change your full-line best.</p>' : ''}
 ${bad.length && !learn ? '<p>Review moves &nbsp; ' + bad.map((i) => numbered(i)).join(' · ') + '</p><button class="btn" onclick="reviewMisses()">Review mistakes</button>' : ''}
 <button class="btn primary" onclick="${learn ? "start(s.id,'Practice',false,null,s.depth)" : 'restart()'}">${learn ? 'Start practice' : s.shuffle ? 'Shuffle again' : 'Try again'}</button>
 ${!s.fail && !game.isGameOver() ? '<button class="btn" onclick="engineMenu()">Play from here · Stockfish</button>' : ''}
 ${openingButton(s.id)}
 ${full() ? '<button class="btn gold" onclick="compareResult()">Family leaderboard · Next player</button>' : ''}
 <button class="btn" onclick="go('Openings')">Choose another opening</button>`,
  )
}
function reviewMisses() {
  start(
    s.id,
    'Practice',
    false,
    s.targets.filter((p, k) => s.marks[k] === false),
  )
}
function numbered(i) {
  return Math.floor(i / 2) + 1 + (i % 2 ? '...' : '. ') + compile(line())[i].san
}
function explain(m) {
  if (s.id === 0)
    return [
      'Claim the center. Moving the e-pawn opens the diagonal for your bishop on f1.',
      'Develop the knight and attack Black’s e5 pawn.',
      'Aim at f7, the pawn protected only by Black’s king.',
      'Prepare d4. The pawn on c3 can recapture if Black trades in the center.',
      'Challenge e5 and open the diagonal for your c1 bishop.',
      'Recapture to put two pawns side by side on d4 and e4.',
      'Block the bishop’s check and develop the queenside knight.',
      'Get your king out of the center and bring the rook into play.',
    ][s.ply / 2]
  if (m.san === 'e4' && m.from === 'e2') return 'Control d5 and f5 and free the bishop on f1.'
  if (m.san === 'd4' && m.from === 'd2') return 'Take space in the center and open the diagonal from c1.'
  if (m.san === 'Nf3' && m.from === 'g1')
    return 'Develop a knight toward the center, where it controls d4 and e5.'
  if (m.san === 'Nc3' && m.from === 'b1') return 'Bring your knight into play and control d5 and e4.'
  if (m.san === 'Nf6' && m.from === 'g8')
    return 'Bring your knight toward the center, where it controls e4 and d5.'
  if (m.san === 'Nc6' && m.from === 'b8') return 'Develop a knight and add control over d4 and e5.'
  if (m.san === 'Bg7' && m.from === 'f8') return 'Set the bishop on the long diagonal toward the queenside.'
  if (m.san === 'Bg2' && m.from === 'f1') return 'Put the bishop on the long diagonal toward a8.'
  if (m.san === 'g6' && m.from === 'g7') return 'Make room for your bishop on g7.'
  if (m.san === 'g3' && m.from === 'g2') return 'Make room for your bishop on g2.'
  if (m.san === 'Bf4' && m.from === 'c1')
    return 'Activate your dark-square bishop before closing its path with e3.'
  if (m.san === 'Bc4' && m.from === 'f1') return 'Place the bishop on the diagonal toward f7.'
  if (m.san === 'a6' && s.id === 20) return 'Keep White’s pieces off b5 and prepare a queenside expansion.'

  if (m.san.startsWith('O-O'))
    return 'Castle to move your king toward the edge and bring a rook closer to the center.'
  if (m.promotion) return 'Promote the pawn to a ' + names[m.promotion] + '.'
  if (m.captured)
    return (
      'Capture the ' +
      names[m.captured] +
      ' on ' +
      m.to +
      ' with your ' +
      names[m.piece] +
      '.' +
      (m.san.includes('+') ? ' This also gives check.' : '')
    )
  if (m.san.includes('+'))
    return (
      'Move the ' + names[m.piece] + ' to ' + m.to + ' with check. Your opponent must respond to the threat.'
    )
  if (line().tip) return line().tip
  const after = new Chess(game.fen())
  after.move(m)
  const threats = after
    .board()
    .flat()
    .filter(
      (v) => v && v.color !== m.color && v.type !== 'p' && after.attackers(v.square, m.color).includes(m.to),
    )
  if (threats.length)
    return (
      'This attacks the ' +
      names[threats[0].type] +
      ' on ' +
      threats[0].square +
      '. Check which replies protect it.'
    )
  const controls = ['e4', 'd4', 'e5', 'd5'].filter((q) => after.attackers(q, m.color).includes(m.to))
  if (controls.length)
    return (
      'From ' +
      m.to +
      ', the ' +
      names[m.piece] +
      ' controls ' +
      controls.join(' and ') +
      ', influencing the center.'
    )
  if (
    m.piece === 'r' &&
    after
      .board()
      .flat()
      .every((v) => !v || v.type !== 'p' || v.square[0] !== m.to[0])
  )
    return 'Put your rook on the open ' + m.to[0] + '-file, where no pawns block it.'
  return 'Move your ' + names[m.piece] + ' from ' + m.from + ' to ' + m.to + '.'
}
function feedback() {
  let m = expected(),
    learn = s.mode === 'Learn',
    title,
    body,
    ic = 'book'
  if (s.done) {
    title = s.fail ? 'Attempt ended' : 'Line complete'
    body = 'Open results to review your run.'
    ic = 'check'
  } else if (waiting()) {
    title = 'Opponent is moving…'
    body = 'Watch the reply.'
  } else if (learn) {
    title = 'Play ' + m.san + '  ·  ' + m.from + ' → ' + m.to
    body = explain(m)
  } else if (s.hint === 2) {
    title = 'Play ' + m.san
    body = 'Move from ' + m.from + ' to ' + m.to + '. This move earns no point.'
    ic = 'hint'
  } else if (s.miss) {
    title = 'Try again'
    body = s.hint ? 'Move the highlighted ' + names[m.piece] + '.' : s.message
    ic = 'wrong'
  } else {
    title = color(own()) + ' to move'
    body =
      s.mode === 'Test'
        ? s.sudden
          ? 'Sudden death is on. One mistake ends the attempt.'
          : 'Find the move without help. Revealing it costs the point.'
        : s.marks.length
          ? 'What comes next?'
          : 'Tap or drag a piece. Only unassisted first tries earn a point.'
    ic = s.marks.length ? 'check' : 'book'
  }
  return `<div aria-live="polite" class="card feedback ${ic === 'wrong' ? 'error' : ''}">${icon(ic)}<div><b>${title}</b><p>${esc(body)}</p></div></div>`
}
function previous() {
  if (s.mode !== 'Learn' || !s.marks.length) return
  s.marks.pop()
  s.ply = s.targets[s.marks.length]
  s.done = false
  s.hint = s.miss = 0
  restore()
  save()
  render()
}
function training() {
  let l = line(),
    learn = s.mode === 'Learn',
    n = s.targets.length,
    k = s.marks.length,
    wait = waiting(),
    t = stat(s.id),
    log = ''
  for (let i = 0; i < s.ply; i += 2)
    log +=
      '<span><small>' +
      (i / 2 + 1) +
      '.</small> ' +
      l.moves[i] +
      ' ' +
      (i + 1 < s.ply ? l.moves[i + 1] : '') +
      '</span>'
  let player = (name, c, status) =>
    `<div class="player"><i class="dot ${c}"></i>${name} · ${color(c)}<small>${status}</small></div>`
  return `<div class="train"><div class="boardwrap">${player('Opening Coach', other(own()), wait ? 'Thinking…' : '')}<div class="board">${grid(game, own())}</div>${player('You', own(), s.done ? 'Complete' : wait ? 'Waiting' : 'Your turn')}</div>
 <section class="side"><div><div class="row between"><span class="eyebrow">${s.review ? 'Review mistakes' : s.shuffle ? 'Shuffled practice' : 'Opening trainer'}</span><button class="link" onclick="go('Openings')">Change ${icon('arrow')}</button></div>
 <h1>${esc(l.name)}</h1><p>${s.shuffle && !s.done ? 'Mystery variation' : esc(l.variation)} · Playing as ${color(own())}</p></div>
 <div class="mode">${modes.map((a) => `<button class="${a === s.mode ? 'on' : ''}" onclick="if(s.mode!=='${a}')start(s.id,'${a}',s.shuffle,null,s.depth)">${a}</button>`).join('')}</div>
 <div><div class="row between"><div><p>${learn ? 'Guided lesson' : 'First-try score'}</p><div class="big green">${learn ? k + ' / ' + n : !k && !s.miss && !s.hint ? '—' : s.done ? score() + '%' : s.marks.filter(Boolean).length + ' / ' + n}</div></div>
 <div style="text-align:right"><p>Move ${Math.min(n, k + Number(!wait && !s.done))} of ${n}</p><small class="gold">${learn ? 'Follow the highlights' : s.review ? 'Review only' : t ? '★ Full best ' + t.best + '%' : 'No personal best'}</small></div></div>${bars()}</div>
 ${feedback()}
 <div><div class="row between"><span class="eyebrow muted">${data.history ? 'Move history' : 'Session'}</span><small>${learn ? '' : s.errors + ' mistakes · ' + s.hints + ' hints'}</small></div>
 ${data.history ? '<div class="moves">' + (log || '<small>No moves yet</small>') + '</div>' : ''}</div>
 <div class="actions">${learn && k ? '<button class="btn" onclick="previous()">Back</button>' : ''}<button class="btn" onclick="restart()">${icon('restart')} Restart</button>
 ${s.done ? '<button class="btn primary" onclick="results()">Results</button>' : `<button class="btn primary" ${wait || s.hint === 2 ? 'disabled' : ''} onclick="${learn ? 'advance()' : 'hint()'}">${icon(learn ? 'arrow' : 'hint')}${learn ? 'Show move' : s.mode === 'Test' ? 'Reveal move' : 'Hint'}</button>`}</div>
 </section></div>`
}
function mastery(t) {
  return !t
    ? 'Untrained'
    : t.days.length >= 3
      ? 'Retained'
      : t.streak >= 3
        ? 'Mastered'
        : t.streak
          ? 'Perfect'
          : t.last >= 90
            ? 'Proficient'
            : t.last >= 70
              ? 'Learning'
              : 'Beginner'
}
function best(i) {
  let t = stat(i)
  return t
    ? '<span class="' +
        (t.best === 100 ? 'gold' : 'green') +
        '">' +
        (t.best === 100 ? '★ ' : '') +
        t.best +
        '%</span>'
    : '<small>Untrained</small>'
}
function tile(i, group = false) {
  let l = lines[i],
    ids = group ? family(i) : [i],
    v = ids.reduce((a, k) => a + (stat(k)?.best || 0), 0) / ids.length
  return `<button class="card opening" onclick="choose(${i})"><div class="row between"><span class="tag">${l.side === 'w' ? '○' : '●'} ${color(l.side)}</span>${ids.length > 1 ? '<small>' + ids.filter((k) => stat(k)?.best === 100).length + ' / ' + ids.length + ' perfect</small>' : best(i)}</div>
 <div class="row">${mini(i)}<div><h3>${esc(l.name)}</h3><p>${ids.length > 1 ? ids.length + ' variations' : esc(l.variation)}</p></div></div>
 <div class="track"><div style="width:${v}%;background:var(--${v === 100 ? 'gold' : 'green'})"></div></div>
 <div class="row between"><small>${ids.length > 1 ? ids.filter((k) => stat(k)).length + ' trained' : mastery(stat(i))}</small><span class="link">Train ${icon('arrow')}</span></div></button>`
}
function choose(i) {
  let ids = family(i),
    l = lines[i]
  modal(
    l.name,
    `<p>${color(l.side)} · Choose a variation</p>${deep.shortcut(i)}${ids.map((j) => `<button class="row between rule" onclick="options(${j})"><div><h3>${esc(lines[j].variation)}</h3><small>${positions(lines[j]).length} moves · ${mastery(stat(j))}</small></div>${best(j)}</button>`).join('')}
 ${ids.length > 1 ? `<button class="btn primary" onclick="explore(family(${i}),lines[${i}].side,false)">Shuffle variations ${icon('arrow')}</button><small>Play from memory. The opponent chooses a line and its name stays hidden until the end.</small>` : ''}`,
  )
}
function options(i) {
  let l = lines[i],
    n = positions(l).length
  modal(
    l.variation,
    `<p>${esc(l.name)} · ${color(l.side)}</p><label class="row between">Length<select id="depth"><option value="0">Full line · ${n} moves</option>${Array.from({ length: n - 1 }, (_, k) => '<option value="' + (k + 1) + '">First ' + (k + 1) + '</option>').join('')}</select></label>
 ${modes.map((m) => `<button class="btn ${m === 'Practice' ? 'primary' : ''}" onclick="start(${i},'${m}',false,null,Number($('#depth').value))">${m}</button>`).join('')}
 ${deep.shortcut(i)}
 ${openingButton(i)}
 <small>Learn shows the moves. Practice adds help after mistakes. Test gives no automatic hints. Only full Practice and Test runs update personal bests.</small>`,
  )
}
function openings() {
  let ids = lines
    .map((_, i) => i)
    .filter((i) => i >= built || family(i)[0] === i)
    .filter(
      (i) =>
        filter === 'All' ||
        filter === color(lines[i].side) ||
        (filter === 'Imported' && i >= built) ||
        (filter === 'Untrained' && family(i).some((j) => !stat(j))),
    )
  return `<div class="row between wrap"><div><h1>Opening library</h1><p>Choose a line to learn or practice.</p></div><button class="btn" onclick="importer()">+ Import PGN</button></div>
  ${courseCards()}
 <button class="deepEntry" onclick="deep.menu()"><span><b>Opening Deep Dive</b><small>Compare mistakes and practice the response</small></span>${icon('arrow')}</button>
 <div class="filters">${['All', 'White', 'Black', 'Untrained', 'Imported'].map((f) => `<button class="${filter === f ? 'on' : ''}" onclick="filter='${f}';render()">${f}</button>`).join('')}</div>
 <div class="grid">${ids.map((i) => tile(i, true)).join('') || '<p>No openings in this view.</p>'}</div>`
}
function due() {
  return lines
    .map((l, i) => i)
    .filter((i) => stat(i)?.due <= day())
    .sort((a, b) => stat(a).due - stat(b).due)
}
function home() {
  let i = s ? s.id : 0,
    l = lines[i],
    next = [
      ...new Set([
        ...due(),
        ...lines.map((_, k) => k).sort((a, b) => (stat(a)?.last ?? 101) - (stat(b)?.last ?? 101)),
      ]),
    ]
      .filter((k) => k !== i)
      .slice(0, 3)
  return `<div class="eyebrow">Your training</div><h1 style="margin-top:6px">${s ? 'Welcome back' : 'Welcome'}, ${esc(user().name)}.</h1>
 <div class="row between wrap"><button class="link" onclick="studio()">Training studio · Daily challenge, traps & more ${icon('arrow')}</button>${familyLink()}</div>
 <div class="hero"><div class="stack"><div class="eyebrow">${s ? (s.done ? 'Last session' : 'Continue training') : 'First lesson'}</div><div><h1>${esc(l.name)}</h1><p>${s?.shuffle && !s.done ? 'Mystery variation' : esc(l.variation)} · ${color(l.side)}</p></div><button class="btn primary" onclick="resume()">${s ? (s.done ? 'Train again' : 'Continue') : 'Start learning'} ${icon('arrow')}</button></div>${mini(s?.shuffle ? family(i)[0] : i)}</div>
  ${GameReview.entry()}
  ${courseCards()}
 <div class="row between wrap"><h2>${due().length ? due().length + ' due for review' : 'Practice next'}</h2><button class="link" onclick="go('Openings')">View all ${icon('arrow')}</button></div>
 ${due().length ? '<button class="btn" onclick="start(due()[0])">Review next due line</button>' : ''}
 <div class="grid">${next.map((i) => tile(i)).join('')}</div>`
}
function weaknesses() {
  let a = []
  for (let [id, t] of Object.entries(user().stats))
    for (let [p, [n, d]] of Object.entries(t.boxes)) if (n < d) a.push({ id: +id, p: +p, n, d })
  return a.sort((a, b) => a.n / a.d - b.n / b.d)
}
function progressPage() {
  let t = Object.values(user().stats),
    weak = weaknesses()
  return `<div class="row between wrap"><h1>Your progress</h1>${familyLink()}</div>${awards()}${puzzleSummary()}<p>${esc(user().name)} · Full practice and test runs</p>
 <div class="grid stats">${[
   ['Lines tried', t.length + ' / ' + lines.length],
   ['Perfect lines', t.filter((x) => x.best === 100).length],
   ['Attempts', t.reduce((n, x) => n + x.tries, 0)],
 ]
   .map(([k, n]) => `<div class="card"><small>${k}</small><div class="big green">${n}</div></div>`)
   .join('')}</div>${accuracyPanel()}
 ${
   weak.length
     ? `<div class="card"><h2>Practice weaknesses</h2>${weak
         .slice(0, 6)
         .map(
           ({ id, p, n, d }) =>
             `<button class="row between rule" onclick="start(${id},'Practice',false,[${p}])"><span>${esc(lines[id].name)} · ${esc(lines[id].variation)} · Move ${Math.floor(p / 2) + 1}</span><span class="gold">${pct(n, d)}%</span></button>`,
         )
         .join('')}</div><br>`
     : ''
 }
 <div class="card"><div class="row between"><h2>Personal bests</h2><button class="link" onclick="levels()">How mastery works</button></div>
 ${!t.length ? '<p>Complete a full Practice or Test line to see your score here.</p>' : ''}
 ${lines
   .map((l, i) => {
     let x = stat(i)
     return !x
       ? ''
       : `<button class="row between rule" onclick="options(${i})"><div><b>${esc(l.name)} · ${esc(l.variation)}</b><p>${mastery(x)} · Last ${x.last}% · Streak ${x.streak} · ${x.due <= day() ? 'Review due' : 'Review in ' + (x.due - day()) + 'd'}</p></div>${best(i)}</button>`
   })
   .join('')}</div>`
}
function levels() {
  modal(
    'Mastery',
    `<p>Your latest score sets the level. Below 70% is Beginner, 70–89% is Learning, and 90–99% is Proficient.</p><p>100% earns Perfect. Three consecutive perfect runs earn Mastered. Keep the streak on three additional training dates to earn Retained.</p><p>A miss resets your streak, but your best score stays. Perfect runs schedule reviews after 1, 3, 7, 14 and 30 days. Other scores are due immediately.</p>`,
  )
}
function preference(k, v) {
  data[k] = v
  save()
  render()
}
function settings() {
  modal(
    'Training settings',
    `
 <label class="row between">Profile<select onchange="switchUser(+this.value)">${data.users.map((u, i) => `<option value="${i}" ${data.active === i ? 'selected' : ''}>${esc(u.name)}</option>`).join('')}</select></label>
 <div class="actions"><button class="btn" onclick="profileForm(true)">Rename</button><button class="btn" onclick="profileForm(false)">Add profile</button></div>
 ${[
   ['theme', 'Board colors', ['Sage', 'Slate', 'Walnut'], [0, 1, 2]],
   ['speed', 'Opponent delay', ['Instant', 'Quick', 'Normal', 'Slow'], [0, 250, 550, 1200]],
 ]
   .map(
     ([k, t, labels, values]) =>
       `<label class="row between">${t}<select onchange="preference('${k}',+this.value)">${labels.map((a, j) => `<option value="${values[j]}" ${data[k] === values[j] ? 'selected' : ''}>${a}</option>`).join('')}</select></label>`,
   )
   .join('')}
 ${[
   ['coords', 'Board coordinates'],
   ['history', 'Move history'],
   ['sound', 'Move sounds'],
   ['sudden', 'Sudden death for new tests'],
 ]
   .map(
     ([k, t]) =>
       `<label class="row between">${t}<input type="checkbox" ${data[k] ? 'checked' : ''} onchange="preference('${k}',this.checked)"></label>`,
   )
   .join('')}
 ${FamilySync.button()}
 ${browserSettings()}<div class="actions"><button class="btn" onclick="backup()">Export backup</button><button class="btn" onclick="restoreForm()">Restore</button></div>
 <button class="link" onclick="credits()">Opening Coach 5.6 · Credits</button>
 <button class="btn primary" onclick="closeModal()">Done</button>`,
  )
}
function profileForm(rename) {
  modal(
    rename ? 'Rename profile' : 'New profile',
    `<input id="person" placeholder="Player name" maxlength="20" value="${rename ? esc(user().name) : ''}"><p id="msg"></p><button class="btn primary" onclick="addProfile(${rename})">Save</button>`,
  )
}
function addProfile(rename) {
  let name = $('#person').value.trim()
  if (!name || data.users.some((u, i) => u.name === name && (!rename || i !== data.active))) {
    $('#msg').textContent = 'Enter a unique name.'
    return
  }
  if (rename) {
    user().name = name
    FamilySync.record({ kind: 'rename', name })
  } else {
    const u = fresh(name)
    data.users.push(u)
    FamilySync.addUser(u)
  }
  switchUser(rename ? data.active : data.users.length - 1)
}
function switchUser(i) {
  data.active = i
  save()
  restore()
  go('Home')
}
function importer() {
  modal(
    'Import PGN',
    `<p>Choose a file or paste one game from the standard starting position. Each import uses the main line, up to 200 half-moves.</p>
 <input type="file" id="pgnfile" onchange="readText(this,false)"><textarea rows="4" id="notation" placeholder="1. e4 e5 2. Nf3 Nc6 3. Bc4"></textarea>
 <input id="title" maxlength="60" placeholder="Line name (optional)">
 <label class="row between">Play as<select id="side"><option value="w">White</option><option value="b">Black</option></select></label>
 <p id="msg" class="red"></p><button class="btn primary" onclick="importLine()">Add to library</button>`,
  )
}
function readText(input, backupFile) {
  let f = input.files[0]
  if (!f) return
  if (f.size > (backupFile ? 6000000 : 150000)) {
    $('#msg').textContent = 'File too large.'
    return
  }
  let r = new FileReader()
  r.onload = () => {
    if (!$('#msg')) return
    if (backupFile) checkBackup(r.result)
    else if ($('#notation')) $('#notation').value = r.result
  }
  r.onerror = () => {
    $('#msg').textContent = 'Could not read this file.'
  }
  r.readAsText(f)
}
function importLine() {
  try {
    let g = new Chess(),
      side = $('#side').value,
      txt = $('#notation').value.trim()
    if (txt.length > 150000 || /\[FEN\s/i.test(txt)) throw Error()
    g.loadPgn(txt)
    let moves = g.history(),
      name = (
        $('#title').value.trim() ||
        g.getHeaders().Opening ||
        'Custom line ' + (data.custom.length + 1)
      ).slice(0, 60)
    if (moves.length < 1 + Number(side === 'b') || moves.length > 200) throw Error()
    let l = { name, variation: 'Imported PGN', moves, side }
    compile(l)
    data.custom.push(l)
    FamilySync.addLine(l)
    lines.push(l)
    save()
    filter = 'Imported'
    go('Openings')
    options(lines.length - 1)
  } catch (e) {
    $('#msg').textContent = 'Check the PGN for an illegal move, a custom start, or an invalid length.'
  }
}
function backup() {
  let json = FamilySync.backup()
  if (window.Device) {
    Device.backup(json)
    return
  }
  let a = document.createElement('a')
  a.download = 'OpeningCoach.json'
  a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }))
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 60000)
}
function restoreForm() {
  if (FamilySync.connected())
    return modal(
      'Restore backup',
      '<p>Export a backup and disconnect Family Sync before restoring. Restore only changes this device.</p>' +
        FamilySync.button(),
    )
  modal(
    'Restore backup',
    '<p>Choose an Opening Coach JSON export. Restoring replaces all profiles and imported lines on this device.</p><input type="file" onchange="readText(this,true)"><p id="msg" class="red"></p>',
  )
}
function validateData(d) {
  migrate(d)

  const check = (x) => {
      if (!x) throw Error()
    },
    nat = (x) => Number.isSafeInteger(x) && x >= 0
  check(
    d.version === 1 &&
      Array.isArray(d.users) &&
      nat(d.active) &&
      d.users[d.active] &&
      Array.isArray(d.custom) &&
      [0, 1, 2].includes(d.theme) &&
      [0, 250, 550, 1200].includes(d.speed),
  )
  for (let l of d.custom) {
    check(
      typeof l.name === 'string' &&
        typeof l.variation === 'string' &&
        ['w', 'b'].includes(l.side) &&
        Array.isArray(l.moves) &&
        l.moves.length <= 200 &&
        !('seq' in l),
    )
    check(l.moves.every((m) => typeof m === 'string' && /^[a-zA-Z0-9=+#-]+$/.test(m)))
    check(positions(l).length)
  }
  let all = lines.slice(0, built).concat(d.custom)
  for (let u of d.users) {
    deep.validate(u, check, nat)
    validateStudio(u, check, all, nat)
    validatePuzzleStats(u, check, nat)
    check(
      typeof u.name === 'string' &&
        u.name.length &&
        u.stats &&
        Object.getPrototypeOf(u.stats) === Object.prototype,
    )
    for (let [id, t] of Object.entries(u.stats)) {
      check(
        nat(+id) &&
          String(+id) === id &&
          all[id] &&
          [t.best, t.last, t.tries, t.streak, t.due, t.level].every(nat) &&
          t.level <= 5 &&
          Array.isArray(t.days),
      )
      for (let [p, v] of Object.entries(t.boxes))
        check(positions(all[id]).includes(+p) && v.length === 2 && nat(v[0]) && nat(v[1]) && v[1] >= v[0])
    }
    let a = u.session
    if (a) {
      check(
        nat(a.id) &&
          all[a.id] &&
          modes.includes(a.mode) &&
          [a.ply, a.errors, a.hints, a.miss, a.hint, a.depth].every(nat) &&
          a.ply <= all[a.id].moves.length,
      )
      check(
        Array.isArray(a.targets) &&
          a.targets.length &&
          a.targets.every((p) => positions(all[a.id]).includes(p)) &&
          Array.isArray(a.marks) &&
          a.marks.length <= a.targets.length,
      )
      check(a.done || a.ply < all[a.id].moves.length)
    }
  }
  return d
}
function checkBackup(text) {
  try {
    const d = validateData(JSON.parse(text))
    delete d._family
    modal(
      'Replace local progress?',
      `<p>This backup contains ${d.users.length} profiles and ${d.custom.length} imported lines. Existing data will be replaced.</p><button id="confirm" class="btn primary">Restore backup</button><button class="btn" onclick="closeModal()">Cancel</button>`,
    )
    $('#confirm').onclick = () => {
      try {
        if (FamilySync.connected()) return FamilySync.open()
        localStorage.setItem(key, JSON.stringify(d))
        location.reload()
      } catch (e) {
        modal('Restore failed', 'Storage is full.')
      }
    }
  } catch (e) {
    $('#msg').textContent = 'This file is not a compatible Opening Coach backup.'
  }
}
function credits() {
  modal(
    'Credits',
    '<p>Original board graphics and training interface. Chess rules and notation by chess.js 1.4.0.</p><small id="license" style="white-space:pre-wrap"></small>',
  )
  let r = new XMLHttpRequest()
  r.onload = () => {
    if ($('#license')) $('#license').textContent = r.responseText
  }
  if (!window.Device)
    $('#license').insertAdjacentHTML(
      'beforebegin',
      '<a class="link" download href="Stockfish-js-11-source.tar.gz">Stockfish source code</a>',
    )
  r.open('GET', 'NOTICE.txt')
  r.send()
}
function initApp() {
  $('#logo').innerHTML = sprite({ type: 'n', color: 'b' })
  populate()
  restore()
  render()
}

function applyLine(u, e) {
  let t = u.stats[e.line] || { best: 0, tries: 0, streak: 0, days: [], boxes: {}, level: 0 }
  t.tries++
  t.last = e.score
  t.best = Math.max(t.best, t.last)
  t.streak = t.last === 100 ? t.streak + 1 : 0
  if (!t.streak) t.days = []
  if (t.streak > 3 && !t.days.includes(e.day) && t.days.length < 3) t.days.push(e.day)
  t.level = t.last === 100 ? Math.min(5, t.level + 1) : 0
  t.due = e.day + [0, 1, 3, 7, 14, 30][t.level]
  e.marks.forEach((ok, k) => {
    let pos = e.targets[k],
      b = t.boxes[pos] || [0, 0]
    b[0] += Number(ok)
    b[1]++
    t.boxes[pos] = b
  })
  u.stats[e.line] = t
}
