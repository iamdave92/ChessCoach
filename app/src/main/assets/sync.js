'use strict'
// Credentials are local to this installation. Never included in progress or backups.
const FamilySync = (() => {
  // Only a paired device has an outbox. The owner is pinned by its Firebase UID in Firestore rules.
  const authKey = 'openingCoachDevice5'
  const copy = (x) => JSON.parse(JSON.stringify(x))
  const random = () =>
    Array.from(crypto.getRandomValues(new Uint8Array(32)), (x) => x.toString(16).padStart(2, '0')).join('')
  let device = JSON.parse(localStorage.getItem(authKey) || 'null')
  let token = '',
    until = 0,
    timer,
    busy = false,
    last = 0,
    problem = '',
    stale = false,
    pendingPull = false
  const connected = () => !!device && data._family?.uid === device.uid
  function check(ok, msg = 'Invalid family data. Local progress was kept.') {
    if (!ok) throw Error(msg)
  }
  function storeDevice(d) {
    localStorage.setItem(authKey, JSON.stringify(d))
    device = d
  }
  function backup() {
    const { _family, ...plain } = data
    return JSON.stringify(plain)
  }
  function persist() {
    check(!stale, 'Another window is active. Reload this window.')
    localStorage.setItem(key, JSON.stringify(data))
    if (connected() && data._family.queue.length) schedule(1800)
  }
  function record(e) {
    if (!connected()) return
    const f = data._family
    if (e.line >= built) e.custom = data.custom[e.line - built].fid
    if (e.daily || e.ids) e.lines = data.custom.map((l) => l.fid)
    f.queue.push(copy({ ...e, u: user().fid, n: ++f.n }))
  }
  function addUser(u) {
    if (connected()) {
      u.fid = random()
      record({ kind: 'add', player: u })
    }
  }
  function addLine(l) {
    if (connected()) {
      l.fid = random()
      record({ kind: 'import', item: l })
    }
  }
  function book(b, path, cut = false) {
    if (!connected()) return
    b.fid ??= random()
    record({ kind: 'book', fid: b.fid, name: b.name, side: b.side, path, cut })
  }
  function unique(users, u, name) {
    const used = (x) => users.some((v) => v !== u && v.name === x)
    let n = 1,
      x = name
    while (used(x)) x = name + ' (' + ++n + ')'
    return x
  }
  function mapLine(h, i, ids) {
    if (i < built) return i
    const j = h.custom.findIndex((l) => l.fid === ids[i - built])
    check(j >= 0)
    return built + j
  }
  // Replay only this device's unseen actions against the latest family revision.
  function appendProfiles(h, part) {
    const offset = h.custom.length,
      shift = (i) => (i < built ? i : i + offset)
    h.custom.push(...part.custom)
    for (const u of part.users) {
      u.name = unique(h.users, u, u.name)
      u.stats = Object.fromEntries(Object.entries(u.stats).map(([i, t]) => [shift(+i), t]))
      if (u.pool) u.pool = u.pool.map(shift)
      for (const t of u.daily?.tasks || []) if (['new', 'weak', 'review'].includes(t[0])) t[1] = shift(t[1])
      h.users.push(u)
    }
  }
  function apply(h, e) {
    if (e.kind === 'append') {
      appendProfiles(h, e.part)
      return
    }
    const u = h.users.find((x) => x.fid === e.u)
    if (e.kind === 'add') {
      if (!h.users.some((x) => x.fid === e.player.fid))
        h.users.push({ ...e.player, name: unique(h.users, null, e.player.name) })
      return
    }
    check(u)
    if (e.kind === 'import') {
      if (!h.custom.some((l) => l.fid === e.item.fid)) h.custom.push(e.item)
    } else if (e.kind === 'rename') u.name = unique(h.users, u, e.name)
    else if (e.kind === 'line') {
      if (e.custom) e.line = mapLine(h, built, [e.custom])
      applyLine(u, e)
    } else if (e.kind === 'puzzle') applyPuzzle(u, e)
    else if (e.kind === 'dive') deep.update(u, e)
    else if (e.kind === 'pool') u.pool = e.ids.map((i) => mapLine(h, i, e.lines))
    else if (e.kind === 'book') {
      const list = (u.books ??= [])
      let b = list.find((v) => v.fid === e.fid)
      if (!b) {
        b = { fid: e.fid, name: e.name, side: e.side, paths: [] }
        list.push(b)
      }
      if (e.cut) b.paths = b.paths.filter((p) => !prefix(e.path, p))
      else if (e.path && !b.paths.some((p) => prefix(e.path, p)))
        b.paths = b.paths.filter((p) => !prefix(p, e.path)).concat([e.path])
    } else if (e.kind === 'daily' || e.kind === 'reward') {
      if (e.daily) {
        const d = e.daily
        if (u.daily && (u.daily.date > d.date || (u.daily.date === d.date && u.daily.k >= d.k))) return
        for (const t of d.tasks)
          if (['new', 'weak', 'review'].includes(t[0])) t[1] = mapLine(h, t[1], e.lines)
        u.daily = d
        if (d.k === 17) {
          const a = (u.ach ??= {})
          a.streak = a.last === d.date - 1 ? a.streak + 1 : 1
          a.last = d.date
        }
      }
      if (e.kind === 'reward') {
        const a = (u.ach ??= {})
        a.xp = (a.xp || 0) + e.points
        if (e.award) a[e.award] = (a[e.award] || 0) + 1
      }
    } else throw Error('App update required')
  }
  function validate(h) {
    check(h.schema === 1 && h.catalog === built && h.users.length && h.acks && typeof h.acks === 'object')
    check(h.users.every((u) => u.session == null))
    const ids = [...h.users, ...h.custom, ...h.users.flatMap((u) => u.books || [])].map((x) => x.fid)
    check(ids.every((x) => /^[a-f0-9]{64}$/.test(x)) && new Set(ids).size === ids.length)
    validateData({
      version: 1,
      catalog: built,
      users: h.users,
      custom: h.custom,
      theme: 0,
      speed: 550,
      active: 0,
    })
    return h
  }
  function seed() {
    const h = copy({ schema: 1, catalog: built, acks: {}, users: data.users, custom: data.custom })
    for (const x of [...h.users, ...h.custom, ...h.users.flatMap((u) => u.books || [])]) x.fid = random()
    for (const u of h.users) {
      u.session = null
      delete u.reviewId
      delete u.chessCom
    }
    return validate(h)
  }
  function install(h, mode) {
    const f = mode === 'sync' ? data._family : { uid: device.uid, n: h.acks[device.uid] || 0, queue: [] }
    let part,
      offset = h.custom.length
    if (mode === 'keep') {
      part = seed()
      f.queue.push({ kind: 'append', part: copy(part), n: ++f.n })
      appendProfiles(h, part)
      check(
        new TextEncoder().encode(JSON.stringify(h)).length < 895000,
        'Combined family is too large. Export a backup and choose which profiles to keep.',
      )
    }
    const oldIds = data.custom.map((l) => l.fid)
    if (mode === 'sync' && challenge >= built) challenge = mapLine(h, challenge, oldIds)
    for (const [i, u] of h.users.entries()) {
      const old =
        mode === 'seed' ? data.users[i] : mode === 'sync' ? data.users.find((v) => v.fid === u.fid) : null
      u.session = old?.session ? copy(old.session) : null
      if (part && part.users.includes(u)) {
        const source = data.users[part.users.indexOf(u)]
        u.session = source.session ? copy(source.session) : null
        if (u.session && u.session.id >= built) u.session.id += offset
      }
      // Game review preferences belong to this device.
      const local=part && part.users.includes(u) ? data.users[part.users.indexOf(u)] : old
      if (local?.chessCom) u.chessCom=local.chessCom
      if (local?.reviewId) u.reviewId=local.reviewId
      if (u.session && mode === 'sync') u.session.id = mapLine(h, u.session.id, oldIds)
    }
    const active = part
      ? h.users.length - part.users.length + data.active
      : mode === 'seed'
        ? data.active
        : mode === 'sync'
          ? Math.max(
              0,
              h.users.findIndex((u) => u.fid === user().fid),
            )
          : 0
    const next = {
      ...data,
      active,
      users: h.users,
      custom: h.custom,
      _family: { ...f, queue: part ? f.queue : [], last: Date.now() },
    }
    validateData(next)
    check(!stale)
    localStorage.setItem(key, JSON.stringify(next))
    data = next
    populate()
    restore()
    if (mode !== 'sync') {
      challenge = 0
      go('Home')
    } else render()
    pendingPull = false
    if (part) schedule(500)
  }
  const db = () => 'projects/' + device.project + '/databases/(default)/documents'
  const endpoint = () => 'https://firestore.googleapis.com/v1/' + db()
  const str = (stringValue) => ({ stringValue })
  async function request(url, opts) {
    const c = new AbortController(),
      timeout = setTimeout(() => c.abort(), 15000)
    try {
      const r = await fetch(url, {
        ...opts,
        signal: c.signal,
        redirect: 'error',
        credentials: 'omit',
        cache: 'no-store',
        referrerPolicy: 'no-referrer',
      })
      const j = await r.json()
      if (!r.ok) {
        const e = Error(
          {
            400: 'Check the project, API key and anonymous sign-in.',
            401: 'Device sign-in expired.',
            403: 'Access denied. Check rules, invitation or device access.',
            404: 'Family or database unavailable.',
            429: 'Service limit reached. Try later.',
          }[r.status] || 'Service unavailable. Try again later.',
        )
        e.code = j.error?.status || r.status
        throw e
      }
      return j
    } catch (e) {
      if (e.code && e.name === 'Error') throw e
      throw Error('Connection unavailable. Progress is saved locally.')
    } finally {
      clearTimeout(timeout)
    }
  }
  async function register(project, api, label, role, invite) {
    check(
      /^[a-z][a-z0-9-]{4,28}[a-z0-9]$/.test(project) && /^AIza[\w-]{35}$/.test(api),
      'Check the project ID and web API key.',
    )
    const j = await request('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=' + api, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ returnSecureToken: true }),
    })
    check(/^[A-Za-z0-9_-]{6,128}$/.test(j.localId) && j.refreshToken && j.idToken)
    storeDevice({ uid: j.localId, project, api, label, role, refresh: j.refreshToken, invite })
    token = j.idToken
    until = Date.now() + 3300000
  }
  async function firestore(path, body) {
    check(!stale && device, 'Reload this app.')
    if (!token || Date.now() > until) {
      const j = await request('https://securetoken.googleapis.com/v1/token?key=' + device.api, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(device.refresh),
      })
      check(j.user_id === device.uid && j.id_token)
      storeDevice({ ...device, refresh: j.refresh_token || device.refresh })
      token = j.id_token
      until = Date.now() + 3300000
    }
    const headers = { Authorization: 'Bearer ' + token }
    if (body) headers['Content-Type'] = 'application/json'
    try {
      return await request(endpoint() + path, {
        headers,
        method: body ? 'POST' : 'GET',
        body: body ? JSON.stringify(body) : undefined,
      })
    } catch (e) {
      if (e.code === 'UNAUTHENTICATED') until = 0
      throw e
    }
  }
  const commit = (...writes) => firestore(':commit', { writes })
  const create = (path, fields) => ({
    update: { name: db() + '/' + path, fields },
    currentDocument: { exists: false },
  })
  const load = () => firestore('/family/progress')
  const decode = (doc) => validate(JSON.parse(doc.fields.payload.stringValue))
  async function upload(h, doc) {
    const payload = JSON.stringify(validate(h))
    check(
      new TextEncoder().encode(payload).length < 900000,
      'Family storage limit reached. Export a backup. Your changes remain on this device.',
    )
    const w = create('family/progress', {
      payload: str(payload),
      rev: { integerValue: String(doc ? Number(doc.fields.rev.integerValue) + 1 : 1) },
    })
    if (doc) w.currentDocument = { updateTime: doc.updateTime }
    await commit(w)
  }
  function safe() {
    return (
      ['Home', 'Family', 'Progress', 'Openings'].includes(page) &&
      (!$('#overlay').innerHTML || $('#syncStatus'))
    )
  }
  async function exchange() {
    for (let tries = 0; tries < 4; tries++) {
      const doc = await load(),
        h = decode(doc),
        f = data._family
      check(connected() && !stale)
      const n = f.n,
        ack = h.acks[device.uid] || 0
      check(ack <= n, 'A newer device session exists. Reload before syncing.')
      if (n > ack) {
        const batch = copy(f.queue.filter((e) => e.n > ack))
        check(batch.length === n - ack)
        for (const e of batch) apply(h, e)
        h.acks[device.uid] = n
        try {
          await upload(h, doc)
        } catch (e) {
          if (['FAILED_PRECONDITION', 'ABORTED', 409].includes(e.code)) continue
          throw e
        }
      }
      check(!stale)
      if (safe() && f.n === n) install(h, 'sync')
      else {
        f.queue = f.queue.filter((e) => e.n > n)
        f.last = Date.now()
        persist()
        pendingPull = true
      }
      return
    }
    throw Error('Another device is updating. Will retry.')
  }
  function status() {
    if (stale) return 'Reload this window'
    if (busy) return 'Connecting…'
    if (!connected()) return device ? 'Finish setup' : 'Off'
    const count = data._family.queue.length
    if (problem || !navigator.onLine) return 'Paused · ' + count + ' pending'
    if (count) return count + ' pending'
    if (pendingPull) return 'Refresh at Home'
    return (
      'Synced ' + new Date(data._family.last).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    )
  }
  function button() {
    return (
      '<button class="btn syncButton" onclick="FamilySync.open()">Family Sync <small class="syncLabel">' +
      esc(status()) +
      '</small></button>'
    )
  }
  const action = (name, method, primary = false) => btn(name, 'FamilySync.' + method + '()', primary)
  const form = (label, id, placeholder) =>
    '<label>' +
    label +
    '</label><input id="' +
    id +
    '" placeholder="' +
    placeholder +
    '" maxlength="100" autocomplete="off" autocapitalize="none" spellcheck="false">'
  const field = (id) => $('#' + id).value.trim()
  function refresh() {
    document.querySelectorAll('.syncLabel').forEach((l) => (l.textContent = status()))
    if ($('#syncStatus')) $('#syncStatus').textContent = problem || status()
  }
  function open() {
    if (stale)
      return modal(
        'Another window is active',
        '<p>Reload to use the latest saved progress.</p>' + btn('Reload', 'location.reload()', true),
      )
    if (busy)
      return modal(
        'Family Sync',
        '<p id="syncStatus">Connecting…</p>' + action('Back to Family Sync', 'open'),
      )
    let html = '<p id="syncStatus" role="status">' + esc(problem || status()) + '</p>'
    if (!connected() && !['Home', 'Family', 'Progress', 'Openings'].includes(page)) {
      return modal(
        'Family Sync',
        '<p>Return Home to connect a device. Completed results will be shared. Your unfinished board stays on this device.</p>' +
          btn('Back', 'closeModal()', true),
      )
    }
    if (!device) {
      html +=
        '<p>Play locally for free. Only paired devices share profiles, completed results and the leaderboard. No player accounts are needed.</p>' +
        action('Join with invitation', 'joinForm', true) +
        action('Set up a private family', 'ownerForm') +
        btn('Keep playing locally', 'closeModal()')
    } else if (!connected()) {
      html += '<p>' + esc(device.project) + ' · ' + esc(device.label) + '</p>'
      if (device.role === 'owner')
        html +=
          '<p>Publish the generated rules in your dedicated Firestore database. Then start with the profiles on this device. An existing family cannot be overwritten.</p>' +
          action('Show my Firestore rules', 'rules') +
          action('Start with these profiles', 'seedNow', true) +
          action('Recover existing family', 'recover')
      else
        html +=
          '<p>Keep local players as separate profiles or replace them with the family copy. Matching names get a number. Use replace for a fresh install or a duplicate backup.</p>' +
          btn('Export local backup', 'backup()') +
          action('Join and keep local profiles', 'keep', true) +
          action('Join and replace local profiles', 'joinNow')
      html += action('Cancel setup', 'leave')
    } else {
      html +=
        '<p>' + esc(device.label) + ' · ' + esc(device.project) + '</p>' + action('Sync now', 'now', true)
      if (device.role === 'owner')
        html +=
          action('Invite a device', 'invite') +
          action('Manage devices', 'devices') +
          action('Show my Firestore rules', 'rules')
      html +=
        '<small>Results sync after play. Return Home to load family changes. Active boards and display preferences stay here.</small>' +
        action('Disconnect this device', 'leave')
    }
    modal('Family Sync', html)
  }
  function ownerForm() {
    modal(
      'Set up a private family',
      '<p>Use a dedicated Firebase Spark project with Anonymous sign-in and a default Firestore database in production mode. Enter the web app details here. Never enter a password or service account key.</p>' +
        form('Project ID', 'project', 'your-project-id') +
        form('Web API key', 'api', 'AIza…') +
        form('Device name', 'label', 'Family tablet') +
        '<p>The next step signs this device in anonymously. Progress stays local until you publish rules and start sync.</p>' +
        action('Prepare private rules', 'prepare', true),
    )
  }
  function joinForm() {
    modal(
      'Join family',
      '<p>Paste the single-use invitation from a trusted family owner. Paired devices can read and change all family profiles. Choose whether to keep local profiles after checking the invitation. Save a backup first.</p>' +
        btn('Export local backup', 'backup()') +
        '<textarea rows="4" id="invite" autocapitalize="none" spellcheck="false" placeholder="Paste invitation"></textarea>' +
        form('Device name', 'label', 'My iPhone') +
        action('Check invitation details', 'prepareJoin', true),
    )
  }
  async function run(fn, quiet = false) {
    if (busy || stale) return
    busy = true
    problem = ''
    refresh()
    if (!quiet) {
      modal('Family Sync', '<p id="syncStatus">Connecting…</p>')
      $('#overlay .close').style.visibility = 'hidden'
    }
    let done
    try {
      done = await fn()
    } catch (e) {
      problem = e.message || 'Try again when connected.'
    } finally {
      busy = false
      last = Date.now()
      if (!quiet && connected() && !$('#overlay').innerHTML && page === 'Home') open()
      else if (!quiet && $('#syncStatus')) {
        if (typeof done === 'function') done()
        else open()
      } else refresh()
      if (connected() && (data._family.queue.length || (pendingPull && safe())))
        schedule(problem ? 60000 : 2000)
    }
  }
  function prepare() {
    const p = field('project'),
      api = field('api'),
      label = field('label').slice(0, 40) || 'Family owner'
    return run(async () => {
      await register(p, api, label, 'owner')
    })
  }
  function showText(title, value, hint) {
    modal(
      title,
      '<p>' +
        hint +
        '</p><textarea id="syncText" readonly rows="5" spellcheck="false"></textarea>' +
        action('Copy', 'copyText', true) +
        '<small id="copyNote"></small>' +
        action('Back to Family Sync', 'open'),
    )
    $('#syncText').value = value
  }
  async function copyText() {
    const t = $('#syncText')
    t.focus()
    t.select()
    t.setSelectionRange(0, t.value.length)
    try {
      if (navigator.clipboard) await navigator.clipboard.writeText(t.value)
      else check(document.execCommand('copy'))
      $('#copyNote').textContent = 'Copied'
    } catch (_) {
      $('#copyNote').textContent = 'Select all and copy the text manually.'
    }
  }
  function rules() {
    const r = new XMLHttpRequest()
    r.open('GET', 'family.rules.txt')
    r.onload = () => {
      if (!r.responseText.includes('OWNER_UID')) return modal('Rules unavailable', 'Check the offline files.')
      showText(
        'Private Firestore rules',
        r.responseText.replace('OWNER_UID', device.uid),
        'Use only in a dedicated project. In Firestore → Rules, replace the default rules and publish. Keep this owner device connected.',
      )
    }
    r.onerror = () => modal('Rules unavailable', 'Check the offline files.')
    r.send()
  }
  function seedNow() {
    return run(async () => {
      const h = seed(),
        snapshot = backup()
      await upload(h)
      check(snapshot === backup(), 'Local data changed. Export it before recovering the family.')
      install(h, 'seed')
    })
  }
  function recover() {
    modal(
      'Recover family',
      '<p>This downloads existing family progress to replace all local profiles. Export a backup before continuing.</p>' +
        btn('Export backup', 'backup()') +
        action('Replace with family copy', 'joinNow', true),
    )
  }
  function invite() {
    return run(async () => {
      const code = random()
      const w = create('invites/' + code, {})
      w.updateTransforms = [{ fieldPath: 'created', setToServerValue: 'REQUEST_TIME' }]
      await commit(w)
      const ticket = 'CC5.' + btoa(JSON.stringify([device.project, device.api, code]))
      return () =>
        showText(
          'Invite a device',
          ticket,
          'Valid for 10 minutes and one use. Send privately. On the other device open the player menu → Family Sync → Join with invitation.',
        )
    })
  }
  function prepareJoin() {
    try {
      const t = field('invite').replace(/\s/g, '')
      check(t.startsWith('CC5.'))
      const [p, api, code] = JSON.parse(atob(t.slice(4)))
      check(
        typeof p === 'string' &&
          typeof api === 'string' &&
          typeof code === 'string' &&
          /^[a-f0-9]{64}$/.test(code),
      )
      const label = field('label').slice(0, 40) || 'Player device'
      modal(
        'Trust this family?',
        '<p>Connect ' +
          esc(label) +
          ' to ' +
          esc(p) +
          '? The owner and paired devices can access shared results. This creates an anonymous device identity.</p>' +
          btn('Continue', '', true) +
          action('Cancel', 'open'),
      )
      $('#overlay .primary').onclick = () =>
        run(async () => {
          await register(p, api, label, 'member', code)
        })
    } catch (_) {
      modal(
        'Invalid invitation',
        '<p>Copy the entire invitation including CC5.</p>' + action('Try again', 'joinForm'),
      )
    }
  }
  function joinNow(keep = false) {
    return run(async () => {
      const snapshot = backup()
      if (device.invite) {
        const w = create('devices/' + device.uid, { code: str(device.invite), label: str(device.label) })
        try {
          await commit(w, { delete: db() + '/invites/' + device.invite, currentDocument: { exists: true } })
        } catch (e) {
          // A lost response may hide a successful atomic redemption.
          try {
            await load()
          } catch (_) {
            throw Error(
              'Unable to pair. Check the connection and rules. For a used or expired invitation, cancel setup and request another.',
            )
          }
        }
        storeDevice({ ...device, invite: null })
      }
      const h = decode(await load())
      check(snapshot === backup(), 'Local data changed. Try again.')
      install(h, keep ? 'keep' : 'join')
    })
  }
  function devices() {
    return run(async () => {
      const rows = []
      let next = ''
      do {
        const j = await firestore('/devices?pageSize=100&pageToken=' + encodeURIComponent(next))
        rows.push(...(j.documents || []))
        next = j.nextPageToken
      } while (next)
      return () => {
        modal(
          'Paired devices',
          '<p>Removing access stops future sync. Downloaded progress stays on that device.</p>' +
            (rows.length
              ? rows
                  .map(
                    (d, i) =>
                      '<button class="btn" id="remove' +
                      i +
                      '">Remove ' +
                      esc(d.fields.label.stringValue) +
                      ' · ' +
                      esc(d.name.slice(-6)) +
                      '</button>',
                  )
                  .join('')
              : '<p>No additional devices.</p>') +
            action('Back', 'open'),
        )
        rows.forEach(
          (d, i) =>
            ($('#remove' + i).onclick = () => {
              modal(
                'Remove device?',
                '<p>' +
                  esc(d.fields.label.stringValue) +
                  '</p>' +
                  btn('Revoke access', '', true) +
                  action('Cancel', 'open'),
              )
              $('#overlay .primary').onclick = () =>
                run(async () => {
                  await commit({ delete: d.name })
                })
            }),
        )
      }
    })
  }
  function leave() {
    if (busy) return
    modal(
      'Disconnect?',
      '<p>Local results stay here. Pending changes will no longer sync. An owner who disconnects must republish new owner rules to recover access. To revoke a paired device, remove it from the owner’s device list.</p>' +
        btn('Export backup', 'backup()') +
        action('Disconnect and keep local copy', 'disconnect') +
        action('Cancel', 'open'),
    )
  }
  function disconnect() {
    if (busy || stale) return
    clearTimeout(timer)
    token = ''
    until = 0
    device = null
    problem = ''
    pendingPull = false
    delete data._family
    localStorage.removeItem(authKey)
    persist()
    closeModal()
    render()
  }
  function schedule(ms) {
    if (!connected() || stale) return
    clearTimeout(timer)
    timer = setTimeout(() => {
      if (connected() && !busy && navigator.onLine) run(exchange, true)
    }, ms)
  }
  function navigate() {
    if (connected() && (pendingPull || page === 'Family' || Date.now() - last > 45000)) schedule(500)
  }
  function start() {
    window.addEventListener('storage', (e) => {
      if ((connected() || device || localStorage.getItem(authKey)) && [key, authKey, null].includes(e.key)) {
        stale = true
        clearTimeout(timer)
        open()
      }
    })
    window.addEventListener('online', () => schedule(500))
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) schedule(800)
    })
    setInterval(() => {
      if (
        !document.hidden &&
        connected() &&
        Date.now() - last > 45000 &&
        (safe() || data._family.queue.length)
      )
        schedule(400)
    }, 60000)
    schedule(600)
  }
  return {
    button,
    open,
    connected,
    persist,
    navigate,
    record,
    book,
    addUser,
    addLine,
    backup,
    start,
    ownerForm,
    prepare,
    joinForm,
    prepareJoin,
    rules,
    copyText,
    seedNow,
    invite,
    joinNow,
    keep: () => joinNow(true),
    devices,
    recover,
    leave,
    disconnect,
    now: () => connected() && run(exchange),
  }
})()
