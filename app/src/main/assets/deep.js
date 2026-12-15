'use strict'
// Keep the opening lesson session intact while Studio owns the board.
const deep = (() => {
  const cases = (group) => deepLines.filter((l) => group < 0 || l.group === group)
  const indexOf = (l) => deepLines.findIndex((x) => x.id === l.id)
  const branch = (l, alt) => (alt && l.branch ? { ...l, ...l.branch, alt: true } : l)
  const groupOf = (l) => deepGroups[l.group]
  const action = (label, method, primary = false) => btn(label, 'deep.' + method, primary)
  const link = (label, method) => '<button class="link" onclick="deep.' + method + '">' + label + '</button>'
  const statFor = (l) => user().dives?.[l.id] || {}
  function update(u, e) {
    const records = (u.dives ??= {})
    const v = (records[e.id] ??= { tries: 0, best: 0 })
    if (e.learn) v.learned = true
    else {
      v.tries++
      v.best = Math.max(v.best, e.score)
      v.last = e.score
    }
  }
  function log(l, learn, score) {
    const e = { kind: 'dive', id: l.id, learn, score }
    update(user(), e)
    FamilySync.record(e)
    save()
  }
  function validate(u, check, nat) {
    if (u.dives === undefined) return
    check(u.dives && Object.getPrototypeOf(u.dives) === Object.prototype)
    for (const [k, v] of Object.entries(u.dives)) {
      check(/^[a-z0-9-]+$/.test(k) && v && nat(v.tries) && nat(v.best) && v.best <= 100)
      if (v.tries) check(nat(v.last) && v.last <= 100)
    }
  }
  function shortcut(i) {
    const course = courses.find(c => c.title === lines[i].name)
    if (course && course !== Italian) return course.entry()
    const group = deepGroups.findIndex((g) => g.name === lines[i].name)
    if (i >= built || group < 0) return ''
    if (group === 0) return Italian.entry() + action('Quick drills', 'menu(0)')
    return action(
      'Deep Dive · ' + cases(group).length + ' mistakes as ' + color(deepGroups[group].side),
      'menu(' + group + ')',
    )
  }
  function menu(group = -1) {
    openLab('deepMenu', 'Opening Deep Dive', [], 'w', { busy: true, group })
  }
  function menuUI() {
    const k = lab.group,
      all = cases(k),
      group = deepGroups[k],
      perfect = all.filter((l) => statFor(l).best === 100).length
    const review = all.filter((l) => statFor(l).tries && statFor(l).last < 100)
    const cards = deepGroups
      .map((g, i) => {
        const set = cases(i),
          n = set.filter((l) => statFor(l).best === 100).length
        return (
          '<button class="card opening" onclick="deep.menu(' +
          i +
          ')"><span class="tag">Play as ' +
          color(g.side) +
          '</span><div class="row">' +
          mini(lines.findIndex((l) => l.name === g.name)) +
          '<div><h2>' +
          g.name +
          '</h2><p>' +
          g.plan +
          '</p></div></div><p>' +
          g.focus +
          '</p><div class="row between"><small>' +
          n +
          ' / ' +
          set.length +
          ' perfect</small><span class="link">Explore ' +
          icon('arrow') +
          '</span></div></button>'
        )
      })
      .join('')
    const lessons = all
      .map((l, i) => {
        const v = statFor(l),
          n = indexOf(l)
        return (
          '<article class="card stack"><div class="row between"><span class="eyebrow">Lesson 0' +
          (i + 1) +
          '</span><small class="gold">' +
          (v.tries ? 'Best ' + v.best + '%' : v.learned ? 'Studied' : 'New') +
          '</small></div><h2>' +
          l.title +
          '</h2><p>' +
          moveName(l.pre.split(' ').length, l.error) +
          ' · ' +
          (l.branch
            ? '2 replies to study'
            : l.steps.length + (l.steps.length === 1 ? ' move' : ' moves') + ' to find') +
          '</p><div class="actions">' +
          action('Learn', 'learn(' + n + ')', !v.learned) +
          action('Practice', 'single(' + n + ')', v.learned) +
          '</div></article>'
        )
      })
      .join('')
    return (
      (k === 0 ? Italian.entry() : '') +
      '<section class="dives"><div class="row between"><span class="eyebrow">' +
      esc(user().name) +
      ' · ' +
      perfect +
      ' / ' +
      all.length +
      ' perfect</span>' +
      link(group ? 'All openings' : 'Studio', group ? 'menu()' : 'exit()') +
      '</div>' +
      header(
        group ? group.name + ' · ' + color(group.side) : 'Opening Deep Dive',
        group
          ? group.focus
          : 'Learn why a move fails. Then spot the mistake and play the response from memory.',
      ) +
      '<div class="grid">' +
      (group ? lessons : cards) +
      '</div><div class="card stack drillbox"><h2>Can you spot the difference?</h2><p>Some opponents play a good move. Decide whether the tactic works before touching a piece. Only unaided first tries earn points.</p><div class="actions">' +
      action(group ? 'Mix this opening' : 'Mix all openings', 'mixRound(' + k + ')', true) +
      (review.length ? action('Retry misses · ' + review.length, 'mixRound(' + k + ',true)') : '') +
      '</div></div></section>'
    )
  }
  const moveName = (ply, san) => 1 + Math.floor(ply / 2) + (ply % 2 ? '…' : '. ') + san
  function history(arr) {
    return arr.map((m, i) => (i % 2 ? m : moveName(i, m))).join(' ')
  }
  function learn(i) {
    const l = deepLines[i]
    openLab('deep', l.title, l.pre.split(' '), groupOf(l).side, {
      l,
      guide: true,
      phase: 'compare',
      busy: true,
      view: 'before',
      k: 0,
    })
  }
  function position(a, arr) {
    const g = new Chess()
    a.last = null
    for (const m of arr) a.last = g.move(m)
    a.g = g
    chosen = flash = ''
    a.msg = ''
  }
  function compare(view) {
    const a = lab,
      l = a.l,
      arr = l.pre.split(' ')
    a.view = view
    if (view !== 'before') arr.push(view === 'normal' ? l.normal[0] : l.error)
    position(a, arr)
    paint()
  }
  function replay(delta) {
    const a = lab,
      arr = a.l.pre.split(' ')
    const n = Math.max(0, Math.min(arr.length, a.g.history().length + delta))
    a.view = n === arr.length ? 'before' : 'replay'
    position(a, arr.slice(0, n))
    paint()
  }
  function single(i, alt = false) {
    const l = branch(deepLines[i], alt)
    begin({ group: l.group, list: [{ l }], index: 0, results: [], single: true })
  }
  function mixRound(k, review = false) {
    let list = cases(k)
      .filter((l) => !review || statFor(l).last < 100)
      .map((l) => ({ l: branch(l, Math.random() < 0.5) }))
    if (!list.length) return menu(k)
    for (const group of new Set(list.map((q) => q.l.group))) {
      list.push({ l: random(list.filter((q) => q.l.group === group)).l, sound: true })
    }
    begin({ group: k, list: mix(list), index: 0, results: [] })
  }
  function begin(round) {
    const { l, sound } = round.list[round.index],
      move = sound ? l.normal[0] : l.error
    openLab('deep', l.title, [...l.pre.split(' '), move], groupOf(l).side, {
      l,
      round,
      sound,
      k: 0,
      phase: round.single ? 'solve' : 'judge',
      busy: !round.single,
    })
  }
  function judge(punish) {
    const a = lab
    if (a.phase !== 'judge') return
    a.marks.push(punish !== !!a.sound)
    if (a.sound) return finish()
    a.phase = 'solve'
    a.busy = false
    a.msg = punish ? 'Yes. Now find the response.' : 'There is a tactic here. Look again and play the response.'
    paint()
  }
  function solve(alt = false) {
    const a = lab
    a.l = branch(deepLines[indexOf(a.l)], alt)
    position(a, [...a.l.pre.split(' '), a.l.error])
    a.k = 0
    a.phase = 'solve'
    a.busy = false
    a.done = false
    a.miss = false
    a.hint = 0
    a.marks = []
    paint()
  }
  function undo() {
    const a = lab
    if (!a.guide || !a.k) return
    a.k--
    position(a, [
      ...a.l.pre.split(' '),
      a.l.error,
      ...a.l.steps.slice(0, a.k).flatMap((x) => x.slice(0, 1).concat(x[3] ? [x[3]] : [])),
    ])
    a.marks.pop()
    a.phase = 'solve'
    a.busy = a.done = a.miss = false
    paint()
  }
  function guideMove() {
    if (lab?.type !== 'deep' || lab.phase !== 'solve' || (!lab.guide && lab.hint !== 2)) return null
    return lab.g.moves({ verbose: true }).find((m) => m.san === lab.l.steps[lab.k][0])
  }
  function hint() {
    const a = lab
    if (a.phase !== 'solve') return
    a.hint = 1
    a.miss = true
    a.msg = a.l.steps[a.k][1]
    paint()
  }
  function reveal() {
    const a = lab
    if (a.phase !== 'solve') return
    a.hint = 2
    a.miss = true
    a.msg = 'Play ' + a.l.steps[a.k][0] + '. ' + a.l.steps[a.k][2]
    paint()
  }
  function move(san) {
    const a = lab
    if (a.phase !== 'solve' || a.busy) return
    const [target, cue, why, reply, note] = a.l.steps[a.k]
    if (san !== target) {
      const reason = !a.k && a.l.wrong?.[san]
      return rejectLab(
        reason || san + ' is legal. Try the lesson’s continuation.' + (a.guide || a.miss ? ' ' + cue : ''),
        a.g.moves({ verbose: true }).find((m) => m.san === san)?.to,
      )
    }
    a.marks.push(!a.miss)
    recordMove(san)
    a.miss = false
    a.hint = 0
    if (reply) recordMove(reply)
    a.k++
    if (a.k === a.l.steps.length) return finish()
    a.msg = a.guide ? reply + ' · ' + note : ''
    paint()
  }
  function finish() {
    const a = lab,
      l = a.l
    if (a.done) return
    a.done = a.busy = true
    a.phase = 'result'
    a.msg = ''
    if (a.guide) log(l, true, 0)
    else {
      const hits = a.marks.filter(Boolean).length,
        total = a.marks.length
      a.points = pct(hits, total)
      a.round.results.push({ hits, total, l, sound: a.sound })
      if (!a.sound) log(l, false, a.points)
    }
    paint()
  }
  function next() {
    const r = lab.round
    if (++r.index < r.list.length) return begin(r)
    openLab('deepSummary', 'Round complete', [], 'w', { round: r, busy: true })
  }
  function summary() {
    const r = lab.round,
      n = r.results.reduce((s, x) => s + x.hits, 0),
      d = r.results.reduce((s, x) => s + x.total, 0)
    return (
      '<section class="stack dives"><div class="eyebrow">Deep Dive · ' +
      esc(user().name) +
      '</div>' +
      header(
        pct(n, d) + '% · ' + n + ' of ' + d + ' decisions',
        n === d
          ? 'Perfect round. Every decision was right on the first try.'
          : 'Revisit a position below for the explanation.',
      ) +
      r.results
        .map(
          (x) =>
            '<button class="card row between" onclick="deep.learn(' +
            indexOf(x.l) +
            ')"><div><small>' +
            groupOf(x.l).name +
            '</small><h3>' +
            (x.sound ? 'No tactic · ' + x.l.normal[0] : x.l.title) +
            '</h3></div><b class="gold">' +
            x.hits +
            ' / ' +
            x.total +
            '</b></button>',
        )
        .join('') +
      '<div class="actions">' +
      action('Lessons', 'menu(' + r.group + ')') +
      action('New round', 'mixRound(' + r.group + ')', true) +
      '</div></section>'
    )
  }
  function panel(a, l) {
    const k = indexOf(l),
      n = l.pre.split(' ').length
    if (a.phase === 'compare') {
      const v = a.view
      const tabs = [
        ['before', 'Position'],
        ['normal', l.normal[0]],
        ['error', l.error + '?'],
      ]
      return (
        '<div class="mode row">' +
        tabs
          .map(
            ([id, label]) =>
              '<button class="' +
              (id === v ? 'on' : '') +
              '" onclick="deep.compare(\'' +
              id +
              '\')">' +
              label +
              '</button>',
          )
          .join('') +
        '</div>' +
        '<p>' +
        (v === 'replay'
          ? history(a.g.history()) || 'Starting position'
          : v === 'before'
            ? l.setup
            : v === 'normal'
              ? l.normal[1]
              : l.why) +
        '</p>' +
        (['before', 'replay'].includes(v)
          ? '<div class="row between">' +
            link('← Back', 'replay(-1)') +
            link('Replay from start', 'replay(-100)') +
            link('Step →', 'replay(1)') +
            '</div>'
          : '') +
        (v === 'error' && l.branch
          ? '<small>Choose the opponent’s reply to study</small><div class="actions">' +
            action('After ' + l.steps[l.branch.at][3], 'solve()', true) +
            action('After ' + l.branch.steps[l.branch.at][3], 'solve(true)') +
            '</div>'
          : v === 'error'
            ? action('Play the response', 'solve()', true)
            : v === 'normal'
              ? action('Compare ' + l.error + '?', "compare('error')", true)
              : action('See ' + moveName(n, l.normal[0]), "compare('normal')", true))
      )
    }
    if (a.phase === 'judge')
      return (
        '<h2>Does the tactic work?</h2><p>Decide what changed after the last move.</p><div class="actions">' +
        action('No tactic', 'judge(false)') +
        action('Punish it', 'judge(true)') +
        '</div>'
      )
    if (a.phase === 'solve') {
      const step = l.steps[a.k]
      return (
        '<div class="row between"><h2>' +
        (a.guide ? 'Play ' + step[0] : color(a.side) + ' to move') +
        '</h2><small>Move ' +
        (a.k + 1) +
        ' / ' +
        l.steps.length +
        '</small></div>' +
        (a.msg ? '<p class="' + (a.miss ? 'gold' : '') + '" role="status">' + esc(a.msg) + '</p>' : '') +
        (a.guide
          ? '<p>' +
            step[2] +
            '</p><div class="actions">' +
            (a.k ? action('Back one move', 'undo()') : action('Compare again', 'learn(' + k + ')')) +
            action('Play for me', "move('" + step[0] + "')", true) +
            '</div>'
          : '<div class="actions">' + action('Hint', 'hint()') + action('Show move', 'reveal()') + '</div>')
      )
    }
    const r = a.round,
      last = l.steps[l.steps.length - 1]
    const title = a.guide
      ? 'Lesson complete'
      : (a.points === 100 ? 'Perfect · ' : 'Practice · ') + a.points + '%'
    const why = a.sound ? l.normal[1] : (last[4] ? last[3] + ' · ' + last[4] + ' ' : '') + l.takeaway
    return (
      '<h2 class="gold">' +
      title +
      '</h2><p>' +
      (a.sound ? 'The tactic is off. ' : '') +
      why +
      '</p>' +
      (!a.guide && !a.sound ? '<small>' + l.why + '</small>' : '') +
      '<div class="actions">' +
      action('Review', 'learn(' + k + ')') +
      (a.guide
        ? action('Practice', 'single(' + k + ',' + !!l.alt + ')', true)
        : r.single
          ? action('Mix opening', 'mixRound(' + l.group + ')', true)
          : action(r.index + 1 < r.list.length ? 'Next position' : 'Round score', 'next()', true)) +
      '</div>' +
      '<div class="row between">' +
      (a.guide && l.branch
        ? link('Other reply', 'solve(' + !l.alt + ')')
        : r?.single
          ? link('Retry', 'single(' + k + ',' + !!l.alt + ')')
          : '') +
      link('Play on vs Stockfish', 'engine()') +
      '</div>'
    )
  }
  function screen() {
    const a = lab
    if (a.type === 'deepMenu') return menuUI()
    if (a.type === 'deepSummary') return summary()
    const l = a.l,
      g = groupOf(l),
      arr = a.g.history(),
      r = a.round,
      last = arr.length ? moveName(arr.length - 1, arr.at(-1)) : 'Start'
    return (
      '<div class="train lab deepgame"><div class="boardwrap"><div class="player"><i class="dot ' +
      other(g.side) +
      '"></i>' +
      color(other(g.side)) +
      '<small>Last move · ' +
      last +
      '</small></div><div class="board">' +
      grid(a.g, a.side) +
      '</div><div class="player"><i class="dot ' +
      g.side +
      '"></i>You · ' +
      color(g.side) +
      '<small>' +
      g.name +
      '</small></div></div>' +
      '<section class="side"><div class="row between"><span class="eyebrow">' +
      (a.guide ? l.title : r.single ? 'Practice' : 'Position ' + (r.index + 1) + ' / ' + r.list.length) +
      '</span>' +
      link('Lessons', 'menu(' + l.group + ')') +
      '</div>' +
      panel(a, l) +
      '<details><summary>Move history</summary><p>' +
      history(arr) +
      '</p></details></section></div>'
    )
  }
  function engine() {
    playEngine(lab.g.history(), lab.side, 1)
  }
  return {
    undo,
    log,
    screen,
    update,
    validate,
    menu,
    shortcut,
    learn,
    compare,
    solve,
    guideMove,
    hint,
    reveal,
    move,
    judge,
    single,
    mixRound,
    next,
    replay,
    engine,
    exit: studio,
  }
})()
