import os,sys,threading
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright
class Static(SimpleHTTPRequestHandler):
 def __init__(self,*a,**k):super().__init__(*a,directory=str(Path(__file__).resolve().parents[1]/'build/web'),**k)
 def log_message(self,*a):pass
kind=sys.argv[1]
with sync_playwright() as pw,ThreadingHTTPServer(('127.0.0.1',0),Static) as server:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 b=getattr(pw,kind).launch(executable_path=os.getenv('WEBKIT' if kind=='webkit' else 'CHROME'))
 t=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,device_scale_factor=1)
 t.set_default_timeout(5000)
 errors=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 # Replace only the archive transport. The PGN parser and Stockfish worker run offline.
 t.add_init_script(r"""
 const raw=window.fetch,base='https://api.chess.com/pub/player/player_1/games/'
 window.calls=[]
 window.fetch=async function(url,options){
   if(!String(url).startsWith('https://api.chess.com/')) return raw(url,options)
   calls.push(url)
   if(url.includes('missing/'))return new Response('{}',{status:404})
   if(url.endsWith('archives'))return Response.json({archives:[base+'2026/11',base+'2026/12']})
   const game={rules:'chess',end_time:12,time_class:'rapid',white:{username:'Someone',result:'checkmated'},black:{username:'Player_1',result:'win'},
      pgn:'[White "Someone"]\n[Black "Player_1"]\n[Result "0-1"]\n\n1. f3 {[%clk 0:09:55]} e5 2. g4 Qh4# 0-1'}
   return Response.json({games:[{...game,rules:'chess960'},game,{...game,end_time:14}]})
 }
 """)
 t.goto(f'http://127.0.0.1:{server.server_port}/')
 t.wait_for_selector('#offline[data-state=ready]',timeout=30000)
 server.shutdown()
 t.reload()
 ev=t.evaluate
 t.tap('.gr-entry')
 t.fill('#gr-name','missing')
 t.tap('.gr-form button')
 t.get_by_text('No archive found.',exact=False).wait_for()
 t.fill('#gr-name','PLAYER_1')
 t.tap('.gr-form button')
 t.wait_for_selector('.gr-row')
 assert ev("lab.games.length===2&&lab.games[0].time===14")
 ev('GameReview.older()')
 assert ev("calls.at(-1).endsWith('/2026/11')")
 t.tap('.gr-form button')
 t.wait_for_selector('.gr-row')
 assert ev("calls.at(-1).endsWith('/2026/12')")
 t.locator('.gr-row').first.tap()
 t.wait_for_selector('.gr-report',timeout=90000)
 assert ev("lab.side==='b'&&lab.result.length===5&&lab.result[4].score===-100000&&document.querySelector('.sq').dataset.q==='h1'")
 ev("GameReview.show(3,1)")
 assert ev("lab.g.isCheckmate()")
 assert 'You mate' in t.inner_text('main')
 for width,height in [(320,568),(390,844),(844,390),(768,1024)]:
  t.set_viewport_size(dict(width=width,height=height))
  assert ev("document.documentElement.scrollWidth<=innerWidth+1"),width
 t.reload()
 t.tap('.gr-entry')
 assert t.input_value('#gr-name')=='PLAYER_1'
 t.tap('.gr-list .gr-entry')
 t.wait_for_selector('.gr-report')
 ev("GameReview.cancel();data.users.push(fresh('Player 2'));switchUser(1);GameReview.open()")
 assert ev("!lab.saved&&!lab.name")
 t.tap('.gr-list summary')
 t.fill('#gr-pgn','1. f3 e5 2. g4 Qh4# 0-1')
 t.select_option('#gr-side','w')
 ev('GameReview.paste()')
 t.wait_for_selector('.gr-report',timeout=90000)
 assert ev("lab.key.includes(2)&&lab.side==='w'")
 ev("GameReview.show(2,1,true)")
 assert ev("lab.g.history()[0]===lab.result[2].pv[0]&&lab.last.san!=='g4'")
 ev("GameReview.show(2,2,false)")
 assert ev("lab.g.isCheckmate()")
 ev("GameReview.cancel();GameReview.forget();switchUser(0);GameReview.open()")
 assert ev("lab.saved.side==='b'")
 ev("GameReview.search()")
 t.wait_for_selector('.gr-row')
 ev("GameReview.pick(0);GameReview.cancel()")
 assert ev("lab.mode==='list'&&!lab.run")
 assert not errors, errors
 print(kind,'archive, refresh, PGN, mate, branching, profiles, cancellation and offline replay passed')
 b.close()
