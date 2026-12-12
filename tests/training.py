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
shot('home')
ev("start(0)");shot('train')
ev("go('Openings')");shot('openings')
assert ev('lines.slice(0,40).map(l=>compile(l).length).reduce((a,b)=>a+b)')==550
ev("start(0);data.speed=0")
t.tap('#sqe2');t.tap('#sqe4')
t.wait_for_timeout(150)
assert ev('s.marks.every(Boolean)&&s.ply>0')
t.drag_and_drop('#sqg1','#sqf3')
t.wait_for_timeout(100)
assert ev('s.marks.every(Boolean)&&s.ply>0')
ev("start(0);tap('d2');tap('d4')")
t.reload();ev("resume()")
print(ev('s'))
ev("tap('e2');tap('e4')")
t.wait_for_timeout(150)
print(ev('s'))
print(ev("""()=>{
let checks=0;for(let i=0;i<lines.length;i++){
start(i);while(!s.done){
if(waiting())reply()
else{let m=expected();tap(m.from);tap(m.to);checks++}
}
if(score()!==100||stat(i).best!==100)throw Error('score '+i)
}return checks}"""))
ev("go('Progress')");shot('stats')
ev("importer();$('#notation').value='1. e4 e5 2. Nf3 Nc6 3. Bc4';importLine()")
print(ev("lines.length"))
ev("restoreForm();checkBackup(JSON.stringify(data))")
print(ev("$('#overlay').innerText"))
assert ev("!!$('#confirm')")
with t.expect_navigation():ev("$('#confirm').click()")
t.wait_for_load_state('load')
assert ev('lines.length===built+1&&stat(0).best===100')
ev("""()=>{
 const ensure=(v,k)=>{if(!v)throw Error(k)}
 const run=()=>{while(!s.done){if(waiting())reply();else advance()}}
 const clean=()=>{start(0);run()}
 start(0);hint();run();ensure(score()===87&&stat(0).best===100&&!stat(0).streak,'hint')
 reviewMisses();run();ensure(s.targets.length===1&&stat(0).last===87,'review')
 start(0);tap('e2');tap('e5');tap('d2');tap('d4');run()
 ensure(s.errors===2&&score()===87,'multiple errors')
 data.sudden=true;start(0,'Test');tap('a2');tap('a3')
 ensure(s.done&&s.fail&&!score(),'sudden')
 start(0,'Learn');advance();reply();previous();ensure(!s.ply,'back')
 run();ensure(stat(0).last===0,'learn')
 start(0,'Practice',false,null,2);run();ensure(s.marks.length===2&&stat(0).last===0,'short')
 clean();clean();clean();ensure(mastery(stat(0))==='Mastered','mastery')
 profileForm(false);$('#person').value='Other';addProfile(false)
 ensure(!s&&!stat(0),'profile')
 switchUser(0);ensure(stat(0).best===100,'return')
 start(built);run();ensure(score()===100,'import')
 shuffle(0);ensure(s.shuffle&&family(0).includes(s.id),'shuffle')
 start(0,'Learn')
}""")
shot('learn')
for w,h in [(1280,720),(1143,640),(1024,600),(800,1200),(720,1280)]:
 t.set_viewport_size({'width':w,'height':h})
 print(w,h,ev('[document.body.scrollWidth,document.body.scrollHeight]'))
 assert ev("document.body.scrollWidth<=innerWidth")
 if w>h:assert ev("$('.actions').getBoundingClientRect().bottom<=innerHeight")
b.close()
p.stop()
