'use strict'
let lab = null,
  worker = null,
  delay,
  workerURL
const random = (a) => a[Math.floor(Math.random() * a.length)]
const mix = (a) => {
  a = a.slice()
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1))
    ;[a[j], a[i]] = [a[i], a[j]]
  }
  return a
}
const btn = (label, fn, primary = false) =>
  `<button class="btn ${primary ? 'primary' : ''}" onclick="${fn}">${label}</button>`
const header = (a, b) => `<div><h1>${esc(a)}</h1><p>${esc(b)}</p></div>`
function stopStudio() {
  if (lab?.type === 'review') GameReview.stop(lab)
  clearInterval(puzzleClock)
  clearTimeout(delay)
  worker?.terminate()
  worker = null
  lab = null
  chosen = flash = ''
  drag = null
}
function studio() {
  go('Studio')
}
function openLab(type, title, pre = [], side = 'w', props = {}) {
  stopStudio()
  closeModal()
  clearTimeout(timer)
  const g = props.baseFen ? new Chess(props.baseFen) : new Chess()
  let last
  for (let move of pre) last = g.move(move)
  lab = {
    type,
    title,
    g,
    side,
    last,
    busy: false,
    done: false,
    miss: false,
    marks: [],
    msg: '',
    ...props,
  }
  page = 'Studio'
  render()
  scrollTo(0, 0)
}
function awards() {
  let a = user().ach || {}
  let badges = [
    a.xp && 'First steps',
    a.traps >= 5 && 'Trap spotter',
    a.quizzes >= 10 && 'Opening scout',
    a.streak >= 3 && 'Three days',
    a.xp >= 500 && '500 XP',
    a.engineWins && 'Engine win',
  ].filter(Boolean)
  return `<div class="row wrap" style="margin:12px 0"><b class="gold">${Number(a.xp) || 0} XP</b><small>${a.last >= day() - 1 ? Number(a.streak) : 0} day streak</small>${badges.map((b) => '<span class="tag">★ ' + b + '</span>').join('')}</div>`
}
function reward(points, kind) {
  let a = (user().ach ??= {})
  a.xp = (a.xp || 0) + points
  if (kind) a[kind] = (a[kind] || 0) + 1
  FamilySync.record({ kind: 'reward', points, award: kind, daily: lab?.daily ? user().daily : null })
  save()
}
function studioHTML() {
  if (lab?.type === 'review') return GameReview.screen(lab)
  if (lab?.type === 'course') return lab.course.screen()
  if (lab?.type.startsWith('deep')) return deep.screen()
  if (lab?.type === 'puzzle') return puzzleScreen()
  if (!lab) {
    let d = user().daily,
      completed = d?.date === day() ? d.k : 0
    let tools = [
      ['Daily challenge', completed + ' / 17 · Review, learn and recognize positions.', 'dailyStart()'],
      ['Review my games', 'Choose a recent Chess.com game and analyze it on this device.', 'GameReview.open()'],
      ...courses.map(c => [c.title, 'Play as ' + color(c.side) + ' · ' + c.lines.length + ' guided games', c.name + '.resume()']),
      ['Opening Deep Dive', 'Recognize mistakes, compare moves and practice the response.', 'deep.menu()'],
      ['Opening explorer', 'Choose lines, play either side and follow randomized replies.', 'selectLines()'],
      ['Trap library', 'Play the combination or prevent it. Twelve guided positions.', 'trapMenu()'],
      ['Surprise mistakes', 'Spot a tactical opportunity during regular opening practice.', 'surprise()'],
      ['Recognition quiz', 'Identify the opening, the variation or the idea.', 'quizMenu()'],
      ['My repertoire', 'Play both sides to build and train branching lines.', 'books()'],
      [
        'Play Stockfish',
        'Play offline from the starting position or your last training board.',
        'engineMenu(true)',
      ],
    ]
    return (
      header('Training studio', 'Choose a drill or play a game.') +
      awards() +
      `<div class="grid tools">${tools.map(([n, p, fn], i) => `<button class="card" onclick="${fn}"><span class="eyebrow">${String(i+1).padStart(2,'0')} · ${i === 0 ? 'Today' : n === 'Play Stockfish' ? 'Offline game' : 'Practice'}</span><h2>${n}</h2><p>${p}</p></button>`).join('')}</div>`
    )
  }
  let a = lab,
    g = a.g,
    moves = g.history(),
    editing = a.type === 'edit'
  let state = a.done ? 'Complete' : a.busy ? 'Thinking…' : color(g.turn()) + ' to move'
  let log = moves
    .map((m, i) => {
      let v = (i % 2 ? '' : 1 + i / 2 + '. ') + m
      return editing ? `<button onclick="rewind(${i + 1})">${v}</button>` : v
    })
    .join(' ')
  let marks = a.marks.length
    ? `<div class="progress">${a.marks.map((v) => '<i class="' + (v ? 'good' : 'bad') + '"></i>').join('')}</div>`
    : ''
  let controls = editing
    ? editorUI()
    : a.type === 'engine'
      ? engineUI()
      : a.done
        ? finishedUI()
        : a.type === 'quiz'
          ? quizUI()
          : `<div class="actions">${a.busy ? '' : btn('Hint', 'labHint()') + btn('Show move', 'labReveal()')}</div>`
  return `<div class="train lab"><div class="boardwrap"><div class="player"><i class="dot ${other(a.side)}"></i>${color(other(a.side))}<small>${esc(state)}</small></div><div class="board">${grid(g, a.side)}</div><div class="player"><i class="dot ${a.side}"></i>${color(a.side)}<small>${editing ? 'Editing both sides' : a.type === 'quiz' ? 'Recognition' : 'Playing as ' + color(a.side)}</small></div></div>
 <section class="side"><div class="row between"><span class="eyebrow">${a.daily ? 'Daily challenge · ' + Math.min(17, user().daily.k + (a.done ? 0 : 1)) + ' / 17' : 'Training studio'}</span><button class="link" onclick="studio()">All drills</button></div>
 ${header(a.title, a.sub || state)}
 ${marks}
 ${a.msg ? `<div class="card feedback ${a.miss && !a.done ? 'error' : ''}"><p>${esc(a.msg)}</p></div>` : ''}
 ${a.type === 'quiz' && !a.done ? '' : `<div><small>Move history</small><div class="moves">${log || 'Starting position'}</div></div>`}
 ${controls}</section></div>`
}
function paint() {
  render()
  let log = $('.moves')
  if (log) log.scrollTop = log.scrollHeight
}
function labTap(q) {
  let a = lab
  if (!a || a.busy || a.done || a.type === 'quiz') return
  let g = a.g
  if (g.get(q)?.color === g.turn()) {
    chosen = chosen === q ? '' : q
    flash = ''
    redraw()
    return
  }
  if (!chosen) return
  let from = chosen
  chosen = ''
  let options = g.moves({ square: from, verbose: true }).filter((m) => m.to === q)
  if (!options.length) {
    rejectLab('That move is illegal.', q)
    return
  }
  if (options.length > 1) {
    modal(
      'Promote pawn',
      options.map((m) => btn(names[m.promotion], `closeModal();labMove('${m.san}')`)).join(''),
    )
    return
  }
  labMove(options[0].san)
}
function rejectLab(msg, q) {
  if (lab.type === 'course') return lab.course.wrong(msg, q)
  if (lab.type === 'puzzle') return puzzleWrong(q, 'Illegal move')
  lab.msg = msg
  flash = q
  if (!['edit', 'engine'].includes(lab.type)) lab.miss = true
  sound(180)
  paint()
}
function nextMoves() {
  let a = lab,
    k = a.g.history().length
  return [...new Set(a.paths.map((p) => p[k]).filter(Boolean))]
}
function labHint() {
  let m = nextMoves()[0]
  lab.miss = true
  lab.msg = 'One continuation is ' + m + '. This point is forfeited.'
  paint()
}
function labReveal() {
  lab.miss = true
  labMove(nextMoves()[0])
}
function recordMove(m) {
  let a = lab
  a.last = a.g.move(m)
  a.msg = ''
  chosen = flash = ''
  sound(470)
}
function labMove(m) {
  if (lab.type === 'course') return lab.course.move(m)
  if (lab.type === 'deep') return deep.move(m)
  if (lab.type === 'puzzle') return puzzleMove(m)
  let a = lab
  if (a.type === 'edit') {
    recordMove(m)
    return storeBranch()
  }
  if (a.type === 'engine') {
    recordMove(m)
    return engineTurn()
  }
  if (!nextMoves().includes(m)) {
    rejectLab(
      m + ' is legal. Try another move from this selection.',
      a.g.moves({ verbose: true }).find((x) => x.san === m)?.to,
    )
    return
  }
  a.marks.push(!a.miss)
  a.miss = false
  advancePath(m)
}
function advancePath(m) {
  let a = lab,
    k = a.g.history().length
  a.paths = a.paths.filter((p) => p[k] === m)
  recordMove(m)
  a.busy = false
  let options = nextMoves()
  if (!options.length) {
    finishLab()
    return
  }
  if (a.g.turn() !== a.side) {
    a.busy = true
    paint()
    delay = setTimeout(() => {
      if (lab === a) advancePath(random(options))
    }, data.speed)
  } else paint()
}
function pathDrill(title, paths, side, pre = [], props = {}) {
  openLab('path', title, pre, side, { paths, ...props })
  if (lab.g.turn() !== side) advancePath(random(nextMoves()))
}
function finishLab() {
  let a = lab
  if (a.done) return
  a.done = true
  a.busy = false
  let n = a.marks.filter(Boolean).length,
    total = a.marks.length
  let all = n === total
  let matched = a.pool?.find((i) => lines[i].moves.join(' ') === a.g.history().join(' '))
  let trap = a.tactics?.find((t) => t.pre.concat(t.error, t.answer).join(' ') === a.g.history().join(' '))
  let note = trap
    ? trap.name + '. ' + trap.why
    : matched != null
      ? lines[matched].name + ' · ' + lines[matched].variation
      : a.explanation || 'Line complete.'
  a.msg = note
  a.sub = pct(n, total) + '% · ' + n + ' of ' + total + ' on the first try'
  let xp = 5 * n + (all ? 5 : 0)
  if (a.daily) {
    let d = user().daily
    d.k++
    if (all) d.good++
    if (d.k === 17) {
      let ach = (user().ach ??= {})
      ach.streak = ach.last === day() - 1 ? ach.streak + 1 : 1
      ach.last = day()
      xp += 50
      a.title = 'Daily challenge complete'
      a.sub = d.good + ' / 17 perfect drills'
    }
  }
  a.sub += ' · +' + xp + ' XP'
  reward(xp, all ? (trap || a.trap ? 'traps' : a.type === 'quiz' ? 'quizzes' : null) : null)
  paint()
}
function finishedUI() {
  let a = lab
  return (
    (a.daily
      ? user().daily.k === 17
        ? btn('Back to studio', 'studio()', true)
        : btn('Next challenge', 'dailyStart()', true)
      : btn(a.nextLabel || 'Try again', 'lab.again()', true)) +
    (!a.g.isGameOver() ? btn('Play from here · Stockfish', 'engineMenu()') : '')
  )
}
function explore(ids, side, mistakes) {
  if (!ids.length) return
  let paths = ids.map((i) => lines[i].moves)
  let tactics = mistakes
    ? traps.filter(
        (t) =>
          t.pre.length % 2 === (side === 'w' ? 1 : 0) &&
          paths.some((p) => p[0] === t.pre[0] && p[1] === t.pre[1]),
      )
    : []
  paths = paths.concat(tactics.map((t) => t.pre.concat(t.error, t.answer)))
  pathDrill('Opening explorer', paths, side, [], {
    pool: ids,
    tactics,
    sub: 'Play any move in your selected lines.',
    again: () => explore(ids, side, mistakes),
    nextLabel: 'New branch',
  })
}
function selectLines() {
  let saved = user().pool || [0, 1, 20, 22, 24, 26, 32, 36]
  modal(
    'Opening explorer',
    `<p>Pick any lines and train them from either side. Opponent replies vary at each fork.</p>
 <label class="row between">Play as<select id="as"><option value="w">White</option><option value="b">Black</option></select></label>
 <label class="row between">Include tactical branches<input id="tactical" type="checkbox"></label>
 <div class="row between"><button class="link" onclick="pickAll(true)">Select all</button><button class="link" onclick="pickAll(false)">Clear</button></div>
 <div class="picklist">${lines.map((l, i) => `<label class="row"><input type="checkbox" value="${i}" ${saved.includes(i) ? 'checked' : ''}>${esc(l.name + ' · ' + l.variation)}</label>`).join('')}</div><small id="warn"></small>${btn('Explore', 'pickRun()', true)}`,
  )
}
function pickAll(v) {
  document.querySelectorAll('.picklist input').forEach((x) => (x.checked = v))
}
function pickRun() {
  let ids = [...document.querySelectorAll('.picklist input:checked')].map((x) => +x.value),
    side = $('#as').value
  ids = ids.filter((i) => lines[i].moves.length > (side === 'b' ? 1 : 0))
  if (!ids.length) {
    $('#warn').textContent = 'Choose at least one playable line.'
    return
  }
  user().pool = ids
  FamilySync.record({ kind: 'pool', ids })
  save()
  explore(ids, side, $('#tactical').checked)
}
function trapMenu() {
  modal(
    'Trap library',
    `<p>Attack plays the tactical continuation. Defend starts one move earlier so you can avoid the mistake.</p>` +
      traps
        .map(
          (t, i) =>
            `<div class="stack rule"><b>${esc(t.name)}</b><div class="actions">${btn('Attack', 'trapRun(' + i + ',false)') + btn('Defend', 'trapRun(' + i + ',true)')}</div></div>`,
        )
        .join(''),
  )
}
function trapRun(i, defense, daily = false) {
  let t = traps[i],
    pre = defense ? t.pre : t.pre.concat(t.error)
  pathDrill(t.name, [pre.concat(defense ? [t.safe] : t.answer)], pre.length % 2 ? 'b' : 'w', pre, {
    daily,
    trap: true,
    sub: defense ? 'Avoid the trap. Find the featured defense.' : 'Find the tactical continuation.',
    explanation: defense ? t.avoid : t.why,
    again: () => trapRun(i, !defense),
    nextLabel: defense ? 'Play the attack' : 'Practice defending',
  })
}
function surprise() {
  let t = random(traps),
    side = t.pre.length % 2 ? 'w' : 'b'
  let normal = t.pre.concat(t.safe)
  let paths = [normal, t.pre.concat(t.error, t.answer)]
  pathDrill('Surprise practice', paths, side, [], {
    tactics: [t],
    sub: 'Follow the opening. Watch for a change of plan.',
    explanation: 'Your opponent avoided ' + t.name + '. ' + t.avoid,
    again: surprise,
    nextLabel: 'Next position',
  })
}
function quizMenu() {
  modal(
    'Recognition quiz',
    ['Opening name', 'Variation', 'Next move', 'Strategic idea', 'Tactical threat']
      .map((name, k) => btn(name, 'quiz(' + k + ')'))
      .join(''),
  )
}
function quiz(k = 0, id = random(Array.from({ length: 40 }, (_, i) => i)), daily = false) {
  const l = lines[id],
    again = () => quiz(k)
  if (k === 2) {
    let p = random(positions(l).filter((n) => n >= 6))
    return positionTask(id, p, daily, again)
  }
  let pre = l.moves.slice(0, Math.min(l.moves.length, 12)),
    answer,
    choices,
    question,
    why = l.name + ' · ' + l.variation + '. ' + l.tip
  if (k === 4) {
    let t = traps[id % traps.length]
    pre = t.pre.concat(t.error)
    answer = t.why
    question = 'What is the tactical opportunity?'
    why = t.name + '. ' + answer
    choices = traps.map((t) => t.why)
  } else {
    let field = ['name', 'variation', '', 'tip'][k]
    question = [
      'Which opening is this?',
      'Which ' + l.name + ' variation?',
      '',
      'Which idea fits the opening?',
    ][k]
    answer = l[field]
    choices = lines.slice(0, 40).map((x) => x[field])
    if (k === 1) {
      pre = l.moves
      choices = [lines[id ^ 1].variation, ...mix(choices).slice(0, 5)]
    }
  }
  let others = [...new Set(choices)].filter((x) => x !== answer)
  let options = mix([answer, ...(k === 1 ? others : mix(others)).slice(0, k >= 3 ? 2 : 3)])
  openLab('quiz', question, pre, l.side, {
    daily,
    options,
    answer,
    again,
    nextLabel: 'Next question',
    sub: 'Choose one answer.',
    explanation: why,
  })
}
function quizUI() {
  return lab.options.map((v, i) => btn(esc(v), 'answerQuiz(' + i + ')')).join('')
}
function answerQuiz(i) {
  let a = lab,
    ok = a.options[i] === a.answer
  if (!ok) a.explanation = 'Correct answer: ' + a.answer + '. ' + a.explanation
  a.marks.push(ok)
  finishLab()
}
function positionTask(id, p, daily, again) {
  let l = lines[id]
  pathDrill(l.name, [l.moves.slice(0, p + 1)], l.side, l.moves.slice(0, p), {
    sub: l.variation + ' · Find the next move.',
    daily,
    again,
    nextLabel: 'Next position',
    explanation: l.moves[p] + '. ' + (l.tip || l.variation),
  })
}
function dailyStart() {
  let u = user(),
    d = u.daily
  if (!d || d.date !== day()) {
    let ids = mix(Array.from({ length: 40 }, (_, i) => i)),
      weak = weaknesses(),
      reviews = due(),
      freshIds = mix(lines.map((_, k) => k).filter((i) => i < built && !stat(i))),
      ts = mix(traps.map((_, i) => i))
    let tasks = []
    for (let i = 0; i < 5; i++)
      tasks.push(['weak', weak[i]?.id ?? ids[i], weak[i]?.p ?? random(positions(lines[ids[i]]).slice(2))])
    for (let i = 0; i < 3; i++) tasks.push(['review', reviews[i] ?? ids[i + 5]])
    for (let i = 0; i < 2; i++) tasks.push(['new', freshIds[i] ?? ids[i + 8]])
    tasks.push(['trap', ts[0], false], ['trap', ts[1], true])
    for (let i = 0; i < 5; i++) tasks.push(['quiz', i, ids[10 + i]])
    u.daily = d = { date: day(), k: 0, good: 0, tasks }
    FamilySync.record({ kind: 'daily', daily: d })
    save()
  }
  if (d.k === 17) {
    modal(
      'Daily challenge complete',
      `<p>${Number(d.good)} of 17 drills were flawless. Your next set arrives tomorrow.</p>` + awards(),
    )
    return
  }
  let [kind, i, p] = d.tasks[d.k]
  if (kind === 'quiz') return quiz(i, p, true)
  if (kind === 'trap') return trapRun(i, p, true)
  if (kind === 'weak') return positionTask(i, p, true)
  let l = lines[i]
  pathDrill(l.name, [l.moves], l.side, [], {
    daily: true,
    sub: (kind === 'new' ? 'New line · ' : 'Review · ') + l.variation,
    explanation: l.tip || l.variation,
  })
}
function books() {
  let list = (user().books ??= [])
  modal(
    'My repertoire',
    list
      .map(
        (b, i) =>
          `<div class="stack rule"><h3>${esc(b.name)}</h3><small>${b.paths.length} branches · ${color(b.side)}</small><div class="actions">${btn('Edit', 'editBook(' + i + ')') + btn('Train', 'bookRun(' + i + ')', true)}</div></div>`,
      )
      .join('') +
      `<input maxlength="45" placeholder="Repertoire name" id="bookname"><label class="row between">Train as<select id="bookside"><option value="w">White</option><option value="b">Black</option></select></label>` +
      btn('Create repertoire', 'newBook()', true),
  )
}
function newBook() {
  let list = user().books
  list.push({
    name: $('#bookname').value.trim() || 'Repertoire ' + (list.length + 1),
    side: $('#bookside').value,
    paths: [],
  })
  FamilySync.book(list[list.length - 1])
  save()
  editBook(list.length - 1)
}
function editBook(i) {
  let book = user().books[i]
  openLab('edit', book.name, [], book.side, {
    book,
    index: i,
    sub: 'Play both sides. Tap a past move to branch there. Every change saves automatically.',
  })
}
function prefix(a, b) {
  return a.length <= b.length && a.every((m, i) => m === b[i])
}
function storeBranch() {
  let a = lab,
    h = a.g.history(),
    paths = a.book.paths
  if (!paths.some((p) => prefix(h, p))) {
    a.book.paths = paths.filter((p) => !prefix(p, h)).concat([h])
    FamilySync.book(a.book, h)
    save()
  }
  paint()
}
function rewind(k) {
  while (lab.g.history().length > k) lab.g.undo()
  lab.last = lab.g.history({ verbose: true }).pop()
  chosen = flash = ''
  paint()
}
function cutBranch() {
  let a = lab,
    h = a.g.history()
  modal(
    'Remove this branch?',
    `<p>Remove ${esc(h.join(' '))} and all continuations from this repertoire?</p>` +
      btn('Remove', 'confirmCut()') +
      btn('Cancel', 'closeModal()'),
  )
}
function confirmCut() {
  let a = lab,
    h = a.g.history()
  a.book.paths = a.book.paths.filter((p) => !prefix(h, p))
  a.g.undo()
  FamilySync.book(a.book, h, true)
  closeModal()
  if (a.g.history().length) storeBranch()
  rewind(a.g.history().length)
  save()
}
function editorUI() {
  let a = lab,
    h = a.g.history(),
    moves = [
      ...new Set(
        a.book.paths
          .filter((p) => prefix(h, p))
          .map((p) => p[h.length])
          .filter(Boolean),
      ),
    ]
  a.branches = moves
  return (
    `<small>Saved continuations · ${a.book.paths.length} lines</small><div class="tree">${moves.map((m, i) => `<button onclick="labMove(lab.branches[${i}])">${esc(m)}</button>`).join('') || '<small>Play a move to extend this line.</small>'}</div>` +
    (h.length
      ? `<div class="tree"><button onclick="rewind(0)">Start</button><button onclick="rewind(${h.length - 1})">Back</button><button class="cut" onclick="cutBranch()">Remove branch</button></div>`
      : '') +
    `<div class="actions">${btn('Repertoires', 'books()') + btn('Train', 'bookRun(lab.index)', true)}</div>`
  )
}
function bookRun(i) {
  let b = user().books[i],
    paths = b.paths.filter((p) => p.length > (b.side === 'b' ? 1 : 0))
  if (!paths.length)
    return modal(
      'Add moves',
      '<p>Enter at least one move for your training color.</p>' + btn('Edit', 'editBook(' + i + ')'),
    )
  pathDrill(b.name, paths, b.side, [], { again: () => bookRun(i), sub: 'Play your saved repertoire.' })
}
let engineStart, engineFen
function engineMenu(fromHome = false) {
  let g = lab?.g || game,
    side = lab?.side || (s ? own() : 'w')
  engineFen = lab?.baseFen
  engineStart = g.history()
  modal(
    'Play Stockfish',
    `<p>Offline game · Stockfish 11</p><label class="row between">Start<select id="origin">${engineStart.length && !g.isGameOver() ? '<option value="here">Current position</option>' : ''}<option value="new" ${fromHome ? 'selected' : ''}>Initial position</option></select></label>
 <label class="row between">You play<select id="human"><option value="w">White</option><option value="b" ${side === 'b' ? 'selected' : ''}>Black</option></select></label>
 <label class="row between">Strength<select id="skill"><option value="0">Gentle</option><option value="1">Club</option><option value="2">Strong</option><option value="3">Expert</option></select></label>` +
      btn(
        'Start game',
        "playEngine($('#origin').value==='here'?engineStart:[],$('#human').value,+$('#skill').value,$('#origin').value==='here'?engineFen:null)",
        true,
      ),
  )
}
function playEngine(pre, side, skill, baseFen) {
  openLab('engine', 'Stockfish', pre, side, {
    skill,
    baseFen,
    pre,
    sub: 'Offline · ' + ['Gentle', 'Club', 'Strong', 'Expert'][skill],
  })
  engineTurn()
}
function engineUI() {
  let a = lab
  return (
    `<div class="actions">${!a.busy && a.g.history().length > a.pre.length + Number(a.side !== ((a.pre.length % 2 === 1) !== (a.baseFen?.split(' ')[1] === 'b') ? 'b' : 'w')) ? btn('Take back', 'takeBack()') : ''}${btn('New game', 'engineMenu(true)')}</div>` +
    btn('Leave game', 'studio()')
  )
}
function takeBack() {
  let a = lab
  a.g.undo()
  if (a.g.history().length > a.pre.length) a.g.undo()
  a.done = false
  a.msg = ''
  rewind(a.g.history().length)
  engineTurn()
}
function engineTurn() {
  let a = lab,
    g = a.g
  if (g.isGameOver()) {
    a.done = true
    a.busy = false
    let won = g.isCheckmate() && g.turn() !== a.side
    a.msg = g.isCheckmate()
      ? won
        ? 'Checkmate. You win!'
        : 'Checkmate. Stockfish wins.'
      : g.isStalemate()
        ? 'Stalemate.'
        : 'Draw.'
    if (won && !a.awarded) {
      a.awarded = true
      reward(25, 'engineWins')
    }
    paint()
    return
  }
  a.busy = g.turn() !== a.side
  a.msg = a.busy ? 'Stockfish is thinking…' : g.inCheck() ? 'Your king is in check.' : 'Your move.'
  paint()
  if (!a.busy) return
  const fail = () => {
    if (a !== lab || !a.busy) return
    clearTimeout(delay)
    worker?.terminate()
    worker = null
    a.msg = 'The offline engine could not start. Try a new game.'
    a.done = true
    a.busy = false
    paint()
  }
  delay = setTimeout(fail, 20000)
  function launch() {
    if (a !== lab || !a.busy) return
    try {
      if (!worker) {
        worker = new Worker(workerURL)
        worker.onerror = fail
        worker.postMessage('uci')
        worker.postMessage('setoption name Hash value 16')
        worker.postMessage('setoption name Skill Level value ' + [0, 5, 12, 20][a.skill])
        worker.postMessage('isready')
      }
      worker.onmessage = (e) => {
        if (a !== lab || !a.busy) return
        let m = String(e.data).match(/^bestmove ([a-h][1-8])([a-h][1-8])([qrbn])?/)
        if (!m) return
        clearTimeout(delay)
        try {
          a.last = g.move({ from: m[1], to: m[2], promotion: m[3] })
          sound(380)
          engineTurn()
        } catch (err) {
          fail()
        }
      }
      worker.postMessage(
        (a.baseFen ? 'position fen ' + a.baseFen + ' moves ' : 'position startpos moves ') +
          g
            .history({ verbose: true })
            .map((m) => m.from + m.to + (m.promotion || ''))
            .join(' '),
      )
      worker.postMessage('go ' + ['depth 2', 'depth 5', 'movetime 450', 'movetime 1400'][a.skill])
    } catch (err) {
      fail()
    }
  }
  if (workerURL) launch()
  else {
    let req = new XMLHttpRequest()
    req.open('GET', 'engine.js')
    req.onerror = fail
    req.onload = () => {
      if (!req.responseText) return fail()
      workerURL = URL.createObjectURL(new Blob([req.responseText], { type: 'application/javascript' }))
      launch()
    }
    req.send()
  }
}

function accuracyPanel() {
  const entries = Object.entries(user().stats)
  if (!entries.length) return ''
  function group(label, condition) {
    let hit = 0,
      n = 0
    for (let [id, t] of entries)
      for (let [pos, [ok, tries]] of Object.entries(t.boxes)) {
        if (condition(lines[id].side, Math.floor(+pos / 2) + 1)) {
          hit += ok
          n += tries
        }
      }
    if (!n) return ''
    let value = pct(hit, n)
    return `<div class="stack" style="gap:4px"><div class="row between"><small>${label} · ${hit} / ${n}</small><b>${value}%</b></div><div class="track"><div style="width:${value}%"></div></div></div>`
  }
  return `<section class="card stack"><h2>First-try accuracy</h2>${group('White', (c) => c === 'w') + group('Black', (c) => c === 'b') + group('Moves 1–4', (_, m) => m <= 4) + group('Moves 5–8', (_, m) => m > 4 && m <= 8) + group('Move 9 onward', (_, m) => m > 8)}<small>Full opening attempts · ${due().length} lines due for review</small></section><br>`
}
function validateStudio(u, check, all, nat) {
  if (u.ach) check(Object.values(u.ach).every(nat))
  if (u.pool) check(Array.isArray(u.pool) && u.pool.every((i) => nat(i) && all[i]))
  if (u.books) {
    check(Array.isArray(u.books))
    for (let b of u.books) {
      check(typeof b.name === 'string' && ['w', 'b'].includes(b.side) && Array.isArray(b.paths))
      for (let path of b.paths) {
        check(Array.isArray(path))
        let g = new Chess()
        for (let san of path) check(typeof san === 'string' && g.move(san, { strict: true }).san === san)
      }
    }
  }
  if (u.daily) {
    let d = u.daily
    check(
      [d.date, d.k, d.good].every(nat) &&
        d.k <= 17 &&
        d.good <= d.k &&
        Array.isArray(d.tasks) &&
        d.tasks.length === 17,
    )
    for (let [kind, i, p] of d.tasks) {
      check(nat(i))
      if (kind === 'quiz') check(i <= 4 && nat(p) && p < 40)
      else if (kind === 'trap') check(i < traps.length && typeof p === 'boolean')
      else if (kind === 'weak') check(all[i] && positions(all[i]).includes(p))
      else check(['review', 'new'].includes(kind) && all[i])
    }
  }
}
