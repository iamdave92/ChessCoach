# Opening Coach 5.1 • Family setup

[Opening Deep Dive](Deep-Dive.md) adds seven offline lessons across three openings. Start from Openings or Studio. No Firebase setup is required.

## Give everyone a link

The simplest option is Cloudflare Pages. Only the person publishing needs a hosting account. The web app will be public. By default, profiles and backups stay on each device. Optional Family Sync sends shared progress to a privately configured Firebase project. Never upload a backup or signing key to the website.

1. Download **OpeningCoach-5.1-PWA.zip**. Keep it zipped.
2. In the [Cloudflare dashboard](https://dash.cloudflare.com/), open **Workers & Pages**, choose **Create application** and select the Pages option for dragging and dropping files. Choose a project name.
3. Upload the PWA ZIP and deploy. Share the production HTTPS address ending in `.pages.dev`. Keep using this address for future updates. A different hostname gets separate progress.
4. To upgrade, create a production deployment in the same project with the next web ZIP. Keep the site files unchanged. HTML, JS or CSS optimization services can interfere with offline validation.

[Cloudflare Direct Upload instructions](https://developers.cloudflare.com/pages/get-started/direct-upload/). Choose Git integration at the outset if you prefer automatic builds. Use `python3 tools/build_web.py` and output directory `build/web` with the source project at the repository root.

### GitHub Pages alternative

Use a dedicated public repository on GitHub Free. Put the **contents** of the extracted OpeningCoach source folder at the root of the main branch, including .github/workflows/pages.yml. In Settings → Pages, select GitHub Actions. Run **Publish Opening Coach** in Actions or push a new commit to main. Share the deployment URL including the repository path and trailing slash. Only the generated web folder is deployed. For private source, use the direct upload option above. [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Install and verify

- **iPhone and iPad** — Open the production address in Safari. Tap Share → Add to Home Screen. Enable Open as Web App if offered, then tap Add. Open the new icon online. Keep it open until **Offline ready** appears. [Apple instructions](https://support.apple.com/guide/iphone/turn-a-website-into-an-app-iph42ab2f3a7/ios).
- **Desktop** — Open the same URL. Use your browser’s install option if available or bookmark it.
- **Galaxy Tab A7** — Export a backup, open OpeningCoach-5.1.apk and choose Update. Keep the existing installation in place. If Android refuses the update, keep the old app and backup while checking its version and signature.

On the installed web app, enable airplane mode, close and reopen, play an opening, start a puzzle and try Stockfish in Studio. Reconnect afterward. The app checks 129 resources, about 15 MB uncompressed, including the full built-in puzzle collection. Storage can be cleared by the browser or operating system. If setup stalls, reconnect, tap the status and check offline files. Use **Update ready** after finishing a lesson. Close other app windows before applying updates. Avoid private browsing.

## Move your family's progress

Use the player icon → **Export backup** on the original device. Transfer OpeningCoach.json privately with Files, AirDrop, a USB cable or your preferred drive. On the destination, open the installed app from its icon, back up any existing data, then use the player icon → **Restore**. Check the names and leaderboard. Web browsers with file sharing may also show **Share backup or save to Files**.

Restore replaces all profiles, progress, books and imported opening lines together. It cannot combine two devices’ independent scores. Extra puzzle CSVs live separately in IndexedDB. Keep those files and import them again under Puzzles → Puzzle packs. The built-in 100,000 puzzles require no import. The backup is plain JSON. Keep a dated copy somewhere private before changing hosts, deleting the app or clearing browser storage.

## Shared implementation

Gradle packages app/src/main/assets directly. The Kotlin shell handles local file access, back navigation and native backup. The same HTML, CSS, JavaScript, chess rules, puzzle chunks, profile storage and Stockfish.js 11 worker are the web build inputs. The browser loads the engine locally in a worker without threaded WebAssembly or shared memory. The web build adds icons, manifest, installation controls, a byte-checked offline document and a service worker. It generates a new cache version from the files and worker code. An incomplete release cannot replace a complete active cache.

Build with Python 3.10+ from the source root using `python3 tools/build_web.py`. Serve `build/web` over HTTPS or use `python3 -m http.server 8000 --directory build/web` on localhost. Opening an HTML file directly bypasses service workers. Keep the accompanying engine source archive available on the host. For Android builds see README.md.

With Python Playwright, Chromium and WebKit installed, run `python3 tests/offline.py webkit` and `python3 tests/offline.py chromium`. Optional WEBKIT and CHROME environment variables select executables. Tests serve the ZIP below a project path, shut down the server, reload, play, check responsive layouts and restore a JSON export. WebKit on Linux approximates Safari. Confirm actual installation, sharing, cold starts and rotation on Apple hardware before wider distribution.

## Private sync

See [Family Sync](Family-Sync.md) for pairing, backup and recovery.
