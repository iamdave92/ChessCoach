# Reviewed courses, release 5.5

Home, Openings and Studio share 103 lessons. Choose Italian Game (34, White), Ponziani Opening (34, White) or French Defense (35, Black). This review covers those three guided courses. The separate opening library, puzzles, traps and Deep Dive drills have their own material and scoring.

## Coaching in 5.5

Every scored turn has a position-specific note. The featured questions and explanations are authored teaching text. Other notes use board geometry, captures, legal replies and selected annotations. The short example follows the stored Stockfish continuation. Its first reply can differ from the one used in the lesson. Stockfish evaluates moves. It does not certify the wording or establish a unique strategic reason.

**Explore replies and alternatives** replays examples on a separate board. Return to the decision to keep your position and score. Practice hides these examples until you use a hint. The extra candidate searches used Stockfish 15.1 at depth 20. Where available the app shows one full-credit choice and one candidate scoring more than 0.30 pawns below the reference. Near-equal estimates may change with search depth.

In 123 positions a deliberately chosen legal reply leaves an attacked piece in place. The example score comes from a depth-20 search after that reply. Each line shows the attacking piece taking the target immediately, with an evaluation improvement of at least 0.75 pawns or a mating score. These replies are illustrations, with no claim about their frequency.

The release test checks structured phrases such as attacks, pins to the king, defenses, check, sole legal replies and selected forks. It also replays every example and tests both the pinned and castled versions of the c6 knight position. The checks cover specific factual claims. Teaching plans and conditional prose still need editorial review.

## Using the board

Watch the unscored setup, or choose **Skip to decision**. Setup shows how the position arose. It can include an opening choice like 3.c3 or a less accurate move that explains the later position. The guide only starts recommending moves at the first reviewed decision. Practice starts there directly. When two games diverge, Next rewinds to the new decision or its reviewed starting position.

Tap the evaluation under the board to compare the position before and after the opponent’s move. Positive values favor the player, even as Black. A change of +1.00 is approximately a pawn of evaluation. Differences can reflect search noise, especially at different depths. Mate distances are shown separately.

On the featured decision the rating selector changes the reply counts. **All lessons → Six positions revisited** in the Ponziani course replays six older positions, even where the new line diverges before reaching them.

## Accuracy and scoring

We rechecked the 822 different positions previously used for player moves. We rebuilt continuations after changed choices and stopped lines before repeated player positions. The new courses have 917 scored turns in 811 distinct board positions. Stockfish 15.1 ran with one thread per position and 64 MiB hash. Main searches ran to depth 20. The featured decisions were searched to depth 22, and selected positions including the six Ponziani comparisons got depth 24 searches. Some depth 24 searches compared two specific candidates. The principal line shown after a move is an illustration. Only the next separately searched decision determines the next instruction. A finite search cannot certify perfect chess.

Other candidates were screened at depth 14. Promising moves were searched separately to at least depth 20. Separate searches can give slightly different scores or reverse the ordering of near-equal moves. An alternative earns full credit when it scores at least the reference minus 20 centipawns. In a forced win by mate, a credited alternative must preserve mate at least as quickly. This is a training tolerance, not a rule of chess. The release includes 738 credited alternatives across 410 positions.

An accepted alternative shows the actual move. You can inspect its reply, play on against Stockfish or return to the course line without re-entering the reference move. A legal move outside the reviewed list can be checked offline against the reference using the bundled Stockfish 11. Both resulting positions are searched to depth 20 or a forced mate. That older engine can disagree with the precomputed searches. On slower devices this may take a while. Canceling or timing out gives no verdict. Switching moves counts as a retry. Wrong first attempts or hints forfeit that point. Verified alternatives preserve a first-try point.

Completed results and player IDs carry over. Bookmarks from 5.4 continue in 5.5. The French lesson “Pressure on b2” now teaches 9…Nf5 after a depth-24 comparison with 9…Qa3. Unfinished games that reached the changed sequence resume at move 9 with earlier marks preserved. Earlier unversioned bookmarks restart at the first reviewed position. New bookmarks are independent per player and course. A completed course game uses the existing Deep Dive progress record for backup and optional sync.

## Frequency sample

The source is [Lichess rated standard games](https://database.lichess.org/), CC0. We used the first 64 MiB of each compressed PGN archive for June 2024, January and December 2025, and April, June, October and November 2026. We counted complete games with numerical ratings and a recorded result, by exact move order, excluding a position when no reply was recorded. Among 1,441,962 games the sample contained 48,437 replies to 3.Bc4 in the Italian, 4,455 replies to 3.c3 in the Ponziani and 83,619 replies to 1…e6. The rating band is the opponent’s rating. These are selected time windows, not a random sample or live statistics. The app labels zero observations and samples under 30. A move occurring in the sample does not imply that the entire continuation occurred.

## Release checks

The shared controller is app/src/main/assets/italian.js. The data file verified.js holds the ordered lessons, normalized position keys, side-relative scores, variations, depths, reply counts and six comparison cases. Preserve IDs on edits. Generated scores use 100000 minus distance for a positive mate score. A negative mate score reverses the sign.

Run node tests/verify-course.cjs before publication. This checks every board, depth floor, credited candidate, move sequence and stored engine variation against chess.js. The GitHub Pages workflow runs it before export. It checks consistency and legality, not playing strength. New teaching moves still require a fresh engine analysis.

Run python3 tools/build_web.py followed by python3 tests/courses.py chromium and python3 tests/courses.py webkit with Playwright installed. tests/italian.py checks a full on-device comparison and first-attempt scoring.
