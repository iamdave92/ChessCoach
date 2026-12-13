'use strict'
const glyphs = {
  Home: 'M3 10L12 3L21 10V21H15V14H9V21H3Z',
  Openings: 'M12 6Q7 3 2 5v15q5-2 10 0 5-2 10 0V5q-5-2-10 1v14',
  Train: 'M5 20h14M7 17l5-6-6 2-2-3 6-7 1 3c4 0 7 4 7 11zM10 9h.01',
  Puzzles: 'M4 4h6a2.5 2.5 0 1 1 5 0h5v6a2.5 2.5 0 1 0 0 5v5h-6a2.5 2.5 0 1 0-5 0H4v-6a2.5 2.5 0 1 0 0-5z',
  Studio: 'M3 5h7v6H3zM14 5h7v6h-7zM3 15h7v5H3zM14 15h7v5h-7z',
  Progress: 'M4 19V12M10 19V5m6 14V9m5 10V3',
}
function navGlyph(name) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    glyphs[name] +
    '"/></svg>'
  )
}
async function shareBackup() {
  const file = new File([FamilySync.backup()], 'OpeningCoach.json', { type: 'application/json' })
  try {
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], title: 'Opening Coach backup' })
      return
    }
  } catch (e) {
    if (e.name === 'AbortError') return
  }
  backup()
}
function browserSettings() {
  if (window.Device) return ''
  return (
    '<p>Progress stays in this app on this device. Export regularly. On a new device, install first, then restore from the home screen app. Reimport extra puzzle CSVs separately.</p>' +
    (navigator.share
      ? '<button class="btn" onclick="shareBackup()">Share backup or save to Files</button>'
      : '')
  )
}
