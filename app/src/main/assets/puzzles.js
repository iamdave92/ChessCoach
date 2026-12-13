'use strict'
const puzzleRanks = [
  ['Puzzle rating', 'Local adaptive puzzle rating. New players start at 1000.'],
  ['Solved', 'Distinct puzzles solved without help on the first encounter.'],
  ['Puzzle streak', 'Longest run of first-try solutions on new puzzles.'],
  ['3 minutes', 'Most puzzles solved in a three-minute run.'],
  ['5 minutes', 'Most puzzles solved in a five-minute run.'],
  ['Survival', 'Highest score before three mistakes.'],
  ['Hardest', 'Highest difficulty solved on the first encounter without help.'],
  ['Sudden death', 'Longest run without a mistake.'],
]
const tags =
  'mateIn1 mateIn2 mateIn3 mateIn4 fork pin skewer discoveredAttack doubleCheck sacrifice hangingPiece trappedPiece backRankMate smotheredMate deflection attraction defensiveMove quietMove endgame promotion middlegame opening clearance advancedPawn intermezzo capturingDefender kingsideAttack zugzwang'.split(
    ' ',
  )
const tagNames =
  'Mate in 1|Mate in 2|Mate in 3|Mate in 4+|Fork|Pin|Skewer|Discovered attack|Double check|Sacrifice|Hanging piece|Trapped piece|Back-rank mate|Smothered mate|Deflection|Attraction|Defensive move|Quiet move|Endgame|Promotion|Middlegame|Opening|Clearance|Advanced pawn|In-between move|Removing the defender|Kingside attack|Zugzwang'.split(
    '|',
  )
const rushNames = ['3 minutes', '5 minutes', 'Survival', 'Sudden death']
const limits = [0, 800, 1200, 1600, 2000, 2400, 10000]
let catalog,
  openingKeys,
  loadingCatalog,
  loadEpoch = 0,
  puzzleClock,
  packStore,
  packFailure = false
const chunks = new Map(),
  recently = [],
  idIndex = new Map()
const pstats = () => (user().puzzles ??= blankPuzzles())
const blankPuzzles = () => ({
  rating: 1000,
  solved: 0,
  attempts: 0,
  streak: 0,
  best: 0,
  hardest: 0,
  rated: 0,
  review: {},
  rush: {},
  seen: {},
  packSeen: {},
})
function puzzleRankValues(u) {
  const p = u.puzzles
  if (!p) return []
  return [
    p.rated ? p.rating : null,
    p.attempts ? p.solved : null,
    p.attempts ? p.best : null,
    p.rush[0] ?? null,
    p.rush[1] ?? null,
    p.rush[2] ?? null,
    p.hardest || null,
    p.rush[3] ?? null,
  ]
}
function validatePuzzleStats(u, check, nat) {
  let p = u.puzzles
  if (!p) return
  check(['rating', 'solved', 'attempts', 'streak', 'best', 'hardest', 'rated'].every((k) => nat(p[k])))
  for (let k of ['review', 'rush', 'seen', 'packSeen'])
    check(p[k] && Object.getPrototypeOf(p[k]) === Object.prototype)
  for (let [k, v] of Object.entries(p.seen))
    check(/^\d+$/.test(k) && typeof v === 'string' && atob(v).length === 125)
  for (let [k, v] of Object.entries(p.review)) check(/^[a-zA-Z0-9]{5}$/.test(k) && nat(v))
  check(Object.values(p.rush).every(nat))
}
function seenPuzzle(p, i, id) {
  if (i >= 100000) return !!p.packSeen[id || catalog[i][0]]
  let v = p.seen[Math.floor(i / 1000)]
  return !!v && (atob(v).charCodeAt(Math.floor((i % 1000) / 8)) & (1 << i % 8)) !== 0
}
function markPlayed(p, i, id) {
  if (i >= 100000) {
    p.packSeen[id || catalog[i][0]] = 1
    return
  }
  let k = Math.floor(i / 1000),
    b = p.seen[k] ? atob(p.seen[k]) : '\0'.repeat(125),
    j = Math.floor((i % 1000) / 8)
  p.seen[k] = btoa(b.slice(0, j) + String.fromCharCode(b.charCodeAt(j) | (1 << i % 8)) + b.slice(j + 1))
}
function puzzleSummary() {
  let p = pstats()
  return `<div class="card psummary">${[
    ['Rating', p.rating],
    ['Solved', p.solved],
    ['Streak', p.streak],
    ['Best streak', p.best],
    ['Hardest', p.hardest || '—'],
  ]
    .map(([k, v]) => `<div><small>${k}</small><b>${v}</b></div>`)
    .join('')}<button class="link" onclick="category=5;go('Family')">${cup} Rankings</button></div>`
}
function cancelPuzzleLoad() {
  loadEpoch++
  clearInterval(puzzleClock)
}
function assetText(file) {
  return new Promise((ok, fail) => {
    let r = new XMLHttpRequest()
    r.open('GET', file)
    r.onload = () => (r.status === 200 && r.responseText ? ok(r.responseText) : fail(Error(file)))
    r.onerror = fail
    r.send()
  })
}
function packDB() {
  if (!packStore)
    packStore = new Promise((ok, fail) => {
      const req = indexedDB.open('coachPacks', 1)
      req.onupgradeneeded = () => req.result.createObjectStore('packs', { keyPath: 'id' })
      req.onsuccess = () => ok(req.result)
      req.onerror = () => fail(req.error)
    })
  return packStore
}
async function packIO(rows) {
  let db = await packDB()
  return new Promise((ok, fail) => {
    let tx = db.transaction('packs', rows ? 'readwrite' : 'readonly'),
      store = tx.objectStore('packs'),
      req
    if (rows) rows.forEach((r) => store.add(r))
    else req = store.getAll()
    tx.oncomplete = () => ok(req?.result)
    tx.onabort = () => fail(tx.error)
  })
}
function addPack(rows) {
  for (let p of rows) {
    if (idIndex.has(p.id)) continue
    let op = openingKeys.indexOf(p.op)
    if (op < 0) op = openingKeys.push(p.op) - 1
    idIndex.set(p.id, catalog.length)
    catalog.push([p.id, p.r, p.flags, op, p.fen + '|' + p.moves])
  }
}
function prepareCatalog() {
  if (!loadingCatalog)
    loadingCatalog = (async () => {
      const [keys, rows] = JSON.parse(await assetText('catalog.txt'))
      openingKeys = keys
      catalog = rows
      rows.forEach((v, i) => idIndex.set(v[0], i))
      try {
        addPack(await packIO())
      } catch (e) {
        packFailure = true
      }
    })().catch((e) => {
      catalog = null
      loadingCatalog = null
      throw e
    })
  return loadingCatalog
}
async function puzzleData(i) {
  if (i >= 100000) return catalog[i][4]
  let k = Math.floor(i / 1000)
  if (!chunks.has(k)) {
    let rows = (await assetText('positions' + k + '.txt')).split('\n')
    if (chunks.size >= 5) chunks.delete(chunks.keys().next().value)
    chunks.set(k, rows)
  }
  return chunks.get(k)[i % 1000]
}
function labels(v) {
  return tagNames.filter((_, k) => v[2] & (1 << k)).join(' · ') || 'Mixed tactics'
}
function openingKey(name) {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f’']/g, '')
    .replace(/ /g, '_')
    .replace('Alekhines_Defense', 'Alekhine_Defense')
    .replace('Petroff_Defense', 'Petrovs_Defense')
}
function openingButton(i) {
  return i < built ? btn('Practice tactics from this opening', 'openingPuzzles(' + i + ')') : ''
}
function openingPuzzles(i) {
  beginPuzzles({ opening: openingKey(lines[i].name), label: lines[i].name })
}
function matchesOpening(key, name) {
  if (!key) return true
  if (key === 'Petrovs_Defense' && name === 'Russian_Game') return true
  return name === key || (['Queens_Gambit', 'Kings_Gambit'].includes(key) && name.startsWith(key + '_'))
}
function puzzleMenu() {
  let p = pstats(),
    reviews = Object.values(p.review),
    due = reviews.filter((t) => t <= day()).length
  if (!catalog && !loadingCatalog)
    prepareCatalog()
      .then(() => {
        if (page === 'Puzzles') render()
      })
      .catch(() => modal('Library unavailable', '<p>Reopen Puzzles to retry.</p>'))
  let count = catalog?.length || 100000
  return `<section class="puzzles">
 <div class="row between wrap"><div><div class="eyebrow">${esc(user().name)} · ${count.toLocaleString('en-US')} offline puzzles</div><h1>Puzzles</h1></div>
 <button class="link" onclick="packMenu()">+ Puzzle packs</button></div>
 ${puzzleSummary()}
 <div class="picks">
 <section class="card stack pmain"><span class="eyebrow">Rated training</span><h2>Find the best move</h2><p>Difficulty adapts to your rating. Solve every move on the first try to earn points.</p>${btn('Start rated puzzles ' + icon('arrow'), 'beginPuzzles({rated:true})', true)}</section>
 <section class="card stack"><span class="eyebrow">Practice</span><h2>Choose a theme</h2>
 <select aria-label="Theme" id="theme"><option value="-1">All themes</option>${tagNames.map((n, k) => `<option value="${k}">${n}</option>`).join('')}</select>
 <select aria-label="Difficulty" id="difficulty"><option value="-1">Any difficulty</option>${['Below 800', '800–1199', '1200–1599', '1600–1999', '2000–2399', '2400+'].map((n, k) => `<option value="${k}">${n}</option>`).join('')}</select>
 ${btn('Practice', 'practiceFilters()')}</section>
 <section class="card stack"><span class="eyebrow">Mistake review</span><h2>${due} due today</h2><p>${reviews.length ? reviews.length + ' saved for review. Correct a miss without help to clear it.' : 'Missed puzzles and hints are saved here for another try.'}</p>
 ${reviews.length ? btn('Review mistakes', 'beginPuzzles({review:true})') : btn('How scoring works', 'puzzleRules()')}</section>
 </div>
 <div class="row between"><h2>Puzzle Rush</h2><button class="link" onclick="puzzleRules()">Rules & scoring</button></div>
 <div class="rushGrid">${rushNames.map((n, k) => `<button class="card" onclick="beginPuzzles({rush:${k}})"><h3>${n}</h3><p>${['Race the clock', 'Race the clock', 'Three mistakes', 'One mistake'][k]}</p><b class="gold">Best · ${p.rush[k] ?? '—'}</b></button>`).join('')}</div>
 <button class="link" onclick="openingPicker()">Browse tactics by opening ${icon('arrow')}</button>
 <small>Selected from the Lichess open puzzle database · CC0</small></section>`
}
function puzzleRules() {
  modal(
    'Puzzle rules',
    `<p>Every profile starts at 1000. Only new puzzles in Rated training change your local rating. Beating a harder puzzle earns more. A wrong move, hint or reveal counts as a loss.</p>
 <p>First-try solves in any mode count toward your streak and hardest solve. Repeats and reviews are unranked. Misses are scheduled for tomorrow and can be reviewed immediately.</p>
 <p>Rush starts easy and gets harder. Timed runs continue after errors. Survival ends at three mistakes and sudden death at one. Leaving a run ends it. Your best score saves as you go.</p>
 <p>The first highlighted move is your opponent’s. Play the recorded solution. Any immediate checkmate also counts.</p>`,
  )
}
function practiceFilters() {
  let theme = +$('#theme').value,
    band = +$('#difficulty').value
  beginPuzzles({ theme, band, label: tagNames[theme] || 'Mixed practice' })
}
async function openingPicker() {
  await prepareCatalog()
  let names = Object.create(null)
  for (let v of catalog) {
    let name = openingKeys[v[3]]
    if (name) names[name] = (names[name] || 0) + 1
  }
  modal(
    'Tactics by opening',
    `<p>These positions arose from games tagged with the selected opening.</p><div class="picklist">${Object.keys(
      names,
    )
      .sort()
      .map(
        (n) =>
          `<button class="rule row between" onclick="pickOpening(${openingKeys.indexOf(n)})">${esc(n.replace(/_/g, ' '))}<small>${names[n]}</small></button>`,
      )
      .join('')}</div>`,
  )
}
function pickOpening(i) {
  let opening = openingKeys[i]
  beginPuzzles({ opening, label: opening.replace(/_/g, ' ') })
}

async function beginPuzzles(opts) {
  const version = ++loadEpoch
  closeModal()
  try {
    await prepareCatalog()
  } catch (e) {
    return modal('Could not open puzzles', '<p>Please try again.</p>')
  }
  if (version !== loadEpoch) return
  const run = { ...opts, points: 0, errors: 0, used: new Set(), lastRating: 0 }
  if (opts.rush !== undefined) run.title = rushNames[opts.rush]
  else if (opts.review) run.title = 'Mistake review'
  else if (opts.rated) run.title = 'Rated puzzle'
  else run.title = opts.label || 'Practice'
  if (opts.review) {
    const review = pstats().review
    run.pool = Object.keys(review)
      .sort((a, b) => review[a] - review[b])
      .map((k) => idIndex.get(k))
      .filter((i) => i !== undefined)
  } else if (opts.rush === undefined && !opts.rated) {
    run.pool = []
    catalog.forEach((v, i) => {
      if (opts.pack && i < 100000) return
      if (opts.theme >= 0 && !(v[2] & (1 << opts.theme))) return
      if (opts.band >= 0 && (v[1] < limits[opts.band] || v[1] >= limits[opts.band + 1])) return
      if (!matchesOpening(opts.opening, openingKeys[v[3]])) return
      run.pool.push(i)
    })
  }
  if (run.pool && !run.pool.length)
    return modal(
      'No matches',
      '<p>Choose another difficulty or theme. For imported puzzle reviews, reload the original pack first.</p>' +
        btn('All puzzles', "go('Puzzles')"),
    )
  await nextPuzzle(run)
}
function choosePuzzle(run) {
  if (run.review) return run.pool.shift()
  let p = pstats(),
    rush = run.rush !== undefined
  let target = rush ? Math.min(2950, 490 + (run.points + run.errors) * 52) : p.rating
  const pool = run.pool || catalog
  function index(k) {
    return run.pool ? pool[k] : k
  }
  let candidates = [],
    fallback = []
  if (!run.pool) {
    // Sample locally around the target, including imported data when present.
    for (let radius of [130, 300, 700, 5000]) {
      candidates = []
      fallback = []
      for (let k = 0; k < pool.length; k++) {
        const r = pool[k][1]
        if (Math.abs(r - target) > radius || (rush && (r < run.lastRating || run.used.has(k)))) continue
        if (!recently.includes(k)) candidates.push(k)
        else fallback.push(k)
      }
      if (candidates.length >= 12 || radius === 5000) break
    }
  } else {
    for (let k = 0; k < pool.length; k++) {
      let i = index(k)
      if (!recently.includes(i)) candidates.push(i)
      else fallback.push(i)
    }
  }
  if (!candidates.length) candidates = fallback
  if (!candidates.length) return
  const offset = Math.floor(Math.random() * candidates.length)
  let best = candidates[offset]
  for (let k = 0; k < candidates.length; k++) {
    let i = candidates[(offset + k) % candidates.length]
    if (!seenPuzzle(p, i)) return i
  }
  if (run.rated) {
    let closest = Infinity
    for (let i = 0; i < catalog.length; i++) {
      let gap = Math.abs(catalog[i][1] - target)
      if (gap < closest && !seenPuzzle(p, i)) {
        best = i
        closest = gap
      }
    }
  }
  return best
}
function fromUci(m) {
  return { from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] }
}
async function nextPuzzle(run) {
  const version = ++loadEpoch
  if (run.ended) return
  if (lab?.type === 'puzzle') {
    lab.busy = true
    chosen = flash = ''
  }
  let i = choosePuzzle(run)
  if (i === undefined) {
    if (run.rush !== undefined) return finishRush(run)
    go('Puzzles')
    modal(
      'Review complete',
      '<p>You’ve worked through the selected mistakes. Missed positions stay in your queue.</p>',
    )
    return
  }
  try {
    let [fen, raw] = (await puzzleData(i)).split('|')
    if (version !== loadEpoch || run.ended) return
    if (run.end && Date.now() >= run.end) return finishRush(run)
    const g = new Chess(fen),
      san = raw.split(' ').map((m) => g.move(fromUci(m)).san)
    const side = fen.split(' ')[1] === 'w' ? 'b' : 'w'
    const row = catalog[i]
    recently.unshift(i)
    if (recently.length > 60) recently.pop()
    if (run.rush !== undefined) {
      run.used.add(i)
      run.lastRating = row[1]
      if (run.rush < 2 && !run.end) run.end = Date.now() + (run.rush === 0 ? 180000 : 300000)
      pstats().rush[run.rush] ??= 0
      save()
    }
    openLab('puzzle', run.title, [san[0]], side, {
      run,
      i,
      row,
      baseFen: fen,
      san,
      pos: 1,
      repeat: seenPuzzle(pstats(), i),
      msg: '',
      outcome: null,
    })
    if (run.end) puzzleClock = setInterval(() => tickRush(run), 200)
  } catch (e) {
    console.error(e.stack)
    if (version === loadEpoch) {
      go('Puzzles')
      modal('Unable to load position', '<p>Reopen the puzzle library to try another.</p>')
    }
  }
}
function clockText(run) {
  if (!run.end) {
    let n = (run.rush === 2 ? 3 : 1) - run.errors
    return n + (n === 1 ? ' life' : ' lives')
  }
  const s = Math.max(0, Math.ceil((run.end - Date.now()) / 1000))
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0')
}
function tickRush(run) {
  if (run.end <= Date.now()) return finishRush(run)
  const el = $('#rushTime')
  if (el) el.textContent = clockText(run)
}
function finishRush(run) {
  if (run.ended) return
  run.ended = true
  go('Puzzles')
  modal(
    'Run complete',
    `<div class="result"><p>${rushNames[run.rush]}</p><div class="big gold">${run.points}</div><p>${run.errors} mistakes · Best ${pstats().rush[run.rush] || 0}</p></div>` +
      btn('Play again', 'beginPuzzles({rush:' + run.rush + '})', true) +
      btn('Review mistakes', 'beginPuzzles({review:true})') +
      btn('Family rankings', 'category=' + (run.rush === 3 ? 12 : 8 + run.rush) + ";go('Family')"),
  )
}
function puzzleRecord(win) {
  const a = lab,
    [id, r] = a.row,
    run = a.run
  if (a.outcome !== null) return
  a.outcome = win
  if (run.rush !== undefined) {
    if (win) run.points++
    else run.errors++
  }
  const e = {
    kind: 'puzzle',
    i: a.i,
    id,
    r,
    win,
    first: !a.repeat && !run.review,
    rated: !!run.rated,
    rush: run.rush,
    points: run.points,
    date: day(),
  }
  a.delta = applyPuzzle(user(), e)
  FamilySync.record(e)
  save()
}
function applyPuzzle(u, { i, id, r, win, first, rated, rush, points, date }) {
  const p = (u.puzzles ??= blankPuzzles())
  let change = 0
  if (first && !seenPuzzle(p, i, id)) {
    markPlayed(p, i, id)
    p.attempts++
    if (win) {
      p.solved++
      p.streak++
      p.best = Math.max(p.best, p.streak)
      p.hardest = Math.max(p.hardest, r)
    } else p.streak = 0
    if (rated) {
      let expected = 1 / (1 + 10 ** ((r - p.rating) / 400))
      let delta = (win ? 1 : -1) * Math.max(1, Math.round(32 * (win ? 1 - expected : expected)))
      change = Math.max(100, p.rating + delta) - p.rating
      p.rating += change
      p.rated++
    }
  }
  if (!win) p.review[id] = date + 1
  else delete p.review[id]
  if (rush !== undefined) p.rush[rush] = Math.max(points, p.rush[rush] || 0)
  return change
}
function puzzleEnd(win, msg) {
  const a = lab,
    run = a.run
  puzzleRecord(win)
  a.done = true
  a.busy = false
  a.msg = msg
  chosen = ''
  if (!win) a.miss = true
  if (run.rush === undefined) {
    paint()
    return
  }
  a.busy = true
  paint()
  delay = setTimeout(
    () => {
      if (lab !== a) return
      if ((run.rush === 2 && run.errors >= 3) || (run.rush === 3 && run.errors >= 1)) finishRush(run)
      else nextPuzzle(run)
    },
    win ? 300 : 620,
  )
}
function puzzleWrong(q, msg) {
  let a = lab
  if (a.busy || a.done) return
  if (a.run.end && Date.now() >= a.run.end) return finishRush(a.run)
  flash = q
  sound(160)
  puzzleEnd(false, msg + '. Saved for review.')
}
function puzzleMove(m) {
  let a = lab
  if (a.busy || a.done) return
  if (a.run.end && Date.now() >= a.run.end) return finishRush(a.run)
  let move = a.g.moves({ verbose: true }).find((v) => v.san === m)
  if (!move || (m !== a.san[a.pos] && !m.endsWith('#')))
    return puzzleWrong(move?.to, 'Try a different continuation')
  if (m.endsWith('#') && m !== a.san[a.pos]) a.san = a.san.slice(0, a.pos).concat(m)
  recordMove(m)
  a.pos++
  if (a.pos === a.san.length) return puzzleEnd(true, a.outcome === false ? 'Completed with help.' : 'Solved!')
  a.busy = true
  paint()
  delay = setTimeout(
    () => {
      if (lab !== a) return
      recordMove(a.san[a.pos++])
      a.busy = false
      paint()
    },
    a.run.rush !== undefined ? 160 : data.speed,
  )
}
function puzzleHint() {
  const a = lab
  if (a.busy || a.done) return
  puzzleRecord(false)
  const m = a.g.moves({ verbose: true }).find((m) => m.san === a.san[a.pos])
  chosen = m.from
  a.msg = 'Move the ' + names[m.piece] + ' on ' + m.from + '. Saved for review.'
  paint()
}
function stepPuzzle(pos) {
  let a = lab
  a.g = new Chess(a.baseFen)
  a.pos = Math.max(1, Math.min(a.san.length, pos))
  for (let i = 0; i < a.pos; i++) a.last = a.g.move(a.san[i])
  chosen = flash = ''
  a.msg = ''
  a.walk = true
  paint()
  let el = $('.solution .current')
  if (el) el.parentElement.scrollTop = el.offsetTop - el.parentElement.offsetTop
}
function revealPuzzle() {
  puzzleRecord(false)
  lab.done = true
  lab.miss = true
  stepPuzzle(1)
}
function puzzleScreen() {
  let a = lab,
    run = a.run,
    p = pstats(),
    rush = run.rush !== undefined,
    rated = run.rated && !a.repeat
  let title = a.done
    ? a.outcome
      ? 'Solved!'
      : a.walk
        ? 'Solution'
        : 'Review this one'
    : a.busy
      ? 'Opponent’s move'
      : color(a.side) + ' to move'
  let detail = a.done ? labels(a.row) : a.msg || 'Find the best continuation.'
  let rank = a.done
    ? `Puzzle ${a.row[1]}${rated ? ' · ' + (a.delta > 0 ? '+' : '') + a.delta + ' rating' : ''}`
    : a.repeat
      ? 'Previously seen · Unrated'
      : rated
        ? 'Your rating · ' + p.rating
        : 'Unrated'
  let meta = rush
    ? `<div class="row between"><span class="big green">${run.points} solved</span><b class="big gold" id="rushTime">${clockText(run)}</b></div>`
    : `<p>${rank} · Streak ${p.streak}</p>`
  let controls = ''
  if (!rush && a.done) {
    let opening = openingKeys[a.row[3]]
    controls = `<div class="stack"><small>${esc(opening.replace(/_/g, ' '))} · Lichess #${esc(a.row[0])}</small>
  <div class="moves solution">${a.san.map((m, i) => `<button class="${i + 1 === a.pos ? 'current' : ''}" onclick="stepPuzzle(${i + 1})">${esc(m)}</button>`).join('')}</div>
  <div class="actions">${btn('‹ Back', 'stepPuzzle(lab.pos-1)') + btn('Step ›', 'stepPuzzle(lab.pos+1)')}</div>
  ${!a.g.isGameOver() ? btn('Play from here · Stockfish', 'engineMenu()') : ''}
  ${btn(run.review && !run.pool.length ? 'Finish review' : 'Next puzzle ' + icon('arrow'), 'nextPuzzle(lab.run)', true)}</div>`
  } else if (!rush && !a.busy) {
    controls = `<div class="actions">${btn('Hint', 'puzzleHint()') + btn('Show solution', 'revealPuzzle()')}</div><small>Hints and reveals count as misses.</small>`
  }
  return `<div class="train lab puzzlegame"><div class="boardwrap"><div class="player"><i class="dot ${other(a.side)}"></i>${color(other(a.side))}<small>${a.last ? 'Last move · ' + esc(a.last.san) : ''}</small></div>
 <div class="board">${grid(a.g, a.side)}</div>
 <div class="player"><i class="dot ${a.side}"></i>${esc(user().name)} · ${color(a.side)}<small>${a.g.isCheckmate() ? 'Checkmate' : color(a.g.turn()) + ' to move'}</small></div></div>
 <section class="side"><div class="row between"><span class="eyebrow">${esc(run.title)}</span><button class="link" onclick="${rush ? 'finishRush(lab.run)' : "go('Puzzles')"}">${rush ? 'End run' : 'All puzzles'}</button></div>
 ${meta}<h1>${title}</h1><div class="card feedback ${a.miss ? 'error' : ''}"><div>${a.done && a.msg ? '<b>' + esc(a.msg) + '</b>' : ''}<p>${esc(detail)}</p></div></div>${controls}</section></div>`
}

let importing = false
async function packMenu() {
  await prepareCatalog()
  let n = catalog.length - 100000
  modal(
    'Puzzle packs',
    `<p>100,000 included · ${n.toLocaleString('en-US')} added</p>${n ? btn('Play imported puzzles', "beginPuzzles({pack:true,label:'Imported puzzles'})", true) : ''}
 <p>Choose an uncompressed Lichess puzzle CSV with a header and up to 10,000 rows. Duplicates are skipped by ID. Packs are shared on this tablet. Keep your CSVs to reload after reinstalling.</p>
 <input type="file" id="csvFile" onchange="importPuzzles(this.files[0])" ${packFailure || importing ? 'disabled' : ''}>
 <p id="packStatus">${packFailure ? 'Device storage is unavailable.' : importing ? 'Import in progress…' : 'Puzzle packs are separate from profile backups.'}</p>`,
  )
}
async function importPuzzles(file) {
  if (!file || importing) return
  importing = true
  const message = (t) => {
    if ($('#packStatus')) $('#packStatus').textContent = t
  }
  if ($('#csvFile')) $('#csvFile').disabled = true
  try {
    if (file.size > 5000000) throw Error('Maximum file size is 5 MB.')
    let rows = (await file.text()).trim().split(/\r?\n/)
    if (
      !rows
        .shift()
        .startsWith(
          'PuzzleId,FEN,Moves,Rating,RatingDeviation,Popularity,NbPlays,Themes,GameUrl,OpeningTags',
        ) ||
      rows.length > 10000 ||
      !rows.length
    )
      throw Error('Expected 1–10,000 rows with a Lichess CSV header.')
    let valid = [],
      skip = 0,
      invalid = 0,
      set = new Set()
    for (let i = 0; i < rows.length; i++) {
      if (i % 40 === 0) {
        message('Checking ' + i + ' of ' + rows.length + '…')
        await new Promise((r) => setTimeout(r, 5))
      }
      let [id, fen, moves, r, , , , themes, , opening] = rows[i].split(',')
      if (idIndex.has(id) || set.has(id)) {
        skip++
        continue
      }
      try {
        if (
          !/^[0-9a-zA-Z]{5}$/.test(id) ||
          !/^([1-9]\d{1,3})$/.test(r) ||
          !/^([a-h][1-8][a-h][1-8][qrbn]? ?)+$/.test(moves) ||
          moves.length > 400 ||
          fen.length > 130 ||
          !/^[-a-zA-Z0-9_ ]{0,260}$/.test(opening)
        )
          throw Error()
        const g = new Chess(fen),
          ms = moves.split(' ')
        if (
          ms.length % 2 ||
          ms.length < 2 ||
          g.isAttacked(
            g
              .board()
              .flat()
              .find((v) => v?.type === 'k' && v.color !== g.turn()).square,
            g.turn(),
          )
        )
          throw Error()
        for (let m of ms) g.move(fromUci(m))
        let labels = themes.split(' ')
        if (labels.includes('mateIn5')) labels.push('mateIn4')
        const flags = tags.reduce((bits, t, k) => (labels.includes(t) ? bits | (1 << k) : bits), 0)
        valid.push({
          id,
          fen,
          moves,
          r: +r,
          flags,
          op: opening.includes('London_System') ? 'London_System' : opening.split(' ')[0],
        })
        set.add(id)
      } catch (e) {
        invalid++
      }
    }
    if (valid.length) {
      await packIO(valid)
      addPack(valid)
    }
    if (page === 'Puzzles') render()
    message(
      valid.length +
        ' added · ' +
        skip +
        ' duplicates · ' +
        invalid +
        ' invalid. Close to refresh your collection.',
    )
  } catch (e) {
    message('Import failed. ' + e.message)
  } finally {
    importing = false
    if ($('#csvFile')) $('#csvFile').disabled = false
  }
}
