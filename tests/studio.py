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
def shot(n): pass
print(ev('lines.length'))
ev('studio()');shot("studio")
ev("playEngine([],'b',0)")
t.wait_for_timeout(2000)
print(ev('[lab.g.history(),lab.msg]'))
assert ev("lab.g.history().length===1")
ev("labMove(lab.g.moves()[0])")
t.wait_for_timeout(1200); assert ev("lab.g.history().length===3")
ev("start(0); data.speed=0; while(!s.done){if(waiting())reply();else advance()}engineMenu()")
click('#overlay button.primary')
assert ev("lab.g.history().length===16")
ev("labMove(lab.g.moves()[0])")
t.wait_for_timeout(1200); assert ev("lab.g.history().length===18")
print(ev("""async()=>{
const check=(v,m)=>{if(!v)throw Error(m)}
async function run(){
 let n=0
 while(!lab.done&&++n<150){
 if(lab.busy)await new Promise(r=>setTimeout(r,5))
 else if(lab.type==='quiz')answerQuiz(lab.options.indexOf(lab.answer))
 else labMove(nextMoves()[0])
 }
 check(lab.done&&lab.marks.every(Boolean),'incomplete '+lab.title)
}
for(let i=0;i<traps.length;i++){
 trapRun(i,false);await run();trapRun(i,true);await run()
}
for(let i=0;i<17;i++){dailyStart();await run()}
check(user().daily.good===17,'daily')
books();newBook()
for(let m of ['e4','e5','Nf3'])labMove(m)
rewind(1);labMove('c5');labMove('Nf3')
check(lab.book.paths.length===2,'editor')
bookRun(0);await run()
explore([0,1,20,22,24,26,32,36],'w',true);await run()
explore([0,1,20,22,24,26,32,36],'b',false);await run()
for(let i=0;i<8;i++){surprise();await run()}
return [user().ach,user().daily.good,user().books]
}"""))
t.reload()
assert ev("user().daily.good===17&&user().books[0].paths.length===2")
ev("studio();selectLines()")
click('#overlay .primary')
t.tap('#sqe2');t.tap('#sqe4')
t.wait_for_timeout(1200); assert ev("lab.g.history().length===2")
print('Explorer touch OK')
b.close();p.stop()
