const fs=require('fs'),path=require('path')
process.chdir(path.join(__dirname,'../app/src/main/assets'))
const {Chess}=require(process.cwd()+'/chess.js')
const [names,rows]=JSON.parse(fs.readFileSync('catalog.txt'))
const seen=new Set()
let total=0
function check(id,fen,seq){
 if(seen.has(id))throw Error(id)
 seen.add(id)
 const g=new Chess(fen), moves=seq.split(' ')
 if(moves.length%2||moves.length<2)throw Error(id)
 for(let m of moves){g.move({from:m.slice(0,2),to:m.slice(2,4),promotion:m[4]});total++}
}
for(let k=0;k<100;k++){
 let lines=fs.readFileSync('positions'+k+'.txt','utf8').split('\n')
 if(lines.length!==1000)throw Error(k)
 lines.forEach((line,j)=>check(rows[k*1000+j][0],...line.split('|')))
 if(k%10===9)console.log(seen.size,total)
}
for(let row of fs.readFileSync('../../../../Extra-1000.csv','utf8').trim().split('\n').slice(1))check(...row.split(','))
console.log('Verified',seen.size,total)
