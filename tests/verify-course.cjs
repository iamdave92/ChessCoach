// No network or engine required. Reject broken lines or unreviewed moves before publication.
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm')
const assert = require('node:assert/strict')
const dir = path.resolve(__dirname, '../app/src/main/assets')
const {Chess} = require(path.join(dir,'chess.js'))
const [groups,nodes,cases]=vm.runInNewContext(fs.readFileSync(path.join(dir,'verified.js'),'utf8')+
  '\n;[[italianLines,ponzianiLines,frenchLines],verifiedPositions,reviewedCases]')
const key = b=>b.fen().split(' ').slice(0,4).join(' ')
const seen=new Set()
let decisions=0, alternatives=0
for(const [i,group] of groups.entries()){
 assert.equal(group.length,i===2?35:34)
 assert.equal(new Set(group.map(x=>x.id)).size,group.length)
 for(const r of group){
  const b=new Chess()
  assert(r.start<=r.focus && r.focus<r.tips.length)
  assert.equal(r.refs.length,r.tips.length-r.start)
  assert.equal(r.before.length,r.refs.length)
  for(const [j,san] of r.moves.entries()){
   const turn=Math.floor(j/2),k=turn-r.start
   if(j%2===Number(i===2)&&k>=0){
    const idx=r.refs[k], [fen,best]=nodes[idx]
    assert.equal(key(b),fen)
    assert.equal(best[1][0],san)
    assert(r.tips[turn]&&r.before[k]&&r.before[k][1]>=18)
    if(turn===r.focus)assert(best[2]>=22)
    decisions++; seen.add(idx)
   }
   assert.equal(b.move(san).san,san)
  }
 }
}
assert.equal(seen.size,nodes.length)
for(const [fen,best,opts,ok] of nodes){
 assert(best[2]>=20&&best[2]<=24)
 assert(!Object.hasOwn(opts,best[1][0]))
 for(const [m,[v,pv,d]] of [[best[1][0],best],...Object.entries(opts)]){
  const b=new Chess(fen+' 0 1')
  assert.equal(pv[0],m)
  for(const san of pv)assert.equal(b.move(san).san,san)
  if(m===best[1][0])continue
  const valid=d>=20&&((Math.abs(best[0])<90000&&Math.abs(v)<90000&&v>=best[0]-20)||(best[0]>90000&&v>=best[0]))
  assert.equal(ok.includes(m),valid)
 }
 for(const m of ok){assert(opts[m]);alternatives++}
}
for(const [num,j,p,old,t] of cases){
 const b=new Chess()
 p.forEach(m=>b.move(m))
 assert.equal(t[2],24)
 assert(b.moves().includes(old))
 assert.equal(p.length,2*j-2)
 t[1].forEach(m=>b.move(m))
}
console.log({decisions,positions:seen.size,alternatives})

// Recompute concrete coaching claims using chess.js independently of the authoring board.
const missed = vm.runInNewContext(fs.readFileSync(path.join(dir,'verified.js'),'utf8')+'\n;missedThreats')
const pieceCode={pawn:'p',knight:'n',bishop:'b',rook:'r',queen:'q',king:'k'}
const notes = new Map()
let claims = 0
function pinned(b,square,by) {
 const enemy = by.color==='w'?'b':'w'
 assert.equal(b.get(square).color,enemy)
 assert(!b.isCheck())
 const copy = new Chess(b.fen())
 copy.remove(square)
 const king=copy.board().flat().find(p=>p?.type==='k'&&p.color===enemy)
 assert(copy.attackers(king.square,by.color).includes(by.to), 'False pin '+b.fen())
 claims++
}
for(const r of groups.flat()) for(const [k,i] of r.refs.entries()){
 const text=r.tips[r.start+k]
 if(notes.has(i))assert.equal(text,notes.get(i))
 notes.set(i,text)
 const [f,t]=nodes[i],b=new Chess(f+' 0 1')
 const m=b.move(t[1][0])
 for(const [,verb,p,s] of text.matchAll(/\b(attack|pin|support|add protection to|take) the (?:attacked )?(pawn|knight|bishop|rook|queen) on ([a-h][1-8])\b/gi)){
   const v=verb.toLowerCase()
   if(v==='take'){
     assert.equal(m.captured,pieceCode[p],text)
     assert.equal(m.to,s,text)
   }else{
     assert.equal(b.get(s)?.type,pieceCode[p],text)
     assert.equal(b.get(s).color,['support','add protection to'].includes(v)?m.color:b.turn(),text)
     assert(b.attackers(s,m.color).includes(i===109 ? "c1" : m.to),text)
     if(v==='pin')pinned(b,s,m)
   }
   claims++
 }
 for(const [,square] of text.matchAll(/now covers ([a-h][1-8])/g)){
   assert(b.attackers(square,m.color).includes(m.to),text);claims++
 }
 if(/^(?:Give check|.* and give check)\b/.test(text)){ assert(b.isCheck(),text); claims++ }
 if(/only legal reply is/.test(text)){assert.equal(b.moves().length,1);assert(text.includes('is '+b.moves()[0]+'.'));claims++}
 if(/deliver checkmate/i.test(text)){assert(b.isCheckmate());claims++}
 if(/capture en passant\./i.test(text)){assert(m.flags.includes('e'));claims++}
 if([172,184,198].includes(i)){
   for (const square of ['d8','h8'])assert(b.attackers(square,m.color).includes(m.to))
   assert.equal(b.get('d8').type,'q');assert.equal(b.get('h8').type,'r');claims++
 }
 if([249,254].includes(i)){
   assert(b.moves({square:'c6'}).length && b.get('g8').type==='k')
   assert.doesNotMatch(text,/pin/i)
 }
 if([400,409,425].includes(i))pinned(b,'c6',{to:'a4',color:'w'})
 if(i===259)pinned(b,'e5',{to:'e7',color:'b'})
 if(i===541)pinned(b,'c6',{to:'b5',color:'w'})
 if(i===698)pinned(b,'c3',{to:'b4',color:'b'})
}
for(const [i,[score,pv,d]] of Object.entries(missed)){
 const [f,t]=nodes[i],b=new Chess(f+' 0 1')
 assert(d>=20 && score>=t[0]+75 && pv[0]===t[1][0])
 const m=b.move(pv[0]), after=new Chess(b.fen())
 const reply=b.move(pv[1]),capture=b.move(pv[2]),target=after.get(capture.to)
 assert(target && target.color===reply.color && target.type===capture.captured)
 assert(after.attackers(capture.to,m.color).includes(m.to))
 assert(capture.from===m.to && capture.captured!=='p' && reply.to!==capture.to)
 for(const san of pv.slice(3))b.move(san)
}
for(const [i,text] of notes){
 const [f,t]=nodes[i], b=new Chess(f+' 0 1')
 const before=new Chess(b.fen())
 const m=b.move(t[1][0])
 if(text.includes('out of danger on')){
   assert(before.isAttacked(m.from,b.turn()) && !b.isAttacked(m.to,b.turn()),text)
   claims++
 }
 for(const [,target] of text.matchAll(/now covers [a-h][1-8] and ([a-h][1-8])/g)){
   assert(b.attackers(target,m.color).includes(m.to),text); claims++
 }
 for(const [,p,s] of text.matchAll(/attack the \w+ on [a-h][1-8] and the (\w+) on ([a-h][1-8])/gi)){
   assert.equal(b.get(s)?.type,pieceCode[p],text)
   assert(b.get(s).color===b.turn() && b.attackers(s,m.color).includes(m.to),text);claims++
 }
 if(i===238){
   assert.equal(nodes[i][2].cxd4[1].slice(0,4).join(' '),'cxd4 Bb4+ Nc3 Nxe4')
   assert(b.attackers('f6','w').includes('e5'))
 }
}
console.log({claims,missedThreats:Object.keys(missed).length})
