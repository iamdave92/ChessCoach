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
