# Reviewed courses, release 5.4

Home, Openings and Studio share 103 lessons. Choose Italian Game (34, White), Ponziani Opening (34, White) or French Defense (35, Black). This review covers those three guided courses. The separate opening library, puzzles, traps and Deep Dive drills have their own material and scoring.

## Using the board

Watch the unscored setup, or choose **Skip to decision**. Setup shows how the position arose. It can include an opening choice like 3.c3 or a less accurate move that explains the later position. The guide only starts recommending moves at the first reviewed decision. Practice starts there directly. When two games diverge, Next rewinds to the new decision or its reviewed starting position.

Tap the evaluation under the board to compare the position before and after the opponent’s move. Positive values favor the player, even as Black. A change of +1.00 is approximately a pawn of evaluation. Differences can reflect search noise, especially at different depths. Mate distances are shown separately.

On the featured decision the rating selector changes the reply counts. **All lessons → Six positions revisited** in the Ponziani course replays six older positions, even where the new line diverges before reaching them.

## Accuracy and scoring

We rechecked the 822 different positions previously used for player moves. We rebuilt continuations after changed choices and stopped lines before repeated player positions. The new courses have 917 scored turns in 811 distinct board positions. Stockfish 15.1 ran with one thread per position and 64 MiB hash. Main searches ran to depth 20. The featured decisions were searched to depth 22, and selected positions including the six Ponziani comparisons got depth 24 searches. Some depth 24 searches compared two specific candidates. The principal line shown after a move is an illustration. Only the next separately searched decision determines the next instruction. A finite search cannot certify perfect chess.

Other candidates were screened at depth 14. Promising moves were searched separately to at least depth 20. Separate searches can give slightly different scores or reverse the ordering of near-equal moves. An alternative earns full credit when it scores at least the reference minus 20 centipawns. In a forced win by mate, a credited alternative must preserve mate at least as quickly. This is a training tolerance, not a rule of chess. The release includes 620 credited alternatives across 386 positions.

An accepted alternative shows the actual move. You can inspect its reply, play on against Stockfish or return to the course line without re-entering the reference move. A legal move outside the reviewed list can be checked offline against the reference using the bundled Stockfish 11. Both resulting positions are searched to depth 20 or a forced mate. That older engine can disagree with the precomputed searches. On slower devices this may take a while. Canceling or timing out gives no verdict. Switching moves counts as a retry. Wrong first attempts or hints forfeit that point. Verified alternatives preserve a first-try point.

Completed results and player IDs carry over. Old in-progress lessons restart at the first reviewed position because the old board may have changed. New bookmarks are independent per player and course. A completed course game uses the existing Deep Dive progress record for backup and optional sync.

## Frequency sample

The source is [Lichess rated standard games](https://database.lichess.org/), CC0. We used the first 64 MiB of each compressed PGN archive for June 2024, January and December 2025, and April, June, October and November 2026. We counted complete games with numerical ratings and a recorded result, by exact move order, excluding a position when no reply was recorded. Among 1,441,962 games the sample contained 48,437 replies to 3.Bc4 in the Italian, 4,455 replies to 3.c3 in the Ponziani and 83,619 replies to 1…e6. The rating band is the opponent’s rating. These are selected time windows, not a random sample or live statistics. The app labels zero observations and samples under 30. A move occurring in the sample does not imply that the entire continuation occurred.

## Release checks

The shared controller is app/src/main/assets/italian.js. The data file verified.js holds the ordered lessons, normalized position keys, side-relative scores, variations, depths, reply counts and six comparison cases. Preserve IDs on edits. Generated scores use 100000 minus distance for a positive mate score. A negative mate score reverses the sign.

Run node tests/verify-course.cjs before publication. This checks every board, depth floor, credited candidate, move sequence and stored engine variation against chess.js. The GitHub Pages workflow runs it before export. It checks consistency and legality, not playing strength. New teaching moves still require a fresh engine analysis.

Run python3 tools/build_web.py followed by python3 tests/courses.py chromium and python3 tests/courses.py webkit with Playwright installed. tests/italian.py checks a full on-device comparison and first-attempt scoring.
