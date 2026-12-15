# Italian Game course

Choose **Italian Game** on Home, Openings or Studio. Play White by tapping a piece and its destination, dragging it, or using the guided move button. Black answers automatically. The course starts with the usual position after 1.e4 e5 2.Nf3 Nc6 3.Bc4.

**Next** takes you back to the first difference between two games. For example, compare 8…d5 with 8…O-O after the bishop exchange on d2. In the first position Black attacks the c4 bishop and e4 pawn. In the second, White gets to push d5 first. Use **From move one** to replay the approach.

| Chapter | Lessons | Decisions to learn |
| --- | --- | --- |
| Open the center | 1–7 | Meet a check, recognize a loose bishop, use a pawn advance to gain time |
| Build up slowly | 8–10 | Choose the moment for d4, reroute a knight, release a pin |
| Early pawn moves and traps | 11–16 | Exploit lost time, recognize a queen fork, avoid the Blackburne Shilling trap |
| Unusual defenses | 17–21 | Restrain queenside pawns, chase a queen, counter a gambit |
| Two Knights Defense | 22–27 | Compare the main defense, Fritz and Traxler, decide who takes on f7 |
| Inside the Fried Liver | 28–34 | Track the king, count defenders and decide when a check matters more than a rook |

**Practice** starts a full game without arrows. **All lessons** offers a surprise game from studied lines, using the whole course if none have been studied. Review picks from games where the latest practice score was below 100%. A hint or a miss forfeits that move even after retrying. Scores measure recall of this repertoire. Many positions allow other good moves.

For covered alternatives, **See my move on the board** shows a short example reply and continuation. Return to retry without losing the original position. After a game, use **Play on against Stockfish** to try converting the advantage or defending a level position. The engine can choose different moves each time.

Each player has a separate bookmark for the last unfinished game and a studied flag, best score, latest score and attempt count for each lesson. Starting another game replaces the bookmark. The normal backup includes the course. Completed games use the existing Deep Dive event format. No network or Firebase configuration is needed for lessons, examples or engine play.

## Scope and checks

The 34 selected continuations cover the ten most frequent third replies in a historical sample of 18,033 [Lichess rated standard games](https://database.lichess.org/) from January through April 2013 (CC0) with this exact move order and a Black reply. Counts use the exact preceding moves with a recorded reply. Later teaching lines also include illustrative, rare defenses. The sample does not estimate current popularity. Stockfish 15.1 was used to check moves and generate short candidate replies at depth 13. The bundled offline opponent remains Stockfish.js 11.

Course data lives in app/src/main/assets/italian-lines.js. Keep lesson IDs stable for backups. Run python tools/build_web.py followed by python tests/italian.py chromium or python tests/italian.py webkit with Playwright installed. Tests shut off the web server after installation, replay every route, check scoring and player isolation, and start an offline engine game.
