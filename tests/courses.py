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
 t.tap('[data-course=italian]');click('Skip to decision');shot('decision')
 assert ev('lab.g.history().length===12&&Italian.guideMove().san==="Bd2"')
 ev('data.speed=0;Ponziani.start(0);Ponziani.demonstrate()')
 assert ev("lab.k===4 && lab.r.tips[4].includes('Nxe4')")
 t.locator('.course-examples summary').tap()
 assert 'cxd4 Bb4+ Nc3 Nxe4' in t.locator('.course-examples').inner_text()
 snapshot='JSON.stringify([lab.g.fen(),lab.last,lab.marks,lab.miss,user().ponzianiResume])'
 saved=ev(snapshot)
 t.locator('.course-examples button').last.tap()
 click('Next move')
 click('Back')
 click('Return to decision')
 assert saved==ev(snapshot)
 ev("Italian.start(1);while(lab.k<lab.r.focus)Italian.demonstrate();Italian.study(1)")
 assert ev("lab.study.label.includes('overlooks')")
 ev("Italian.preview(2);Italian.preview(3)")
 assert ev("lab.last.captured==='n'")
 click('Return to decision')
 ev('Italian.start(0,true)')
 assert not t.locator('.course-examples').count()
 t.tap('#sqb1');t.tap('#sqd2');shot('correct')
 assert ev("lab.pending==='Nbd2'&&!lab.miss")
 click('Continue lesson')
 assert ev("lab.marks[0]&&lab.g.history()[12]==='Bd2'")
 ev("Italian.menu();Italian.resume()")
 assert ev("lab.k===7&&lab.practice&&lab.marks[0]")
 ev("Italian.hint();while(!lab.done)labMove(lab.r.moves[lab.g.history().length])")
 assert ev('lab.score<100')
 ev("user().frenchResume={version:54,id:'early',practice:true,marks:Array(9).fill(true)};French.resume()")
 assert ev("lab.k===8 && lab.marks.length===7 && lab.r.moves[17]==='Nf5'")
 ev("French.start(0);French.menu();French.resume()")
 assert ev("lab.side==='b'&&document.querySelector('.sq').dataset.q==='h1'")
 ev("Ponziani.menu()");shot('menu')
 for i in range(6):
  ev('Ponziani.review('+str(i)+')');click('Show '+ev('reviewedCases[lab.caseIndex][4][1][0]'))
  assert ev('lab.step===1')
 ev('Ponziani.start(2);while(lab.k<lab.r.focus)Ponziani.demonstrate()')
 shot('review')
 t.select_option('.sample select',label='1400–1799')
 assert ev('lab.band===2')
 ev('Ponziani.start(0,true);labMove("a3");Ponziani.check()')
 t.wait_for_timeout(1400)
 print('live',ev('[lab.checking,lab.msg,lab.miss,document.querySelector("#localDepth")?.textContent]'),flush=True)
 if ev('lab.checking'):ev('Ponziani.cancelCheck()')
 for c in ['Italian','French','Ponziani']:
  for i in range(ev(c+'.lines.length')):
   ev("""([c,i])=>{
    const course=courses.find(x=>x.name===c)
    for (const practice of [false,true]){
     course.start(i,practice)
     let left=lab.r.refs.length
     while(!lab.done){
      if(left--<=0)throw Error('loop')
      const m=lab.g.moves({verbose:true}).find(m=>m.san===lab.r.moves[lab.g.history().length])
      if(!m||m.color!==course.side||!!course.guideMove()===practice)throw Error(lab.r.id+' '+lab.k)
      if(!practice && !document.querySelector('.course-examples'))throw Error('missing explanation')
      if(practice && document.querySelector('.course-examples'))throw Error('practice spoiler')
      labTap(m.from);labTap(m.to)
      if(lab.miss||lab.busy)throw Error(lab.r.id)
     }
     if(left||lab.score!==100||lab.g.history().join(' ')!==lab.r.moves.join(' '))throw Error(lab.r.id)
     if(!practice&&i+1<course.lines.length){
      course.next()
      if(!course.guideMove())throw Error('branch '+lab.r.id)
     }
    }
   }""",[c,i])
  print(kind,c,'passed',ev(c+'.lines.length'),flush=True)
  ev(c+'.start(0);while(!lab.done)lab.course.demonstrate()')
  click('Play on against Stockfish')
  for _ in range(80):
   if ev("lab.type==='engine'&&lab.side===lab.g.turn()"):break
   t.wait_for_timeout(250)
  assert ev("lab.type==='engine'&&lab.side===lab.g.turn()&&lab.side==="+c+".side")
 for w,h in [(320,568),(390,844),(844,390),(768,1024),(1143,640)]:
  t.set_viewport_size(dict(width=w,height=h))
  for cmd in ['French.menu()','French.start(1)','Ponziani.start(10,true)']:
   ev(cmd)
   assert ev('document.documentElement.scrollWidth<=innerWidth+1'),(w,cmd)
   if cmd=='French.start(1)':shot('French'+str(w))
 ev("validateData(JSON.parse(FamilySync.backup()));data.users.push(fresh('B'));switchUser(1)")
 assert ev('!user().dives&&!user().frenchResume')
 t.reload();ev('switchUser(0)')
 assert ev("Object.keys(user().dives).length===103&&Object.values(user().dives).every(s=>s.best===100)")
 assert not errors,errors
 b.close()
 print(kind,'profile, backup, layouts and engine passed')
