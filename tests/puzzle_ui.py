import os
from pathlib import Path
os.chdir(Path(__file__).resolve().parents[1])
from playwright.sync_api import sync_playwright
p=sync_playwright().start()
b=p.chromium.launch(executable_path=os.environ.get('CHROME'),args=['--no-sandbox'])
t=b.new_page(viewport={'width':1200,'height':720},has_touch=True)
t.on('pageerror',lambda e:print("ERR",e))
t.route('**/*',lambda route:route.fulfill(path='app/src/main/assets/'+(route.request.url.split('/')[-1] or 'index.html')))
t.goto('http://localhost:8899')
ev=t.evaluate
click=lambda s:t.locator(s).first.click(timeout=2000)
t.on('console',lambda m:print(m.text[:600]))
errors=[]
t.on('pageerror',lambda e:errors.append(str(e)))
click("nav button:has-text('Puzzles')")
ev("prepareCatalog()")
assert ev('catalog.length')==100000
def shot(n):
 if os.getenv('PREVIEW'):t.screenshot(path='/tmp/'+n+'.png')
shot("library")
click('.pmain button')
t.wait_for_selector('.puzzlegame',timeout=3000)
shot("puzzle")
ev('data.speed=0')
print(ev("[lab.row,lab.san]"))
ev("""window.solve=async function(){
 let n=0
 while(!lab.done&&n++<100){
  if(lab.busy)await new Promise(r=>setTimeout(r,10))
  else labMove(lab.san[lab.pos])
 }
 if(!lab.done||!lab.outcome)throw Error('solve')
};void 0""")
a,z=ev("(()=>{let m=lab.g.moves({verbose:true}).find(x=>x.san===lab.san[lab.pos]);return [m.from,m.to]})()")
t.tap('#sq'+a)
t.tap('#sq'+z)
ev('solve()')
assert ev('pstats().rating>1000&&pstats().solved===1')
ev('nextPuzzle(lab.run)')
ev('puzzleHint();revealPuzzle();stepPuzzle(2);stepPuzzle(1)')
assert ev('Object.keys(pstats().review).length===1&&pstats().rated===2')
ev("go('Puzzles'),beginPuzzles({review:true})")
ev("solve()")
assert ev("!Object.keys(pstats().review).length&&pstats().rated===2")
ev("go('Puzzles'),beginPuzzles({theme:0,band:0})")
assert ev('lab.row[1]<800&&lab.san.length===2')
ev("revealPuzzle();engineMenu()")
click('#overlay .primary')
assert ev('lab.type==="engine"&&lab.baseFen&&lab.g.history().length===1')
ev("labMove(lab.g.moves().find(x=>!x.endsWith('#')))")
t.wait_for_timeout(1700)
assert ev("lab.g.history().length===3||lab.g.isGameOver()"),ev('lab.msg')
print('Engine from FEN passed')
ev("go('Openings');options(0)")
click("button:has-text('Practice tactics from this opening')")
t.wait_for_selector('.puzzlegame',timeout=3000)
assert ev("openingKeys[lab.row[3]]==='Italian_Game'")
print('Missing opening groups',ev("[...new Set(lines.map(l=>l.name))].filter(n=>!openingKeys.some(k=>matchesOpening(openingKey(n),k)))"))
for k in range(4):
 ev(f"go('Puzzles'),beginPuzzles({{rush:{k}}})")
 if k<2:
  ev('solve()')
  assert ev('lab.run.points===1')
  ev('lab.run.end=Date.now()-1;tickRush(lab.run)')
 else:
  for i in range(3 if k==2 else 1):
   ev("puzzleWrong('a1','Miss')")
   t.wait_for_timeout(820)
 assert ev("page==='Puzzles'&&!!$('.result')"),ev("lab?.run")
 ev("closeModal()")
print('Rush tests passed')
ev("category=5;go('Family')")
assert ev("standings()[0].score===pstats().rating")
ev("data.users.push(fresh('Test'));switchUser(1)")
assert ev("pstats().rating===1000&&!pstats().attempts")
ev("switchUser(0);restoreForm();checkBackup(JSON.stringify(data))")
assert ev("!!$('#confirm')")
ev("go('Puzzles'),packMenu()")
t.set_input_files('#csvFile','Extra-1000.csv')
for _ in range(120):
 if not ev("importing"):break
 t.wait_for_timeout(250)
print(ev("$('#packStatus').textContent"))
assert ev("catalog.length===101000")
t.reload()
ev("prepareCatalog()")
assert ev("catalog.length===101000&&pstats().rated===2")
ev("beginPuzzles({pack:true})")
assert ev("lab.i>=100000")
assert not errors,errors
print('Import, profile and backup checks OK')
b.close();p.stop()
