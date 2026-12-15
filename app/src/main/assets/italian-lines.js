// Reply samples from Lichess rated standard games, Jan–Apr 2013 (CC0). Candidate continuations: Stockfish 15.1, depth 13.
const italianLines = [
  {
    "id": "piano",
    "ch": 0,
    "focus": 6,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Bc5",
      "c3",
      "Nf6",
      "d4",
      "exd4",
      "cxd4",
      "Bb4+",
      "Bd2",
      "Bxd2+",
      "Nbxd2",
      "d5",
      "exd5",
      "Nxd5",
      "O-O",
      "O-O",
      "Rc1",
      "Nb6",
      "Bb3",
      "a5",
      "a4"
    ],
    "title": "Meet the bishop check",
    "question": "Black saves the attacked bishop with check. Can you block while developing?",
    "plan": "Your d4 pawn is isolated. Keep pieces active, watch d4 and use the open c-file. Black defended well.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Black mirrors your bishop. Prepare d4 with the c-pawn so a pawn can recapture there. The cost is losing c3 for your knight.",
      "Black attacks e4. Strike the bishop on c5 with d4, forcing Black to deal with your threat too.",
      "Take back with the c-pawn. You have two pawns side by side and the new d4 pawn attacks the bishop.",
      "Interpose the bishop from c1. You break the check, challenge the checking piece and leave the b1 knight ready to recapture.",
      "Two knights can take. Use the one on b1 so both knights are developed and the one on f3 still guards d4.",
      "Black forks your bishop and e-pawn. Exchange in the center before the fork costs you material.",
      "The center has opened. Castle before you start a rook fight on the open files.",
      "Notice that the c-pawns are different. Yours has disappeared. Put the a1 rook opposite c7, behind your bishop.",
      "The knight has attacked c4. Slide back on the same diagonal to keep watching f7 and clear the rook’s file.",
      "Stop a4 from chasing your bishop again. Both sides still have plenty to play for."
    ],
    "sample": [
      328,
      395
    ]
  },
  {
    "id": "castle",
    "ch": 0,
    "focus": 8,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Bc5",
      "c3",
      "Nf6",
      "d4",
      "exd4",
      "cxd4",
      "Bb4+",
      "Bd2",
      "Bxd2+",
      "Nbxd2",
      "O-O",
      "d5",
      "Ne7",
      "O-O",
      "d6",
      "Re1",
      "c6",
      "dxc6",
      "Nxc6",
      "h3"
    ],
    "title": "Castle one move too soon",
    "question": "Black missed the central break d5. How do you keep that square for yourself?",
    "plan": "Your lead is space and activity. Bring the queen and remaining rook into play before attacking the king.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Black mirrors your bishop. Prepare d4 with the c-pawn so a pawn can recapture there. The cost is losing c3 for your knight.",
      "Black attacks e4. Strike the bishop on c5 with d4, forcing Black to deal with your threat too.",
      "Take back with the c-pawn. You have two pawns side by side and the new d4 pawn attacks the bishop.",
      "Interpose the bishop from c1. You break the check, challenge the checking piece and leave the b1 knight ready to recapture.",
      "Two knights can take. Use the one on b1 so both knights are developed and the one on f3 still guards d4.",
      "Advance beside the e4 pawn. You hit the knight on c6 and prevent Black from playing d5 in one move.",
      "The knight retreated to e7. Castle now while your advanced pawn limits the defenders.",
      "Put a rook on the open e-file. The rook supports e4 if the knight on f6 attacks it.",
      "Black is breaking up your center. Exchange on c6 so the d6 pawn loses the shelter of its neighbor.",
      "Take g4 away from both the f6 knight and the c8 bishop. There is no need to force a sacrifice."
    ],
    "sample": [
      34,
      78
    ]
  },
  {
    "id": "steal",
    "ch": 0,
    "focus": 7,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Bc5",
      "c3",
      "Nf6",
      "d4",
      "exd4",
      "cxd4",
      "Bb4+",
      "Bd2",
      "Nxe4",
      "Bxb4",
      "Nxb4",
      "Bxf7+",
      "Kxf7",
      "Qb3+",
      "Ke8",
      "Qxb4",
      "Qe7",
      "Qxe7+",
      "Kxe7",
      "O-O",
      "Re8",
      "Re1"
    ],
    "title": "When both bishops hang",
    "question": "Black grabs e4 instead of exchanging on d2. How do you recover the pawn without losing a bishop?",
    "plan": "The forcing sequence restored material. Activate your rooks quickly against the king on e7.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Black mirrors your bishop. Prepare d4 with the c-pawn so a pawn can recapture there. The cost is losing c3 for your knight.",
      "Black attacks e4. Strike the bishop on c5 with d4, forcing Black to deal with your threat too.",
      "Take back with the c-pawn. You have two pawns side by side and the new d4 pawn attacks the bishop.",
      "Interpose the bishop from c1. You break the check, challenge the checking piece and leave the b1 knight ready to recapture.",
      "Take the bishop on b4 first. If the c6 knight recaptures, it will be loose on b4.",
      "Look at b4 and f7. Give check with your remaining bishop so the king steps onto a diagonal from b3.",
      "Check on the b3–f7 diagonal and attack the loose knight on b4 at the same time.",
      "The king stepped away. Now finish the fork by taking the knight.",
      "The queens face one another along b4–e7. Exchange so Black has to move the king again.",
      "Your own king is still in the center. Castle and free the rook on f1.",
      "Bring the rook onto the e-file opposite the knight and king. The knight now shields its king."
    ],
    "sample": [
      34,
      140
    ]
  },
  {
    "id": "loose",
    "ch": 0,
    "focus": 6,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Bc5",
      "c3",
      "Nf6",
      "d4",
      "exd4",
      "cxd4",
      "Nxe4",
      "dxc5",
      "Nxc5",
      "O-O",
      "O-O",
      "Bg5",
      "Ne7",
      "Nc3",
      "h6",
      "Bxe7",
      "Qxe7",
      "Re1"
    ],
    "title": "The bishop Black forgot",
    "question": "The knight takes e4 instead of saving the bishop. Which capture is worth more?",
    "plan": "You have an extra piece for a pawn. Trade active defenders and avoid giving checks against your own king.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Black mirrors your bishop. Prepare d4 with the c-pawn so a pawn can recapture there. The cost is losing c3 for your knight.",
      "Black attacks e4. Strike the bishop on c5 with d4, forcing Black to deal with your threat too.",
      "Take back with the c-pawn. You have two pawns side by side and the new d4 pawn attacks the bishop.",
      "Your pawn on d4 can take the bishop on c5. Take it now. Protecting e4 would give the bishop time to escape.",
      "The knight has taken your pawn back. You kept the extra piece. Get your king safe.",
      "Pin the f6 knight to the queen on d8 along g5–f6–e7–d8.",
      "Black has blocked the pin. Develop your remaining knight to cover d5 and e4.",
      "Trade your attacked bishop for the knight on e7. With extra material, removing a defender is useful.",
      "Attack the queen up the open e-file. Your rook is active and your pieces are ready to coordinate."
    ],
    "sample": [
      1,
      395
    ]
  },
  {
    "id": "retreat",
    "ch": 0,
    "focus": 6,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Bc5",
      "c3",
      "Nf6",
      "d4",
      "exd4",
      "cxd4",
      "Bb6",
      "e5",
      "Ng8",
      "d5",
      "Nce7",
      "d6",
      "cxd6",
      "exd6",
      "Nf5",
      "O-O",
      "Nf6",
      "Re1+",
      "Kf8",
      "Qd3"
    ],
    "title": "March through the center",
    "question": "Black retreated without check. Which knight can you drive away first?",
    "plan": "The pawn on d6 cramps Black’s d7 pawn and controls e7. Develop the c1 bishop before trying to win d7.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Black mirrors your bishop. Prepare d4 with the c-pawn so a pawn can recapture there. The cost is losing c3 for your knight.",
      "Black attacks e4. Strike the bishop on c5 with d4, forcing Black to deal with your threat too.",
      "Take back with the c-pawn. You have two pawns side by side and the new d4 pawn attacks the bishop.",
      "Push e5 to chase the f6 knight before Black can challenge your pawns with d5.",
      "With one knight home, hit the other on c6. Your pawns advance with threats on consecutive turns.",
      "Attack the knight on e7 again. The e5 pawn backs up this advance.",
      "Recapture with the e-pawn. The pawn blocks d7 and denies the bishop on c8 its natural exit via d7.",
      "The black knight attacks d6. Castle to bring your rook toward the exposed king. Your queen already covers d6.",
      "Use the empty e-file immediately. The rook check denies Black ordinary castling.",
      "Develop the queen to protect d6 and attack the knight on f5. Keep your strongest pawn supported."
    ],
    "sample": [
      56,
      395
    ]
  },
  {
    "id": "pin",
    "ch": 0,
    "focus": 7,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Bc5",
      "c3",
      "Nf6",
      "d4",
      "exd4",
      "cxd4",
      "Bb6",
      "e5",
      "Ne4",
      "Qe2",
      "d5",
      "exd6",
      "Bf5",
      "Nbd2",
      "O-O",
      "Nxe4",
      "Re8",
      "Nfg5",
      "Nxd4",
      "Bxf7+",
      "Kf8",
      "Qd3"
    ],
    "title": "Pin the advanced knight",
    "question": "Black puts the knight on e4. What is behind it on the e-file?",
    "plan": "Your knight and queen threaten the kingside. Watch the black rook on e8 before grabbing more.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Black mirrors your bishop. Prepare d4 with the c-pawn so a pawn can recapture there. The cost is losing c3 for your knight.",
      "Black attacks e4. Strike the bishop on c5 with d4, forcing Black to deal with your threat too.",
      "Take back with the c-pawn. You have two pawns side by side and the new d4 pawn attacks the bishop.",
      "Push e5 to chase the f6 knight before Black can challenge your pawns with d5.",
      "Put the queen behind the knight on e4. The e5 pawn still blocks the line to the king, but it can move.",
      "Capture en passant. The pawn that just advanced two squares disappears from d5, and your e-pawn opens the pin.",
      "Black’s bishop reinforces the e4 knight. Bring the b1 knight to d2 so the knight joins your queen in attacking e4.",
      "Castling released the pin. Capture with the d2 knight while your numbers still favor you.",
      "The rook attacks the e4 knight through to your queen. Add a defender with the f3 knight and threaten f7.",
      "Black’s knight attacks your queen. Insert a check. The knight on g5 protects the bishop on f7.",
      "Save the queen and keep defending e4. Count defenders again before attacking."
    ],
    "sample": [
      7,
      26
    ]
  },
  {
    "id": "early",
    "ch": 0,
    "focus": 5,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Bc5",
      "c3",
      "Nf6",
      "d4",
      "Bb6",
      "Nxe5",
      "Nxe5",
      "dxe5",
      "d5",
      "exf6",
      "Qxf6",
      "Bb5+",
      "c6",
      "Qe2",
      "cxb5",
      "exd5+",
      "Qe7",
      "Be3"
    ],
    "title": "The premature retreat",
    "question": "Black moves the bishop before exchanging on d4. Can you use the center to chase a second piece?",
    "plan": "You have development and an extra pawn. Finish castling and defend the advanced d-pawn.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Black mirrors your bishop. Prepare d4 with the c-pawn so a pawn can recapture there. The cost is losing c3 for your knight.",
      "Black attacks e4. Strike the bishop on c5 with d4, forcing Black to deal with your threat too.",
      "Capture e5 with your knight. If the defender on c6 takes it, the d-pawn can recapture with tempo.",
      "Now take the knight and attack its partner on f6.",
      "Black counters against your bishop. Take the f6 knight. Even if your bishop falls, you are winning material back.",
      "Check from b5 so Black must interrupt the diagonal before pursuing the attack.",
      "Put your queen on the e-file. Your own e4 pawn can now move with discovered check.",
      "Capture on d5. The e4 pawn leaves the file and reveals your queen’s check.",
      "Block the line between queens with a developing move. Your bishop now protects the route to your king."
    ],
    "sample": [
      13,
      467
    ]
  },
  {
    "id": "pace",
    "ch": 1,
    "focus": 4,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Bc5",
      "c3",
      "d6",
      "d4",
      "exd4",
      "cxd4",
      "Bb6",
      "Nc3",
      "Nf6",
      "O-O",
      "O-O",
      "Bb3",
      "Bg4",
      "Be3",
      "Re8",
      "Qd3"
    ],
    "title": "Build a center without a fight",
    "question": "Black protects e5 with a pawn. What does the missing attack on e4 give you time to do?",
    "plan": "Keep d4 defended. A later e5 push is stronger when it drives a piece away and you can meet d5.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Black mirrors your bishop. Prepare d4 with the c-pawn so a pawn can recapture there. The cost is losing c3 for your knight.",
      "Play d4 now. Black spent the move defending e5 instead of attacking e4 with a knight.",
      "Recapture toward the center. The bishop must decide where to go.",
      "The knight on g8 has yet to develop. Bring your knight to c3 to protect e4 rather than pushing a pawn without a target.",
      "Castle. The f6 knight now attacks e4 but your c3 knight already covers it.",
      "Step out of the line of a future d5 fork and keep the bishop trained on f7.",
      "The pin on f3 makes d4 less secure. Develop the c1 bishop to add a fresh defender.",
      "The rook increases pressure on e4. Support that pawn with your queen and connect the rooks."
    ],
    "sample": [
      339,
      1340
    ]
  },
  {
    "id": "quiet",
    "ch": 1,
    "focus": 3,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Bc5",
      "d3",
      "Nf6",
      "O-O",
      "d6",
      "c3",
      "O-O",
      "Re1",
      "a6",
      "Bb3",
      "Ba7",
      "Nbd2",
      "h6",
      "Nf1",
      "Re8",
      "Ng3",
      "Be6",
      "Bxe6",
      "Rxe6",
      "Qb3",
      "Rb8",
      "Be3",
      "Bxe3",
      "Rxe3"
    ],
    "title": "The slow Italian",
    "question": "What if you keep both central pawns instead of opening the game immediately?",
    "plan": "Your knight on g3 eyes f5. Both pairs of bishops have disappeared, so prepare d4 with a rook on d1.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Choose the quiet plan. Support e4, free the c1 bishop and postpone the d4 break.",
      "Your e4 pawn is protected. Castle to bring the h1 rook toward e1.",
      "Prepare a later d4. The pawn on c3 also opens c2 as a possible retreat for the bishop.",
      "Defend e4 with a rook. The important side effect is that f1 is now free for a knight.",
      "Black may play b5. Preserve the bishop on the long diagonal and take it away from a future d5 fork.",
      "Start the knight tour. The b1 knight cannot go to c3, so use the square behind your d-pawn.",
      "Move the knight to the square your rook vacated. From f1 it can choose g3 or e3.",
      "Put the knight on g3. It guards e4 and could jump to f5 if the position opens.",
      "Black contests the diagonal. Trade off the bishop that could challenge your knight on f5.",
      "Attack the rook on e6 along b3–c4–d5–e6. The queen also targets b7.",
      "Black guards b7. Develop your last bishop and challenge the bishop that makes d4 difficult.",
      "Recapture with the e1 rook. You have cleared the diagonal and can reposition the rook toward the kingside."
    ],
    "sample": [
      4936,
      18033
    ]
  },
  {
    "id": "break",
    "ch": 1,
    "focus": 9,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Bc5",
      "d3",
      "Nf6",
      "O-O",
      "d6",
      "c3",
      "Bg4",
      "h3",
      "Bh5",
      "Re1",
      "O-O",
      "Nbd2",
      "d5",
      "exd5",
      "Nxd5",
      "Ne4",
      "Bb6",
      "Ng3",
      "Bg6",
      "Nxe5",
      "Nxe5",
      "Rxe5"
    ],
    "title": "Unpick the pin",
    "question": "Black opens the center while the bishop is on h5. Can you unpin with tempo?",
    "plan": "You have won a central pawn. Check the pressure on d5 before retreating the rook or attacking again.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Choose the quiet plan. Support e4, free the c1 bishop and postpone the d4 break.",
      "Your e4 pawn is protected. Castle to bring the h1 rook toward e1.",
      "Prepare a later d4. The pawn on c3 also opens c2 as a possible retreat for the bishop.",
      "Ask the bishop a question before committing the b1 knight. Keep your kingside pawns mostly intact.",
      "Move the rook behind e4. You can prepare the knight tour without pushing g4 in front of your king.",
      "The knight on d2 reinforces e4. It can also jump to e4 if pawns are exchanged.",
      "Black breaks in the center. Capture and see where the recapturing knight lands.",
      "Develop the d2 knight with an attack on the bishop on c5. It is on its way to g3.",
      "Chase the pinning bishop from h5 and clear the e-file for your rook.",
      "The f3 knight is free. Capture e5, where the rook can recapture after the c6 knight takes.",
      "Take back up the e-file. You have recovered the piece, kept the extra pawn and attacked the knight on d5."
    ],
    "sample": [
      0,
      0
    ]
  },
  {
    "id": "time",
    "ch": 2,
    "focus": 3,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "h6",
      "d4",
      "exd4",
      "Nxd4",
      "Nxd4",
      "Qxd4",
      "d6",
      "Nc3",
      "Nf6",
      "Bf4",
      "Be7",
      "O-O-O",
      "O-O",
      "e5",
      "dxe5",
      "Qxe5",
      "Bd6",
      "Qd4",
      "Bxf4+",
      "Qxf4"
    ],
    "title": "A free move in the center",
    "question": "The pawn on h6 keeps a knight off g5. What did Black leave untouched?",
    "plan": "Your queen stands actively on f4. Bring the h1 rook to e1 and look at the exposed e-file before launching pawns at the king.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Black spent a move on the edge. Open the center before Black catches up. Your pawn challenges e5.",
      "Bring a piece into the center. Unlike the c3 system, your c-pawn is still at home.",
      "Trade completed. The queen can recapture because the c6 knight that might chase it has disappeared.",
      "Guard e4 and clear b1. Plan to castle long while your queen is already out.",
      "Develop the last piece between the king and a1. The bishop adds pressure to d6.",
      "Castle toward the queenside. Notice that the rook lands directly behind your queen, opposite d6.",
      "Black castled the other way. Open a file and attack the f6 knight before Black starts a pawn race.",
      "Restore material with the queen. The bishop on f4 protects it on e5.",
      "The bishop attacks your queen. Slide back to d4 where the rook protects it.",
      "Answer the check by taking the bishop. The material is level, so count active pieces next."
    ],
    "sample": [
      3564,
      18033
    ]
  },
  {
    "id": "check",
    "ch": 2,
    "focus": 5,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "h6",
      "d4",
      "exd4",
      "Nxd4",
      "Bc5",
      "Bxf7+",
      "Kxf7",
      "Qh5+",
      "Kf8",
      "Qxc5+",
      "d6",
      "Nxc6",
      "Qe8",
      "Qd4",
      "bxc6",
      "Nc3"
    ],
    "title": "Draw the king onto a fork",
    "question": "Black attacks d4 with a bishop. Can you put that bishop and the king on two lines from your queen?",
    "plan": "You can still castle. Black must spend time securing the king by hand.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Black spent a move on the edge. Open the center before Black catches up. Your pawn challenges e5.",
      "Bring a piece into the center. Unlike the c3 system, your c-pawn is still at home.",
      "Sacrifice with check on f7 to draw the king out. Calculate the next check before releasing your bishop.",
      "Check from h5. Trace two lines from your queen, one to f7 and another across the fifth rank to c5.",
      "Take the loose bishop with check. You recovered the piece and gained a pawn.",
      "The pawn blocks the check. Exchange knights now while the c6 knight is undefended by a pawn on d7.",
      "The queen on e8 hits your knight. Centralize your queen and let Black spend a turn recapturing.",
      "Develop and defend e4. Your king can castle either way once the bishop leaves c1."
    ],
    "sample": [
      94,
      631
    ]
  },
  {
    "id": "closed",
    "ch": 2,
    "focus": 3,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "d6",
      "d4",
      "exd4",
      "Nxd4",
      "Nf6",
      "Nc3",
      "Be7",
      "a4",
      "O-O",
      "O-O",
      "Ne5",
      "Ba2",
      "Re8",
      "h3",
      "Nc6",
      "Nxc6",
      "bxc6"
    ],
    "title": "A solid pawn chain",
    "question": "Black supports e5 but limits the f8 bishop. How can you open the game?",
    "plan": "Black has two c-pawns. Prepare to pressure c6 after developing the c1 bishop and moving the knight, while watching Black’s half-open b-file.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Challenge the front of the pawn chain. If Black trades, d6 will have lost its neighbor on e5.",
      "Your knight reaches d4 without losing time to a bishop on c5.",
      "Black attacks e4. Cover it with a developing move.",
      "Discourage b5 and reserve a2 for the bishop before Black can gain space with tempo.",
      "Secure your king before the e-file opens. Both sides can now bring a rook to e1 or e8.",
      "The knight attacks c4. Use the retreat square you prepared, keeping the diagonal toward f7.",
      "Take g4 away from both a bishop and a knight. You can develop the c1 bishop without allowing a pin there.",
      "Exchange on c6. With the d-pawn on d6, only the b-pawn can recapture immediately."
    ],
    "sample": [
      1660,
      18033
    ]
  },
  {
    "id": "bishop",
    "ch": 2,
    "focus": 4,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "d6",
      "d4",
      "Bg4",
      "h3",
      "Bxf3",
      "Qxf3",
      "Nf6",
      "d5",
      "Nd4",
      "Qd3",
      "c6",
      "c3",
      "cxd5",
      "exd5",
      "b5",
      "Bb3",
      "Nxb3",
      "Qxb5+",
      "Qd7",
      "Qxb3",
      "Ne4",
      "O-O"
    ],
    "title": "Make the pin expensive",
    "question": "Black pins your knight to the queen. Can you make Black choose between retreating and surrendering a bishop?",
    "plan": "You have an extra pawn and a space advantage on d5. Support it before pushing. Look for a rook on e1 to challenge the knight.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Challenge the front of the pawn chain. If Black trades, d6 will have lost its neighbor on e5.",
      "Question the bishop. Check that your queen can recover on f3 if it takes.",
      "Recapture with the queen to preserve your pawns. The bishop pair likes open lines.",
      "Push with tempo on the c6 knight. First locate its dangerous jump to d4.",
      "The knight attacks your queen and eyes c2. Move the queen where it guards c2.",
      "Black chips at d5. Challenge the advanced knight now that your queen is safe.",
      "Restore the advanced pawn. It still restricts Black.",
      "Retreat along the diagonal. If the knight takes, notice the loose b5 pawn and the uncastled king.",
      "Insert a check before recapturing the knight. The king cannot ignore your queen.",
      "Now take the knight. Check that Black cannot regain the extra pawn immediately.",
      "The knight is active. Get your king off the open center before supporting d5."
    ],
    "sample": [
      104,
      386
    ]
  },
  {
    "id": "shilling",
    "ch": 2,
    "focus": 3,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Nd4",
      "Nxd4",
      "exd4",
      "O-O",
      "d6",
      "c3",
      "dxc3",
      "Nxc3",
      "Be7",
      "Qh5",
      "g6",
      "Qb5+",
      "c6",
      "Qb3",
      "d5",
      "exd5"
    ],
    "title": "Sidestep the Shilling trap",
    "question": "Black seems to give away e5. What could the queen do from g5 if you took it?",
    "plan": "You have open lines and an advanced pawn. Develop the c1 bishop and use a rook on e1 while Black is uncastled.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Trade the intruder. Grabbing e5 with the knight allows Qg5, attacking g2 and the knight together.",
      "Leave the advanced pawn alone. Castle to prepare a central challenge without exposing your king.",
      "Offer the c-pawn. A capture will put your knight in play while leaving your d-pawn free to advance.",
      "Develop by taking on c3. Your extra activity is the return for the pawn.",
      "Target f7 twice. A knight on f6 would guard h5, but Black has yet to develop it.",
      "Black blocked the diagonal. Switch directions and check along b5–e8.",
      "Retreat to b3 behind the bishop. Look down the b-file at b7 and watch for a central counterattack.",
      "Black attacks your bishop. Take with the pawn and open the e-file for a rook."
    ],
    "sample": [
      987,
      18033
    ]
  },
  {
    "id": "greed",
    "ch": 2,
    "focus": 5,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Nd4",
      "Nxd4",
      "exd4",
      "O-O",
      "Bc5",
      "Bxf7+",
      "Kxf7",
      "Qh5+",
      "Kf8",
      "Qxc5+",
      "d6",
      "Qxd4",
      "Nf6",
      "Nc3"
    ],
    "title": "The same fork in disguise",
    "question": "Do you recognize the loose bishop on c5? Your king is safer this time.",
    "plan": "You have two extra pawns and a safe king. Develop the c1 bishop and occupy the open e-file.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Trade the intruder. Grabbing e5 with the knight allows Qg5, attacking g2 and the knight together.",
      "Leave the advanced pawn alone. Castle to prepare a central challenge without exposing your king.",
      "Draw the king to f7 with check. Giving up the bishop is temporary.",
      "Fork king and bishop from h5. The e-pawn has vacated the fifth rank.",
      "Recover your piece with check. Keep looking for loose pawns as the king retreats.",
      "Black blocked the diagonal but left d4 undefended. Take it before the g8 knight develops.",
      "Support e4 and bring a new piece out. There is no need to chase the king with the queen alone."
    ],
    "sample": [
      9,
      59
    ]
  },
  {
    "id": "hungary",
    "ch": 3,
    "focus": 3,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Be7",
      "d4",
      "exd4",
      "Nxd4",
      "d6",
      "Nc3",
      "Nf6",
      "O-O",
      "O-O",
      "a4",
      "Nxd4",
      "Qxd4",
      "Nd7",
      "Nd5",
      "Re8",
      "a5"
    ],
    "title": "Against the Hungarian Defense",
    "question": "Black developed safely but the bishop on e7 exerts little pressure. Where can you claim space?",
    "plan": "Hold the knight on d5 while you develop the c1 bishop. If Black challenges it with c6, look at the newly weakened d6 pawn.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Strike at e5 now. Make use of the space before Black attacks e4.",
      "Recapture centrally. There is no bishop on c5 attacking your knight.",
      "Develop and protect e4 in anticipation of Nf6.",
      "Castle before the center opens further. Your rook can join on e1.",
      "Restrain b5. You also create a retreat square on a2 for your bishop.",
      "Recapture centrally. Black has exchanged the knight that could attack a queen on d4.",
      "Black’s f6 knight has left. Plant your own knight on d5 where it attacks the bishop on e7.",
      "Fix b6 under your control. Black must think twice about playing b6 to gain space."
    ],
    "sample": [
      617,
      18033
    ]
  },
  {
    "id": "flank",
    "ch": 3,
    "focus": 4,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "a6",
      "d4",
      "b5",
      "Bd5",
      "exd4",
      "Nxd4",
      "Nge7",
      "Nxc6",
      "Nxc6",
      "Qf3",
      "Qf6",
      "Qxf6",
      "gxf6",
      "Bf4",
      "Ra7",
      "Be3"
    ],
    "title": "When the pawns chase you",
    "question": "Black uses two pawn moves to attack one bishop. Which retreat comes with a threat?",
    "plan": "The doubled f-pawns need protection. Castle and play against f6. Keep your bishop pair active on both wings.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Take central space before Black can play b5. Keep a route for your bishop.",
      "Attack the knight on c6. Your bishop looks through the knight toward the rook on a8.",
      "Recapture and add a second attacker to c6.",
      "Exchange knights while your bishop still points at the long diagonal.",
      "Line the queen up with your bishop on c6. The knight shields the rook on a8.",
      "Black offered a queen trade. Accept because a pawn must recapture, weakening the kingside.",
      "Develop with an eye on c7. The knight is still tied to the rook on a8.",
      "Black moved the rook away. Save your bishop on f4 from a possible g5 chase and prepare to castle."
    ],
    "sample": [
      18,
      44
    ]
  },
  {
    "id": "weaken",
    "ch": 3,
    "focus": 3,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "f6",
      "d4",
      "exd4",
      "Nxd4",
      "Nxd4",
      "Qxd4",
      "d6",
      "Nc3",
      "Ne7",
      "Be3",
      "Nc6",
      "Qd2",
      "Na5",
      "Be2",
      "Be6",
      "Nd5"
    ],
    "title": "The cost of defending with f6",
    "question": "Black protected e5 but took the knight’s best square. Which diagonal to the king has opened?",
    "plan": "Watch the dark squares on e6 and g6. Castle long if the queenside stays safe, then bring a rook to the central files.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Attack the center. After f6 the h5–e8 diagonal is vulnerable and the g8 knight cannot use f6.",
      "Recapture with the knight. A trade gives your queen an active square.",
      "Centralize your queen. Check the diagonal from d4 toward a7.",
      "Develop and protect e4. Your king may soon be safer on the queenside.",
      "Clear c1 and guard d4 so the queen is supported.",
      "The knight comes back with tempo. Retreat to d2 and connect queen and bishop on the diagonal toward h6.",
      "The knight attacks c4. Keep the bishop and bring it toward the weakened kingside.",
      "Occupy d5. The knight can jump to c7 with check if Black ever leaves it unguarded."
    ],
    "sample": [
      176,
      18033
    ]
  },
  {
    "id": "queen",
    "ch": 3,
    "focus": 3,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Qf6",
      "Nc3",
      "d6",
      "Nd5",
      "Qd8",
      "O-O",
      "Nf6",
      "d4",
      "Be7",
      "c3",
      "exd4",
      "Nxe7",
      "Qxe7",
      "cxd4"
    ],
    "title": "Develop by chasing the queen",
    "question": "The queen on f6 defends e5. Can you make her move again while improving a knight?",
    "plan": "You hold e4 and d4. Support the pawns with rooks, and use e5 to gain time against the knight if Black allows it.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Prepare a knight jump to d5 while defending e4. The queen has taken the knight’s natural square.",
      "Attack the queen and threaten a fork on c7. Black must solve both problems.",
      "Black has spent two moves on the queen. Secure your king while Black catches up.",
      "Challenge e5 now that your king is safe. Black has finally developed a knight.",
      "Support d4 with the c-pawn. Your knight has already passed through c3.",
      "Before recapturing, exchange the advanced knight for Black’s bishop and pull the queen to e7.",
      "Build the central pawn pair. Black must decide how to challenge it."
    ],
    "sample": [
      120,
      18033
    ]
  },
  {
    "id": "gambit",
    "ch": 3,
    "focus": 3,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "f5",
      "d4",
      "fxe4",
      "Nxe5",
      "d5",
      "Bb5",
      "Qd6",
      "c4",
      "a6",
      "Bxc6+",
      "bxc6",
      "Nc3",
      "Nf6",
      "O-O"
    ],
    "title": "Counter the f-pawn thrust",
    "question": "Black attacks e4 and exposes the king. Can you open the center before grabbing material?",
    "plan": "The doubled c-pawns are a target, but e4 is a dangerous wedge. Challenge it with f3 only after checking king safety.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Counter in the center. Your d-pawn attacks e5 and clears the c1 bishop’s diagonal.",
      "Take e5 with the attacked knight. You restore material and add pressure on c6.",
      "Black forks knight and bishop. Pin the c6 knight to the king and move your bishop out of danger.",
      "Undermine the pawn on d5. That pawn supports the advanced e4 pawn.",
      "Exchange with check before the a-pawn drives you off. Black must decide how to recapture.",
      "Develop and attack d5 again. Black’s new c6 pawn is tied to its defense.",
      "Castle before opening more lines. Compare the two kings and the undeveloped bishops."
    ],
    "sample": [
      109,
      18033
    ]
  },
  {
    "id": "proper",
    "ch": 4,
    "focus": 5,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Nf6",
      "Ng5",
      "d5",
      "exd5",
      "Na5",
      "Bb5+",
      "c6",
      "dxc6",
      "bxc6",
      "Bd3",
      "Nd5",
      "Nf3",
      "Bd6",
      "O-O",
      "O-O",
      "Re1",
      "Re8",
      "Nc3",
      "f5",
      "Bf1"
    ],
    "title": "The Two Knights defense",
    "question": "Black attacks the bishop from a5 instead of taking the pawn. How do you buy a move?",
    "plan": "You have an extra pawn but Black has active pieces. Finish developing the c1 bishop and contest the e-file before collecting anything else.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Black attacks e4 and blocks the queen’s path to g5. Add a second attacker to f7 with your knight. Prepare for d5.",
      "Black cuts off your bishop. Remove the blocking pawn to renew the pressure on f7.",
      "Move the attacked bishop with check. A pawn interposition can give you another pawn, but Black gets activity.",
      "Take the blocking pawn. Your bishop still pins c6 until Black recaptures.",
      "Now the pawn attacks your bishop. Retreat to d3 where it points at h7, even though it temporarily blocks your d-pawn.",
      "Bring the knight back toward your king. Watch for e4, which can fork your knight and bishop if the pawn can advance safely.",
      "Castle. The black bishop on d6 already points at h2.",
      "Place a rook opposite e5. The central pawn is a more useful target than f7 now.",
      "Challenge the knight on d5 and develop. Watch Black’s possible e4 advance.",
      "Free the d-pawn and take the bishop out of danger from e4. Now d3 can unlock your last bishop."
    ],
    "sample": [
      408,
      1345
    ]
  },
  {
    "id": "fritz",
    "ch": 4,
    "focus": 5,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Nf6",
      "Ng5",
      "d5",
      "exd5",
      "Nd4",
      "c3",
      "h6",
      "Nxf7",
      "Kxf7",
      "cxd4",
      "exd4",
      "O-O",
      "Bd6",
      "d3",
      "Re8",
      "Nd2",
      "Kg8",
      "h3"
    ],
    "title": "The Fritz counterattack",
    "question": "Black’s knight jumps to d4, eyeing c2. Can you chase it and guard against the fork?",
    "plan": "Black has the open e-file. Finish developing and use your extra central pawn carefully. Never assume the exposed king alone wins.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Black attacks e4 and blocks the queen’s path to g5. Add a second attacker to f7 with your knight. Prepare for d5.",
      "Black cuts off your bishop. Remove the blocking pawn to renew the pressure on f7.",
      "Attack the advanced knight with a pawn. The queen on d1 still covers c2.",
      "Black attacks your knight. Take f7 with a fork on queen and rook. Your bishop’s path is blocked by your own d5 pawn.",
      "Recover the piece by taking the knight before Black moves it. Compare the two kings.",
      "Get your own king safe while Black’s king is still exposed.",
      "Block the d4 pawn. Your bishop on c1 can now join the game.",
      "Develop via d2 because the c-pawn has already been exchanged and the pawn on d4 controls c3.",
      "Prevent a bishop or knight landing on g4. Your knight can head to f3."
    ],
    "sample": [
      130,
      1345
    ]
  },
  {
    "id": "traxler",
    "ch": 4,
    "focus": 4,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Nf6",
      "Ng5",
      "Bc5",
      "Bxf7+",
      "Ke7",
      "Bb3",
      "Rf8",
      "Nc3",
      "Qe8",
      "d3",
      "Qg6",
      "O-O",
      "d6",
      "Nd5+",
      "Nxd5",
      "exd5",
      "Nd4",
      "c3",
      "Nxb3",
      "axb3"
    ],
    "title": "Refuse the Traxler bait",
    "question": "Black ignores f7 and aims at your king. What happens if your knight chases the rook?",
    "plan": "Black has the bishop pair and pressure on the kingside. Use the open a-file and develop the c1 bishop. Check threats to g2 every turn.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Black attacks e4 and blocks the queen’s path to g5. Add a second attacker to f7 with your knight. Prepare for d5.",
      "Use the bishop with check. A knight capture would allow Bxf2+ and a dangerous attack before you can take the rook.",
      "Save your bishop while retaining pressure on f7. Black can no longer castle.",
      "Bring another piece out to guard e4 and control d5. The rook now shares a file with your king’s f-pawn.",
      "Reinforce e4 and free your dark-squared bishop. Watch for the queen coming to g6.",
      "Castle before Black opens the f-file. Count the defenders of g2 after the queen arrives.",
      "Check with the knight. Exchanging Black’s f6 knight removes an important attacker.",
      "Recapture toward the advanced king. The e-file is available for a rook.",
      "The knight attacks b3. Challenge it with a pawn so it cannot settle on d4.",
      "Recapture with the a-pawn to open the a-file. Notice the doubled pawns and the extra rook activity."
    ],
    "sample": [
      190,
      1781
    ]
  },
  {
    "id": "false",
    "ch": 4,
    "focus": 4,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Nf6",
      "Ng5",
      "Qe7",
      "Bxf7+",
      "Kd8",
      "Bb3",
      "Ke8",
      "Nc3",
      "h6",
      "Nd5",
      "Qd6",
      "Nf3",
      "Nxd5",
      "Bxd5",
      "Be7",
      "O-O",
      "Qf6",
      "c3"
    ],
    "title": "A defender that cannot take",
    "question": "The queen appears to defend f7. Which white piece would take her if she recaptures?",
    "plan": "Your extra pawn is secure for now. Prepare d4, and keep the bishop on d5 as long as it restricts Black.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Black attacks e4 and blocks the queen’s path to g5. Add a second attacker to f7 with your knight. Prepare for d5.",
      "Take with the bishop, giving check. The g5 knight guards f7, so Qxf7 would cost the queen.",
      "Return along the diagonal. You have won a pawn and the king has lost castling rights.",
      "Develop toward d5. The queen on e7 gives a knight there a target.",
      "Answer the attack on g5 with a bigger threat. A knight on d5 attacks the queen and c7.",
      "Now retreat the threatened knight. You have gained time for the other knight to reach d5.",
      "Keep a piece in the center and aim at c6. The bishop looks through c6 toward b7.",
      "Castle while Black struggles to connect the rooks.",
      "Support a future d4 push. Your queen’s diagonal to b3 also opens."
    ],
    "sample": [
      68,
      1781
    ]
  },
  {
    "id": "fork",
    "ch": 4,
    "focus": 4,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Nf6",
      "Ng5",
      "h6",
      "Nxf7",
      "Qe7",
      "Nxh8",
      "d5",
      "Bxd5",
      "Bg4",
      "Bxc6+",
      "bxc6",
      "f3",
      "Bh5",
      "Nc3"
    ],
    "title": "When the fork really works",
    "question": "Black attacked the knight instead of blocking the bishop. Count the attackers on f7.",
    "plan": "You have won material but your h8 knight may be trapped. Calculate the trade even if the knight never gets out. Secure the king first.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Black attacks e4 and blocks the queen’s path to g5. Add a second attacker to f7 with your knight. Prepare for d5.",
      "Take with the knight. The bishop on c4 still guards f7, so the king cannot take. You attack queen and rook.",
      "Collect the rook. Look for a way back through f7 but assume Black will try to trap the knight.",
      "Eliminate the pawn attacking your bishop and keep a route to c6.",
      "Check before attending to the pin on your queen. Remove Black’s queenside knight.",
      "Interpose a pawn and attack the bishop. Check that the e1 king is safe from an immediate check.",
      "Bring out the knight and reinforce e4. Prepare d3 to free your bishop."
    ],
    "sample": [
      33,
      1781
    ]
  },
  {
    "id": "tempo",
    "ch": 4,
    "focus": 4,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Nf6",
      "Ng5",
      "Nxe4",
      "Bxf7+",
      "Ke7",
      "d4",
      "h6",
      "Nxe4",
      "Kxf7",
      "dxe5",
      "d5",
      "exd6",
      "Bxd6",
      "Nxd6+",
      "Qxd6",
      "Qxd6",
      "cxd6",
      "Na3"
    ],
    "title": "A pawn grab on e4",
    "question": "Black took e4, leaving the knight on g5 free to support a check. Can you gain time to attack e4?",
    "plan": "Develop the bishop and castle. Your knight on a3 can come back via c4 with pressure on d6.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Black attacks e4 and blocks the queen’s path to g5. Add a second attacker to f7 with your knight. Prepare for d5.",
      "Take with check. The g5 knight guards the bishop, so the king cannot recover it immediately.",
      "Open the c1 bishop and attack e5. The pawn also takes away e5 as a safe central base.",
      "Your knight is attacked. Use it to capture the knight on e4, even though the bishop on f7 will lose its guard.",
      "Take the central pawn. The exposed king and open d-file make a queen trade possible.",
      "Capture en passant. The pawn just advanced two squares past e5. Move to d6 to remove it from d5.",
      "Take the bishop with check. Look down the newly opened d-file at the opposing queen.",
      "Exchange queens before Black can reorganize. Count the pawns in the resulting ending.",
      "Develop off the back rank. The knight avoids a possible pin on c3 and can head for c4."
    ],
    "sample": [
      22,
      1781
    ]
  },
  {
    "id": "liver",
    "ch": 5,
    "focus": 5,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Nf6",
      "Ng5",
      "d5",
      "exd5",
      "Nxd5",
      "Nxf7",
      "Kxf7",
      "Qf3+",
      "Ke6",
      "Nc3",
      "Nb4",
      "O-O",
      "c6",
      "d4",
      "Qf6",
      "Qe2",
      "Kd7",
      "dxe5",
      "Qg6",
      "a3",
      "Nxc3",
      "bxc3"
    ],
    "title": "Fried Liver · the king comes forward",
    "question": "Black’s knight recaptured on d5. Your bishop is blocked. How can you force the king onto f7?",
    "plan": "Black’s king is still central but the queen threatens your kingside. Look at Rd1+ and check what Black can do on c2 before each check.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Black attacks e4 and blocks the queen’s path to g5. Add a second attacker to f7 with your knight. Prepare for d5.",
      "Black cuts off your bishop. Remove the blocking pawn to renew the pressure on f7.",
      "Sacrifice the knight to fork queen and rook. The bishop is blocked, so the king can take. The point is the next check.",
      "Check from f3. Your queen and bishop both attack the knight on d5. The king must choose whether to defend it.",
      "The king protects d5. Add a third attacker with the b1 knight instead of checking aimlessly.",
      "Black threatens a fork on c2. Castle so that capture will no longer be check. The rook on a1 is less important than the attack.",
      "Black reinforced d5. Break open the center and free your bishop while the king is still on e6.",
      "Decline the queen exchange. Keep the queen on the e-file, lined up with the king behind the e5 pawn.",
      "Take on e5. Your pawn attacks the queen and clears the d-file for a rook.",
      "Attack the knight on b4. Notice that Black can change the pawn structure by exchanging the other knight.",
      "Recapture toward the center. The new pawn attacks b4 and opens the b-file."
    ],
    "sample": [
      726,
      1345
    ]
  },
  {
    "id": "rook",
    "ch": 5,
    "focus": 9,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Nf6",
      "Ng5",
      "d5",
      "exd5",
      "Nxd5",
      "Nxf7",
      "Kxf7",
      "Qf3+",
      "Ke6",
      "Nc3",
      "Nb4",
      "O-O",
      "Nxc2",
      "Bxd5+",
      "Kd6",
      "Bb3",
      "Nd4",
      "Qd5+",
      "Ke7",
      "Qxe5+",
      "Be6",
      "Nd5+"
    ],
    "title": "Leave the rook hanging",
    "question": "Black chose c2 instead of reinforcing d5. What can you do with the extra tempo?",
    "plan": "The knight checks the king and blocks the bishop. Keep calculating forced replies before stopping to save material.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Black attacks e4 and blocks the queen’s path to g5. Add a second attacker to f7 with your knight. Prepare for d5.",
      "Black cuts off your bishop. Remove the blocking pawn to renew the pressure on f7.",
      "Sacrifice the knight to fork queen and rook. The bishop is blocked, so the king can take. The point is the next check.",
      "Check from f3. Your queen and bishop both attack the knight on d5. The king must choose whether to defend it.",
      "The king protects d5. Add a third attacker with the b1 knight instead of checking aimlessly.",
      "Black threatens a fork on c2. Castle so that capture will no longer be check. The rook on a1 is less important than the attack.",
      "Remove the central defender with check. The rook can wait because Black must move the king.",
      "Save the bishop and aim through c4 at d5. Black still has to spend a move to take the rook.",
      "The knight attacks your queen. Escape with check from a square your bishop protects.",
      "Take another central pawn with check. The knight on c3 protects d5, giving the queen a route back.",
      "Block the bishop’s path to your queen with a knight check. Your own bishop on b3 guards the knight."
    ],
    "sample": [
      1,
      16
    ]
  },
  {
    "id": "block",
    "ch": 5,
    "focus": 8,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Nf6",
      "Ng5",
      "d5",
      "exd5",
      "Nxd5",
      "Nxf7",
      "Kxf7",
      "Qf3+",
      "Ke6",
      "Nc3",
      "Ne7",
      "d4",
      "c6",
      "dxe5",
      "Kd7",
      "Bg5",
      "Kc7",
      "Bxd5",
      "cxd5",
      "Nb5+",
      "Kb8"
    ],
    "title": "Break the defensive wall",
    "question": "Black adds a knight to the defense of d5. Can you open a second front?",
    "plan": "The king has run to b8. Look for a rook on the d-file and ways to bring the other bishop into play. Count material if the checks run out.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Black attacks e4 and blocks the queen’s path to g5. Add a second attacker to f7 with your knight. Prepare for d5.",
      "Black cuts off your bishop. Remove the blocking pawn to renew the pressure on f7.",
      "Sacrifice the knight to fork queen and rook. The bishop is blocked, so the king can take. The point is the next check.",
      "Check from f3. Your queen and bishop both attack the knight on d5. The king must choose whether to defend it.",
      "The king protects d5. Add a third attacker with the b1 knight instead of checking aimlessly.",
      "Attack the base on e5 and open the c1 bishop. If the e5 pawn falls, the king will have fewer places to hide.",
      "Remove e5 to clear a diagonal for the bishop. The black king faces an open e-file.",
      "Pin the knight on e7 to the queen on d8. Count the effective defenders of d5 again.",
      "Take on d5 with the bishop to deflect the c6 pawn from b5.",
      "Jump with check. The c-pawn that could have captured a knight here has just left c6."
    ],
    "sample": [
      28,
      121
    ]
  },
  {
    "id": "counter",
    "ch": 5,
    "focus": 8,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Nf6",
      "Ng5",
      "d5",
      "exd5",
      "Nxd5",
      "Nxf7",
      "Kxf7",
      "Qf3+",
      "Ke6",
      "Nc3",
      "Nd4",
      "Bxd5+",
      "Kd7",
      "Qg4+",
      "Kd6",
      "Qd1",
      "c6",
      "Be4",
      "h5",
      "d3",
      "Kc7",
      "Be3"
    ],
    "title": "The knight attacks your queen",
    "question": "Black attacks f3. Is there a check that removes a central defender first?",
    "plan": "Your pieces are active. Castle to connect the rooks and check for a fork on c2 before committing the queen again.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Black attacks e4 and blocks the queen’s path to g5. Add a second attacker to f7 with your knight. Prepare for d5.",
      "Black cuts off your bishop. Remove the blocking pawn to renew the pressure on f7.",
      "Sacrifice the knight to fork queen and rook. The bishop is blocked, so the king can take. The point is the next check.",
      "Check from f3. Your queen and bishop both attack the knight on d5. The king must choose whether to defend it.",
      "The king protects d5. Add a third attacker with the b1 knight instead of checking aimlessly.",
      "Take on d5 with check. Your queen is attacked but Black must answer the check first.",
      "Check again from g4 to draw the king away. Plan where the queen can go if the king steps forward.",
      "Retreat to d1 to cover c2 and escape the knight. A useful defensive move can keep the attack alive.",
      "Save the bishop from the c-pawn. From e4 it looks at Black’s kingside and covers d5.",
      "Free the bishop on c1. Protect e4 with a pawn while the queen continues to watch c2.",
      "Develop with a threat against the advanced knight. Prepare to castle and bring a rook into play."
    ],
    "sample": [
      19,
      121
    ]
  },
  {
    "id": "back",
    "ch": 5,
    "focus": 7,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Nf6",
      "Ng5",
      "d5",
      "exd5",
      "Nxd5",
      "Nxf7",
      "Kxf7",
      "Qf3+",
      "Ke8",
      "Bxd5",
      "Qf6",
      "Bxc6+",
      "bxc6",
      "Qh5+",
      "Qf7",
      "Qxf7+",
      "Kxf7",
      "d3",
      "a5",
      "a4"
    ],
    "title": "When the king retreats",
    "question": "The king went back to e8. What did it stop defending?",
    "plan": "Material favors you. Develop, castle and play against c6. Black’s king is no longer a reason to keep queens on the board.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Black attacks e4 and blocks the queen’s path to g5. Add a second attacker to f7 with your knight. Prepare for d5.",
      "Black cuts off your bishop. Remove the blocking pawn to renew the pressure on f7.",
      "Sacrifice the knight to fork queen and rook. The bishop is blocked, so the king can take. The point is the next check.",
      "Check from f3. Your queen and bishop both attack the knight on d5. The king must choose whether to defend it.",
      "Recover the sacrificed piece. The king no longer protects d5.",
      "Exchange with check. You remove the remaining knight and damage Black’s queenside.",
      "Escape the queen attack with check. Black’s f-pawn is missing, leaving the diagonal open.",
      "Trade queens. Once ahead in material you can afford to let the king escape the attack.",
      "Open the c1 bishop and control e4. Your next goal is castling.",
      "Stop a4 by fixing the pawn on a5. Your knight can develop without a pawn chase from a4."
    ],
    "sample": [
      84,
      325
    ]
  },
  {
    "id": "interpose",
    "ch": 5,
    "focus": 7,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Nf6",
      "Ng5",
      "d5",
      "exd5",
      "Nxd5",
      "Nxf7",
      "Kxf7",
      "Qf3+",
      "Qf6",
      "Bxd5+",
      "Be6",
      "Bxc6",
      "bxc6",
      "Qxc6",
      "Rd8",
      "Nc3",
      "Rd6",
      "Qxc7+"
    ],
    "title": "Block the check with a queen",
    "question": "The queens face each other. Can you recover the piece with check before trading?",
    "plan": "Your queen has collected pawns but can be chased. Develop the c1 bishop, castle and keep an escape route for the queen.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Black attacks e4 and blocks the queen’s path to g5. Add a second attacker to f7 with your knight. Prepare for d5.",
      "Black cuts off your bishop. Remove the blocking pawn to renew the pressure on f7.",
      "Sacrifice the knight to fork queen and rook. The bishop is blocked, so the king can take. The point is the next check.",
      "Check from f3. Your queen and bishop both attack the knight on d5. The king must choose whether to defend it.",
      "Use the bishop with check to regain your piece. The black queen has no time to take yours.",
      "Take the second knight. If Black trades queens, your bishop can recapture on f3.",
      "Take the pawn and attack the rook on a8. Follow the diagonal through b7.",
      "Develop before grabbing another pawn. The rook on d8 can invade if your pieces stay home.",
      "Take c7 with check. You attack the rook on d6 at the same time."
    ],
    "sample": [
      67,
      325
    ]
  },
  {
    "id": "mate",
    "ch": 5,
    "focus": 7,
    "moves": [
      "e4",
      "e5",
      "Nf3",
      "Nc6",
      "Bc4",
      "Nf6",
      "Ng5",
      "d5",
      "exd5",
      "Nxd5",
      "Nxf7",
      "Kxf7",
      "Qf3+",
      "Kg8",
      "Qxd5+",
      "Qxd5",
      "Bxd5+",
      "Be6",
      "Bxe6#"
    ],
    "title": "A king with no flight square",
    "question": "Black’s own pieces box in the king on g8. How do you clear the bishop’s diagonal with check?",
    "plan": "The bishop controls g8 through f7. The rook blocks h8 and the king’s own pawns cover its escape squares. Replay and picture the mate before sacrificing.",
    "tips": [
      "Take central space and open a diagonal for your light-squared bishop. This is the first piece we want on the attack.",
      "Black matches your center. Develop with a threat against e5 and clear the way to castle.",
      "Black protects e5 with a knight. Put the bishop on c4. It eyes f7, the pawn only the king guards at the start.",
      "Black attacks e4 and blocks the queen’s path to g5. Add a second attacker to f7 with your knight. Prepare for d5.",
      "Black cuts off your bishop. Remove the blocking pawn to renew the pressure on f7.",
      "Sacrifice the knight to fork queen and rook. The bishop is blocked, so the king can take. The point is the next check.",
      "Check from f3. Your queen and bishop both attack the knight on d5. The king must choose whether to defend it.",
      "Capture the knight with the queen. The bishop behind her on c4 will take over the diagonal if Black trades.",
      "Recapture with check. The king is boxed in. Watch for the bishop blocking on e6.",
      "Remove the last blocker with the bishop. Trace the diagonal e6–f7–g8. That is checkmate."
    ],
    "sample": [
      29,
      325
    ]
  }
] ;
const italianReplies = {
  "e4 e5 Nf3 Nc6 Bc4 Bc5 Nc3": [
    9,
    [
      "Nf6",
      "O-O",
      "d6",
      "d3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3": [
    11,
    [
      "Nf6",
      "d4",
      "exd4",
      "cxd4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 O-O": [
    9,
    [
      "Nf6",
      "d3",
      "d6",
      "a3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3": [
    10,
    [
      "Nf6",
      "c3",
      "O-O",
      "b4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 Qe2": [
    -19,
    [
      "O-O",
      "d3",
      "d5",
      "exd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4": [
    8,
    [
      "exd4",
      "cxd4",
      "Bb4+",
      "Nbd2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 O-O": [
    -53,
    [
      "Nxe4",
      "d4",
      "d5",
      "Bb5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3": [
    15,
    [
      "d6",
      "O-O",
      "O-O",
      "b4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 e5": [
    -7,
    [
      "d5",
      "Bb5",
      "Ne4",
      "cxd4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 O-O": [
    -51,
    [
      "Nxe4",
      "cxd4",
      "d5",
      "dxc5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4": [
    -15,
    [
      "Bb4+",
      "Nbd2",
      "Bxd2+",
      "Bxd2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 Nxd4": [
    -122,
    [
      "Nxe4",
      "Nd2",
      "Nxd2",
      "Qe2+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2": [
    -13,
    [
      "Nxe4",
      "Bxb4",
      "Nxb4",
      "Bxf7+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3": [
    -47,
    [
      "Nxe4",
      "O-O",
      "Bxc3",
      "d5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nfd2": [
    -142,
    [
      "d5",
      "Bb5",
      "dxe4",
      "Bxc6+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2": [
    12,
    [
      "d5",
      "exd5",
      "Nxd5",
      "Qb3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Qxd2": [
    -106,
    [
      "Nxe4",
      "Qf4",
      "d5",
      "Bb5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 e5": [
    -110,
    [
      "dxc4",
      "exf6",
      "Qxf6",
      "Nxc4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5": [
    0,
    [
      "Nxd5",
      "Qb3",
      "Na5",
      "Qa4+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 Qb3": [
    0,
    [
      "Na5",
      "Qa4+",
      "Nc6",
      "Qb3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 O-O": [
    13,
    [
      "O-O",
      "Rc1",
      "Nb6",
      "Bb3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 Qe2+": [
    -25,
    [
      "Be6",
      "O-O",
      "O-O",
      "Rfe1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 O-O O-O Re1": [
    -20,
    [
      "Nb6",
      "Bb3",
      "Nxd4",
      "Nxd4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 O-O O-O Rc1": [
    5,
    [
      "Bg4",
      "h3",
      "Bh5",
      "Bxd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 O-O O-O Ne5": [
    -29,
    [
      "Nxd4",
      "Nb3",
      "Nxb3",
      "Qxb3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 O-O O-O Rc1 Nb6 Bb3": [
    4,
    [
      "a5",
      "a4",
      "Nd5",
      "Bxd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 O-O O-O Rc1 Nb6 Bb3 a5 a4": [
    10,
    [
      "Nd5",
      "Re1",
      "Ncb4",
      "Ne4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 O-O d5": [
    65,
    [
      "Ne7",
      "O-O",
      "d6",
      "Re1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 O-O e5": [
    16,
    [
      "d5",
      "Bb5",
      "Nh5",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 O-O Qb3": [
    -139,
    [
      "Na5",
      "Qa4",
      "Nxc4",
      "Qxc4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 O-O O-O": [
    1,
    [
      "d5",
      "exd5",
      "Nxd5",
      "Rc1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 O-O Bxf7+": [
    -311,
    [
      "Rxf7",
      "d5",
      "Ne7",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 O-O d5 Ne7 O-O": [
    53,
    [
      "d6",
      "h3",
      "c6",
      "dxc6"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 O-O d5 Ne7 O-O d6 Re1": [
    67,
    [
      "c6",
      "dxc6",
      "Nxc6",
      "Bb3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 O-O d5 Ne7 O-O d6 Re1 c6 dxc6": [
    72,
    [
      "Nxc6",
      "Qb3",
      "h6",
      "h3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 O-O d5 Ne7 O-O d6 Re1 c6 dxc6 Nxc6 h3": [
    55,
    [
      "Ne5",
      "a3",
      "Nxc4",
      "Nxc4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Nxe4 Nc3": [
    -141,
    [
      "Nxd2",
      "Qxd2",
      "O-O",
      "d5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Nxe4 Bxb4": [
    -8,
    [
      "Nxb4",
      "Bxf7+",
      "Kxf7",
      "Qb3+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Nxe4 O-O": [
    -77,
    [
      "Nxd2",
      "Nbxd2",
      "O-O",
      "d5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Nxe4 Bxf7+": [
    -25,
    [
      "Kxf7",
      "Qb3+",
      "d5",
      "Bxb4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Nxe4 Bxb4 Nxb4 Qb3": [
    -19,
    [
      "d5",
      "Qxb4",
      "dxc4",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Nxe4 Bxb4 Nxb4 O-O": [
    -39,
    [
      "O-O",
      "Qe1",
      "d5",
      "Qxb4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Nxe4 Bxb4 Nxb4 Ne5": [
    -91,
    [
      "d5",
      "Qa4+",
      "c6",
      "Qxb4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Nxe4 Bxb4 Nxb4 Bxf7+": [
    2,
    [
      "Kxf7",
      "Qb3+",
      "d5",
      "Ne5+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Nxe4 Bxb4 Nxb4 Bxf7+ Kxf7 Qb3+": [
    11,
    [
      "Ke8",
      "Qxb4",
      "Qe7",
      "Qxe7+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Nxe4 Bxb4 Nxb4 Bxf7+ Kxf7 Qb3+ Ke8 Qxb4": [
    2,
    [
      "Qe7",
      "Qxe7+",
      "Kxe7",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Nxe4 Bxb4 Nxb4 Bxf7+ Kxf7 Qb3+ Ke8 Qxb4 Qe7 Qxe7+": [
    8,
    [
      "Kxe7",
      "O-O",
      "Nf6",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Nxe4 Bxb4 Nxb4 Bxf7+ Kxf7 Qb3+ Ke8 Qxb4 Qe7 Qxe7+ Kxe7 O-O": [
    -1,
    [
      "Kd8",
      "Re1",
      "Nf6",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Nxe4 Bxb4 Nxb4 Bxf7+ Kxf7 Qb3+ Ke8 Qxb4 Qe7 Qxe7+ Kxe7 O-O Re8 Re1": [
    1,
    [
      "Kf8",
      "Na3",
      "Nd6",
      "Re5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Nxe4 Nc3": [
    -34,
    [
      "Bb4",
      "O-O",
      "Bxc3",
      "d5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Nxe4 dxc5": [
    442,
    [
      "O-O",
      "O-O",
      "d6",
      "cxd6"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Nxe4 O-O": [
    -51,
    [
      "d5",
      "dxc5",
      "dxc4",
      "Qe2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Nxe4 Bxf7+": [
    21,
    [
      "Kxf7",
      "dxc5",
      "d5",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Nxe4 dxc5 Nxc5 O-O": [
    443,
    [
      "d6",
      "Re1+",
      "Be6",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Nxe4 dxc5 Nxc5 O-O O-O Bg5": [
    467,
    [
      "Qe8",
      "Re1",
      "Ne6",
      "Bd2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Nxe4 dxc5 Nxc5 O-O O-O Bg5 Ne7 Nc3": [
    459,
    [
      "Ne6",
      "Bh4",
      "h6",
      "Re1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Nxe4 dxc5 Nxc5 O-O O-O Bg5 Ne7 Nc3 h6 Bxe7": [
    448,
    [
      "Qxe7",
      "Re1",
      "Qd8",
      "Qd4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Nxe4 dxc5 Nxc5 O-O O-O Bg5 Ne7 Nc3 h6 Bxe7 Qxe7 Re1": [
    450,
    [
      "Qd8",
      "Qd4",
      "d6",
      "Rad1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 Nc3": [
    42,
    [
      "d6",
      "d5",
      "Ne5",
      "Nxe5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 d5": [
    67,
    [
      "Ne7",
      "Nc3",
      "d6",
      "Bg5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 e5": [
    121,
    [
      "Ne4",
      "Nc3",
      "Nxc3",
      "bxc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 O-O": [
    53,
    [
      "Nxe4",
      "d5",
      "Ne7",
      "Qe2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 Bxf7+": [
    -178,
    [
      "Kxf7",
      "e5",
      "Ne4",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 e5 Ng8 O-O": [
    138,
    [
      "d5",
      "exd6",
      "cxd6",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 e5 Ng8 d5": [
    285,
    [
      "Nb8",
      "d6",
      "cxd6",
      "exd6"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 e5 Ng8 Ng5": [
    39,
    [
      "d5",
      "exd6",
      "Nh6",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 e5 Ng8 d5 Nce7 d6": [
    325,
    [
      "cxd6",
      "exd6",
      "Nf5",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 e5 Ng8 d5 Nce7 d6 cxd6 exd6": [
    360,
    [
      "Nf5",
      "O-O",
      "Nf6",
      "Re1+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 e5 Ng8 d5 Nce7 d6 cxd6 exd6 Nf5 O-O": [
    377,
    [
      "Nf6",
      "Re1+",
      "Kf8",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 e5 Ng8 d5 Nce7 d6 cxd6 exd6 Nf5 O-O Nf6 Re1+": [
    405,
    [
      "Kf8",
      "Nc3",
      "g6",
      "b4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 e5 Ng8 d5 Nce7 d6 cxd6 exd6 Nf5 O-O Nf6 Re1+ Kf8 Qd3": [
    390,
    [
      "g6",
      "Nc3",
      "Bxf2+",
      "Kxf2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 e5 Ne4 Qe2": [
    162,
    [
      "d5",
      "exd6",
      "Bf5",
      "Nbd2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 e5 Ne4 Nc3": [
    44,
    [
      "d5",
      "Nxd5",
      "Ba5+",
      "Kf1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 e5 Ne4 O-O": [
    48,
    [
      "d5",
      "exd6",
      "O-O",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 e5 Ne4 Be3": [
    19,
    [
      "d5",
      "Be2",
      "O-O",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 e5 Ne4 Bd5": [
    138,
    [
      "Ba5+",
      "Kf1",
      "f5",
      "Nbd2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 e5 Ne4 Bxf7+": [
    -173,
    [
      "Kxf7",
      "Qb3+",
      "d5",
      "exd6+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 e5 Ne4 Qe2 d5 exd6": [
    157,
    [
      "Bf5",
      "Nbd2",
      "O-O",
      "Nxe4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 e5 Ne4 Qe2 d5 exd6 Bf5 Nbd2": [
    204,
    [
      "O-O",
      "Nxe4",
      "Re8",
      "Nfg5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 e5 Ne4 Qe2 d5 exd6 Bf5 Nbd2 O-O Nxe4": [
    173,
    [
      "Re8",
      "Nfg5",
      "Nxd4",
      "Bxf7+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 e5 Ne4 Qe2 d5 exd6 Bf5 Nbd2 O-O Nxe4 Re8 Nfg5": [
    159,
    [
      "Rxe4",
      "Nxe4",
      "Nxd4",
      "Qd3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 e5 Ne4 Qe2 d5 exd6 Bf5 Nbd2 O-O Nxe4 Re8 Nfg5 Nxd4 Bxf7+": [
    175,
    [
      "Kf8",
      "Qd3",
      "Qxg5",
      "Bxg5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb6 e5 Ne4 Qe2 d5 exd6 Bf5 Nbd2 O-O Nxe4 Re8 Nfg5 Nxd4 Bxf7+ Kf8 Qd3": [
    135,
    [
      "Rxe4+",
      "Nxe4",
      "Qh4",
      "Bd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 Bb6 d5": [
    -25,
    [
      "Ne7",
      "Bd3",
      "d6",
      "c4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 Bb6 O-O": [
    26,
    [
      "d6",
      "dxe5",
      "dxe5",
      "Qxd8+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 Bb6 dxe5": [
    50,
    [
      "Ng4",
      "Bxf7+",
      "Kxf7",
      "Ng5+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 Bb6 Nxe5": [
    82,
    [
      "Nxe5",
      "dxe5",
      "d5",
      "Bb5+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 Bb6 Bxf7+": [
    -51,
    [
      "Kxf7",
      "dxe5",
      "Bxf2+",
      "Kxf2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 Bb6 Nxe5 Nxe5 dxe5": [
    93,
    [
      "d5",
      "exf6",
      "Qxf6",
      "Bb5+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 Bb6 Nxe5 Nxe5 dxe5 d5 exf6": [
    79,
    [
      "Qxf6",
      "Bb5+",
      "c6",
      "Qe2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 Bb6 Nxe5 Nxe5 dxe5 d5 exf6 Qxf6 Bb5+": [
    98,
    [
      "c6",
      "Qe2",
      "cxb5",
      "exd5+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 Bb6 Nxe5 Nxe5 dxe5 d5 exf6 Qxf6 Bb5+ c6 Qe2": [
    58,
    [
      "cxb5",
      "exd5+",
      "Qe7",
      "Be3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 Bb6 Nxe5 Nxe5 dxe5 d5 exf6 Qxf6 Bb5+ c6 Qe2 cxb5 exd5+": [
    71,
    [
      "Qe7",
      "Be3",
      "Bxe3",
      "Qxe3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 Bb6 Nxe5 Nxe5 dxe5 d5 exf6 Qxf6 Bb5+ c6 Qe2 cxb5 exd5+ Qe7 Be3": [
    73,
    [
      "Bxe3",
      "Qxe3",
      "Bf5",
      "Qxe7+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6 d3": [
    9,
    [
      "Nf6",
      "a4",
      "a6",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6 d4": [
    41,
    [
      "exd4",
      "cxd4",
      "Bb6",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6 O-O": [
    17,
    [
      "Bb6",
      "d4",
      "exd4",
      "cxd4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6 Nxe5": [
    -359,
    [
      "dxe5",
      "d4",
      "Bb6",
      "d5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6 h3": [
    3,
    [
      "Nf6",
      "d3",
      "a5",
      "a4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6 Bxf7+": [
    -264,
    [
      "Kxf7",
      "d4",
      "Bb6",
      "a4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6 d4 exd4 Bxf7+": [
    -229,
    [
      "Kxf7",
      "cxd4",
      "Bb6",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6 d4 exd4 cxd4": [
    52,
    [
      "Bb6",
      "h3",
      "Nf6",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6 d4 exd4 Nxd4": [
    -49,
    [
      "Nf6",
      "Nxc6",
      "bxc6",
      "Nd2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6 d4 exd4 cxd4 Bb6 Nc3": [
    42,
    [
      "Nf6",
      "d5",
      "Ne5",
      "Nxe5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6 d4 exd4 cxd4 Bb6 O-O": [
    39,
    [
      "Nf6",
      "d5",
      "Ne5",
      "Nxe5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6 d4 exd4 cxd4 Bb6 d5": [
    38,
    [
      "Ne5",
      "Nxe5",
      "dxe5",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6 d4 exd4 cxd4 Bb6 Ng5": [
    -9,
    [
      "Nh6",
      "h3",
      "O-O",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6 d4 exd4 cxd4 Bb6 Nc3 Nf6 O-O": [
    35,
    [
      "Bg4",
      "Be3",
      "O-O",
      "Be2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6 d4 exd4 cxd4 Bb6 Nc3 Nf6 O-O O-O Bb3": [
    18,
    [
      "Bg4",
      "Be3",
      "Re8",
      "h3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6 d4 exd4 cxd4 Bb6 Nc3 Nf6 O-O O-O Bb3 Bg4 Be3": [
    37,
    [
      "Qc8",
      "Re1",
      "Re8",
      "Bc2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 d6 d4 exd4 cxd4 Bb6 Nc3 Nf6 O-O O-O Bb3 Bg4 Be3 Re8 Qd3": [
    43,
    [
      "Bxf3",
      "gxf3",
      "Nh5",
      "Ne2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 Nxe5": [
    -290,
    [
      "Nxe5",
      "Be2",
      "Ng6",
      "d4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d4": [
    -46,
    [
      "Nxd4",
      "Nxe5",
      "Qe7",
      "Nxf7"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 Bxf7+": [
    -235,
    [
      "Kxf7",
      "Nxe5+",
      "Nxe5",
      "Qh5+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 Nc3": [
    9,
    [
      "h6",
      "Be3",
      "Bb4",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 Bg5": [
    0,
    [
      "h6",
      "Be3",
      "Bxe3",
      "fxe3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O": [
    3,
    [
      "d6",
      "Nc3",
      "a5",
      "Nd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 Ng5": [
    -47,
    [
      "O-O",
      "O-O",
      "d5",
      "exd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 Bg5": [
    -6,
    [
      "h6",
      "Be3",
      "Bxe3",
      "fxe3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 Nc3": [
    -2,
    [
      "Na5",
      "Na4",
      "Nxc4",
      "Nxc5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 Be3": [
    0,
    [
      "Bxe3",
      "fxe3",
      "Na5",
      "Bb3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 c3": [
    14,
    [
      "O-O",
      "h3",
      "h6",
      "a4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 h3": [
    -1,
    [
      "h6",
      "c3",
      "a5",
      "d4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 c3 O-O Re1": [
    -57,
    [
      "Ng4",
      "Re2",
      "Na5",
      "Bb5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 c3 O-O Re1 a6 Bb3": [
    30,
    [
      "Ng4",
      "Re2",
      "Nf6",
      "h3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 c3 O-O Re1 a6 Bb3 Ba7 Nbd2": [
    21,
    [
      "Ng4",
      "Re2",
      "Kh8",
      "h3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 c3 O-O Re1 a6 Bb3 Ba7 Nbd2 h6 Nf1": [
    37,
    [
      "Ne7",
      "d4",
      "Ng6",
      "h3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 c3 O-O Re1 a6 Bb3 Ba7 Nbd2 h6 Nf1 Re8 Ng3": [
    15,
    [
      "Be6",
      "h3",
      "Qd7",
      "Nh4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 c3 O-O Re1 a6 Bb3 Ba7 Nbd2 h6 Nf1 Re8 Ng3 Be6 Bxe6": [
    22,
    [
      "Rxe6",
      "h3",
      "d5",
      "Qc2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 c3 O-O Re1 a6 Bb3 Ba7 Nbd2 h6 Nf1 Re8 Ng3 Be6 Bxe6 Rxe6 Qb3": [
    6,
    [
      "d5",
      "h3",
      "a5",
      "Qc2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 c3 O-O Re1 a6 Bb3 Ba7 Nbd2 h6 Nf1 Re8 Ng3 Be6 Bxe6 Rxe6 Qb3 Rb8 Be3": [
    11,
    [
      "Bxe3",
      "Rxe3",
      "d5",
      "h3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 c3 O-O Re1 a6 Bb3 Ba7 Nbd2 h6 Nf1 Re8 Ng3 Be6 Bxe6 Rxe6 Qb3 Rb8 Be3 Bxe3 Rxe3": [
    22,
    [
      "d5",
      "Ree1",
      "Re8",
      "h3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 c3 Bg4 h3": [
    58,
    [
      "Bh5",
      "Re1",
      "Bb6",
      "a4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 c3 Bg4 h3 Bh5 Re1": [
    65,
    [
      "a6",
      "a4",
      "Ba7",
      "Nbd2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 c3 Bg4 h3 Bh5 Re1 O-O Nbd2": [
    55,
    [
      "h6",
      "Nf1",
      "Bb6",
      "b4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 c3 Bg4 h3 Bh5 Re1 O-O Nbd2 d5 exd5": [
    116,
    [
      "Nxd5",
      "Ne4",
      "Bb6",
      "Ng3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 c3 Bg4 h3 Bh5 Re1 O-O Nbd2 d5 d4": [
    -54,
    [
      "exd4",
      "exd5",
      "dxc3",
      "Nb3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 c3 Bg4 h3 Bh5 Re1 O-O Nbd2 d5 Nxe5": [
    -577,
    [
      "Bxf2+",
      "Kxf2",
      "Nxe5",
      "exd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 c3 Bg4 h3 Bh5 Re1 O-O Nbd2 d5 exd5 Nxd5 Ne4": [
    115,
    [
      "Bb6",
      "a4",
      "h6",
      "Ng3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 c3 Bg4 h3 Bh5 Re1 O-O Nbd2 d5 exd5 Nxd5 Ne4 Bb6 Ng3": [
    90,
    [
      "Bg6",
      "a4",
      "h6",
      "Nxe5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 c3 Bg4 h3 Bh5 Re1 O-O Nbd2 d5 exd5 Nxd5 Ne4 Bb6 Ng3 Bg6 Nxe5": [
    109,
    [
      "Nxe5",
      "Rxe5",
      "c6",
      "Re1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O d6 c3 Bg4 h3 Bh5 Re1 O-O Nbd2 d5 exd5 Nxd5 Ne4 Bb6 Ng3 Bg6 Nxe5 Nxe5 Rxe5": [
    113,
    [
      "c6",
      "Qf3",
      "Bc7",
      "Re1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 Nc3": [
    18,
    [
      "Bc5",
      "O-O",
      "Nf6",
      "d3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d3": [
    26,
    [
      "Nf6",
      "c3",
      "Bc5",
      "d4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4": [
    78,
    [
      "exd4",
      "O-O",
      "Be7",
      "c3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 O-O": [
    72,
    [
      "d6",
      "d4",
      "Be7",
      "d5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 Nxe5": [
    -229,
    [
      "Nxe5",
      "Bb3",
      "c5",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 Bxf7+": [
    -303,
    [
      "Kxf7",
      "d4",
      "exd4",
      "Nxd4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 e5": [
    -75,
    [
      "d6",
      "Bb5",
      "dxe5",
      "Nxe5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 c3": [
    47,
    [
      "Nf6",
      "Qb3",
      "Qe7",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 O-O": [
    66,
    [
      "Nf6",
      "e5",
      "d5",
      "Bb5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4": [
    71,
    [
      "Nf6",
      "O-O",
      "Be7",
      "Nf5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Nxd4 Qxd4": [
    114,
    [
      "Ne7",
      "O-O",
      "d6",
      "Qd1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Nxd4 Bxf7+": [
    -305,
    [
      "Kxf7",
      "Qxd4",
      "d5",
      "c4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 Nc3": [
    129,
    [
      "Ne7",
      "Be3",
      "Be6",
      "Bxe6"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 e5": [
    12,
    [
      "Qe7",
      "Bf4",
      "f6",
      "e6"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 O-O": [
    95,
    [
      "Be6",
      "Bxe6",
      "fxe6",
      "Qb4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 Qd5": [
    55,
    [
      "Qe7",
      "Nc3",
      "Nf6",
      "Qd4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 Nc3 Nf6 e5": [
    95,
    [
      "Nd7",
      "exd6",
      "Bxd6",
      "Qxg7"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 Nc3 Nf6 Bf4": [
    121,
    [
      "Be7",
      "O-O-O",
      "O-O",
      "e5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 Nc3 Nf6 O-O": [
    59,
    [
      "Be7",
      "Rd1",
      "O-O",
      "a4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 Nc3 Nf6 Bf4 Be7 O-O-O": [
    115,
    [
      "O-O",
      "e5",
      "dxe5",
      "Qxe5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 Nc3 Nf6 Bf4 Be7 O-O-O O-O e5": [
    107,
    [
      "dxe5",
      "Qxe5",
      "Bd6",
      "Qd4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 Nc3 Nf6 Bf4 Be7 O-O-O O-O e5 dxe5 Qxe5": [
    113,
    [
      "Bd6",
      "Qd4",
      "Bxf4+",
      "Qxf4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 Nc3 Nf6 Bf4 Be7 O-O-O O-O e5 dxe5 Qxe5 Bd6 Qd4": [
    100,
    [
      "Bxf4+",
      "Qxf4",
      "Qe7",
      "Rhe1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 Nc3 Nf6 Bf4 Be7 O-O-O O-O e5 dxe5 Qxe5 Bd6 Qd4 Bxf4+ Qxf4": [
    111,
    [
      "Qe7",
      "Rhe1",
      "Be6",
      "Bxe6"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Bc5 Nc3": [
    -425,
    [
      "Bxd4",
      "Nd5",
      "Nf6",
      "c3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Bc5 O-O": [
    -387,
    [
      "Bxd4",
      "c3",
      "Bf6",
      "f4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Bc5 Be3": [
    45,
    [
      "Qf6",
      "c3",
      "Nge7",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Bc5 c3": [
    -7,
    [
      "d6",
      "Nxc6",
      "bxc6",
      "Qf3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Bc5 Nxc6": [
    53,
    [
      "Qf6",
      "O-O",
      "dxc6",
      "Qh5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Bc5 Bxf7+": [
    196,
    [
      "Kf8",
      "Nxc6",
      "bxc6",
      "Bb3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Bc5 Bxf7+ Kxf7 Qh5+": [
    226,
    [
      "Kf8",
      "Qxc5+",
      "Qe7",
      "Qxe7+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Bc5 Bxf7+ Kxf7 Qh5+ Kf8 Qxc5+": [
    240,
    [
      "d6",
      "Nxc6",
      "Qe8",
      "Qe3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Bc5 Bxf7+ Kxf7 Qh5+ Kf8 Qxc5+ d6 Nxc6": [
    254,
    [
      "Qe8",
      "Qe3",
      "bxc6",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Bc5 Bxf7+ Kxf7 Qh5+ Kf8 Qxc5+ d6 Nxc6 Qe8 Qd4": [
    226,
    [
      "bxc6",
      "Nc3",
      "Ne7",
      "f3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Bc5 Bxf7+ Kxf7 Qh5+ Kf8 Qxc5+ d6 Nxc6 Qe8 Qd4 bxc6 Nc3": [
    232,
    [
      "Ne7",
      "b3",
      "Kg8",
      "Qd2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 Nc3": [
    39,
    [
      "Be7",
      "d4",
      "exd4",
      "Nxd4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d3": [
    -16,
    [
      "Na5",
      "Bb3",
      "Nxb3",
      "axb3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4": [
    34,
    [
      "exd4",
      "Nxd4",
      "Nf6",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 O-O": [
    39,
    [
      "Be7",
      "d4",
      "exd4",
      "Nxd4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 Nxe5": [
    -397,
    [
      "dxe5",
      "d3",
      "Nf6",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 Bxf7+": [
    -312,
    [
      "Kxf7",
      "d4",
      "exd4",
      "Nxd4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 exd4 c3": [
    0,
    [
      "Nf6",
      "O-O",
      "dxc3",
      "Qb3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 exd4 O-O": [
    18,
    [
      "Bg4",
      "Be2",
      "Bxf3",
      "Bxf3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 exd4 Ng5": [
    -23,
    [
      "Nh6",
      "h3",
      "Be7",
      "Nf3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 exd4 Nxd4": [
    31,
    [
      "Nf6",
      "Nc3",
      "Be7",
      "Bf4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 exd4 Nxd4 Nf6 Nc3": [
    45,
    [
      "Be7",
      "a4",
      "O-O",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 exd4 Nxd4 Nf6 Bg5": [
    12,
    [
      "Be7",
      "Nc3",
      "O-O",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 exd4 Nxd4 Nf6 O-O": [
    40,
    [
      "Be7",
      "Nc3",
      "O-O",
      "a4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 exd4 Nxd4 Nf6 Nxc6": [
    41,
    [
      "bxc6",
      "Nc3",
      "Be7",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 a4": [
    40,
    [
      "O-O",
      "O-O",
      "a5",
      "h3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 O-O": [
    49,
    [
      "O-O",
      "h3",
      "Nxd4",
      "Qxd4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 a4 O-O O-O": [
    42,
    [
      "Nxd4",
      "Qxd4",
      "Nd7",
      "Rd1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 a4 O-O O-O Ne5 Ba2": [
    48,
    [
      "Nc6",
      "Bc4",
      "a5",
      "Re1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 a4 O-O O-O Ne5 Ba2 Re8 h3": [
    59,
    [
      "Nc6",
      "Re1",
      "h6",
      "Bf4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 a4 O-O O-O Ne5 Ba2 Re8 h3 Nc6 Nxc6": [
    22,
    [
      "bxc6",
      "a5",
      "Bf8",
      "Qf3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 Bg4 Nc3": [
    -60,
    [
      "Nxd4",
      "Qd3",
      "Bxf3",
      "gxf3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 Bg4 d5": [
    33,
    [
      "Nd4",
      "Nbd2",
      "Be7",
      "h3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 Bg4 O-O": [
    -118,
    [
      "Nxd4",
      "Nbd2",
      "c6",
      "h3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 Bg4 dxe5": [
    42,
    [
      "dxe5",
      "Nbd2",
      "Qd7",
      "c3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 Bg4 Nxe5": [
    -424,
    [
      "Bxd1",
      "Nxf7",
      "Qh4",
      "Nxh8"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 Bg4 h3": [
    98,
    [
      "Bd7",
      "O-O",
      "Be7",
      "d5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 Bg4 Bxf7+": [
    -213,
    [
      "Kxf7",
      "d5",
      "Nd4",
      "Nxe5+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 Bg4 h3 Bxf3 gxf3": [
    -83,
    [
      "Nxd4",
      "f4",
      "Qh4",
      "c3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 Bg4 h3 Bxf3 Qxf3": [
    130,
    [
      "Nf6",
      "d5",
      "Nd4",
      "Qd3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 Bg4 h3 Bxf3 Qxf3 Nf6 dxe5": [
    24,
    [
      "Nxe5",
      "Qe2",
      "Nxc4",
      "Qxc4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 Bg4 h3 Bxf3 Qxf3 Nf6 d5": [
    120,
    [
      "Nd4",
      "Qd3",
      "c6",
      "c3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 Bg4 h3 Bxf3 Qxf3 Nf6 d5 Nd4 Qd3": [
    100,
    [
      "c6",
      "c3",
      "cxd5",
      "Bxd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 Bg4 h3 Bxf3 Qxf3 Nf6 d5 Nd4 Qd3 c6 c3": [
    118,
    [
      "cxd5",
      "Bxd5",
      "Qc8",
      "Na3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 Bg4 h3 Bxf3 Qxf3 Nf6 d5 Nd4 Qd3 c6 c3 cxd5 exd5": [
    105,
    [
      "b5",
      "Bxb5+",
      "Nxb5",
      "Qxb5+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 Bg4 h3 Bxf3 Qxf3 Nf6 d5 Nd4 Qd3 c6 c3 cxd5 exd5 b5 Bb3": [
    96,
    [
      "Nxb3",
      "Qxb5+",
      "Qd7",
      "Qxb3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 Bg4 h3 Bxf3 Qxf3 Nf6 d5 Nd4 Qd3 c6 c3 cxd5 exd5 b5 Bb3 Nxb3 Qxb5+": [
    107,
    [
      "Qd7",
      "Qxb3",
      "Be7",
      "c4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 Bg4 h3 Bxf3 Qxf3 Nf6 d5 Nd4 Qd3 c6 c3 cxd5 exd5 b5 Bb3 Nxb3 Qxb5+ Qd7 Qxb3": [
    90,
    [
      "Be7",
      "O-O",
      "O-O",
      "Re1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 d6 d4 Bg4 h3 Bxf3 Qxf3 Nf6 d5 Nd4 Qd3 c6 c3 cxd5 exd5 b5 Bb3 Nxb3 Qxb5+ Qd7 Qxb3 Ne4 O-O": [
    88,
    [
      "f5",
      "c4",
      "Be7",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nc3": [
    63,
    [
      "Bc5",
      "Nxd4",
      "Bxd4",
      "Qg4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4": [
    106,
    [
      "exd4",
      "O-O",
      "Nf6",
      "Re1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 d3": [
    57,
    [
      "Nxf3+",
      "Qxf3",
      "Nf6",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 O-O": [
    91,
    [
      "Nxf3+",
      "Qxf3",
      "Qf6",
      "Qc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 c3": [
    62,
    [
      "Nxf3+",
      "Qxf3",
      "Qf6",
      "Qe2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5": [
    -37,
    [
      "Qg5",
      "Bxf7+",
      "Kd8",
      "Bxg8"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Bxf7+": [
    -116,
    [
      "Kxf7",
      "Nxe5+",
      "Ke8",
      "Qh5+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 c3": [
    55,
    [
      "Nf6",
      "O-O",
      "d5",
      "exd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O": [
    131,
    [
      "c6",
      "Re1",
      "g6",
      "Qf3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 Qf3": [
    64,
    [
      "Qf6",
      "Qe2",
      "Bc5",
      "d3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 d3": [
    113,
    [
      "Nf6",
      "O-O",
      "d5",
      "exd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O d6 c3": [
    141,
    [
      "d5",
      "exd5",
      "Bd6",
      "Re1+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O d6 f4": [
    57,
    [
      "Nf6",
      "d3",
      "c6",
      "Bb3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O d6 Qf3": [
    83,
    [
      "Nf6",
      "Qb3",
      "d5",
      "Bxd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O d6 d3": [
    75,
    [
      "Nf6",
      "c3",
      "dxc3",
      "Qb3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O d6 c3 dxc3 dxc3": [
    113,
    [
      "Qe7",
      "Re1",
      "Be6",
      "Na3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O d6 c3 dxc3 Nxc3": [
    167,
    [
      "Be7",
      "Qh5",
      "g6",
      "Qb5+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O d6 c3 dxc3 Nxc3 Be7 Qh5": [
    159,
    [
      "g6",
      "Qd1",
      "c6",
      "d4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O d6 c3 dxc3 Nxc3 Be7 Qh5 g6 Qb5+": [
    171,
    [
      "c6",
      "Qb3",
      "d5",
      "exd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O d6 c3 dxc3 Nxc3 Be7 Qh5 g6 Qb5+ c6 Qb3": [
    160,
    [
      "Nh6",
      "d4",
      "Bg5",
      "f4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O d6 c3 dxc3 Nxc3 Be7 Qh5 g6 Qb5+ c6 Qb3 d5 exd5": [
    190,
    [
      "b5",
      "Be2",
      "Nf6",
      "dxc6"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O Bc5 Qf3": [
    57,
    [
      "Qf6",
      "Qg3",
      "d6",
      "d3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O Bc5 Nc3": [
    -131,
    [
      "dxc3",
      "Bxf7+",
      "Kxf7",
      "Qh5+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O Bc5 d3": [
    103,
    [
      "d6",
      "a4",
      "a5",
      "Qh5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O Bc5 c3": [
    96,
    [
      "Qf6",
      "b4",
      "Bb6",
      "a4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O Bc5 Bxf7+": [
    273,
    [
      "Kf8",
      "d3",
      "d6",
      "Bc4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O Bc5 Bxf7+ Kxf7 Qh5+": [
    358,
    [
      "g6",
      "Qd5+",
      "Kg7",
      "Qxc5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O Bc5 Bxf7+ Kxf7 Qh5+ Kf8 Qxc5+": [
    403,
    [
      "d6",
      "Qxd4",
      "Kf7",
      "d3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O Bc5 Bxf7+ Kxf7 Qh5+ Kf8 Qxc5+ d6 Qxd4": [
    407,
    [
      "Nf6",
      "Nc3",
      "h6",
      "Qc4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O Bc5 Bxf7+ Kxf7 Qh5+ Kf8 Qxc5+ d6 Qxd4 Nf6 Nc3": [
    391,
    [
      "c5",
      "Qe3",
      "Kf7",
      "d4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Be7 Nc3": [
    35,
    [
      "d6",
      "d4",
      "exd4",
      "Nxd4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Be7 d3": [
    25,
    [
      "Nf6",
      "Nc3",
      "d6",
      "a4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Be7 d4": [
    54,
    [
      "exd4",
      "Nxd4",
      "Nf6",
      "Nxc6"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Be7 O-O": [
    43,
    [
      "Nf6",
      "d4",
      "exd4",
      "Nxd4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Be7 Nxe5": [
    -293,
    [
      "Nxe5",
      "Bb3",
      "d5",
      "exd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Be7 Bxf7+": [
    -334,
    [
      "Kxf7",
      "d4",
      "exd4",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Be7 d4 exd4 e5": [
    -91,
    [
      "d6",
      "Bf4",
      "Bg4",
      "Bb5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Be7 d4 exd4 O-O": [
    41,
    [
      "Nf6",
      "Re1",
      "O-O",
      "e5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Be7 d4 exd4 c3": [
    20,
    [
      "Na5",
      "Be2",
      "dxc3",
      "Nxc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Be7 d4 exd4 Nxd4": [
    45,
    [
      "Nf6",
      "Nxc6",
      "dxc6",
      "Qxd8+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Be7 d4 exd4 Nxd4 d6 Nc3": [
    39,
    [
      "Nf6",
      "Nxc6",
      "bxc6",
      "h3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Be7 d4 exd4 Nxd4 d6 O-O": [
    42,
    [
      "Nf6",
      "Nc3",
      "O-O",
      "a4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Be7 d4 exd4 Nxd4 d6 Nxc6": [
    60,
    [
      "bxc6",
      "e5",
      "Qd7",
      "Bf4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Be7 d4 exd4 Nxd4 d6 Bb5": [
    24,
    [
      "Bd7",
      "Nxc6",
      "Bxc6",
      "Bxc6+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Be7 d4 exd4 Nxd4 d6 Nc3 Nf6 O-O": [
    47,
    [
      "O-O",
      "h3",
      "Re8",
      "Be3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Be7 d4 exd4 Nxd4 d6 Nc3 Nf6 O-O O-O a4": [
    57,
    [
      "Re8",
      "Bf4",
      "Nxd4",
      "Qxd4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Be7 d4 exd4 Nxd4 d6 Nc3 Nf6 O-O O-O Re1": [
    42,
    [
      "Nxd4",
      "Qxd4",
      "c6",
      "Be2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Be7 d4 exd4 Nxd4 d6 Nc3 Nf6 O-O O-O a4 Nxd4 Qxd4": [
    58,
    [
      "Nd7",
      "Nd5",
      "Bh4",
      "a5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Be7 d4 exd4 Nxd4 d6 Nc3 Nf6 O-O O-O a4 Nxd4 Qxd4 Nd7 Nd5": [
    45,
    [
      "Bf6",
      "Nxf6+",
      "Qxf6",
      "Be3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Be7 d4 exd4 Nxd4 d6 Nc3 Nf6 O-O O-O a4 Nxd4 Qxd4 Nd7 Nd5 Re8 a5": [
    50,
    [
      "Bh4",
      "Rd1",
      "Nf6",
      "f3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 a6 Nc3": [
    31,
    [
      "Bc5",
      "Nd5",
      "d6",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 a6 d4": [
    82,
    [
      "exd4",
      "O-O",
      "Be7",
      "Nxd4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 a6 O-O": [
    72,
    [
      "d6",
      "d4",
      "Bg4",
      "h3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 a6 d3": [
    22,
    [
      "Nf6",
      "Ng5",
      "d5",
      "exd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 a6 d4 b5 Be2": [
    53,
    [
      "exd4",
      "a4",
      "Bb7",
      "Nxd4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 a6 d4 b5 Nc3": [
    -216,
    [
      "bxc4",
      "d5",
      "Na5",
      "Nxe5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 a6 d4 b5 O-O": [
    -183,
    [
      "bxc4",
      "d5",
      "Nce7",
      "Nxe5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 a6 d4 b5 Bb3": [
    122,
    [
      "exd4",
      "a4",
      "Bb7",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 a6 d4 b5 Nxe5": [
    -254,
    [
      "bxc4",
      "Nc3",
      "Nxe5",
      "dxe5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 a6 d4 b5 Bd5": [
    110,
    [
      "exd4",
      "Nxd4",
      "Bb7",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 a6 d4 b5 Bxf7+": [
    56,
    [
      "Kxf7",
      "d5",
      "Bd6",
      "dxc6"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 a6 d4 b5 Bd5 exd4 Nxd4": [
    142,
    [
      "Bb7",
      "O-O",
      "g6",
      "c4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 a6 d4 b5 Bd5 exd4 Nxd4 Nge7 Nxc6": [
    118,
    [
      "Nxc6",
      "Bf4",
      "Bb7",
      "a4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 a6 d4 b5 Bd5 exd4 Nxd4 Nge7 Nxc6 Nxc6 Qf3": [
    129,
    [
      "Qf6",
      "Qxf6",
      "gxf6",
      "Bf4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 a6 d4 b5 Bd5 exd4 Nxd4 Nge7 Nxc6 Nxc6 Qf3 Qf6 Qxf6": [
    104,
    [
      "gxf6",
      "Bf4",
      "Ra7",
      "Be3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 a6 d4 b5 Bd5 exd4 Nxd4 Nge7 Nxc6 Nxc6 Qf3 Qf6 Qxf6 gxf6 Bf4": [
    119,
    [
      "Ra7",
      "Be3",
      "Ra8",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 a6 d4 b5 Bd5 exd4 Nxd4 Nge7 Nxc6 Nxc6 Qf3 Qf6 Qxf6 gxf6 Bf4 Ra7 Be3": [
    121,
    [
      "Ra8",
      "Nc3",
      "Rb8",
      "O-O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 f6 Nc3": [
    84,
    [
      "Bc5",
      "O-O",
      "d6",
      "Nd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 f6 d3": [
    89,
    [
      "Nge7",
      "d4",
      "d5",
      "exd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 f6 d4": [
    157,
    [
      "d6",
      "c3",
      "Na5",
      "Be2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 f6 O-O": [
    147,
    [
      "Bc5",
      "c3",
      "a6",
      "d4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 f6 Nxe5": [
    -236,
    [
      "fxe5",
      "Bxg8",
      "Rxg8",
      "Qh5+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 f6 d4 exd4 Nxd4": [
    146,
    [
      "Nxd4",
      "Qxd4",
      "Ne7",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 f6 d4 exd4 Nxd4 Nxd4 Qxd4": [
    151,
    [
      "Ne7",
      "Nc3",
      "Nc6",
      "Qe3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 f6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 Nc3": [
    214,
    [
      "c6",
      "Bf4",
      "Qe7",
      "O-O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 f6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 Nc3 Ne7 Be3": [
    190,
    [
      "Nc6",
      "Qd2",
      "Na5",
      "Be2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 f6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 Nc3 Ne7 Be3 Nc6 Qd2": [
    209,
    [
      "Na5",
      "Be2",
      "Be6",
      "Nd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 f6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 Nc3 Ne7 Be3 Nc6 Qd2 Na5 Be2": [
    219,
    [
      "Be6",
      "Nd5",
      "Nc6",
      "Qc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 f6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 Nc3 Ne7 Be3 Nc6 Qd2 Na5 Be2 Be6 Nd5": [
    182,
    [
      "Nc6",
      "f4",
      "Qd7",
      "c4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Qf6 Nc3": [
    88,
    [
      "Qg6",
      "d3",
      "Bb4",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Qf6 Nxe5": [
    -229,
    [
      "Qxe5",
      "Nc3",
      "Bb4",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Qf6 d3": [
    31,
    [
      "Na5",
      "O-O",
      "Nxc4",
      "dxc4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Qf6 d4": [
    73,
    [
      "Nxd4",
      "Nxd4",
      "exd4",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Qf6 O-O": [
    85,
    [
      "Bc5",
      "Nc3",
      "Nge7",
      "Nd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Qf6 c3": [
    63,
    [
      "d6",
      "d4",
      "Be7",
      "Na3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Qf6 Bxf7+": [
    -397,
    [
      "Qxf7",
      "d4",
      "exd4",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Qf6 Nc3 d6 Nd5": [
    79,
    [
      "Qd8",
      "O-O",
      "Nf6",
      "Re1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Qf6 Nc3 d6 Nd5 Qd8 O-O": [
    86,
    [
      "Be7",
      "d4",
      "Nf6",
      "Nxe7"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Qf6 Nc3 d6 Nd5 Qd8 O-O Nf6 d4": [
    80,
    [
      "Be7",
      "Re1",
      "O-O",
      "Nxe7+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Qf6 Nc3 d6 Nd5 Qd8 O-O Nf6 d4 Be7 c3": [
    61,
    [
      "O-O",
      "Nxf6+",
      "Bxf6",
      "h3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Qf6 Nc3 d6 Nd5 Qd8 O-O Nf6 d4 Be7 c3 exd4 Nxe7": [
    62,
    [
      "Nxe7",
      "Nxd4",
      "O-O",
      "Re1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Qf6 Nc3 d6 Nd5 Qd8 O-O Nf6 d4 Be7 c3 exd4 Nxe7 Qxe7 cxd4": [
    61,
    [
      "Bg4",
      "Re1",
      "O-O",
      "h3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 f5 Nc3": [
    -142,
    [
      "fxe4",
      "Bxg8",
      "Rxg8",
      "Nxe4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 f5 exf5": [
    -8,
    [
      "e4",
      "Nd4",
      "Nf6",
      "Nxc6"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 f5 d3": [
    71,
    [
      "Nf6",
      "O-O",
      "Bc5",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 f5 d4": [
    89,
    [
      "exd4",
      "Nxd4",
      "Nf6",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 f5 O-O": [
    -141,
    [
      "fxe4",
      "Bxg8",
      "Rxg8",
      "Ne1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 f5 Nxe5": [
    -222,
    [
      "Nxe5",
      "Bxg8",
      "Rxg8",
      "d4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 f5 d4 fxe4 Nxe5": [
    87,
    [
      "d5",
      "Bb5",
      "Qd6",
      "c4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 f5 d4 fxe4 Nxe5 d5 Bb5": [
    150,
    [
      "Ne7",
      "c4",
      "a6",
      "Bxc6+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 f5 d4 fxe4 Nxe5 d5 Bb5 Qd6 c4": [
    74,
    [
      "a6",
      "Bxc6+",
      "bxc6",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 f5 d4 fxe4 Nxe5 d5 Bb5 Qd6 c4 a6 Bxc6+": [
    100,
    [
      "bxc6",
      "O-O",
      "Nf6",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 f5 d4 fxe4 Nxe5 d5 Bb5 Qd6 c4 a6 Bxc6+ bxc6 Nc3": [
    94,
    [
      "Nf6",
      "O-O",
      "Be7",
      "cxd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 f5 d4 fxe4 Nxe5 d5 Bb5 Qd6 c4 a6 Bxc6+ bxc6 Nc3 Nf6 O-O": [
    100,
    [
      "Be7",
      "cxd5",
      "cxd5",
      "Bf4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Nc3": [
    -30,
    [
      "Nxe4",
      "Nxe4",
      "d5",
      "Bd3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 O-O": [
    -44,
    [
      "Nxe4",
      "Bd5",
      "Nf6",
      "Bxc6"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5": [
    22,
    [
      "d5",
      "exd5",
      "Na5",
      "Bb5+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 d3": [
    21,
    [
      "Bc5",
      "Nc3",
      "h6",
      "h3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 Nxf7": [
    -320,
    [
      "Kxf7",
      "exd5",
      "b5",
      "Bf1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5": [
    -3,
    [
      "Na5",
      "Bb5+",
      "c6",
      "dxc6"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 Bb5": [
    -151,
    [
      "Bc5",
      "Nc3",
      "O-O",
      "exd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 Bxd5": [
    -404,
    [
      "Nxd5",
      "exd5",
      "Qxg5",
      "dxc6"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Qe2": [
    -100,
    [
      "Nxc4",
      "Qxc4",
      "Qxd5",
      "Qxd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Nc3": [
    -395,
    [
      "Nxc4",
      "Qe2",
      "Nb6",
      "d4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 d3": [
    -49,
    [
      "h6",
      "Nf3",
      "e4",
      "Qe2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 d4": [
    -315,
    [
      "Nxc4",
      "b3",
      "Nb6",
      "dxe5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 O-O": [
    -340,
    [
      "Nxc4",
      "d4",
      "e4",
      "Qe2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb3": [
    -110,
    [
      "Nxb3",
      "axb3",
      "h6",
      "Nf3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Nxf7": [
    -323,
    [
      "Kxf7",
      "Be2",
      "Qxd5",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+": [
    33,
    [
      "c6",
      "dxc6",
      "bxc6",
      "Bd3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6": [
    26,
    [
      "bxc6",
      "Bd3",
      "Nd5",
      "Nf3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 Ba4": [
    -159,
    [
      "b5",
      "Bb3",
      "h6",
      "Nf3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Bd3": [
    0,
    [
      "Nd5",
      "Nf3",
      "Nb4",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2": [
    9,
    [
      "h6",
      "Nh3",
      "Bc5",
      "d3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Qf3": [
    -11,
    [
      "cxb5",
      "Qxa8",
      "Be7",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Ba4": [
    -56,
    [
      "h6",
      "Nf3",
      "e4",
      "Qe2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Bd3 Nd5 Nf3": [
    -18,
    [
      "Bd6",
      "Nc3",
      "O-O",
      "Be2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Bd3 Nd5 Nf3 Bd6 O-O": [
    17,
    [
      "Nf4",
      "Re1",
      "Nxd3",
      "cxd3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Bd3 Nd5 Nf3 Bd6 O-O O-O Re1": [
    29,
    [
      "Re8",
      "Nc3",
      "f5",
      "Nxd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Bd3 Nd5 Nf3 Bd6 O-O O-O Re1 Re8 Nc3": [
    50,
    [
      "f5",
      "Bf1",
      "e4",
      "Nxd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Bd3 Nd5 Nf3 Bd6 O-O O-O Re1 Re8 Nc3 f5 Bf1": [
    41,
    [
      "e4",
      "Nxd5",
      "cxd5",
      "Nd4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nd4 Nc3": [
    -25,
    [
      "h6",
      "Nf3",
      "Bg4",
      "Be2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nd4 d3": [
    -30,
    [
      "b5",
      "c3",
      "bxc4",
      "cxd4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nd4 d6": [
    26,
    [
      "Qxd6",
      "d3",
      "Bg4",
      "Bxf7+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nd4 O-O": [
    -58,
    [
      "h6",
      "Nf3",
      "Bg4",
      "Re1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nd4 Nxf7": [
    -297,
    [
      "Kxf7",
      "a4",
      "Bd6",
      "c3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nd4 c3": [
    70,
    [
      "b5",
      "Bf1",
      "Nxd5",
      "cxd4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nd4 c3 h6 Nxf7": [
    100,
    [
      "Kxf7",
      "cxd4",
      "b5",
      "Bxb5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nd4 c3 h6 Nxf7 Kxf7 cxd4": [
    82,
    [
      "exd4",
      "O-O",
      "Bd6",
      "d3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nd4 c3 h6 Nxf7 Kxf7 cxd4 exd4 O-O": [
    63,
    [
      "Bd6",
      "d3",
      "Re8",
      "a4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nd4 c3 h6 Nxf7 Kxf7 cxd4 exd4 O-O Bd6 d3": [
    70,
    [
      "Rf8",
      "Nd2",
      "Kg8",
      "Ne4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nd4 c3 h6 Nxf7 Kxf7 cxd4 exd4 O-O Bd6 d3 Re8 Nd2": [
    80,
    [
      "a6",
      "Bb3",
      "Kg8",
      "h3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nd4 c3 h6 Nxf7 Kxf7 cxd4 exd4 O-O Bd6 d3 Re8 Nd2 Kg8 h3": [
    90,
    [
      "Qd7",
      "a4",
      "Qf7",
      "Nf3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Nc3": [
    -36,
    [
      "O-O",
      "O-O",
      "d6",
      "a4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 d3": [
    -39,
    [
      "O-O",
      "O-O",
      "d6",
      "c3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 d4": [
    52,
    [
      "d5",
      "Bxd5",
      "Bb4+",
      "c3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 O-O": [
    -66,
    [
      "O-O",
      "Nc3",
      "Nd4",
      "Nf3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Nxf7": [
    139,
    [
      "Bxf2+",
      "Kf1",
      "Qe7",
      "Nxh8"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+": [
    76,
    [
      "Ke7",
      "Bb3",
      "Qe8",
      "d3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 O-O": [
    -268,
    [
      "h6",
      "Bc4",
      "hxg5",
      "c3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bb3": [
    81,
    [
      "Qe8",
      "d3",
      "d6",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bd5": [
    100,
    [
      "Rf8",
      "O-O",
      "d6",
      "Nf3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bc4": [
    83,
    [
      "Rf8",
      "d3",
      "Qe8",
      "Nf3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bb3 Rf8 Nc3": [
    63,
    [
      "Qe8",
      "d3",
      "Qg6",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bb3 Rf8 Nc3 Qe8 d3": [
    67,
    [
      "d6",
      "O-O",
      "h6",
      "Nf3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bb3 Rf8 Nc3 Qe8 d3 Qg6 O-O": [
    70,
    [
      "d6",
      "Na4",
      "Bg4",
      "Qd2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bb3 Rf8 Nc3 Qe8 d3 Qg6 O-O d6 Nd5+": [
    39,
    [
      "Nxd5",
      "exd5",
      "Nd4",
      "c3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bb3 Rf8 Nc3 Qe8 d3 Qg6 O-O d6 Nd5+ Nxd5 exd5": [
    23,
    [
      "Nd4",
      "c3",
      "Nxb3",
      "axb3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bb3 Rf8 Nc3 Qe8 d3 Qg6 O-O d6 Nd5+ Nxd5 exd5 Nd4 c3": [
    39,
    [
      "Nxb3",
      "axb3",
      "Bf5",
      "d4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Bc5 Bxf7+ Ke7 Bb3 Rf8 Nc3 Qe8 d3 Qg6 O-O d6 Nd5+ Nxd5 exd5 Nd4 c3 Nxb3 axb3": [
    27,
    [
      "h6",
      "Ne6",
      "Bxe6",
      "dxe6"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Qe7 Qf3": [
    -195,
    [
      "h6",
      "Nxf7",
      "Rh7",
      "d3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Qe7 Nc3": [
    32,
    [
      "h6",
      "Nf3",
      "g6",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Qe7 d3": [
    8,
    [
      "h6",
      "Nf3",
      "Na5",
      "Bb3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Qe7 d4": [
    -53,
    [
      "d5",
      "exd5",
      "exd4+",
      "Kf1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Qe7 O-O": [
    37,
    [
      "h6",
      "Nxf7",
      "Rh7",
      "d4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Qe7 Nxf7": [
    91,
    [
      "d5",
      "Bxd5",
      "Nxd5",
      "exd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Qe7 Bxf7+": [
    176,
    [
      "Kd8",
      "Bb3",
      "Ke8",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Qe7 Bxf7+ Kd8 Bb3": [
    197,
    [
      "Ke8",
      "Nc3",
      "d6",
      "d3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Qe7 Bxf7+ Kd8 d3": [
    -267,
    [
      "h6",
      "Bb3",
      "hxg5",
      "Bxg5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Qe7 Bxf7+ Kd8 Bc4": [
    141,
    [
      "Na5",
      "Nf7+",
      "Ke8",
      "Nxh8"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Qe7 Bxf7+ Kd8 Bb3 Ke8 Nc3": [
    188,
    [
      "Nd4",
      "Bf7+",
      "Kd8",
      "Bc4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Qe7 Bxf7+ Kd8 Bb3 Ke8 Nc3 h6 Nd5": [
    203,
    [
      "Qd6",
      "Nf3",
      "a5",
      "c3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Qe7 Bxf7+ Kd8 Bb3 Ke8 Nc3 h6 Nd5 Qd6 Nf3": [
    208,
    [
      "Nxd5",
      "exd5",
      "Nd4",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Qe7 Bxf7+ Kd8 Bb3 Ke8 Nc3 h6 Nd5 Qd6 Nf3 Nxd5 Bxd5": [
    178,
    [
      "Be7",
      "O-O",
      "Qf6",
      "c3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Qe7 Bxf7+ Kd8 Bb3 Ke8 Nc3 h6 Nd5 Qd6 Nf3 Nxd5 Bxd5 Be7 O-O": [
    203,
    [
      "Qf6",
      "c3",
      "d6",
      "Ne1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Qe7 Bxf7+ Kd8 Bb3 Ke8 Nc3 h6 Nd5 Qd6 Nf3 Nxd5 Bxd5 Be7 O-O Qf6 c3": [
    190,
    [
      "d6",
      "Ne1",
      "h5",
      "b4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 h6 Nc3": [
    -459,
    [
      "hxg5",
      "d3",
      "g4",
      "f4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 h6 d3": [
    -418,
    [
      "hxg5",
      "Bxg5",
      "Be7",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 h6 d4": [
    -368,
    [
      "hxg5",
      "d5",
      "Ne7",
      "f3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 h6 O-O": [
    -483,
    [
      "hxg5",
      "d4",
      "Nxd4",
      "Bxg5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 h6 Nxf7": [
    479,
    [
      "Na5",
      "Nxd8",
      "Nxc4",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 h6 Bxf7+": [
    -261,
    [
      "Ke7",
      "d3",
      "hxg5",
      "Bg6"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 h6 Nxf7 Qe7 Nxh8": [
    518,
    [
      "d5",
      "Bxd5",
      "Bg4",
      "Bxc6+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 h6 Nxf7 Qe7 Nxh8 d5 Bxd5": [
    481,
    [
      "Bg4",
      "Bxc6+",
      "bxc6",
      "Ng6"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 h6 Nxf7 Qe7 Nxh8 d5 Bxd5 Bg4 Bxc6+": [
    532,
    [
      "bxc6",
      "f3",
      "Bh5",
      "d3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 h6 Nxf7 Qe7 Nxh8 d5 Bxd5 Bg4 Bxc6+ bxc6 f3": [
    487,
    [
      "Bh5",
      "d3",
      "O-O-O",
      "Nd2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 h6 Nxf7 Qe7 Nxh8 d5 Bxd5 Bg4 Bxc6+ bxc6 f3 Bh5 Nc3": [
    488,
    [
      "O-O-O",
      "d3",
      "Qe6",
      "Be3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Nxe4 Nxe4": [
    -111,
    [
      "d5",
      "Bb5",
      "dxe4",
      "Bxc6+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Nxe4 Nc3": [
    -458,
    [
      "Nxg5",
      "d4",
      "Nxd4",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Nxe4 d3": [
    -499,
    [
      "Nxg5",
      "Bxg5",
      "Qxg5",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Nxe4 d4": [
    -339,
    [
      "Nxg5",
      "d5",
      "Nb8",
      "Qh5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Nxe4 O-O": [
    -478,
    [
      "Nxg5",
      "d4",
      "d5",
      "Bxg5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Nxe4 Nxf7": [
    -130,
    [
      "Qh4",
      "O-O",
      "Bc5",
      "d4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Nxe4 Bxf7+": [
    135,
    [
      "Ke7",
      "d4",
      "h6",
      "Nxe4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Nxe4 Bxf7+ Ke7 d4": [
    114,
    [
      "h6",
      "Nxe4",
      "Kxf7",
      "d5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Nxe4 Bxf7+ Ke7 d4 h6 Nxe4": [
    119,
    [
      "Kxf7",
      "dxe5",
      "d5",
      "exd6"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Nxe4 Bxf7+ Ke7 d4 h6 Nxe4 Kxf7 dxe5": [
    108,
    [
      "d6",
      "exd6",
      "Bxd6",
      "Nxd6+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Nxe4 Bxf7+ Ke7 d4 h6 Nxe4 Kxf7 dxe5 d5 exd6": [
    137,
    [
      "Bxd6",
      "Qh5+",
      "g6",
      "Qd5+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Nxe4 Bxf7+ Ke7 d4 h6 Nxe4 Kxf7 dxe5 d5 exd6 Bxd6 Nxd6+": [
    98,
    [
      "Qxd6",
      "Qxd6",
      "cxd6",
      "Na3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Nxe4 Bxf7+ Ke7 d4 h6 Nxe4 Kxf7 dxe5 d5 exd6 Bxd6 Nxd6+ Qxd6 Qxd6": [
    78,
    [
      "cxd6",
      "Na3",
      "d5",
      "Nb5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 Nxe4 Bxf7+ Ke7 d4 h6 Nxe4 Kxf7 dxe5 d5 exd6 Bxd6 Nxd6+ Qxd6 Qxd6 cxd6 Na3": [
    119,
    [
      "Bf5",
      "c3",
      "Rad8",
      "Be3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Qf3": [
    -116,
    [
      "Qxg5",
      "Bxd5",
      "Nd4",
      "Qxf7+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nc3": [
    -53,
    [
      "Qxg5",
      "Bxd5",
      "Nd4",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 d3": [
    -34,
    [
      "f6",
      "Nc3",
      "Bb4",
      "Ne4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 d4": [
    74,
    [
      "Be6",
      "O-O",
      "Nxd4",
      "Nxe6"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 O-O": [
    -65,
    [
      "f6",
      "Nf3",
      "Bg4",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7": [
    144,
    [
      "Kxf7",
      "Qf3+",
      "Ke6",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Bxd5": [
    -158,
    [
      "Qxd5",
      "O-O",
      "Bf5",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+": [
    82,
    [
      "Ke6",
      "Nc3",
      "Nb4",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qh5+": [
    -206,
    [
      "Ke7",
      "d4",
      "Be6",
      "Bg5+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3": [
    45,
    [
      "Nb4",
      "a3",
      "Nxc2+",
      "Kd1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 O-O": [
    -172,
    [
      "b5",
      "Bd3",
      "Nd4",
      "Qe4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Bxd5+": [
    -440,
    [
      "Qxd5",
      "Qxd5+",
      "Kxd5",
      "Nc3+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 Bb3": [
    87,
    [
      "c6",
      "a3",
      "Qf6",
      "Qxf6+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O": [
    130,
    [
      "c6",
      "d4",
      "Qf6",
      "Qd1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 a3": [
    51,
    [
      "Nxc2+",
      "Kd1",
      "Nd4",
      "Bxd5+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 Qe4": [
    1,
    [
      "c6",
      "a3",
      "Na6",
      "d4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O c6 d4": [
    99,
    [
      "Kd6",
      "Bg5",
      "Be7",
      "Bxe7+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O c6 Bb3": [
    -67,
    [
      "Qf6",
      "Qd1",
      "Kd7",
      "a3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O c6 a3": [
    -87,
    [
      "Nxc2",
      "Qe4",
      "Nxa1",
      "Re1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O c6 d4 Qf6 Qe2": [
    52,
    [
      "Kd7",
      "dxe5",
      "Qf5",
      "a3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O c6 d4 Qf6 Qe2 Kd7 dxe5": [
    98,
    [
      "Qg6",
      "a3",
      "Nxc3",
      "bxc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O c6 d4 Qf6 Qe2 Kd7 dxe5 Qg6 a3": [
    80,
    [
      "Nxc3",
      "bxc3",
      "b5",
      "Bxb5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O c6 d4 Qf6 Qe2 Kd7 dxe5 Qg6 a3 Nxc3 bxc3": [
    67,
    [
      "Nd5",
      "Bd3",
      "Qf7",
      "c4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O Nxc2 d3": [
    -74,
    [
      "c6",
      "Be3",
      "Bb4",
      "Ne4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O Nxc2 d4": [
    250,
    [
      "c6",
      "dxe5",
      "Bb4",
      "Rb1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O Nxc2 Bxd5+": [
    526,
    [
      "Kd6",
      "Bb3",
      "Nd4",
      "Qd5+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O Nxc2 Bxd5+ Kd6 Bb3": [
    545,
    [
      "Nd4",
      "Qd5+",
      "Ke7",
      "Qxe5+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O Nxc2 Bxd5+ Kd6 Bb3 Nd4 Qd5+": [
    559,
    [
      "Ke7",
      "Qxe5+",
      "Be6",
      "Nd5+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O Nxc2 Bxd5+ Kd6 Bb3 Nd4 Qd5+ Ke7 Qxe5+": [
    548,
    [
      "Be6",
      "Nd5+",
      "Kf7",
      "Qf4+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O Nxc2 Bxd5+ Kd6 Bb3 Nd4 Qd5+ Ke7 Qxe5+ Be6 Nd5+": [
    552,
    [
      "Kf7",
      "Qxd4",
      "Bd6",
      "Qc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Ne7 d3": [
    -30,
    [
      "c6",
      "d4",
      "Kd7",
      "dxe5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Ne7 d4": [
    176,
    [
      "c6",
      "dxe5",
      "Qe8",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Ne7 O-O": [
    114,
    [
      "c6",
      "d4",
      "Kd7",
      "dxe5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Ne7 Qe4": [
    -95,
    [
      "c6",
      "d4",
      "Kf7",
      "dxe5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Ne7 d4 c6 dxe5": [
    195,
    [
      "Qe8",
      "Bf4",
      "g5",
      "Bxg5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Ne7 d4 c6 Bg5": [
    60,
    [
      "h6",
      "Bxe7",
      "Bxe7",
      "dxe5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Ne7 d4 c6 dxe5 Kd7 Bg5": [
    234,
    [
      "Kc7",
      "Bxd5",
      "h6",
      "Bxe7"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Ne7 d4 c6 dxe5 Kd7 Bg5 Kc7 Bxd5": [
    225,
    [
      "h6",
      "Bxe7",
      "Qxe7",
      "Qg3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Ne7 d4 c6 dxe5 Kd7 Bg5 Kc7 Bxd5 cxd5 Nb5+": [
    244,
    [
      "Kc6",
      "c4",
      "h6",
      "Be3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nd4 Qd3": [
    -184,
    [
      "c6",
      "O-O",
      "Kd7",
      "Nxd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nd4 Qg4+": [
    -212,
    [
      "Kd6",
      "Qg3",
      "Nb6",
      "Bd3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nd4 d3": [
    -552,
    [
      "Nxf3+",
      "gxf3",
      "c6",
      "Rg1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nd4 O-O": [
    -629,
    [
      "Nxf3+",
      "gxf3",
      "Qg5+",
      "Kh1"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nd4 Bxd5+": [
    168,
    [
      "Kd6",
      "Qd1",
      "c6",
      "Be4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nd4 Qe4": [
    -122,
    [
      "c6",
      "f4",
      "Kf7",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nd4 Bxd5+ Kd7 Qg4+": [
    168,
    [
      "Kd6",
      "Qd1",
      "c6",
      "Be4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nd4 Bxd5+ Kd7 Qg4+ Kd6 Qd1": [
    154,
    [
      "Qh4",
      "O-O",
      "c6",
      "Be4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nd4 Bxd5+ Kd7 Qg4+ Kd6 Qd1 c6 Be4": [
    175,
    [
      "Kc7",
      "d3",
      "Qf6",
      "Ne2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nd4 Bxd5+ Kd7 Qg4+ Kd6 Qd1 c6 Be4 h5 d3": [
    162,
    [
      "Kc7",
      "O-O",
      "g5",
      "Ne2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nd4 Bxd5+ Kd7 Qg4+ Kd6 Qd1 c6 Be4 h5 d3 Kc7 Be3": [
    184,
    [
      "g5",
      "Qd2",
      "Be7",
      "O-O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke8 Nc3": [
    -334,
    [
      "Nf6",
      "d3",
      "Bd6",
      "Qg3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke8 d3": [
    -329,
    [
      "Nf6",
      "Nc3",
      "Nd4",
      "Qg3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke8 d4": [
    -375,
    [
      "Nxd4",
      "Qh5+",
      "g6",
      "Qxe5+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke8 O-O": [
    -305,
    [
      "Nf6",
      "Nc3",
      "Bd6",
      "d3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke8 Bxd5": [
    231,
    [
      "Qf6",
      "Bxc6+",
      "bxc6",
      "Qh5+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke8 Bxd5 Qf6 Bxc6+": [
    230,
    [
      "bxc6",
      "Qh5+",
      "Qf7",
      "Qxf7+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke8 Bxd5 Qf6 Bxc6+ bxc6 Qxc6+": [
    -677,
    [
      "Qxc6",
      "O-O",
      "Bb7",
      "f3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke8 Bxd5 Qf6 Bxc6+ bxc6 Qxf6": [
    104,
    [
      "gxf6",
      "d3",
      "Rg8",
      "g3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke8 Bxd5 Qf6 Bxc6+ bxc6 Qh5+": [
    205,
    [
      "Qf7",
      "Qxf7+",
      "Kxf7",
      "d3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke8 Bxd5 Qf6 Bxc6+ bxc6 Qg3": [
    124,
    [
      "e4",
      "Nc3",
      "Bf5",
      "Qxc7"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke8 Bxd5 Qf6 Bxc6+ bxc6 Qh5+ Qf7 Qxf7+": [
    225,
    [
      "Kxf7",
      "d3",
      "Bf5",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke8 Bxd5 Qf6 Bxc6+ bxc6 Qh5+ Qf7 Qxf7+ Kxf7 d3": [
    218,
    [
      "Bf5",
      "Nd2",
      "Bc5",
      "Ke2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke8 Bxd5 Qf6 Bxc6+ bxc6 Qh5+ Qf7 Qxf7+ Kxf7 d3 a5 a4": [
    214,
    [
      "Bc5",
      "O-O",
      "Bd4",
      "Nd2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Qf6 Qxd5+": [
    97,
    [
      "Ke8",
      "O-O",
      "Be7",
      "c3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Qf6 Qxf6+": [
    68,
    [
      "gxf6",
      "Bxd5+",
      "Be6",
      "Bxc6"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Qf6 Nc3": [
    -43,
    [
      "Qxf3",
      "gxf3",
      "Be6",
      "Bxd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Qf6 d3": [
    -501,
    [
      "Qxf3",
      "gxf3",
      "Be6",
      "Bxd5"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Qf6 d4": [
    -534,
    [
      "Qxf3",
      "gxf3",
      "Be6",
      "Nc3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Qf6 O-O": [
    -503,
    [
      "Qxf3",
      "gxf3",
      "Be6",
      "d3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Qf6 Bxd5+": [
    209,
    [
      "Ke7",
      "Bxc6",
      "bxc6",
      "Qe3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Qf6 Bxd5+ Be6 Bxc6": [
    209,
    [
      "bxc6",
      "Qxc6",
      "Bd6",
      "d3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Qf6 Bxd5+ Be6 Qb3": [
    106,
    [
      "Re8",
      "O-O",
      "Nd4",
      "Qxb7"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Qf6 Bxd5+ Be6 Qxf6+": [
    57,
    [
      "gxf6",
      "Bxc6",
      "bxc6",
      "d3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Qf6 Bxd5+ Be6 Bxe6+": [
    153,
    [
      "Kxe6",
      "Qg4+",
      "Kf7",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Qf6 Bxd5+ Be6 Bxc6 bxc6 Qxc6": [
    234,
    [
      "Bd6",
      "Nc3",
      "Rab8",
      "d3"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Qf6 Bxd5+ Be6 Bxc6 bxc6 Qxc6 Rd8 Nc3": [
    278,
    [
      "Be7",
      "d3",
      "Rd6",
      "Qe4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Qf6 Bxd5+ Be6 Bxc6 bxc6 Qxc6 Rd8 Qxc7+": [
    180,
    [
      "Be7",
      "Nc3",
      "Qg6",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Qf6 Bxd5+ Be6 Bxc6 bxc6 Qxc6 Rd8 Nc3 Rd6 Qxc7+": [
    288,
    [
      "Rd7",
      "Qc6",
      "Be7",
      "O-O"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Kg8 Qxd5+": [
    9998,
    [
      "Qxd5",
      "Bxd5+",
      "Be6",
      "Bxe6#"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Kg8 Nc3": [
    178,
    [
      "Be6",
      "Bxd5",
      "Bxd5",
      "Qxd5+"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Kg8 d3": [
    -350,
    [
      "Be6",
      "Nc3",
      "Nd4",
      "Qe4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Kg8 d4": [
    -290,
    [
      "Be6",
      "dxe5",
      "Qd7",
      "Qe4"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Kg8 O-O": [
    -229,
    [
      "Be6",
      "Nc3",
      "Ncb4",
      "Qe2"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Kg8 Bxd5+": [
    9998,
    [
      "Qxd5",
      "Qxd5+",
      "Be6",
      "Qxe6#"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Kg8 Qxd5+ Qxd5 Bxd5+": [
    9999,
    [
      "Be6",
      "Bxe6#"
    ]
  ],
  "e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Kg8 Qxd5+ Qxd5 Bxd5+ Be6 Bxe6#": [
    10000,
    []
  ]
} ;
