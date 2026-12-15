'use strict'
// All move indexes point to the trainee's turn. Black games include White's first move.
function openingCourse(name,title,side,chapters,lines,replies) {
  const id=name.toLowerCase()
  const resumeKey=id+'Resume'
  const offset=Number(side==='b')
  const ply=k=>2*k+offset
  const us=color(side), them=color(other(side))
  const call=name+'.'
  const stat = (r) => user().dives?.[id + '-' + r.id] || {}
  const action = (label, code, primary = false) => btn(label, call + code, primary)
  const link = (label, code) => '<button class="link" onclick="' + call + '' + code + '">' + label + '</button>'
  function bookmark() {
    const b = user()[resumeKey]
    const i = lines.findIndex((r) => r.id === b?.id)
    if (
      i < 0 ||
      !Array.isArray(b.marks) ||
      b.marks.length >= lines[i].tips.length ||
      !b.marks.every((x) => typeof x === 'boolean')
    )
      return null
    return { i, marks: b.marks.slice(), practice: b.practice === true, miss: b.miss === true }
  }
  function nextIndex() {
    return Math.max(
      0,
      lines.findIndex((r) => !stat(r).learned),
    )
  }
  function entry() {
    const b = bookmark(),
      n = lines.filter((r) => stat(r).learned).length
    return (
      '<button class="itEntry" data-course="' + id + '"  onclick="' + call + 'resume()"><span><b>' + title + ' · ' +
      (b || n ? 'Continue' : 'Start here') +
      '</b><small>' +
      (b
        ? 'Lesson ' + (b.i + 1) + ' · ' + (b.practice ? 'Practice' : lines[b.i].title)
        : n
          ? n + ' of ' + lines.length + ' lessons studied'
          : 'Play as '+us+' · '+lines.length+' guided games') +
      '</small></span>' +
      icon('arrow') +
      '</button>'
    )
  }
  function remember() {
    const { r, marks, practice, miss } = lab
    user()[resumeKey] = { id: r.id, marks: marks.slice(), practice, miss }
    save()
  }
  function resume() {
    const b = bookmark()
    if (b) start(b.i, b.practice, b.marks.length, '', b)
    else if (lines.every((r) => stat(r).learned)) menu()
    else start(nextIndex())
  }
  function start(i, practice = false, k = 0, contrast = '', saved = null) {
    const r = lines[i]
    openLab('course', title, r.moves.slice(0, ply(k)), side, {
      course: api,
      r,
      i,
      k,
      practice,
      contrast,
      marks: saved?.marks || Array(k).fill(true),
      miss: !!saved?.miss,
    })
    remember()
  }
  function menu() {
    const i = bookmark()?.i ?? nextIndex()
    openLab('course', title, [], side, { course: api, busy: true, chapter: lines[i].ch })
  }
  function surprise(review = false) {
    let pool = lines.filter((r) => (review ? stat(r).last < 100 : stat(r).learned))
    if (!pool.length) pool = lines
    if (pool.length > 1) pool = pool.filter((r) => r !== lab?.r)
    start(lines.indexOf(random(pool)), true)
  }
  function overview() {
    const learned = lines.filter((r) => stat(r).learned).length
    const review = lines.filter((r) => stat(r).last < 100).length
    const resumeButton =
      bookmark() || learned < lines.length
        ? action(bookmark() ? 'Resume lesson' : 'Play next lesson', 'resume()', true)
        : ''
    return `<section class="itMenu stack"><div class="row between"><span class="eyebrow">${esc(user().name)} · ${us}</span>${btn('Studio', 'studio()')}</div>
 <h1>${title}</h1><p>${learned} of ${lines.length} studied · ${lines.filter((r) => stat(r).best === 100).length} perfect</p>
 <p>Follow the arrows. ${them} replies automatically. Each new branch takes you back to the move that changed the plan.</p>
 ${resumeButton}${action(learned ? 'Surprise game · studied lines' : 'Surprise game · all lines', 'surprise()')}${review ? action('Review a missed line · ' + review, 'surprise(true)') : ''}
 ${chapters
   .map((name, c) => {
     let set = lines.filter((r) => r.ch === c)
     return `<details class="card" ${c === lab.chapter ? 'open' : ''}><summary>${c + 1}. ${name} <small>${set.filter((r) => stat(r).learned).length}/${set.length}</small></summary>
 ${set
   .map((r) => {
     const i = lines.indexOf(r),
       v = stat(r)
     return `<article><b>${i + 1}. ${r.title}</b><p>${offset ? (r.focus+1)+'. ' : r.focus+'…'}${r.moves[ply(r.focus)-1]} · ${r.tips.length} moves · ${v.tries ? 'Best ' + v.best + '%' : v.learned ? 'Studied' : 'New'}</p><div class="actions">${action('Walk through', 'start(' + i + ')', !v.learned)}${action('Practice', 'start(' + i + ',true)')}</div></article>`
   })
   .join('')}</details>`
   })
   .join('')}
 <small>Practice scores the first attempt on every ${us} move. Hints cost that move. Other good moves may exist. Reply counts come from Lichess rated games, Jan–Apr 2013. Example continuations use Stockfish 15.1 at depth 13.</small></section>`
  }
  function next() {
    const { i, r } = lab
    if (!lines[i + 1]) return menu()
    const p = lines[i + 1].moves
    let j = 0
    while (j < p.length && r.moves[j] === p[j]) j++
    const opponentChanged = j % 2 !== offset
    const k = Math.floor((j + 1 - offset) / 2)
    const contrast = opponentChanged
      ? 'This time ' + them + ' plays ' + p[j] + ' instead of ' + r.moves[j] + '.'
      : 'Same position, different plan for ' + us + '.'
    start(i + 1, false, k, contrast)
  }
  function back() {
    const { i, k } = lab
    start(i, false, Math.max(0, k - 1))
  }
  function guideMove() {
    const a = lab
    if (!a.r || a.done || a.busy || (a.practice && !a.hint)) return null
    return a.g.moves({ verbose: true }).find((m) => m.san === a.r.moves[ply(a.k)])
  }
  function hint() {
    lab.example = null
    lab.hint = true
    lab.miss = true
    lab.msg = ''
    remember()
    paint()
  }
  function wrong(msg, q, example = null) {
    lab.example = example
    lab.miss = true
    lab.msg = msg
    flash = q
    chosen = ''
    sound(180)
    remember()
    paint()
  }
  function move(san) {
    const a = lab,
      { r, k, practice } = a
    if (!r || a.busy || a.done) return
    const p = r.moves,
      j = ply(k)
    if (san !== p[j]) {
      const lookup = (m) => replies[p.slice(0, j).concat(m).join(' ')]
      const alt = lookup(san),
        target = lookup(p[j])
      let msg = san + ' is legal. '
      if (alt && target) {
        msg += alt[0] >= target[0] - 35 ? 'Another option. ' : them + ' can respond. '
        msg += 'Example line · ' + alt[1].join(' ') + '. '
      }
      return wrong(
        msg + 'Try the lesson move.',
        a.g.moves({ verbose: true }).find((m) => m.san === san)?.to,
        alt?.[1]?.length ? [san, ...alt[1]] : null,
      )
    }
    a.example = null
    recordMove(san)
    a.marks.push(!a.miss)
    a.miss = a.hint = false
    a.contrast = ''
    a.busy = true
    function reply() {
      if (lab !== a) return
      if (p[j + 1]) recordMove(p[j + 1])
      a.busy = false
      a.k++
      if (a.k === r.tips.length) {
        a.done = true
        a.score = Math.round((100 * a.marks.filter(Boolean).length) / a.k)
        delete user()[resumeKey]
        deep.log({ id: id + '-' + r.id }, !practice, practice ? a.score : 0)
      } else remember()
      paint()
    }
    if (data.speed && p[j + 1]) {
      paint()
      delay = setTimeout(reply, data.speed)
    } else reply()
  }
  function demonstrate() {
    move(lab.r.moves[ply(lab.k)])
  }
  function finish() {
    const { r, i, practice, score, g, marks } = lab
    const nextLine = lines[i + 1]
    return `<h2>${practice ? score + '% · ' + marks.filter(Boolean).length + ' / ' + marks.length + ' first try' : g.isCheckmate() ? 'Checkmate!' : 'Lesson complete'}</h2>
 <b>${r.title}</b><p>${r.plan}</p>
 ${practice ? action(score === 100 ? 'Another surprise game' : 'Retry this game', score === 100 ? 'surprise()' : 'start(' + i + ',true)', true) : action(nextLine ? 'Next · ' + nextLine.title : 'See course results', 'next()', true)}
 ${practice ? action('Walk through this game', 'start(' + i + ')') : action('Practice this game', 'start(' + i + ',true)')}
 ${g.isGameOver() ? '' : btn('Play on against Stockfish', "playEngine(lab.g.history(), lab.side, 1)")}`
  }
  function turn() {
    const { r, k, practice, contrast, msg, miss, busy } = lab
    if (busy) return '<p>'+them+' is replying…</p>'
    const m = guideMove(),
      focus = k === r.focus
    const choice =
      name === 'Italian' && k === 3 && r.moves[5] === 'Bc5'
        ? r.moves[6] === 'd3'
          ? 'Use the slow Italian plan.'
          : 'Prepare the open center with a supporting pawn.'
        : ''
    const instruction = m
      ? (m.san.startsWith('O-O')
          ? 'Castle ' + (m.san === 'O-O' ? 'kingside' : 'queenside')
          : names[m.piece][0].toUpperCase() + names[m.piece].slice(1)) +
        ' ' +
        m.from +
        ' → ' +
        m.to
      : 'Your move'
    return `${contrast ? '<strong class="gold">' + contrast + '</strong>' : ''}
 ${!practice && focus ? '<b>' + r.question + '</b>' : ''}
 <h2>${instruction}</h2>
 ${msg ? '<p class="gold">' + esc(msg) + '</p>' : ''}
 ${lab.example ? link('See my move on the board', 'preview(1)') : ''}
 <p>${m ? r.tips[k] : choice || 'Play the line you studied. Only first tries count.'}</p>
 ${practice && miss && !m && !msg ? '<small>Retry · this move has already been attempted.</small>' : ''}
 <div class="actions">${practice && !m ? action('Show hint', 'hint()') : (!practice && k ? action('Back', 'back()') : '') + action('Play ' + m.san, 'demonstrate()', true)}</div>
 ${practice && !m ? '<small>Hints cost one move.</small>' : ''}
 ${focus && r.sample[1] >= 20 && !practice ? '<small>' + them + ' played this in ' + r.sample[0] + ' of ' + r.sample[1] + ' matching games · Lichess, early 2013</small>' : ''}`
  }
  // Replay on a separate board so reviewing a candidate never changes a score or bookmark.
  function preview(n) {
    const a = lab
    if (!a.example) return
    flash = chosen = ''
    if (!n) {
      a.preview = null
      a.busy = false
      a.last = a.originalLast
    } else {
      if (!a.preview) a.originalLast = a.last
      a.busy = true
      const board = new Chess(a.g.fen())
      for (const san of a.example.slice(0, n)) a.last = board.move(san)
      a.preview = { board, n }
    }
    paint()
  }
  function reviewUI(a) {
    const { n } = a.preview,
      m = a.last
    const description =
      (m.color === 'b' ? 'Black' : 'White') +
      ' moves the ' +
      names[m.piece] +
      ' from ' +
      m.from +
      ' to ' +
      m.to +
      (m.captured ? ', taking the ' + names[m.captured] : '') +
      '.'
    return `<h2>What if I play ${a.example[0]}?</h2>
    <p>${description} ${m.san.endsWith('#') ? 'Checkmate.' : m.san.endsWith('+') ? 'Check.' : ''}</p>
    <small>Stockfish example · ${n} / ${a.example.length}</small>
    <div class="actions">${n > 1 ? action('Back', 'preview(' + (n - 1) + ')') : ''}${n < a.example.length ? action('Next move', 'preview(' + (n + 1) + ')', true) : ''}</div>
    ${action('Return and retry', 'preview(0)', n === a.example.length)}`
  }
  function screen() {
    const a = lab,
      { r, k, i, practice, done, g } = a
    if (!r) return overview()
    const history = g.history().concat(a.preview ? a.example.slice(0, a.preview.n) : [])
    const prev = history.length
      ? Math.ceil(history.length / 2) + (history.length % 2 ? '. ' : '…') + history[history.length - 1]
      : 'Starting position'
    const log = history.map((san, j) => (j % 2 ? '' : j / 2 + 1 + '. ') + san).join(' ')
    return `<div class="train lab deepgame italian"><div class="boardwrap">
 <div class="player"><i class="dot ${other(side)}"></i>${them} <small>${prev}</small></div>
 <div class="board">${grid(a.preview?.board || g, side)}</div><div class="player"><i class="dot ${side}"></i>You · ${us}<small>${a.preview ? 'Example' : done ? 'Complete' : a.busy ? them+' to play' : 'Move ' + (k + 1) + (practice ? '' : ' / ' + r.tips.length)}</small></div></div>
 <section class="side"><div class="row between"><span class="eyebrow">${name} · ${practice ? 'Practice' : i + 1 + ' / ' + lines.length}</span>${link('All lessons', 'menu()')}</div>
 ${!practice && !done ? '<b>' + r.title + '</b>' : ''}
 ${a.preview ? reviewUI(a) : done ? finish() : turn()}
 ${!a.busy ? '<div class="row between">' + (!practice && k ? link('From move one', 'start(' + i + ')') : '') + (!practice && !done ? link('Practice without arrows', 'start(' + i + ',true)') : '') + '</div>' : ''}
 <details><summary>Moves so far</summary><p>${log || 'Starting position'}</p></details></section></div>`
  }
  const api = {
    name, title, side, lines,
    preview,
    entry,
    resume,
    start,
    menu,
    screen,
    guideMove,
    move,
    wrong,
    back,
    next,
    surprise,
    hint,
    demonstrate,
  }
  return api
}
const Italian = openingCourse('Italian','Italian Game','w',[
    'Open the center',
    'Build up slowly',
    'Early pawn moves and traps',
    'Unusual defenses',
    'Two Knights Defense',
    'Inside the Fried Liver',
  ],italianLines,italianReplies)
const Ponziani = openingCourse('Ponziani','Ponziani Opening','w',[
  'Chase the f6 knight','When Black takes e4','Attack the bishop on c5',
  'Meet the central break','Punish lost time','Handle unusual defenses'
],ponzianiLines,courseReplies)
const French = openingCourse('French','French Defense','b',[
  'Advance · pressure on d4','Advance · when White skips c3','Exchange · break the symmetry',
  'Winawer · the pin on c3','Tarrasch · the knight on d2','When White skips 2.d4'
],frenchLines,courseReplies)
const courses=[Italian,Ponziani,French]
function courseCards(){
  return '<div class="courseCards">'+courses.map(c=>c.entry()).join('')+'</div>'
}
