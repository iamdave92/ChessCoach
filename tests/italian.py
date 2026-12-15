"""Exercise every Italian lesson and practice line from the offline cache."""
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
 t.tap('.itEntry');shot('start')
 t.tap('#sqe2');t.tap('#sqe4');t.wait_for_timeout(850)
 ev('Italian.menu()');shot('italist')
 click('Resume lesson')
 assert ev("lab.k===1&&lab.g.history().join(' ')==='e4 e5'")
 ev('data.speed=0;while(lab.k<6)Italian.demonstrate()')
 shot('focus')
 ev('while(!lab.done)Italian.demonstrate();Italian.next()')
 shot('branch')
 assert ev("lab.k===8&&lab.g.history().slice(-1)[0]==='O-O'")
 ev('Italian.start(0,true);labMove("d4");Italian.menu();Italian.resume()')
 assert ev('lab.miss&&lab.practice&&!Italian.guideMove()')
 ev('while(!lab.done)Italian.demonstrate()')
 assert ev('lab.score<100&&user().dives["italian-piano"].last===lab.score')
 ev('Italian.start(0,true);for(let i=0;i<3;i++)Italian.demonstrate();labMove("O-O")')
 shot('alt')
 assert ev("lab.msg.includes('Example line')")
 click('See my move on the board');click('Next move');shot('preview')
 assert ev('lab.preview.n===2&&lab.g.history().length===6')
 click('Return and retry');assert ev('lab.miss&&!lab.busy')
 ev('Italian.hint();while(!lab.done)Italian.demonstrate()')
 assert ev('lab.score<100')
 t.set_viewport_size(dict(width=1143,height=640))
 ev('Italian.start(27);while(lab.k<5)Italian.demonstrate()')
 shot('tablet')
 for i in range(ev('italianLines.length')):
  ev("""i=>{
  for(const practice of [false,true]){
   Italian.start(i,practice)
   while(!lab.done){
    const m=lab.g.moves({verbose:true}).find(m=>m.san===lab.r.moves[2*lab.k])
    if(!m||!!Italian.guideMove()===practice)throw Error(lab.r.id+' '+lab.k)
    labTap(m.from);labTap(m.to)
    if(lab.miss||lab.busy)throw Error(lab.r.id)
   }
   if(lab.g.history().join(' ')!==lab.r.moves.join(' ')||lab.score!==100)throw Error(lab.r.id)
   if(!practice&&i+1<italianLines.length){Italian.next();if(!Italian.guideMove())throw Error('branch')}
  }
  }""",i)
 assert ev("lab.g.isCheckmate()&&italianLines.every(r=>user().dives['italian-'+r.id].best===100)")
 ev("Italian.start(0);while(!lab.done)Italian.demonstrate()")
 click('Play on against Stockfish')
 for _ in range(60):
  if ev("lab.type==='engine' && lab.g.history().length===26"):break
  t.wait_for_timeout(250)
 else:raise AssertionError('engine')
 ev("Italian.start(2);Italian.demonstrate();validateData(JSON.parse(FamilySync.backup()));data.users.push(fresh('Player B'));switchUser(1)")
 assert ev('!user().dives&&!user().italianResume')
 t.reload();ev('switchUser(0);Italian.resume()')
 assert ev("lab.i===2&&lab.k===1&&user().dives['italian-mate'].best===100")
 for w,h in [(320,568),(390,844),(844,390),(768,1024),(1143,640)]:
  t.set_viewport_size({'width':w,'height':h})
  for cmd in ['Italian.menu()','Italian.start(0)','Italian.start(3,true)']:
   ev(cmd)
   assert ev('document.documentElement.scrollWidth<=innerWidth+1'),(w,cmd)
 assert not errors,errors
 print(kind,'all Italian lessons and practice games passed')
 b.close()
