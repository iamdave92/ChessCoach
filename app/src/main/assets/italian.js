'use strict'
// All move indexes point to the trainee's turn. Black games include White's first move.
function openingCourse(name, title, side, chapters, lines) {
  const id = name.toLowerCase()
  const resumeKey = id + 'Resume'
  const offset = Number(side === 'b')
  const ply = (k) => 2 * k + offset
  const us = color(side),
    them = color(other(side))
  const call = name + '.'
  function position(a = lab) {
    const node = verifiedPositions[a.r.refs[a.k - a.r.start]]
    if (
      !node ||
      node[0] !== a.g.fen().split(' ').slice(0, 4).join(' ') ||
      node[1][1][0] !== a.r.moves[ply(a.k)] ||
      node[1][2] < 20
    )
      throw Error('Course position does not match its analysis')
    return node
  }
  const val = (x) =>
    Math.abs(x) > 90000
      ? (x > 0 ? 'Mate in ' : 'Facing mate in ') + (100000 - Math.abs(x))
      : (x > 0 ? '+' : '') + (x / 100).toFixed(2)
  const stat = (r) => user().dives?.[id + '-' + r.id] || {}
  const action = (label, code, primary = false) => btn(label, call + code, primary)
  const link = (label, code) => '<button class="link" onclick="' + call + code + '">' + label + '</button>'
  function bookmark() {
    const b = user()[resumeKey]
    const i = lines.findIndex((r) => r.id === b?.id)
    if (i >= 0 && b.version === undefined)
      return { i, marks: [], practice: b.practice === true, miss: false, legacy: true }
    if (
      i < 0 ||
      !Array.isArray(b.marks) ||
      ![54,55].includes(b.version) ||
      b.marks.length >= lines[i].refs.length ||
      !b.marks.every((x) => typeof x === 'boolean')
    )
      return null
    if (id === 'french' && b.id === 'early' && b.version === 54 && b.marks.length >= 7)
      return { i, practice: b.practice === true, marks: b.marks.slice(0,7), revised: true, miss: false }
    return {
      i,
      marks: b.marks.slice(),
      practice: b.practice === true,
      miss: b.miss === true,
      candidate: typeof b.candidate === 'string' ? b.candidate : '',
      pending: typeof b.pending === 'string' ? b.pending : '',
    }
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
      '<button class="itEntry" data-course="' +
      id +
      '"  onclick="' +
      call +
      'resume()"><span><b>' +
      title +
      ' · ' +
      (b || n ? 'Continue' : 'Start here') +
      '</b><small>' +
      (b
        ? 'Lesson ' + (b.i + 1) + ' · ' + (b.practice ? 'Practice' : lines[b.i].title)
        : n
          ? n + ' of ' + lines.length + ' lessons studied'
          : 'Play as ' + us + ' · ' + lines.length + ' guided games') +
      '</small></span>' +
      icon('arrow') +
      '</button>'
    )
  }
  function remember() {
    const { r, marks, practice, miss } = lab
    user()[resumeKey] = {
      version: 55,
      id: r.id,
      marks: marks.slice(),
      practice,
      miss,
      pending: lab.liveScore != null ? '' : lab.pending || '',
      candidate: lab.candidate || (lab.liveScore != null ? lab.pending : '') || '',
    }
    save()
  }
  function resume() {
    const b = bookmark()
    if (b)
      start(
        b.i,
        b.practice,
        lines[b.i].start + b.marks.length,
        b.revised ? 'This continuation changed. Resume at move 9.' : b.legacy ? 'This lesson changed. Restarting at the first reviewed position.' : '',
        b,
      )
    else if (lines.every((r) => stat(r).learned)) menu()
    else start(nextIndex(), false, 0, '', null, true)
  }
  function start(i, practice = false, k = 0, contrast = '', saved = null, showSetup = false) {
    const r = lines[i]
    k = Math.max(r.start, k)
    const setup = showSetup && !practice && data.speed && k === r.start
    openLab('course', title, setup ? [] : r.moves.slice(0, ply(k)), side, {
      setup: !!setup,
      busy: !!setup,
      course: api,
      r,
      i,
      k,
      practice,
      contrast,
      marks: saved?.marks || Array(k - r.start).fill(true),
      miss: !!saved?.miss,
    })
    if (saved?.candidate && lab.g.moves().includes(saved.candidate)) move(saved.candidate)
    else if (saved?.pending && position()[3].includes(saved.pending)) accept(saved.pending)
    remember()
    if (setup) delay = setTimeout(setupStep, 300)
  }
  function setupStep(skip = false) {
    const a = lab
    if (!a?.setup || a.course !== api) return
    clearTimeout(delay)
    let j = a.g.history().length
    do {
      a.last = a.g.move(a.r.moves[j++])
    } while (skip && j < ply(a.k))
    a.busy = a.setup = j < ply(a.k)
    if (!a.setup) position()
    paint()
    if (a.setup) delay = setTimeout(setupStep, Math.min(620, data.speed))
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
 <p>Watch the opening or skip to your first decision. Only the reviewed moves count. ${them} replies automatically.</p>
 ${resumeButton}${action(learned ? 'Surprise game · studied lines' : 'Surprise game · all lines', 'surprise()')}${review ? action('Review a missed line · ' + review, 'surprise(true)') : ''}
 ${id === 'ponziani' ? '<details class="card"><summary>Six positions revisited</summary><p>Compare the earlier line with a depth 24 search from the same board.</p>' + reviewedCases.map(([num, j, _, old, result], i) => action('Lesson ' + num + ' · ' + j + '. ' + old + ' → ' + result[1][0], 'review(' + i + ')')).join('') + '</details>' : ''}
 <details class="card"><summary>How your moves are scored</summary><p>Stockfish 15.1 checked each recommendation at depth 20–24. Plus favors ${us}. A verified alternative within 0.20 pawns of the reference also earns full credit. A forced mate must be at least as fast. Other moves can be checked locally with Stockfish 11. The two engines can disagree. You get one try per decision. Setup moves illustrate the opening and are unscored.</p><p>Reply counts use 1,441,962 rated Lichess games sampled across seven months in 2024–26. Filter by the opponent’s Lichess rating. The sample measures frequency, not quality.</p></details>
 ${chapters
   .map((name, c) => {
     let set = lines.filter((r) => r.ch === c)
     return `<details class="card" ${c === lab.chapter ? 'open' : ''}><summary>${c + 1}. ${name} <small>${set.filter((r) => stat(r).learned).length}/${set.length}</small></summary>
 ${set
   .map((r) => {
     const i = lines.indexOf(r),
       v = stat(r)
     return `<article><b>${i + 1}. ${r.title}</b><p>${offset ? r.focus + 1 + '. ' : r.focus + '…'}${r.moves[ply(r.focus) - 1]} · ${r.refs.length} decisions · ${v.tries ? 'Best ' + v.best + '%' : v.learned ? 'Studied' : 'New'}</p><div class="actions">${action('Walk through', 'start(' + i + ',false,0,null,null,true)', !v.learned)}${action('Practice', 'start(' + i + ',true)')}</div></article>`
   })
   .join('')}</details>`
   })
   .join('')}
 <small>Completed scores from earlier versions are preserved. Engine estimates can change with deeper analysis.</small></section>`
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
    const to = lines[i + 1]
    start(
      i + 1,
      false,
      k,
      k < to.start ? 'The setup has changed. Look at the last move before deciding.' : contrast,
    )
  }
  function back() {
    const { i, k } = lab
    start(i, false, Math.max(0, k - 1))
  }
  function guideMove() {
    const a = lab
    if (!a.r || a.done || a.busy || a.pending || (a.practice && !a.hint)) return null
    position(a)
    return a.g.moves({ verbose: true }).find((m) => m.san === a.r.moves[ply(a.k)])
  }
  function hint() {
    lab.example = null
    lab.candidate = null
    lab.hint = true
    lab.miss = true
    lab.msg = ''
    remember()
    paint()
  }
  function wrong(msg, q, example = null) {
    lab.candidate = null
    lab.example = example
    lab.miss = true
    lab.msg = msg
    flash = q
    chosen = ''
    sound(180)
    remember()
    paint()
  }
  // Only a completed search can award a point. Compare both moves on the same engine.
  function cancelCheck() {
    const a = lab
    clearTimeout(delay)
    worker?.terminate()
    worker = null
    a.checking = null
    a.busy = false
    a.msg = 'No verdict. Check again for credit. Switching moves counts as a retry.'
    paint()
  }
  function check() {
    const a = lab,
      move = a.candidate
    if (!move || a.busy || a.done) return
    const token = {}
    a.token = token
    a.busy = true
    a.checking = 'starting'
    chosen = flash = ''
    const active = () => lab === a && a.token === token && a.checking
    const ref = position()[1][1][0]
    const moves = [ref, move],
      results = []
    let current
    function search() {
      if (!active()) return
      const g = new Chess(a.g.fen())
      g.move(moves[results.length])
      current = null
      if (g.isGameOver()) return finishSearch(g.isCheckmate() ? 99999 : 0)
      worker.postMessage('ucinewgame')
      worker.postMessage('position fen ' + g.fen())
      worker.postMessage('go depth 20')
    }
    function finishSearch(score) {
      results.push(score)
      if (results.length < 2) return search()
      clearTimeout(delay)
      worker.terminate()
      worker = null
      a.checking = null
      a.busy = false
      const [base, value] = results
      if ((Math.abs(base) < 90000 && value >= base - 20) || (base > 90000 && value >= base)) {
        a.liveScore = value
        return accept(move, true)
      }
      wrong(
        move +
          ' · ' +
          val(value) +
          ' compared with ' +
          val(base) +
          ' for the reference. Stockfish 11 on device. Try again.',
      )
    }
    function launch() {
      if (!active()) return
      try {
        worker = new Worker(workerURL)
        worker.onerror = () => {
          if (active()) cancelCheck()
        }
        worker.onmessage = (e) => {
          if (!active()) return
          const line = String(e.data)
          if (line.startsWith('readyok')) return search()
          const hit = line.match(/^info depth (\d+).*? score (cp|mate) (-?\d+)/)
          if (hit && !/bound/.test(line)) {
            const depth = +hit[1],
              v = +hit[3]
            current = [depth, hit[2] === 'cp' ? -v : -Math.sign(v) * (100000 - Math.abs(v)), hit[2]]
            a.checking = results.length + 1 + '/2 · ' + depth
            const el = document.querySelector('#localDepth')
            if (el) el.textContent = a.checking
          }
          if (line.startsWith('bestmove')) {
            if (!current || (current[0] < 20 && current[2] !== 'mate')) return cancelCheck()
            finishSearch(current[1])
          }
        }
        worker.postMessage('uci')
        worker.postMessage('setoption name Hash value 16')
        worker.postMessage('setoption name Skill Level value 20')
        worker.postMessage('isready')
      } catch {
        cancelCheck()
      }
    }
    paint()
    delay = setTimeout(() => {
      if (active()) cancelCheck()
    }, 180000)
    if (workerURL) return launch()
    const req = new XMLHttpRequest()
    req.open('GET', 'engine.js')
    req.onerror = () => {
      if (active()) cancelCheck()
    }
    req.onload = () => {
      if (!active()) return
      if (!req.responseText) return cancelCheck()
      workerURL = URL.createObjectURL(new Blob([req.responseText], { type: 'application/javascript' }))
      launch()
    }
    req.send()
  }
  function accept(san, live = false) {
    const a = lab,
      node = position(),
      v = node[2][san]
    if (!live && !node[3].includes(san)) return
    a.pending = san
    a.example = live ? [san] : v[1]
    a.busy = true
    a.msg = ''
    a.candidate = null
    a.originalLast = a.last
    flash = chosen = ''
    remember()
    preview(1)
  }
  function continueLine() {
    const a = lab
    if (!a.pending) return
    a.preview = null
    a.pending = null
    a.liveScore = null
    a.busy = false
    a.last = a.originalLast
    commit()
  }
  function move(san) {
    const a = lab
    if (!a.r || a.busy || a.done) return
    if (a.candidate && a.candidate !== san) {
      a.miss = true
      remember()
    }
    const [, best, alts, allowed] = position()
    if (san === best[1][0]) return commit()
    if (allowed.includes(san)) return accept(san)
    const alt = alts[san]
    const sq = a.g.moves({ verbose: true }).find((m) => m.san === san)?.to
    if (!sq) return wrong('That move is illegal.')
    if (!alt || alt[2] < 20) {
      a.candidate = san
      flash = sq
      chosen = ''
      a.msg = san + ' is outside the reviewed moves. Check it for credit. Switching moves counts as a retry.'
      remember()
      a.example = null
      paint()
      return
    }
    wrong(
      san + ' evaluates to ' + val(alt[0]) + ' versus ' + val(best[0]) + ' for the course move. Try again.',
      sq,
      alt[1],
    )
  }
  function commit() {
    const a = lab,
      { r, k, practice } = a,
      p = r.moves,
      j = ply(k),
      san = p[j]
    a.example = a.candidate = null
    a.liveScore = null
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
        a.score = Math.round((100 * a.marks.filter(Boolean).length) / a.marks.length)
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
    if (lab.practice && !lab.hint) return
    move(lab.r.moves[ply(lab.k)])
  }
  function finish() {
    const { r, i, practice, score, g, marks } = lab
    const nextLine = lines[i + 1]
    return `<h2>${practice ? score + '% · ' + marks.filter(Boolean).length + ' / ' + marks.length + ' first try' : g.isCheckmate() ? 'Checkmate!' : 'Lesson complete'}</h2>
 <b>${r.title}</b><p>${r.plan || endPlan(r, g)}</p>
 ${practice ? action(score === 100 ? 'Another surprise game' : 'Retry this game', score === 100 ? 'surprise()' : 'start(' + i + ',true)', true) : action(nextLine ? 'Next · ' + nextLine.title : 'See course results', 'next()', true)}
 ${practice ? action('Walk through this game', 'start(' + i + ')') : action('Practice this game', 'start(' + i + ',true)')}
 ${g.isGameOver() ? '' : btn('Play on against Stockfish', 'playEngine(lab.g.history(), lab.side, 1)')}`
  }
  function endPlan(r, g) {
    const [, t] = verifiedPositions[r.refs[r.refs.length - 1]]
    if (g.isCheckmate()) return 'The king has no legal escape. Replay the line without hints.'
    if (g.isRepetition?.() || g.isThreefoldRepetition?.())
      return 'The position repeated. Look for the moment when the opponent could have varied.'
    const next =
      g.turn() === side && t[1][1] !== r.moves[r.moves.length - 1]
        ? []
        : t[1].slice(g.turn() === side ? 2 : 1, 4)
    return (
      'Last decision · ' +
      val(t[0]) +
      ' for ' +
      us +
      '. ' +
      (next.length ? 'One continuation to calculate is ' + next.join(' ') + '. ' : '') +
      'Try the position against Stockfish.'
    )
  }
  function frequency(r) {
    const n = Number(lab.band || 0)
    const [count, total] = n ? r.sample[n - 1] : r.sample.reduce(([a, b], [x, y]) => [a + x, b + y], [0, 0])
    const labels = ['All ratings', 'Below 1400', '1400–1799', '1800+']
    return (
      '<div class="sample"><small>' +
      (!total
        ? 'No matching games'
        : !count
          ? 'Illustrative reply · 0 of ' + total
          : them + ' played this in ' + count + ' of ' + total) +
      (total && total < 30 ? ' · small sample' : '') +
      '</small><select aria-label="Opponent rating" onchange="lab.band=this.selectedIndex;paint()">' +
      labels.map((x, i) => '<option ' + (n === i ? 'selected' : '') + '>' + x + '</option>').join('') +
      '</select></div>'
    )
  }
  // The walkthrough and the searched continuation can choose different replies.
  // Keep the engine examples on a separate board and out of the student's history.
  function examples() {
    const a = lab, [, best, options, allowed] = position()
    const ignored = missedThreats[a.r.refs[a.k - a.r.start]]
    const lines = [['Course move', best]]
    if (ignored) lines.push(['If ' + them + ' overlooks the attack', ignored])
    const candidates = Object.values(options).filter(t => t[2] >= 20)
    const lower = candidates.filter(t => !allowed.includes(t[1][0]) && t[0] < best[0] - 30)
      .sort((a,b) => b[0]-a[0])[0]
    const otherChoice = candidates.filter(t => allowed.includes(t[1][0])).sort((a,b) => b[0]-a[0])[0]
    if (lower) lines.push(['Lower evaluation', lower])
    if (otherChoice) lines.push(['Also full credit', otherChoice])
    return lines
  }
  function study(i) {
    const a = lab
    if (!guideMove()) return
    const [label, result] = examples()[i]
    a.study = {label, result, previous: a.example}
    a.example = result[1]
    preview(1)
  }
  function compare() {
    return '<details class="analysis course-examples"><summary>Explore replies and alternatives</summary>' +
      '<p>Follow a line on the board. The lesson may play a different reply. Plus favors ' + us + '.</p>' +
      examples().map(([label, [score, pv, depth]], i) =>
        '<b>' + label + '</b><p>' + pv.slice(0, 5).join(' ') +
        '</p>' + link('Replay · ' + val(score) + ' · depth ' + depth, 'study(' + i + ')')
      ).join('') + '</details>'
  }
  function effect(board, m) {
    const who = color(m.color)
    if (board.isCheckmate()) return who + ' delivers checkmate.'
    if (m.san.startsWith('O-O')) return who + (m.san.startsWith('O-O-O') ? ' castles queenside.' : ' castles kingside.')
    const targets = board.board().flat().filter(p => p && p.color !== m.color && p.type !== 'k' &&
      board.attackers(p.square, m.color).includes(m.to))
      .sort((a,b) => 'qrbnp'.indexOf(a.type) - 'qrbnp'.indexOf(b.type))
    const parts = []
    if (m.captured) parts.push('takes the ' + names[m.captured] + (m.flags.includes('e') ? ' en passant' : ' on ' + m.to))
    if (board.isCheck()) parts.push('gives check')
    if (targets.length) parts.push('puts pressure on the ' + names[targets[0].type] + ' on ' + targets[0].square)
    if (!parts.length) return who + ' moves the ' + names[m.piece] + ' from ' + m.from + ' to ' + m.to + '.'
    return who + ' ' + parts.join(' and ') + '.'
  }
  function followUp() {
    const [, [, pv]] = position()
    if (pv.length < 2) return ''
    const b = new Chess(lab.g.fen())
    b.move(pv[0])
    const reply = b.move(pv[1])
    let text = effect(b, reply)
    if (pv[2]) text += ' ' + effect(b, b.move(pv[2]))
    return '<p><small>One example · ' + pv.slice(0,3).join(' ') + '</small><br>' + text + '</p>'
  }
  function evaluation() {
    const a = lab,
      [, t, alts, allowed] = position(),
      prior = a.r.before[a.k - a.r.start]
    return `<details class="analysis"><summary>${us} · ${val(prior[0])} → ${val(t[0])} &nbsp; · &nbsp; Depth ${t[2]}</summary>
    <p>Before ${them} played ${a.last.san}, the engine’s top choice was ${prior[2]} (depth ${prior[1]}). After the move, ${t[1][0]} evaluates to ${val(t[0])}. Plus favors ${us}. Small differences may be search noise.</p>
    ${allowed.length ? '<b>Also full credit</b><p>' + allowed.map((m) => m + ' ' + val(alts[m][0]) + ' (d' + alts[m][2] + ')').join(' · ') + '</p>' : ''}
    <small>Stockfish 15.1 · engine estimate</small></details>`
  }
  function turn() {
    const { r, k, practice, contrast, msg, miss, busy } = lab
    if (lab.setup)
      return (
        '<h2>Opening setup</h2><p>These moves set the scene. Your first decision is on move ' +
        (k + 1) +
        '.</p>' +
        action('Skip to decision', 'setupStep(true)', true)
      )
    if (lab.checking)
      return (
        '<p>Checking ' +
        lab.candidate +
        ' · <span id="localDepth">' +
        lab.checking +
        '</span> of 20</p>' +
        action('Cancel check', 'cancelCheck()')
      )
    if (busy) return '<p>' + them + ' is replying…</p>'
    const m = guideMove(),
      focus = k === r.focus
    const choice = 'Find the strongest move. Verified alternatives also count.'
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
 ${lab.candidate ? action('Check ' + lab.candidate + ' offline', 'check()', true) : ''}
 <p>${m ? r.tips[k] : choice || 'Play the line you studied. Only first tries count.'}</p>
 ${practice && miss && !m && !msg ? '<small>Retry · this move has already been attempted.</small>' : ''}
 <div class="actions">${practice && !m ? action('Show hint', 'hint()') : (!practice && k > r.start ? action('Back', 'back()') : '') + action('Play ' + m.san, 'demonstrate()', true)}</div>
 ${practice && !m ? '<small>Hints cost one move.</small>' : ''}
 ${m ? followUp() + compare() + evaluation() : ''}${focus && !practice ? frequency(r) : ''}`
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
      if (a.study) {
        a.example = a.study.previous
        a.study = null
      }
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
    if (a.pending) {
      const [, best, alts] = position()
      const value = a.liveScore ?? alts[a.pending][0]
      return `<h2>${a.miss ? 'Good alternative' : 'Full credit'} · ${a.pending}</h2>
      <p>${val(value)} for ${us} · ${a.liveScore == null ? 'Stockfish 15.1' : 'On device · Stockfish 11'}. ${a.miss ? 'An earlier try or hint used this point.' : 'This move counts.'} Continue returns to the course position and plays ${best[1][0]} for you.</p>
      ${action('Continue lesson', 'continueLine()', true)}
      ${n < a.example.length ? action('See reply', 'preview(' + (n + 1) + ')') : ''}
      ${!a.preview.board.isGameOver() ? btn('Play this branch', 'playEngine(lab.g.history().concat(lab.example.slice(0,lab.preview.n)), lab.side, 1)') : ''}`
    }
    if (a.study) {
      const { label, result } = a.study
      return `<h2>${label}</h2>
        <p>${a.example.slice(0,n).join(' ')}</p>
        <p>${effect(a.preview.board,m)}</p>
        <small>Line evaluation · ${val(result[0])} for ${us} · Stockfish 15.1 depth ${result[2]}</small>
        <div class="actions">${n>1 ? action('Back', 'preview('+(n-1)+')') : ''}
        ${n<a.example.length ? action('Next move', 'preview('+(n+1)+')', true) : ''}</div>
        ${action('Return to decision','preview(0)')}`
    }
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
    if (a.caseIndex != null) return caseScreen(a)
    if (!r) return overview()
    const history = g.history().concat(a.preview ? a.example.slice(0, a.preview.n) : [])
    const prev = history.length
      ? Math.ceil(history.length / 2) + (history.length % 2 ? '. ' : '…') + history[history.length - 1]
      : 'Starting position'
    const log = history.map((san, j) => (j % 2 ? '' : j / 2 + 1 + '. ') + san).join(' ')
    return `<div class="train lab deepgame italian"><div class="boardwrap">
 <div class="player"><i class="dot ${other(side)}"></i>${them} <small>${prev}</small></div>
 <div class="board">${grid(a.preview?.board || g, side)}</div><div class="player"><i class="dot ${side}"></i>You · ${us}<small>${a.setup ? 'Opening setup' : a.preview ? 'Example' : done ? 'Complete' : a.busy ? them + ' to play' : 'Move ' + (k + 1) + (practice ? '' : ' / ' + r.tips.length)}</small></div></div>
 <section class="side"><div class="row between"><span class="eyebrow">${name} · ${practice ? 'Practice' : i + 1 + ' / ' + lines.length}</span>${link('All lessons', 'menu()')}</div>
 ${!practice && !done ? '<b>' + r.title + '</b>' : ''}
 ${a.preview ? reviewUI(a) : done ? finish() : turn()}
 ${!a.busy ? '<div class="row between">' + (!practice && k ? link('Replay setup', 'start(' + i + ',false,0,null,null,true)') : '') + (!practice && !done ? link('Practice without arrows', 'start(' + i + ',true)') : '') + '</div>' : ''}
 <details><summary>Moves so far</summary><p>${log || 'Starting position'}</p></details></section></div>`
  }
  function review(i, n = 0) {
    const [, , p, , t] = reviewedCases[i]
    openLab('course', title, p.concat(t[1].slice(0, n)), side, {
      course: api,
      busy: true,
      caseIndex: i,
      step: n,
    })
  }
  function caseScreen(a) {
    const { caseIndex: i, step: n } = a,
      [num, j, p, old, t] = reviewedCases[i]
    const why = [
      'Your queen on e2 pins the e4 knight to the king as you take on d4. If the c6 knight recaptures, your c-pawn can take back.',
      'The bishop attacks the queen. Keep the tension on c5 until Black has answered the larger threat.',
      'Develop and prepare to castle. The knight on d2 can wait until your king has a safe home.',
      'Reinforce e4 while freeing the c1 bishop. A pawn on d4 would give Black another target.',
      'Take the advanced pawn while supporting the knight on e5. This also clears c3 for development.',
      'Hit the queen with the f-pawn. This gains time and leaves the d-pawn available to free the c1 bishop later.',
    ][i]
    return `<div class="train lab deepgame italian"><div class="boardwrap"><div class="player">Ponziani · Lesson ${num}</div><div class="board">${grid(a.g, 'w')}</div></div><section class="side">${link('All lessons', 'menu()')}<h2>${j}. ${old} → ${t[1][0]}</h2><p>${why}</p><small>Stockfish 15.1 · depth ${t[2]} · ${val(t[0])} for White</small><b>${t[1].slice(0, n).join(' ') || 'Original position'}</b><div class="actions">${n ? action('Back', 'review(' + i + ',' + (n - 1) + ')') : ''}${n < t[1].length ? action('Show ' + t[1][n], 'review(' + i + ',' + (n + 1) + ')', true) : ''}</div></section></div>`
  }
  const api = {
    setupStep,
    continueLine,
    review,
    check,
    cancelCheck,
    name,
    title,
    side,
    lines,
    preview,
    study,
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
const Italian = openingCourse(
  'Italian',
  'Italian Game',
  'w',
  [
    'Open the center',
    'Build up slowly',
    'Early pawn moves and traps',
    'Unusual defenses',
    'Two Knights Defense',
    'Inside the Fried Liver',
  ],
  italianLines,
)
const Ponziani = openingCourse(
  'Ponziani',
  'Ponziani Opening',
  'w',
  [
    'Chase the f6 knight',
    'When Black takes e4',
    'Attack the bishop on c5',
    'Meet the central break',
    'Punish lost time',
    'Handle unusual defenses',
  ],
  ponzianiLines,
)
const French = openingCourse(
  'French',
  'French Defense',
  'b',
  [
    'Advance · pressure on d4',
    'Advance · when White skips c3',
    'Exchange · break the symmetry',
    'Classical and Winawer',
    'Tarrasch · the knight on d2',
    'When White skips 2.d4',
  ],
  frenchLines,
)
const courses = [Italian, Ponziani, French]
function courseCards() {
  return '<div class="courseCards">' + courses.map((c) => c.entry()).join('') + '</div>'
}
