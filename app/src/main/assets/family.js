'use strict'
// Derived from existing profiles. No separate counters to migrate or reset.
let category = 0,
  challenge = 0
const boards = [
  ['Perfect lines', 'Each built-in variation counts once, after a full 100% Practice or Test run.'],
  ['Accuracy', 'First-try moves across all recorded full attempts on built-in lines. Hints count as misses.'],
  ['Studio XP', 'Total XP earned in Studio activities, including daily challenges.'],
  ['Daily streak', 'Consecutive daily challenges completed. Finish today’s set to keep yesterday’s streak.'],
  ['Head-to-head', 'Compare personal bests on one full variation. Everyone plays the same side.'],
  ...puzzleRanks,
]
const cup = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8" aria-hidden="true"><path d="M6 3h12v5q0 7-6 7T6 8zM6 5H2q0 6 5 6M18 5h4q0 6-5 6M12 15v5m-5 1h10"/></svg>`
function familyLink() {
  return `<button class="link gold familyLink" onclick="go('Family')">${cup} Family leaderboard</button>`
}
function standings() {
  const rows = data.users
    .map((u, id) => {
      const records = Object.entries(u.stats)
        .filter(([k]) => +k < built)
        .map(([, t]) => t)
      const a = u.ach || {},
        duel = u.stats[challenge]
      let hits = 0,
        played = 0
      for (const t of records)
        for (const [n, d] of Object.values(t.boxes)) {
          hits += n
          played += d
        }
      const score = [
        records.length ? records.filter((t) => t.best === 100).length : null,
        played ? Math.floor((1000 * hits) / played) / 10 : null,
        a.xp ?? null,
        a.last == null ? null : a.last >= day() - 1 ? a.streak : 0,
        duel?.best ?? null,
        ...puzzleRankValues(u),
      ][category]
      const detail = [
        records.length + ' of ' + built + ' variations tried',
        hits + ' of ' + played + ' correct moves',
        (a.traps || 0) + ' perfect tactical drills',
        a.last === day() ? 'Today’s challenge complete' : 'Today’s challenge open',
        duel
          ? duel.tries + (duel.tries === 1 ? ' attempt' : ' attempts') + ' · Latest ' + duel.last + '%'
          : '',
      ][category]
      return {
        id,
        name: u.name,
        score,
        detail: category >= 5 ? (u.puzzles?.solved || 0) + ' puzzles solved' : detail,
      }
    })
    .sort((a, b) => (b.score ?? -1) - (a.score ?? -1) || a.name.localeCompare(b.name))
  let rank = 0
  rows.forEach((r, i) => {
    if (r.score === null) return
    if (!i || rows[i - 1].score !== r.score) rank = i + 1
    r.rank = rank
  })
  return rows
}
function pickBoard(k) {
  category = k
  render()
}
function familyBoard() {
  const rows = standings(),
    duel = category === 4,
    l = lines[challenge]
  const unit = [' lines', '%', ' XP', ' days', '%'][category] || ''
  const prompt =
    [
      'Finish a full line',
      'Finish a full line',
      'Try a Studio activity',
      'Complete a daily challenge',
      'Play this line',
    ][category] || 'Play this mode'
  const leaders = rows.filter((r) => r.rank === 1).length
  return `<section class="family">
    <div class="row between wrap">
      <div><div class="eyebrow">${rows.length} ${rows.length === 1 ? 'player' : 'players'} · ${FamilySync.connected() ? 'Family Sync' : 'This device'}</div><h1>Family leaderboard</h1></div>
      <button class="btn" onclick="profileForm(false)">+ Add player</button>
    </div>
    ${FamilySync.connected() ? FamilySync.button() : ''}
    <div class="filters">${boards.map(([n], k) => `<button aria-pressed="${k === category}" class="${k === category ? 'on' : ''}" onclick="pickBoard(${k})">${n}</button>`).join('')}</div>
    <p>${boards[category][1]}</p>
    ${
      duel
        ? `<div class="card duel">
      ${mini(challenge)}
      <label>Choose variation
        <select aria-label="Choose variation" onchange="challenge=+this.value;render()">${lines.map((v, k) => `<option value="${k}" ${k === challenge ? 'selected' : ''}>${esc(v.name + ' · ' + v.variation + ' · ' + color(v.side))}</option>`).join('')}</select>
      </label>
      <button class="btn primary" onclick="start(challenge,'Practice')">Play as ${color(l.side)}</button>
    </div>`
        : ''
    }
    <div class="ranks">${rows
      .map((r) => {
        const active = r.id === data.active,
          top = r.rank === 1 && r.score > 0
        return `<article class="card standing ${top ? 'winner' : ''} ${active ? 'activePlayer' : ''}">
       <span class="place">${r.rank ? '#' + r.rank : '—'}</span>
       <span class="avatar">${esc(Array.from(r.name)[0].toUpperCase())}</span>
       <div><h3>${esc(r.name)} ${active ? '<span class="tag">You</span>' : ''}</h3>
       <small>${r.rank ? esc(r.detail) : prompt}</small></div>
       <div class="points">${top ? cup : ''}${r.score === null ? '—' : r.score + (r.score === 1 ? unit.replace(/s$/, '') : unit)}</div>
       ${active ? '' : `<button class="btn" aria-label="Switch to ${esc(r.name)}" onclick="familySwitch(${r.id})">Switch</button>`}
      </article>`
      })
      .join('')}</div>
    <small>${rows.length === 1 ? 'Add another player to start a family competition.' : leaders > 1 ? 'Tied players share first place.' : 'Equal scores share a rank.'} ${duel ? 'Switch players here between attempts.' : 'Unranked players appear last.'}</small>
  </section>`
}
function familySwitch(i) {
  data.active = i
  save()
  restore()
  render()
}
function compareResult() {
  challenge = s.id
  category = 4
  go('Family')
}
