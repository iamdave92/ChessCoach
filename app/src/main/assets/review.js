'use strict'
// Read public completed games only. No cloud analysis or account credentials.
const GameReview = (() => {
  const action = (label, code, primary = false) => btn(label, 'GameReview.' + code, primary)
  const entry = () => `<button class="card gr-entry" onclick="GameReview.open()">
    <span><small class="gold">Chess.com · Stockfish</small><b>Review my games</b></span>${icon('arrow')}</button>`
  const username = /^[a-z0-9_-]{2,50}$/i
  const sideAt = (i) => (i % 2 ? 'b' : 'w')
  const num = (i) => 1 + Math.floor(i / 2) + (i % 2 ? '…' : '. ')
  const current = (a) => a === lab && page === 'Studio'
  const cacheKey = () => 'openingCoach.review.' + user().reviewId
  function cached() {
    try {
      if (!user().reviewId) return null
      const r = JSON.parse(localStorage.getItem(cacheKey()))
      return r?.v === 1 && r.result?.length ? r : null
    } catch {
      return null
    }
  }
  function open() {
    const name = user().chessCom
    openLab('review', 'Review my games', [], 'w', {
      busy: true,
      mode: 'list',
      name: typeof name === 'string' && username.test(name) ? name : '',
      games: [],
      months: [],
      limit: 20,
      depth: 10,
      saved: cached(),
    })
  }
  function stop(a) {
    clearTimeout(a.watch)
    a.controller?.abort()
    a.controller = null
    a.cancel?.()
    a.cancel = null
  }
  function list(a) {
    const rows = a.games
      .slice(0, a.limit)
      .map(
        (g, i) => `
      <button class="gr-row" onclick="GameReview.pick(${i})">
        <span class="gr-result ${g.outcome === 'Win' ? 'gold' : ''}">${g.outcome}</span>
        <span><b>vs ${esc(g.opponent)}</b><small>${color(g.side)} · ${esc(g.speed)} · ${esc(g.date)}</small></span>
        ${icon('arrow')}</button>`,
      )
      .join('')
    return `<section class="stack gr-list"><div class="row between"><small class="gold">${esc(user().name)} · Game review</small>
      <button class="link" onclick="studio()">All drills</button></div>
      <h1>Review my games</h1>
      <form class="gr-form" onsubmit="event.preventDefault(); GameReview.search()">
        <label>Chess.com username<input id="gr-name" type="text" maxlength="50" autocapitalize="none" autocorrect="off" spellcheck="false" required placeholder="Username" value="${esc(a.name)}" ${a.loading ? 'disabled' : ''}></label>
        <button class="btn primary" ${a.loading ? 'disabled' : ''}>${a.loading ? 'Loading…' : a.games.length ? 'Refresh' : 'Find games'}</button>
      </form>
      <small>Public finished games only. New results may take time to appear. Stockfish runs here on your device.</small>
      ${a.loading ? action('Cancel lookup', 'cancel()') : ''}
      <div role="status" class="gold">${esc(a.msg)}</div>
      <label class="row between">Analysis<select id="gr-depth" onchange="lab.depth=Number(this.value)">
        <option value="10" ${a.depth === 10 ? 'selected' : ''}>Quick · depth 10</option>
        <option value="14" ${a.depth === 14 ? 'selected' : ''}>Deeper · depth 14</option></select></label>
      ${a.saved ? `<button class="card gr-entry" onclick="GameReview.restore()"><span><small>Last review · available offline</small><b>${esc(a.saved.title)}</b></span>${icon('arrow')}</button>` : ''}
      ${rows ? `<div><div class="row between"><h2>Recent games</h2><small>${esc(a.loaded)}</small></div>${rows}</div>` : ''}
      ${!a.loading && (a.limit < a.games.length || a.months.length) ? action('Show older games', 'older()') : ''}
      <details class="card"><summary>Import a finished game instead</summary>
        <div class="stack"><small>Paste one completed standard game or choose its PGN file. Set your color if the names don’t match.</small>
        <input type="file" accept=".pgn,.txt" onchange="GameReview.read(this)">
        <textarea id="gr-pgn" rows="4" maxlength="150000" placeholder="Paste PGN"></textarea>
        <select id="gr-side" aria-label="Your color"><option value="">Match username</option><option value="w">White</option><option value="b">Black</option></select>
        ${action('Analyze PGN', 'paste()')}</div></details>
      ${a.name || a.saved ? action('Forget username and last review', 'forget()') : ''}
      </section>`
  }
  function forget() {
    stop(lab)
    if (user().reviewId) localStorage.removeItem(cacheKey())
    delete user().reviewId
    delete user().chessCom
    save()
    open()
  }
  function cancel() {
    const a = lab
    stop(a)
    a.loading = false
    a.mode = 'list'
    a.msg = ''
    a.last = null
    paint()
    scrollTo(0, 0)
  }
  async function get(a, path) {
    const ctrl = (a.controller = new AbortController())
    const timeout = setTimeout(() => ctrl.abort(), 24000)
    try {
      const response = await fetch('https://api.chess.com/pub/player/' + a.loaded + '/games/' + path, {
        signal: ctrl.signal,
        credentials: 'omit',
        cache: 'no-store',
        referrerPolicy: 'no-referrer',
      })
      if (response.status === 404) throw Error('No archive found. Check the username and try again.')
      if (response.status === 429)
        throw Error('Chess.com is limiting requests. Try again later or import a PGN.')
      if (!response.ok) throw Error('Chess.com could not return games. Try again later or import a PGN.')
      return await response.json()
    } finally {
      clearTimeout(timeout)
    }
  }
  function fromGame(g, name) {
    if (
      g?.rules !== 'chess' ||
      !g.end_time ||
      typeof g.pgn !== 'string' ||
      !g.white?.username ||
      !g.black?.username
    )
      return
    const side =
      g.white.username.toLowerCase() === name ? 'w' : g.black.username.toLowerCase() === name ? 'b' : null
    if (!side) return
    const [mine, theirs] = side === 'w' ? [g.white, g.black] : [g.black, g.white]
    const outcome = mine.result === 'win' ? 'Win' : theirs.result === 'win' ? 'Loss' : 'Draw'
    const date = new Date(g.end_time * 1000).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    })
    return {
      pgn: g.pgn,
      opponent: theirs.username,
      side,
      outcome,
      date,
      time: g.end_time,
      speed: g.time_class || 'standard',
    }
  }
  async function search(older = false) {
    const a = lab
    if (a.loading || a.mode !== 'list') return
    if (!older) {
      a.name = $('#gr-name').value.trim()
      if (!username.test(a.name)) {
        a.msg = 'Enter a Chess.com username without spaces or a profile URL.'
        paint()
        return
      }
      a.loaded = a.name.toLowerCase()
      a.games = []
      a.months = []
      a.limit = 20
    }
    a.loading = true
    a.msg = 'Looking up finished games…'
    const token = (a.request = {})
    paint()
    const valid = () => current(a) && a.request === token && a.loading
    try {
      if (!older) {
        const { archives } = await get(a, 'archives')
        if (!valid()) return
        if (!Array.isArray(archives)) throw Error()
        a.months = [
          ...new Set(
            archives.map((x) => String(x).match(/\/(\d{4}\/(?:0[1-9]|1[0-2]))$/)?.[1]).filter(Boolean),
          ),
        ].sort()
        user().chessCom = a.name
        save()
      }
      const start = a.games.length
      // Keep requests serial. Limit automatic scanning of variant-only archives.
      for (let i = 0; i < 3 && a.months.length && a.games.length === start; i++) {
        const { games } = await get(a, a.months[a.months.length - 1])
        if (!valid()) return
        if (!Array.isArray(games)) throw Error()
        a.months.pop()
        a.games.push(...games.map((g) => fromGame(g, a.loaded)).filter(Boolean))
      }
      a.games.sort((x, y) => y.time - x.time)
      if (older) a.limit += 20
      a.msg = a.games.length === start ? 'No finished standard games found in these months.' : ''
    } catch (e) {
      if (!valid()) return
      a.msg =
        e.constructor === Error && e.message
          ? e.message
          : 'Could not reach Chess.com. Check your connection, retry later or use a PGN.'
    }
    if (valid()) {
      a.loading = false
      paint()
    }
  }
  function older() {
    if (lab.limit < lab.games.length) {
      lab.limit += 20
      paint()
    } else search(true)
  }
  async function read(input) {
    const a = lab,
      file = input.files[0]
    if (!file) return
    try {
      if (file.size > 150000) throw Error()
      const pgn = await file.text()
      if (current(a) && $('#gr-pgn')) $('#gr-pgn').value = pgn
    } catch {
      if (current(a)) modal('Cannot read game', '<p>Choose a single PGN under 150 KB.</p>')
    }
  }
  function paste() {
    pick(-1, $('#gr-pgn').value, $('#gr-side').value)
  }
  function parse(pgn) {
    if (
      !pgn ||
      pgn.length > 150000 ||
      /\[(FEN|Variant)\s/i.test(pgn) ||
      (pgn.match(/^\[Event\s/gm) || []).length > 1
    )
      throw Error()
    const b = new Chess()
    b.loadPgn(pgn.trim())
    const h = b.getHeaders(),
      moves = b.history({ verbose: true })
    if (!['1-0', '0-1', '1/2-1/2'].includes(h.Result) || !moves.length || moves.length > 1000) throw Error()
    return { h, moves }
  }
  function pick(i, text, side) {
    const a = lab
    if (a.loading || a.mode !== 'list') return
    try {
      const pgn = i < 0 ? text : a.games[i].pgn
      const { h, moves } = parse(pgn)
      const name = $('#gr-name').value.trim().toLowerCase()
      side =
        i >= 0
          ? a.games[i].side
          : side ||
            (name && h.White?.toLowerCase() === name
              ? 'w'
              : name && h.Black?.toLowerCase() === name
                ? 'b'
                : '')
      if (!side) return modal('Choose your color', '<p>Select White or Black in the PGN section.</p>')
      const title = (h.White || 'White') + ' – ' + (h.Black || 'Black') + ' · ' + h.Result
      Object.assign(a, { moves, side, title, pgn, mode: 'running', msg: '', result: [], last: null })
      paint()
      scrollTo(0, 0)
      analyze(a)
    } catch {
      modal(
        'Unable to read game',
        '<p>Choose one finished standard game from the normal starting position, with a result and legal moves.</p>',
      )
    }
  }
  function restore() {
    const a = lab
    try {
      const { title, pgn, side, depth, result } = a.saved
      const { moves } = parse(pgn)
      if (result.length !== moves.length + 1) throw Error()
      Object.assign(a, { title, pgn, side, depth, result, moves })
      finish(a)
    } catch {
      a.mode = 'list'
      a.msg = 'Please analyze this game again.'
      paint()
    }
  }
  // Scores are stored from White's perspective. Mate scores stay outside centipawn range.
  const MATE = 100000
  function analyze(a) {
    const token = (a.run = {})
    const active = () => current(a) && a.run === token && a.mode === 'running'
    let w, req
    a.cancel = () => {
      a.run = null
      req?.abort()
      w?.terminate()
    }
    function fail() {
      if (!active()) return
      cancel()
      a.msg = 'Stockfish could not finish. Keep the app open and retry with Quick analysis.'
      paint()
    }
    function arm() {
      clearTimeout(a.watch)
      a.watch = setTimeout(fail, 90000)
    }
    function launch() {
      if (!active()) return
      try {
        w = new Worker(workerURL)
        const b = new Chess(),
          history = []
        let best = null
        function next() {
          if (!active()) return
          const i = a.result.length
          if (i > a.moves.length) {
            stop(a)
            const { title, pgn, side, depth, result } = a
            try {
              if (!user().reviewId) {
                user().reviewId = Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-')
                save()
              }
              const saved = { v: 1, title, pgn, side, depth, result }
              localStorage.setItem(cacheKey(), JSON.stringify(saved))
              a.saved = saved
            } catch {
              a.msg = 'Review complete. Storage was unavailable for offline replay.'
            }
            finish(a)
            return
          }
          if (i) b.move(a.moves[i - 1].san)
          if (b.isCheckmate() || b.isDraw()) {
            const score = b.isCheckmate() ? (b.turn() === 'w' ? -MATE : MATE) : 0
            storeResult({ score, pv: [], depth: 0 })
            return
          }
          best = null
          arm()
          w.postMessage('position startpos' + (i ? ' moves ' + history.join(' ') : ''))
          w.postMessage('go depth ' + a.depth)
        }
        function storeResult(r) {
          const i = a.result.length
          a.result.push(r)
          if (a.moves[i]) history.push(a.moves[i].lan)

          if ($('#gr-bar')) {
            $('#gr-bar').value = i + 1
            $('#gr-count').textContent = i + 1 + ' / ' + (a.moves.length + 1) + ' positions'
          }
          next()
        }
        w.onerror = fail
        w.onmessage = (e) => {
          if (!active()) return
          try {
            const line = String(e.data)
            if (line === 'readyok') return next()
            const m = line.match(/^info depth (\d+).*?score (cp|mate) (-?\d+).*? pv (.+)/)
            if (m && !/upperbound|lowerbound/.test(line)) {
              const value = Number(m[3])
              const relative = m[2] === 'mate' ? Math.sign(value) * (MATE - Math.abs(value)) : value
              best = {
                score: relative * (b.turn() === 'w' ? 1 : -1),
                depth: Number(m[1]),
                pv: m[4]
                  .trim()
                  .split(/\s+/)
                  .filter((x) => /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(x))
                  .slice(0, 6),
              }
            }
            if (!line.startsWith('bestmove ')) return
            if (!best || best.pv[0] !== line.split(' ')[1]) return fail()
            const temp = new Chess(b.fen())
            const pv = []
            for (const move of best.pv) {
              try {
                pv.push(temp.move(move).san)
              } catch {
                break
              }
            }
            if (!pv.length) return fail()
            best.pv = pv
            storeResult(best)
          } catch {
            fail()
          }
        }
        w.postMessage('uci')
        w.postMessage('setoption name UCI_AnalyseMode value true')
        w.postMessage('setoption name Contempt value 0')
        w.postMessage('setoption name Analysis Contempt value Off')
        w.postMessage('setoption name Hash value 16')
        w.postMessage('setoption name Skill Level value 20')
        w.postMessage('isready')
      } catch {
        fail()
      }
    }
    arm()
    if (workerURL) return launch()
    req = new XMLHttpRequest()
    req.open('GET', 'engine.js')
    req.onerror = fail
    req.onload = () => {
      if (!active()) return
      if (!req.responseText || req.status >= 400) return fail()
      workerURL = URL.createObjectURL(new Blob([req.responseText], { type: 'application/javascript' }))
      launch()
    }
    req.send()
  }
  function loss(a, i) {
    const before = a.result[i],
      after = a.result[i + 1]
    if (!before.pv.length || before.pv[0] === a.moves[i].san) return 0
    const sign = sideAt(i) === 'w' ? 1 : -1
    const x = before.score * sign,
      y = after.score * sign
    if ((x > 90000 && y > 90000) || (x < -90000 && y < -90000)) return 0
    return Math.max(0, x - y)
  }
  function finish(a) {
    a.mode = 'report'
    a.key = a.moves
      .map((m, i) => i)
      .filter((i) => sideAt(i) === a.side && loss(a, i) >= 50)
      .sort((i, j) => loss(a, j) - loss(a, i))
    show(a.key[0] ?? Math.min(a.moves.length - 1, Number(a.side === 'b')), 0)
    scrollTo(0, 0)
  }
  function show(i, step = 0, branch = false) {
    const a = lab
    if (a.mode !== 'report' || !a.moves[i]) return
    a.i = i
    a.step = step
    a.branch = branch
    a.g = new Chess(a.moves[i].before)
    a.last = a.moves[i - 1]
    const sequence = branch ? a.result[i].pv : [a.moves[i].san, ...a.result[i + 1].pv]
    for (const san of sequence.slice(0, step)) a.last = a.g.move(san)
    paint()
  }
  function score(a, r) {
    const n = r.score * (a.side === 'w' ? 1 : -1)
    if (Math.abs(n) === MATE) return n > 0 ? 'You mate' : 'Opponent mates'
    if (Math.abs(n) > 90000) return (n > 0 ? 'Mate in ' : 'Facing mate in ') + (MATE - Math.abs(n))
    return (n > 0 ? '+' : '') + (n / 100).toFixed(2)
  }
  function report(a) {
    const { side, i, moves, step, branch, result } = a
    const m = moves[i],
      mine = m.color === side,
      before = result[i],
      after = result[i + 1],
      best = before.pv[0]
    const played = [m.san, ...after.pv],
      seq = branch ? before.pv : played
    const drop = loss(a, i)
    const response = after.pv[0] && new Chess(m.after).move(after.pv[0])
    const detail = response?.san.endsWith('#')
      ? ' gives checkmate'
      : response?.captured
        ? ' takes the ' + names[response.captured] + (response.san.endsWith('+') ? ' with check' : '')
        : response?.san.endsWith('+')
          ? ' gives check'
          : ''
    const note =
      drop >= 50 && response
        ? detail
          ? ' After ' + m.san + ', ' + response.san + detail + '.'
          : ' After ' + m.san + ', look for ' + response.san + '.'
        : ''
    const label = !best
      ? 'Draw available'
      : best === m.san
        ? 'Engine choice'
        : drop >= 200
          ? 'Major swing'
          : drop >= 100
            ? 'Mistake'
            : drop >= 50
              ? 'Inaccuracy'
              : 'Close call'
    const key = a.key
      .slice(0, 6)
      .map((j) => action(num(j) + moves[j].san, 'show(' + j + ')', i === j))
      .join('')
    const nav = (n, b) => 'show(' + i + ',' + n + ',' + b + ')'
    const pv = (v, n) =>
      v
        .map(
          (san, k) =>
            `<button class="${branch === n && step === k + 1 ? 'on' : ''}" onclick="GameReview.${nav(k + 1, n)}">${num(i + k)}${san}</button>`,
        )
        .join('')
    return `<div class="train lab gr-report">
      <div class="boardwrap"><div class="player"><i class="dot ${other(side)}"></i>${color(other(side))}<small>${step ? (branch ? 'Engine line' : 'Played move + forecast') : 'Before ' + num(i) + m.san}</small></div>
      <div class="board">${grid(a.g, side)}</div>
      <div class="player"><i class="dot ${side}"></i>You · ${color(side)}<small>${a.g.isCheckmate() ? 'Checkmate' : color(a.g.turn()) + ' to move'}</small></div></div>
      <section class="side"><div class="row between"><small>Stockfish 11 · depth ${a.depth}</small><button class="link" onclick="GameReview.cancel()">Recent games</button></div>
      <b>${esc(a.title)}</b>
      <div class="gr-nav"><button class="btn" aria-label="Previous move" onclick="GameReview.show(${i - 1})" ${i ? '' : 'disabled'}>‹</button>
      <select aria-label="Game move" onchange="GameReview.show(Number(this.value))">${moves.map((x, j) => `<option value="${j}" ${i === j ? 'selected' : ''}>${num(j)}${x.san}${loss(a, j) >= 50 ? ' ⚑' : ''}</option>`).join('')}</select>
      <button class="btn" aria-label="Next move" onclick="GameReview.show(${i + 1})" ${i + 1 === moves.length ? 'disabled' : ''}>›</button></div>
      <div class="row between"><b>${mine ? 'You' : 'Opponent'} played ${m.san}</b><b class="gold">${label}</b></div>
      <small>Before ${score(a, before)} → after ${score(a, after)} · Plus favors you</small>
      ${best && best !== m.san ? `<p>Stockfish prefers <b>${best}</b>.${note}</p>` : ''}
      <div class="gr-pv"><small>Played move · then engine replies</small><div>${pv(played, false)}</div>
      ${best && best !== m.san ? '<small>Engine alternative</small><div>' + pv(before.pv, true) + '</div>' : ''}</div>
      ${step ? action('Reset position', nav(0, false)) : ''}
      <div><b>Your key moments · ${a.key.length}</b><div class="actions">${key || '<small>No estimated losses of half a pawn or more.</small>'}</div></div>
      <details><summary>How to read this review</summary><p>Tap a move in either line to see it on the board. Use the arrows for the actual game. Flags mark estimated drops of 0.50 or more for either side. Mistakes start at 1.00 and major swings at 2.00. The buttons show your six biggest swings. Different search depths can change an assessment. These are local estimates, independent of Chess.com ratings.</p></details>
      <small>${esc(a.msg)}</small></section></div>`
  }
  function screen(a) {
    if (a.mode === 'list') return list(a)
    if (a.mode === 'report') return report(a)
    return `<section class="card gr-list stack"><small class="gold">Stockfish 11 · depth ${a.depth}</small><h2>Analyzing your game</h2><p>${esc(a.title)}</p>
      <progress id="gr-bar" value="${a.result.length}" max="${a.moves.length + 1}"></progress>
      <span id="gr-count" role="status">${a.result.length} / ${a.moves.length + 1} positions</span>
      <small>Keep ChessCoach open while the engine reviews both sides. You can disconnect now.</small>
      ${action('Cancel analysis', 'cancel()')}</section>`
  }
  return { open, entry, stop, screen, search, cancel, older, pick, read, paste, show, forget, restore }
})()
