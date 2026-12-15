# Guided openings

Home, Openings and Studio all lead to the same courses. The first game starts at move one. After a guided game, Next rewinds to the first different reply. From move one lets you replay the approach. The original [Italian Game](Italian.md) is unchanged.

| Course | Your pieces | Chapters |
| --- | --- | --- |
| Ponziani Opening | White | 1–7 chase the f6 knight, 8–14 the e4 capture and central defenses, 15–21 the bishop on c5, 22–26 the d5 break, 27–30 lost tempi, 31–34 unusual defenses |
| French Defense | Black | 1–8 Advance with c3, 9–14 Advance without c3, 15–19 Exchange, 20–25 Winawer, 26–28 Tarrasch, 29–35 alternatives to 2.d4 |

For the French, White automatically opens with e4 and the board faces Black. In the Ponziani, compare the first lesson with lesson 8. Which knight can you drive away after Black takes a central pawn? In the French, compare lessons 1 and 2. When the white bishop is on d3, check for Bb5+ exposing a queen attack down the d-file before taking twice on d4.

Practice scores the complete game, including the approach to a mistake. A perfect game requires every training move on the first try without hints. A different legal move may also be good. When an example is available, step through the suggested reply, then return to the original position. Play on against Stockfish continues from the exact final board with your original color.

Each course keeps a separate unfinished game for each player. Completing a lesson or practice game uses the existing Deep Dive records for backup and optional family sync. The per-course bookmark is local. A new game replaces the bookmark for that course. No server is needed for training.

## Coverage and verification

The reply counts use exact move order from January through April 2013 [Lichess rated standard games](https://database.lichess.org/) released under CC0. The sample includes 1,458 games with a reply to 1.e4 e5 2.Nf3 Nc6 3.c3 and 36,258 with a reply to 1.e4 e6. These are historical frequencies. Some later branches deliberately illustrate rare tactics or accurate defense. The courses teach one repertoire for each side, not every playable alternative.

The shared course controller in app/src/main/assets/italian.js uses a side offset to translate training turns into half-moves. The original Italian keys are preserved. Keep the new lesson IDs stable within each course. In course-lines.js, tips correspond to training turns, focus is zero-based, and sample holds the count of the illustrated reply followed by the total number of recorded replies at that position. Stockfish 15.1 depth 13 candidate scores use the trainee’s perspective. The live offline opponent is still Stockfish.js 11.

Run python tools/build_web.py, then python tests/courses.py chromium and python tests/courses.py webkit with Playwright installed. The tests stop the web server before training. Use tests/italian.py with the same arguments to exercise the existing course.
