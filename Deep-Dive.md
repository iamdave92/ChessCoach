# Opening Deep Dive • 5.1

Open **Openings → Opening Deep Dive** or select **Studio → Opening Deep Dive**. Supported opening families have a shortcut in their variation picker. Firebase setup is optional. All lessons and practice run offline.

## Try this first

In Italian Game, choose **The greedy knight → Learn**. After 1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5, switch between Position, d5 and Nxe4. Black's d-pawn can cut off the bishop. Moving the knight instead opens a path to h4 for Black's queen. White needs a check to keep the initiative. Play Bxf7+ and follow the board. Then try **A pawn chases the knight**. The knight on f6 now blocks that same escape route, making Nxf7 the move to remember.

## How to use the pilot

- **Learn** starts at the decision. Step through the earlier moves if needed. Switch between alternatives on the same board. Choose a reply where offered. Follow the arrows or use Play for me. No practice points are awarded.
- **Practice** starts after the mistake. Play the studied sequence from memory. Each first-try move earns one point. Wrong moves, hints and reveals forfeit the current point. The app checks the taught line. Other legal moves may be strong too.
- **Mix this opening** shuffles its mistakes and a better alternative. **Mix all openings** has ten positions. First decide if the featured tactic works. Correct classification earns one point. For mistakes, play the continuation too. Replies can change. The percentage uses total correct decisions divided by total decisions.
- **Retry misses** targets mistakes whose most recent scored attempt fell below 100%. A correct no-tactic position counts in that round only. Scores are stored per player and lesson, with the best score across replies. They do not affect the regular opening leaderboard or puzzle rating.
- **Play on vs Stockfish** starts an independent offline game from the result. It is a useful check on whether you can convert the advantage.

| Opening | Side | Mistake | What changes |
| --- | --- | --- | --- |
| Italian Game | White | 4…Nxe4 | Give check before the queen can counterattack |
| Italian Game | White | 4…h6 | Fork the queen and rook, then choose the correct target |
| Italian Game | White | 5…Nxd5 | Attack the exposed king or recover material depending on where it goes |
| Queen’s Gambit Accepted | White | 5…cxb5 | Attack a8 along the long diagonal |
| Queen’s Gambit Accepted | White | 5…axb5 | Use the open a-file |
| Ruy Lopez | Black | 5.Nxe5 | Recover a pawn with check and displace the king |
| Ruy Lopez | Black | 8.Qxd4 | Chase the queen to trap the bishop, with a different defense against Qd5 |

These are selected teaching examples, not a frequency ranking. The responses are illustrative and do not guarantee a forced win. Each variation was checked with chess.js. Stockfish 15.1 was used to review the critical choices.

## Pilot review

Before expanding, test whether you can explain why the two Italian captures differ, whether the alternate replies feel natural, and whether you prefer starting at the decision or replaying the opening. For more difficulty, try the full mixed round the next day without hints.

Lesson data is in app/src/main/assets/deep-lines.js. Keep IDs stable. The shared interaction and scoring code is in deep.js. After python tools/build_web.py, run python tests/deep.py chromium and python tests/deep.py webkit with Playwright browsers installed. Upgrade all paired devices to 5.1 before syncing these new activity records.
