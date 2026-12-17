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
 ev("data.speed=0;Italian.start(0,true);labMove('Nbd2')")
 assert ev('lab.pending==="Nbd2"&&!lab.miss')
 ev('Italian.preview(2);Italian.menu();Italian.resume();Italian.continueLine()')
 assert ev('lab.marks[0]&&lab.k===7')
 ev("Italian.start(0,true);labMove('Ke2');Italian.check();Italian.cancelCheck()")
 assert ev('!lab.busy&&!lab.pending&&!lab.marks.length')
 ev("Italian.check()")
 for _ in range(185):
  if not ev('lab.busy'):break
  t.wait_for_timeout(1000)
  if ev('lab.pending'):break
 print('On-device result',ev('[lab.miss,lab.msg,lab.checking,lab.pending]'),flush=True)
 assert ev("lab.miss&&lab.msg.includes('Stockfish 11')")
 ev("Italian.start(0,true);labMove('Nbd2');Italian.continueLine();while(!lab.done)labMove(lab.r.moves[lab.g.history().length])")
 assert ev('lab.score===100')
 ev("Italian.start(0,true);Italian.hint();labMove('Nbd2');Italian.continueLine();while(!lab.done)labMove(lab.r.moves[lab.g.history().length])")
 assert ev('lab.score<100')
 assert not errors,errors
 print(kind,'alternative scoring and live check passed')
 b.close()
