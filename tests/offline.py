"""Test the deployment ZIP under a project prefix, shutting down the fixture before game tests."""
import os,sys,zipfile,threading,mimetypes,json,io
from pathlib import Path
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[1]
bundle=zipfile.ZipFile(base/'build/OpeningCoach-4.0-PWA.zip')
class Fixture(BaseHTTPRequestHandler):
 def log_message(self,*args):pass
 def do_GET(self):
  path=self.path.split('?')[0]
  name=path[len('/coach/'):] or 'index.html'
  if not path.startswith('/coach/') or name not in bundle.namelist():return self.send_error(404)
  payload=bundle.read(name)
  self.send_response(200)
  self.send_header('Content-Type',mimetypes.guess_type(name)[0] or 'application/octet-stream')
  self.send_header('Content-Length',str(len(payload)))
  self.send_header('Cache-Control','no-store')
  self.end_headers();self.wfile.write(payload)
kind=sys.argv[1]
with sync_playwright() as pw:
 b=getattr(pw,kind).launch(executable_path=os.getenv('WEBKIT' if kind=='webkit' else 'CHROME'))
 c=b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,device_scale_factor=1)
 t=c.new_page();err=[]
 t.on('pageerror',lambda e:err.append(str(e)))
 t.on('console',lambda m: print(m.text[:160]) if m.type=='error' else None)
 t.set_default_timeout(10000)
 ev=t.evaluate
 def shot(n):
  if os.getenv('QA'):t.screenshot(path='/tmp/'+kind+n+'.png')
 with ThreadingHTTPServer(('127.0.0.1',0),Fixture) as server:
  threading.Thread(target=server.serve_forever,daemon=True).start()
  url=f'http://127.0.0.1:{server.server_port}/coach/'
  t.goto(url)
  print(kind,b.version,ev('[isSecureContext,!!navigator.serviceWorker]'))
  t.wait_for_selector('#offline[data-state=ready]',timeout=30000)
  print('cached',ev('caches.keys().then(async keys=>(await (await caches.open(keys[0])).keys()).length)'))
  server.shutdown()
 if kind=='chromium':c.set_offline(True)
 t.reload()
 t.wait_for_selector('#offline[data-state=ready]')
 shot('home')
 ev("data.speed=0;start(0)")
 shot('train')
 t.tap('#sqe2');t.tap('#sqe4')
 t.wait_for_timeout(200)
 assert ev('s.ply===2'),ev('s')
 ev('while(!s.done){if(waiting())reply();else advance()}')
 assert ev("stat(0).best===100")
 ev("go('Puzzles')")
 ev("prepareCatalog()")
 assert ev('catalog.length===100000')
 assert ev('Promise.all([0,12345,99999].map(puzzleData)).then(rows=>rows.every(r=>r.includes("|")))')
 ev("beginPuzzles({theme:0})")
 shot('puzzle')
 ev("labMove(lab.san[1])")
 assert ev("lab.done&&lab.outcome")
 ev("playEngine([],'b',0)")
 for i in range(100):
  if ev("lab.g.history().length"):break
  t.wait_for_timeout(120)
 print('Stockfish',ev('[lab.g.history(),lab.msg]'))
 assert ev("lab.g.history().length===1")
 ev("go('Home');profileForm(false)")
 t.fill('#person','Second')
 t.tap('#overlay .primary')
 assert ev("user().name==='Second'")
 ev("go('Family')")
 assert ev("standings()[0].score===1")
 for w,h in [(320,568),(375,667),(390,844),(430,932),(844,390),(768,1024),(1024,768),(1366,900)]:
  t.set_viewport_size({'width':w,'height':h})
  for p in ['Home','Family','Puzzles','Progress','Studio','Train','Openings']:
   ev("go('"+p+"')")
   assert ev("document.documentElement.scrollWidth<=innerWidth+1"),(w,p,ev('document.documentElement.scrollWidth'))
   if p=='Train':
    if w in (320,844,768):shot(str(w))
    assert ev("Math.abs($('.board').offsetWidth-$('.board').offsetHeight)<2")
 ev("settings()")
 with t.expect_download() as dl:
  t.get_by_text('Export backup',exact=True).click()
 payload=dl.value.path().read_bytes()
 assert len(json.loads(payload)['users'])==2
 ev("switchUser(0);restoreForm()")
 t.set_input_files('#overlay input',dict(name='backup.json',mimeType='application/json',buffer=payload))
 with t.expect_navigation():t.click('#confirm')
 assert ev("data.active===1&&data.users[0].stats[0].best===100")
 print('offline play, layouts, ranking and backup passed',err)
 assert not err
 b.close()
