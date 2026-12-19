"""Export the same assets consumed by Gradle as a relocatable PWA."""
import hashlib,json,shutil,zipfile
from pathlib import Path
root=Path(__file__).resolve().parents[1]
a=root/'app/src/main/assets'
p=root/'pwa'
dist=root/'build/web'
if dist.exists():shutil.rmtree(dist)
shutil.copytree(a,dist)
for f in p.iterdir():
 if f.name not in ('worker.template','knight.svg'):shutil.copy2(f,dist)
index=dist/'index.html'
html=index.read_text().replace("worker-src blob:","worker-src 'self' blob:; manifest-src 'self'").replace('img-src data:',"img-src 'self' data:")
html=html.replace('<title>',"""<meta name="theme-color" content="#151b17">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-title" content="Opening Coach">
    <meta name="apple-mobile-web-app-status-bar-style" content="default">
    <link rel="apple-touch-icon" sizes="180x180" href="./icon-180.png">
    <link rel="icon" href="./icon-192.png" type="image/png">
    <link rel="manifest" href="./manifest.webmanifest">
    <title>""").replace('<body>', '<body class="installed-web">').replace('<nav aria-label="Main">', '<button id="offline" data-state="busy" aria-live="polite" onclick="showInstall()">Saving offline…</button><nav aria-label="Main">').replace('</body>','<script src="install.js"></script></body>')
index.write_text(html)
# Some hosts rewrite HTML. Keep the offline document byte-identical.
(dist/'offline.txt').write_bytes(index.read_bytes())
def sha(b):return hashlib.sha256(b).hexdigest()
files={('./' if f.name=='index.html' else f.name):sha(f.read_bytes()) for f in sorted(dist.iterdir()) if f.name not in ('_headers','offline.txt')}
worker=(p/'worker.template').read_text().replace('__ASSETS__',json.dumps(files,separators=(',',':')))
version=sha(worker.encode())[:16]
(dist/'sw.js').write_text(worker.replace('__VERSION__',version))
shutil.copy2(root/'Stockfish-js-11-source.tar.gz',dist)
(dist/'.nojekyll').touch()
with zipfile.ZipFile(dist.parent/'OpeningCoach-5.6-PWA.zip','w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
 for f in sorted(dist.iterdir()):z.write(f,f.name)
print(version,len(files),'offline assets')
