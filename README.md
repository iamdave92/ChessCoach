# Opening Coach 5.6

## Review my games

From Home or Studio, choose **Review my games**. Enter a public Chess.com username, tap **Find games**, choose Quick (depth 10) or Deeper (depth 14), and select a finished game. Use **Refresh** for later games or **Show older games** for the next page. Chess.com can delay updates. The app reads the public archive index and month files in sequence. It filters out variants and supports the normal starting position. You can also paste or open one finished PGN with a result, up to 150 KB and 1,000 half-moves.

Keep the app visible during analysis. Stockfish.js 11 searches each position on the device. Select moves with the arrows or menu. Tap a continuation to replay it, then reset to the original decision. The first move of the played line is from your actual game. Subsequent moves in that line are engine forecasts. The alternative starts from the same board.

Scores are shown from your side. The app compares evaluations before and after each move, treating an exact engine match as zero loss. It flags estimated losses of at least half a pawn and links your six largest swings. These estimates can change with depth, engine version or search noise. Repetition and fifty-move draw opportunities are treated as draws. This review does not affect the leaderboard.

Chess.com receives the username during lookup. Each profile remembers its username in the local progress data, including exported backups. One last review per profile is cached separately on this device for offline replay. It is excluded from backup and family sync. The forget button clears the saved name and cached review. No password, API key, database or hosting changes are required.

Run python tools/build_web.py and python tests/review.py chromium or python tests/review.py webkit with Playwright. These tests substitute public archive responses and use the actual local chess engine.

[Three reviewed courses](Courses.md) cover Italian, Ponziani and French positions. Each course remembers your last unfinished game separately.

[Italian Game](Italian.md) adds a guided course with 34 games from the White side. Start on Home. Each new line returns to the decision that changes the plan.

[Opening Deep Dive](Deep-Dive.md) adds seven offline lessons across three openings. Start from Openings or Studio. No Firebase setup is required.

See [the setup guide](OpeningCoach-Setup.md) for hosting, installation, progress transfer, shared architecture and [private Family Sync](Family-Sync.md). The Android project shares the reviewed assets. In-place APK updates require the original signing key. The PWA works independently. The Kotlin WebView permits HTTPS requests to api.chess.com for public games and three Firebase hosts for optional sync. Local play requires no Firebase project.

## Puzzles

The built-in library contains 100,000 real positions. The highlighted move is the opponent’s last move. Tap or drag to play your reply. Match the recorded line until the puzzle ends. Any immediate checkmate also counts. The app does not run an engine to judge alternative non-mating continuations.

- Rated training starts each player at 1000. On new rated positions, the expected score is 1 / (1 + 10 ^ ((difficulty − player rating) / 400)). The rating moves by 32 times actual minus expected, rounded to at least one point, with a floor of 100. The next puzzle is normally within 130 points. These ratings stay local and are unrelated to online accounts.
- Practice lets you choose among 28 themes and six difficulty bands. Browse by opening from Puzzles, the variation picker or a completed opening. Matches use the opening family tagged by Lichess. Specific move orders and player color can vary.
- Hints, wrong moves and reveals count as misses. Missed puzzles enter review immediately and are due the next calendar day. Solve a review unaided to remove it. Tap the moves or use Back and Step to see the solution. Play from here starts Stockfish at the displayed board, including when the line begins from an arbitrary FEN.
- In all modes only first encounters count toward distinct solves, streaks and hardest solves. Repeats are available after a filter runs out. Only the first rated encounter with a previously unseen puzzle affects local rating. Abandoning an unanswered puzzle does not count as an attempt.
- Rush offers three minutes, five minutes, survival with three lives and sudden death with one. Difficulty increases over the run. Scores update after each solve, and time continues in the background. Leaving ends the current run. Family leaderboard includes all four records.

## Packs and data

The optional Extra-1000.csv file contains another 1,000 distinct positions. Open Puzzles → Puzzle packs and select the CSV. Additional packs use uncompressed Lichess puzzle CSV with the original header, at most 10,000 rows and 5 MB per file. Rows with duplicate IDs or invalid move sequences are skipped. This parser expects the simple comma-separated export format without quoted fields. Every local player shares imported packs. JSON profile backups save ratings, review IDs and results. Imported pack content lives separately in IndexedDB. Keep the original CSV files to import again on another device or after clearing storage.

Lichess open puzzle database, December 2026, CC0, https://database.lichess.org/#puzzles. The bundled set uses popularity of at least 85, at least 100 plays and rating deviation at most 100. Counts by rating band are 15,000 below 800, 20,000 at 800–1199, 25,000 at 1200–1599, 20,000 at 1600–1999, 15,000 at 2000–2399 and 5,000 at 2400+. The index points to 100 chunks of 1,000 puzzles. Built-in play history depends on catalog order. Do not reorder or replace the catalog in an update without migrating those bitmaps. Use CSV packs to add content.

From the project directory, tools/select.py accepts the decompressed December CSV on standard input to regenerate the catalog. Run node tests/puzzles.cjs to verify the bundled IDs and all moves. The optional CSV is included here as well. Run python tests/puzzle_ui.py for interactive checks and python tests/update.py OLD.apk NEW.apk for an upgrade simulation using the packaged browser assets. A physical Android installation and native file picker are outside these tests.

## Family leaderboard

Open Family leaderboard from Home or Progress. Each player uses a local profile. No sign-in or network access is needed. Perfect lines ranks distinct built-in variations with a 100% personal best in full Practice or Test. Accuracy combines first-try results across recorded moves in those attempts, truncated to one decimal. Equal values share the same rank. Profiles with no relevant records appear after the ranked players. Studio XP and daily streak use each player’s Studio records.

Head-to-head compares personal bests on a single full line, including shared imported lines. Choose a variation, switch to the player who is up next, then tap Play. The results shortcut returns to the same variation for the next turn. Scores update from saved records without any separate leaderboard database. Opening another attempt replaces the selected player’s current attempt.

## What to try

- Openings has 267 lines. Learn follows arrows, Practice helps after errors, and Test offers optional sudden death. Train a specific variation for a strict personal best. A hint or mistake costs the point for that move. The percentage rounds down. Short drills, Learn and Studio exercises are separate from full-line records.
- Studio → Opening explorer accepts any next move still present in the selected lines, even when several choices are valid. Both colors are supported. Select tactical branches to add trap lines sharing the first move pair. The opponent draws uniformly among available replies at each fork. A shorter line that is also a prefix of another continues into the longer branch.
- Trap library has 12 offensive and defensive exercises. Surprise mistakes chooses a scenario and then a safe or tactical reply. These are scripted exercises with selected continuations. Other moves can also be sound. Stockfish is used for free games only.
- Recognition quizzes cover names, variations, plans, next moves and threats, drawn from the original 40 lines and tactics. The daily set mixes five weak positions, three reviews, two new lines, two tactical problems and five questions. If history is insufficient, available positions fill the gaps. Finish all 17 to earn a daily streak. Session length varies. Studio awards XP, and Progress shows badges and first-try accuracy by color and depth.
- My repertoire saves as you play both sides. Tap any earlier move in the history to add a branch. Train chooses among opponent responses. Each profile has its own repertoire.
- Choose Play from here at the end of training or open Play Stockfish in Studio. Four strength presets adjust skill and search limits. Leaving a free game closes it. A Studio drill restarts when reopened, but completed daily tasks persist. The original trainer keeps its separate saved attempt.
- Tap the profile icon for player settings and backup. A JSON export includes all players, records and books. Restore replaces the stored data. Export before clearing data or uninstalling. The app migrates original imported line indices on first launch.

## Development

Open this directory in Android Studio with JDK 17 and Android SDK 34. Gradle 8.7, AGP 8.5.2 and Kotlin 1.9.24 are pinned. On Windows run gradlew.bat assembleDebug. Debug output is in app/build/outputs/apk/debug. The supplied APK uses a recompiled Kotlin activity and was packaged using Android SDK 34 aapt2, zipalign and apksigner with the original signing certificate. Private signing materials are excluded. Self-built packages need your own key. The Gradle build and a physical tablet upgrade were not tested here.

The assets directory is app/src/main/assets. The first 40 entries in lines.js and 227 entries in extra.js are indexed by position. Do not reorder them without a migration. The additional opening data was adapted from https://github.com/lichess-org/chess-openings (CC0). tactics.js contains the curated tactical paths. app.js handles standard training and studio.js implements the additional modes. Custom imports support one main line from the initial position, up to 200 half-moves.

Run python tests/training.py, python tests/studio.py and python tests/family.py with Python Playwright and Chromium installed. Optionally set CHROME to the path of a local Chromium executable. The tests use a clean profile and route requests to bundled assets.

## Third-party software

The Stockfish.js 11.0.0 standalone worker in engine.js was copied unchanged from the npm stockfish package (src/stockfish.asm.js). Its corresponding source, build scripts and GPL v3 license are included in Stockfish-js-11-source.tar.gz from https://github.com/nmrugg/stockfish.js at commit 2b87d5d16a613f3ce05b1dd0bbb58465501ed30a. See its Readme.md for build instructions. The older asm.js implementation keeps this build small and avoids separate native binaries or remote engine downloads. Full notices in the app are under profile → Credits.

chess.js 1.4.0 is bundled with its BSD license. Kotlin runtime and Gradle wrapper use Apache 2.0. License texts are in app/src/main/assets.
