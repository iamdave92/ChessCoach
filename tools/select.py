"""Run with the decompressed Lichess puzzle CSV on stdin from the project root."""
import sys,collections,bisect,pathlib,json
base=pathlib.Path('app/src/main/assets')
tags='mateIn1 mateIn2 mateIn3 mateIn4 fork pin skewer discoveredAttack doubleCheck sacrifice hangingPiece trappedPiece backRankMate smotheredMate deflection attraction defensiveMove quietMove endgame promotion middlegame opening clearance advancedPawn intermezzo capturingDefender kingsideAttack zugzwang'.split()
limits=[15000,20000,25000,20000,15000,5000]
counts=[0]*6
seen=set();rows=[];names=[''];extra=0
with open('Extra-1000.csv','w') as pack:
 pack.write(next(sys.stdin))
 for raw in sys.stdin:
  a=raw.strip().split(',')
  id,fen,seq,r,rd,pop,n,tags0,game,opening=a[:10]
  r=int(r);i=bisect.bisect_right([800,1200,1600,2000,2400],r)
  if int(rd)>100 or int(pop)<85 or int(n)<100:continue
  if counts[i]>=limits[i] and extra>=1000:continue
  key=tuple(fen.split()[:4])
  if key in seen:continue
  seen.add(key)
  if counts[i]>=limits[i]:
   pack.write(raw);extra+=1
  else:
   t=set(tags0.split())
   if 'mateIn5' in t:t.add('mateIn4')
   flags=sum(1<<j for j,name in enumerate(tags) if name in t)
   op='London_System' if 'London_System' in opening else opening.split(' ')[0]
   if op not in names:names.append(op)
   rows.append((r,id,flags,names.index(op),fen,seq))
   counts[i]+=1
  if counts==limits and extra==1000:break
assert counts==limits and extra==1000,counts
rows.sort()
for j in range(0,len(rows),1000):
 (base/f'positions{j//1000}.txt').write_text('\n'.join(f+'|'+s for r,id,b,o,f,s in rows[j:j+1000]))
(base/'catalog.txt').write_text(json.dumps([names,[[id,r,b,o] for r,id,b,o,f,s in rows]],separators=(',',':')))
print(counts,len(names),rows[0][0],rows[-1][0],sum(len(row[-1].split()) for row in rows))
print([(tag,sum(bool(row[2]&(1<<j)) for row in rows)) for j,tag in enumerate(tags)])
