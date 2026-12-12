"""Load actual v2.1 and v3 APK assets sequentially at the same origin in Chromium."""
import os,sys,zipfile,mimetypes
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROME'),args=['--no-sandbox'])
 t=b.new_page(viewport={'width':1143,'height':640},has_touch=True)
 errors=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 def serve(route):
  name=route.request.url.split('/')[-1] or 'index.html'
  asset='assets/'+name
  if asset not in apk.namelist():return route.abort()
  route.fulfill(body=apk.read(asset),content_type=mimetypes.guess_type(name)[0] or 'text/plain')
 t.route('**/*',serve)
 ev=t.evaluate
 with zipfile.ZipFile(sys.argv[1]) as apk:
  t.goto('https://appassets.androidplatform.net/index.html')
  ev("data.speed=0;start(0);while(!s.done){if(waiting())reply();else advance()}data.users.push(fresh('Two'));switchUser(1);start(3);advance();")
 with zipfile.ZipFile(sys.argv[2]) as apk:
  t.reload()
  assert ev("data.active===1&&user().name==='Two'&&s.id===3&&data.users[0].stats[0].best===100")
  t.get_by_role('button',name='Puzzles',exact=True).click()
  ev('prepareCatalog()')
  assert ev('catalog.length===100000')
  assert ev("catalog.every((r,i)=>!i||r[1]>=catalog[i-1][1])")
  assert ev("lines.every(l=>openingKeys.some(k=>matchesOpening(openingKey(l.name),k)))")
  for k in range(28):
   ev('beginPuzzles({theme:'+str(k)+'})')
   assert ev('lab.type==="puzzle"&&(lab.row[2]&(1<<'+str(k)+'))!==0')
  ev("go('Puzzles')")
  t.get_by_role('button',name='Start rated puzzles').click()
  t.wait_for_selector('.puzzlegame')
  ev("revealPuzzle()")
  assert ev('pstats().rating<1000')
  assert ev('document.body.scrollWidth<=innerWidth')
  t.reload()
  assert ev("pstats().rating<1000&&data.users[0].stats[0].best===100")
  assert not errors,errors
 print('APK asset upgrade, 28 themes, opening filters, persistence OK')
 b.close()
