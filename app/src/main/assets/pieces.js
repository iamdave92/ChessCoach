const shapes = {
  p: '<path d="M22.5 7a5.5 5.5 0 0 0-4 9.3 8 8 0 0 0-2 12.1Q10 31 10 38h25q0-7-6.5-9.6a8 8 0 0 0-2-12.1A5.5 5.5 0 0 0 22.5 7Z"/>',
  r: '<path d="M9 39h27v-4l-3-3V17l3-3V6h-6v5h-5V6h-5v-5H9v8l3 3v15l-3 3Z"/><path detail d="M10 14h25M12 18h21M12 31h21M10 35h25"/>',
  n: '<path d="M9 39h29Q36 11 23 8L19 3l-2 6-5-4 1 7Q9 16 5 25q2 5 7 3l8-6q1 5-5 9-5 3-6 8Z"/><path detail d="M24 12q9 7 10 23M10 25l-1 1M21 19l-1 4"/><circle cx="15" cy="16" r="1.6" eye/>',
  b: '<circle cx="22.5" cy="6" r="3"/><path d="M22.5 9Q6 20 17 29l-1 4-8 3v3h29v-3l-8-3-1-4Q39 20 22.5 9Z"/><path detail d="M17 29h11M16 33h13M19 24h7m-3.5-4v7M27 13l-5 6"/>',
  q: '<path d="M7 14l6 17-2 5v3h23v-3l-2-5 6-17-10 10-1-15-4.5 14L18 9l-1 15Z"/><circle cx="7" cy="12" r="2.7"/><circle cx="18" cy="7" r="2.7"/><circle cx="27" cy="7" r="2.7"/><circle cx="38" cy="12" r="2.7"/><path detail d="M13 31q9-4 19 0M12 35q10-4 21 0"/>',
  k: '<path d="M22.5 3v10m-4-6h8" fill="none" stroke-width="2.5"/><path d="M22.5 11q-8 5-4 12Q10 11 6 20q-3 6 7 12l-1 7h21l-1-7q10-6 7-12-4-9-12 3 4-7-4.5-12Z"/><path detail d="M13 32q9-5 19 0M12 36q10-5 21 0M22.5 14v14"/>',
}
function sprite(p) {
  if (!p) return ''
  const w = p.color === 'w',
    d = w ? '#303931' : '#b6c1b8'
  return (
    '<svg class="piece" viewBox="0 0 45 45" fill="' +
    (w ? '#fffdf3' : '#252a28') +
    '" stroke="' +
    (w ? '#202824' : '#111815') +
    '" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.7">' +
    shapes[p.type]
      .replace(' detail', ' fill="none" stroke="' + d + '" stroke-width="1.4"')
      .replace(' eye', ' fill="' + d + '" stroke="none"') +
    '</svg>'
  )
}
const paths = {
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  hint: 'M8 15a7 7 0 1 1 8 0l-1 3H9zM9 21h6M12 18v-6m-3-2 3 2 3-2',
  restart: 'M3 4v6h6M3 10a9 9 0 1 1 1 7',
  check: 'M3 12l6 6L21 5',
  book: 'M12 6Q7 3 2 5v15q5-2 10 0 5-2 10 0V5q-5-2-10 1v14',
  wrong: 'M6 6l12 12m0-12L6 18',
  gear: 'M3 6h4m4 0h10M3 12h11m4 0h3M3 18h4m4 0h10M7 4h4v4H7zM14 10h4v4h-4zM7 16h4v4H7z',
}
function icon(n) {
  return (
    '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    paths[n] +
    '"/></svg>'
  )
}
