"""Run the pilot on the exported site with Playwright. Use QA=1 to capture phone screens."""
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
 click('Openings');t.tap('.deepEntry');shot('menu')
 t.locator('.dives button.opening').first.tap();shot('list')
 click('Learn');shot('before')
 click('Replay from start');assert ev('lab.g.history().length===0')
 click('Step →');assert ev('lab.g.history().length===1')
 click('Position');click('d5');shot('normal');click('Nxe4?');shot('mistake')
 click('Play the response');shot('guide')
 assert t.locator('.sq.hint').count()==2
 t.tap('#sqc4');t.tap('#sqf7');assert ev("lab.k===1&&lab.last.san==='Ke7'")
 shot('second')
 ev("deep.single(0)")
 t.tap('#sqg5');t.tap('#sqf7')
 assert ev("lab.miss&&lab.msg.includes('Qh4')")
 shot('wrong')
 ev("while(!lab.done)labMove(lab.l.steps[lab.k][0])")
 assert ev("lab.points===75&&user().dives.tempo.best===75")
 ev('deep.single(1)');click('Hint');click('Show move')
 assert t.locator('.sq.hint').count()==2
 ev('while(!lab.done)labMove(lab.l.steps[lab.k][0])')
 assert ev('lab.points===50')
 ev("""()=>{for(let i=0;i<deepLines.length;i++){
   deep.learn(i);deep.compare('normal');deep.compare('error');deep.solve()
   while(!lab.done){if(!deep.guideMove())throw Error(lab.title);labMove(lab.l.steps[lab.k][0])}
   if(!user().dives[lab.l.id].learned)throw Error(lab.title)
   deep.single(i)
   while(!lab.done){
    if(deep.guideMove())throw Error('answer leaked')
    const m=lab.g.moves({verbose:true}).find(x=>x.san===lab.l.steps[lab.k][0])
    if(!m||lab.side!==m.color)throw Error(lab.title)
    tap(m.from);tap(m.to)
   }
   if(lab.points!==100)throw Error('scoring')
  }}""")
 shot('end')
 for i in [1,2,3,6]:
  ev(f"deep.learn({i});deep.compare('error')")
  t.locator('.deepgame .actions button').last.tap()
  assert ev('lab.l.alt===true')
  ev("labMove(lab.l.steps[0][0]);deep.undo()")
  assert ev("lab.k===0&&lab.g.history().at(-1)===lab.l.error")
  ev("while(!lab.done)labMove(lab.l.steps[lab.k][0])")
  click('Other reply')
  assert ev('!lab.done&&!lab.l.alt&&lab.k===0')
  ev("while(!lab.done)labMove(lab.l.steps[lab.k][0])")
  click('Other reply')
  ev("while(!lab.done)labMove(lab.l.steps[lab.k][0])")
  click('Practice')
  assert ev('lab.l.alt&&!lab.guide')
  ev("while(!lab.done)labMove(lab.l.steps[lab.k][0])")
  assert ev('lab.points===100')

 ev('deep.mixRound(-1)')
 shot('mix')
 ev("""()=>{while(lab.type==='deep'){
  deep.judge(!lab.sound)
  while(!lab.done)labMove(lab.l.steps[lab.k][0])
  deep.next()
 }}""")
 assert ev('lab.round.results.length===10&&lab.round.results.every(r=>r.hits===r.total)')
 shot('summary')
 ev("deep.mixRound(0);deep.judge(!!lab.sound);while(!lab.done)labMove(lab.l.steps[lab.k][0])")
 assert ev("lab.points<100")
 ev('validateData(JSON.parse(FamilySync.backup()));data.users.push(fresh("Player B"));switchUser(1)')
 assert ev('!user().dives')
 t.reload();ev('switchUser(0)')
 assert ev('Object.keys(user().dives).length===7&&Object.values(user().dives).every(v=>v.best===100)')
 for w,h in [(320,568),(390,844),(844,390),(768,1024),(1143,640)]:
  t.set_viewport_size({'width':w,'height':h})
  for cmd in ['deep.menu()','deep.menu(1)','deep.learn(5)','deep.solve()','deep.single(6)','deep.mixRound(-1)']:
   ev(cmd)
   assert ev('document.documentElement.scrollWidth<=innerWidth+1'),(w,cmd)
   if cmd=='deep.solve()':shot('view'+str(w))
 ev("deep.single(1);labMove('Nxf7');labMove('Nxh8');deep.engine()")
 for i in range(80):
  if ev("lab.type==='engine'&&lab.g.history().length>lab.pre.length"):break
  t.wait_for_timeout(100)
 else:raise AssertionError('Engine did not reply')
 assert not errors,errors
 print(kind,'all 7 lessons, 4 extra lines, 10 mixed positions, profiles, retries, layouts, offline engine passed')
 b.close()
