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
click('.familyLink')
assert ev("standings()[0].rank===undefined")
click('.family .btn')
t.fill('#person','Alex')
click('#overlay .primary')
assert ev("user().name==='Alex'")
ev("""()=>{
data.speed=0
function play(i,miss){
 start(i)
 if(miss)hint()
 while(!s.done){if(waiting())reply();else advance()}
}
play(0);play(0);play(1,true)
user().ach={xp:125,last:day(),streak:2}
switchUser(0);play(0);play(2)
user().ach={xp:45,last:day()-2,streak:8}
data.users.push(fresh('Sam'),fresh('Jamie'))
save();go('Progress')
}""")
click('.familyLink')
assert ev("standings().map(r=>r.score)")==[2,1,None,None]
ev("pickBoard(1)")
assert ev("standings()[0].score===100&&standings()[1].score<100")
ev("pickBoard(2)")
assert ev("standings()[0].name==='Alex'")
ev("pickBoard(3)")
assert ev("standings()[1].score===0")
t.get_by_text('Head-to-head',exact=True).click()
assert ev("standings().map(r=>r.rank||0)")==[1,1,0,0]
t.get_by_label('Switch to Alex',exact=True).click()
assert ev("user().name==='Alex'&&page==='Family'")
t.select_option('.duel select','1')
assert ev("standings()[0].name==='Alex'&&standings()[1].score===null")
for w,h in [(1200,700),(800,1200),(390,800)]:
 t.set_viewport_size({'width':w,'height':h})
 assert ev("document.documentElement.scrollWidth<=innerWidth")
 if os.environ.get('PREVIEW'): t.screenshot(path=f'/tmp/family{w}.png')
click('.duel .primary')
assert ev("s.id===1&&s.mode==='Practice'&&user().name==='Alex'")
ev("while(!s.done){if(waiting())reply();else advance()}")
click('#overlay .gold.btn')
assert ev("page==='Family'&&challenge===1&&category===4&&standings()[0].score===100")
t.reload()
click('.familyLink')
assert ev("user().name==='Alex'&&standings()[0].score===2")
print("Family checks passed")
b.close();p.stop()
