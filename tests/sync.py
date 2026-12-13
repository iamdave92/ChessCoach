"""Integration test. Use ONLY with local Firestore emulator on port 8823 and OWNER_UID replaced by owner123.
Mocked anonymous Auth identities. The Firestore emulator evaluates the release security rules.
"""
import json,os,base64,time,urllib.request,urllib.error
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]/'app/src/main/assets'
project='demo-coach'
api='AIza'+'a'*35
base='http://127.0.0.1:8823'
calls=[];errors=[]
def token(uid):
 def enc(d):return base64.urlsafe_b64encode(json.dumps(d).encode()).decode().strip('=')
 return enc({'alg':'none','typ':'JWT'})+'.'+enc(dict(sub=uid,user_id=uid,aud=project,iss='https://securetoken.google.com/'+project,iat=int(time.time()),exp=int(time.time())+3600,firebase={'sign_in_provider':'anonymous'}))+'.'
def db(uid,path,body=None):
 req=urllib.request.Request(base+path,data=json.dumps(body).encode() if body else None,headers={'Authorization':'Bearer '+token(uid),'Content-Type':'application/json'})
 try:
  with urllib.request.urlopen(req,timeout=10) as r:return r.status,r.read()
 except urllib.error.HTTPError as e:return e.code,e.read()
def page(uid):
 t=b.new_page(viewport={'width':390,'height':844},service_workers='block')
 t.set_default_timeout(15000)
 t.on('pageerror',lambda e:errors.append(str(e)))
 def serve(route):
  r=route.request
  if r.url.startswith('http://localhost/'):
   name=r.url.split('/')[-1] or 'index.html'
   if not (root/name).is_file():return route.abort()
   return route.fulfill(path=root/name)
  calls.append((uid,r.url.split('/')[2]))
  if r.url.startswith('https://identitytoolkit.googleapis.com/'):
   return route.fulfill(json={'idToken':token(uid),'refreshToken':'secret'+uid,'localId':uid})
  if r.url.startswith('https://securetoken.googleapis.com/'):
   return route.fulfill(json={'id_token':token(uid),'user_id':uid})
  assert r.url.startswith('https://firestore.googleapis.com/')
  assert r.headers.get('authorization','').startswith('Bearer ')
  code,payload=db(uid,r.url.split('.com')[1],r.post_data_json if r.post_data else None)
  if code!=200: print('db',uid,code,payload[:170])
  if drop[0] and r.post_data and code==200:
   drop[0]=False
   return route.abort()
  route.fulfill(status=code,body=payload,content_type='application/json')
 t.route('**/*',serve)
 t.goto('http://localhost/')
 return t
def click(t,name):t.get_by_role('button',name=name,exact=True).first.click()
def wait(t):
 for i in range(250):
  if t.evaluate("!document.querySelector('#syncStatus')?.innerText.includes('Connecting')"):return
  t.wait_for_timeout(50)
 raise AssertionError("Still connecting")
def join(uid,keep=False):
 t=page(uid)
 if keep:train(t,3)
 t.evaluate('FamilySync.joinForm()')
 t.fill('#invite',ticket);t.fill('#label',uid)
 click(t,'Check invitation details');click(t,'Continue');wait(t)
 click(t,'Join and keep local profiles' if keep else 'Join and replace local profiles');wait(t)
 return t
def train(t,i):
 t.evaluate("""(i)=>{data.speed=0;start(i);while(!s.done){if(waiting())reply();else advance()}go('Family')}""",i)
def sync(t):
 t.evaluate("go('Family');FamilySync.open()")
 t.evaluate('FamilySync.now()');wait(t)
 return t.locator('#syncStatus').inner_text()
drop=[False]
with sync_playwright() as pw:
 b=getattr(pw,os.getenv('ENGINE','chromium')).launch(executable_path=os.getenv('BROWSER'))
 o=page('owner123')
 train(o,0)
 o.wait_for_timeout(1000)
 assert calls==[],calls
 o.evaluate('FamilySync.ownerForm()');o.fill('#project',project);o.fill('#api',api);o.fill('#label','Our tablet')
 click(o,'Prepare private rules');wait(o)
 click(o,'Show my Firestore rules')
 assert 'owner123' in o.locator('#syncText').input_value()
 click(o,'Back to Family Sync');click(o,'Start with these profiles');wait(o)
 o.evaluate('FamilySync.open()');print('seed',o.locator('#overlay').inner_text()[:120])
 assert o.evaluate('FamilySync.connected()')
 click(o,'Invite a device');ticket=o.locator('#syncText').input_value()
 m=join('member123')
 m.evaluate('FamilySync.open()');print('join',m.locator('#overlay').inner_text()[:120])
 assert m.evaluate('FamilySync.connected()&&stat(0).best===100')
 bad=join('uninvited123')
 assert not bad.evaluate('FamilySync.connected()')
 assert db('uninvited123','/v1/projects/demo-coach/databases/(default)/documents/family/progress')[0]==403
 print('Single-use invite and private rules passed')
 o.context.set_offline(True);m.context.set_offline(True)
 train(o,1);train(m,1);train(m,2)
 for t in (o,m):
  t.evaluate("""()=>{const e={kind:'puzzle',i:234,id:'abc12',r:1200,win:true,first:true,rated:true,date:day()};applyPuzzle(user(),e);FamilySync.record(e);reward(10,'traps');save()}""")
  assert t.evaluate('!FamilySync.backup().includes("_family")&&!FamilySync.backup().includes("secret")')
 if os.getenv('ENGINE')=='webkit':m.context.set_offline(False)
 m.reload()
 assert m.evaluate('data._family.queue.length===4')
 o.context.set_offline(False)
 drop[0]=True
 print(sync(o))
 print(sync(o))
 m.context.set_offline(False)
 print(sync(m));print(sync(o))
 for t in (o,m):
  print(t.evaluate('[stat(1)?.tries,stat(2)?.tries,user().ach.xp,pstats().attempts,data._family.queue.length]'))
  assert t.evaluate("stat(1).tries===2&&stat(2).tries===1&&user().ach.xp===20&&pstats().attempts===1&&data._family.queue.length===0")
 click(o,'Manage devices');o.locator('#remove0').click();click(o,'Revoke access');wait(o)
 assert 'Access denied' in sync(m)
 assert m.evaluate('stat(1).best===100')
 o.evaluate('FamilySync.open()')
 click(o,'Invite a device');ticket=o.locator('#syncText').input_value()
 new=join('second123',True)
 assert new.evaluate("data.users.length===2&&user().name==='Player 1 (2)'&&stat(3).best===100")
 print(sync(new));print(sync(o))
 assert o.evaluate('data.users.length===2&&data.users[1].stats[3].best===100&&stat(0).best===100')
 print('Joining with separate prior progress passed')
 assert not errors,errors
 print('Offline replay, refresh, concurrent progress, idempotent retries, revocation passed')
 b.close()
