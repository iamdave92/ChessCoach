"""Replay both colors in the offline PWA and verify course isolation and engine handoff."""
import os,sys,threading
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]/'build/web'
class Static(SimpleHTTPRequestHandler):
 def __init__(self,*args,**kwargs):super().__init__(*args,**kwargs,directory=str(root))
 def log_message(self,*args):pass
kind=sys.argv[1]
with sync_playwright() as pw,ThreadingHTTPServer(('127.0.0.1',0),Static) as server:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 b=getattr(pw,kind).launch(executable_path=os.getenv('WEBKIT' if kind=='webkit' else 'CHROME'))
 t=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,device_scale_factor=1)
 t.set_default_timeout(4500)
 errors=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 t.goto(f'http://127.0.0.1:{server.server_port}/')
 t.wait_for_selector('#offline[data-state=ready]',timeout=30000)
 server.shutdown()
 t.reload()
 ev=t.evaluate
 def click(label):t.get_by_text(label,exact=True).first.tap()
 def shot(label):
  if os.getenv('QA'):t.screenshot(path='/tmp/'+kind+'-'+label+'.png')
 shot('courses')
 t.tap('[data-course=french]');shot('black')
 assert ev("lab.side==='b'&&lab.g.history().join(' ')==='e4'&&document.querySelector('.sq').dataset.q==='h1'")
 t.tap('#sqe7');t.tap('#sqe6');t.wait_for_timeout(900)
 assert ev("lab.g.history().join(' ')==='e4 e6 d4'")
 ev("data.speed=0;Ponziani.start(0);Ponziani.demonstrate();Italian.start(0);French.resume()")
 assert ev("lab.k===1&&lab.side==='b'&&user().ponzianiResume.marks.length===1&&user().italianResume")
 ev('while(lab.k<5)French.demonstrate()');shot('blackfocus')
 ev("French.menu()");shot('frenchMenu')
 for c in ['French','Ponziani']:
  ev(c+'.start(0,true)')
  ev("""()=>{const x=lab.g.moves().find(m=>m!==lab.r.moves[lab.g.history().length]&&courseReplies[lab.g.history().concat(m).join(' ')])
  labMove(x)}""")
  click('See my move on the board');click('Next move');shot(c+'preview')
  click('Return and retry')
  ev('lab.course.menu();'+c+'.resume()')
  assert ev('lab.miss&&!lab.course.guideMove()')
  ev('while(!lab.done)lab.course.demonstrate()')
  assert ev('lab.score<100')
  ev('lab.course.surprise(true);lab.course.hint();while(!lab.done)lab.course.demonstrate()')
  assert ev('lab.i===0&&lab.score<100')
  click('Play on against Stockfish')
  for _ in range(80):
   if ev("lab.type==='engine'&&lab.g.history().length>lab.pre.length"):break
   t.wait_for_timeout(250)
  assert ev("lab.type==='engine'&&lab.side===lab.g.turn()&&lab.side==="+c+".side")
  for i in range(ev(c+'.lines.length')):
   ev("""([c,i])=>{
    const course=courses.find(x=>x.name===c)
    for (const practice of [false,true]){
     course.start(i,practice)
     while(!lab.done){
      const m=lab.g.moves({verbose:true}).find(m=>m.san===lab.r.moves[lab.g.history().length])
      if(!m||m.color!==course.side||!!course.guideMove()===practice)throw Error(lab.r.id+' '+lab.k)
      labTap(m.from);labTap(m.to)
      if(lab.miss||lab.busy)throw Error(lab.r.id)
     }
     if(lab.score!==100||lab.g.history().join(' ')!==lab.r.moves.join(' '))throw Error(lab.r.id)
     if(!practice&&i+1<course.lines.length){
      const prev=lab.r.moves
      course.next()
      const j=prev.findIndex((m,j)=>m!==lab.r.moves[j])
      if(!course.guideMove()||lab.g.history().length!==j+1)throw Error('branch '+lab.r.id)
     }
    }
   }""",[c,i])
  print(kind,c,'passed',ev(c+'.lines.length'))
 for w,h in [(320,568),(390,844),(844,390),(768,1024),(1143,640)]:
  t.set_viewport_size(dict(width=w,height=h))
  for cmd in ['French.menu()','French.start(1)','Ponziani.start(10,true)']:
   ev(cmd)
   assert ev('document.documentElement.scrollWidth<=innerWidth+1'),(w,cmd)
   if cmd=='French.start(1)':shot('French'+str(w))
 ev("validateData(JSON.parse(FamilySync.backup()));data.users.push(fresh('B'));switchUser(1)")
 assert ev('!user().dives&&!user().frenchResume')
 t.reload();ev('switchUser(0)')
 assert ev("Object.keys(user().dives).length===69&&Object.values(user().dives).every(s=>s.best===100)")
 assert not errors,errors
 b.close()
 print(kind,'profile, backup, layouts and engine passed')
