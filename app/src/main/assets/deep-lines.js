'use strict'
// Lesson IDs persist in player records. Each response is [move, cue, reason, example reply, reply explanation].
const deepGroups = [
  {
    name: 'Italian Game',
    side: 'w',
    plan: 'Two Knights Defense',
    focus: 'Both the bishop and knight target f7. The right capture depends on what Black just moved.',
  },
  {
    name: 'Queen’s Gambit',
    side: 'w',
    plan: 'Accepted',
    focus:
      'After 3.e3 b5, play 4.a4 to attack the pawn holding c4. Watch which file or diagonal opens when Black takes back.',
  },
  {
    name: 'Ruy Lopez',
    side: 'b',
    plan: 'From Black’s side',
    focus: 'White reaches for a central pawn. Use a threat against the capturing piece to gain time.',
  },
]
const twoKnights = 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5'
const block = [
  'd5',
  'The pawn cuts the bishop’s line from c4 to f7. After exd5, Black can attack the bishop with Na5.',
]
const deepLines = [
  {
    id: 'tempo',
    group: 0,
    title: 'The greedy knight',
    pre: twoKnights,
    setup: 'The knight on g5 and bishop on c4 both attack f7. Black needs to disrupt that partnership.',
    normal: block,
    error: 'Nxe4',
    why: 'Black takes a pawn and clears f6 for the queen. The bishop still sees f7, but the knight fork now lets the queen escape with a threat.',
    wrong: {
      Nxf7: 'Now the path d8–e7–f6–g5–h4 is open. Black has Qh4, threatening your king. Which capture gives check?',
      Nxe4: 'After Nxe4, Black can fork your bishop and knight with d5. Force the king to move first.',
    },
    steps: [
      [
        'Bxf7+',
        'Use a check so the queen has no time to attack.',
        'The knight guards the bishop on f7, so the king cannot take it.',
        'Ke7',
        'The only legal reply costs Black the right to castle.',
      ],
      [
        'd4',
        'Open the center before collecting the knight. Use the two-square pawn push.',
        'This challenges e5 and clears d2 for the c1 bishop to cover g5.',
        'h6',
        'Black challenges the knight guarding f7.',
      ],
      [
        'Nxe4',
        'Move the attacked knight with a capture.',
        'White takes the loose knight. The bishop on f7 is now undefended.',
        'Kxf7',
        'Black gets the piece back. Look at the central pawns.',
      ],
      [
        'dxe5',
        'Recover a pawn with the pawn you advanced.',
        'White is a pawn ahead and Black’s king remains exposed.',
      ],
    ],
    takeaway: 'When a fork would let the queen counterattack, look for a forcing check first.',
  },
  {
    id: 'fork',
    group: 0,
    title: 'A pawn chases the knight',
    pre: twoKnights,
    setup: 'Look through the bishop on c4 toward f7. Which black pieces would a knight on f7 attack?',
    normal: block,
    error: 'h6',
    why: 'The pawn attacks g5 but leaves the bishop’s diagonal open. The knight on f6 still blocks the black queen’s route to h4.',
    wrong: {
      'Bxf7+':
        'The check is tempting. Here the knight fork is stronger because the queen cannot escape via f6.',
    },
    steps: [
      [
        'Nxf7',
        'Find a square protected by your bishop that attacks two major pieces.',
        'The knight forks d8 and h8. The king cannot take it because the bishop protects f7.',
        'Qe7',
        'Black saves the queen. What was the second target?',
      ],
      [
        'Nxh8',
        'Collect the other end of the fork.',
        'You have won a rook. The knight may be hard to rescue, so count the gain even if it is trapped.',
      ],
    ],
    takeaway: 'Before retreating an attacked piece, check whether it can make a stronger threat.',
  },
  {
    id: 'liver',
    group: 0,
    title: 'The exposed king',
    pre: twoKnights + ' d5 exd5',
    setup:
      'The d-pawn blocked your bishop, but you captured it. Black has to decide how to handle the pawn on d5.',
    normal: [
      'Na5',
      'The knight attacks the bishop on c4. White usually answers with Bb5+ and Black can block with c6.',
    ],
    error: 'Nxd5',
    why: 'Black recovers the pawn but puts a knight on d5 in the bishop’s line. Draw the king out, then attack that knight.',
    wrong: {
      d4: 'That is the Lolli Attack, a good alternative. This lesson asks for the Fried Liver sacrifice on f7.',
    },
    steps: [
      [
        'Nxf7',
        'Fork queen and rook to lure out the king.',
        'The knight on d5 blocks your bishop. This time you are offering a real sacrifice.',
        'Kxf7',
        'The king takes. Find a check that also targets d5.',
      ],
      [
        'Qf3+',
        'Check along the f-file with the queen.',
        'From f3 your queen attacks both the king on f7 and the knight on d5.',
        'Ke6',
        'The king steps up to defend d5.',
      ],
      [
        'Nc3',
        'Develop with a third attack on d5.',
        'Your bishop, queen and knight now attack d5. Watch for Nb4 against c2.',
      ],
    ],
    takeaway:
      'The reward is pressure on a stranded king. You are still down material, so keep developing with threats.',
  },
  {
    id: 'diagonal',
    group: 1,
    title: 'The long diagonal',
    pre: 'd4 d5 c4 dxc4 e3 b5 a4 c6 axb5',
    setup:
      'Black used the c-pawn to support b5. Both b7 and d5 are empty. The pawn on c6 still blocks the diagonal to a8.',
    normal: [
      'e6',
      'Black leaves the c6 pawn on the diagonal and opens the f8 bishop’s path. White can recover c4 with Bxc4.',
    ],
    error: 'cxb5',
    why: 'Moving the last pawn off c6 exposes the rook on a8. Trace a8–b7–c6–d5–e4–f3.',
    wrong: { Bxc4: 'That bishop would land on a square attacked by the b5 pawn. Aim at the rook first.' },
    steps: [
      [
        'Qf3',
        'Place the queen at the other end of the diagonal to a8.',
        'The queen threatens Qxa8. Black needs to interrupt the diagonal or save the rook.',
        'Nc6',
        'The knight blocks the attack, but nothing protects it.',
      ],
      [
        'Qxc6+',
        'Capture the blocker with check.',
        'You have won the knight. After Bd7, retreat the queen, for example to a6.',
      ],
    ],
    takeaway:
      'When a pawn leaves a diagonal, follow the whole line. A rook in the corner may cost its owner a piece.',
  },
  {
    id: 'file',
    group: 1,
    title: 'The open a-file',
    pre: 'd4 d5 c4 dxc4 e3 b5 a4 a6 axb5',
    setup:
      'Your a-pawn has moved to b5. Only the pawn on a6 stands between the rooks. Black’s knight on b8 blocks the other rook.',
    normal: [
      'Bb7',
      'The bishop leaves c8 to guard a8. The a6 pawn still blocks the file. White can take on a6, but there is no free rook.',
    ],
    error: 'axb5',
    why: 'The pawn on a6 steps off the file. Your rook can now see all the way to a8, and the bishop on c8 cannot take it back.',
    steps: [
      [
        'Rxa8',
        'Look from your corner up the empty file.',
        'The rook on a8 falls immediately. The knight on b8 keeps the queen on d8 from recapturing.',
      ],
    ],
    takeaway: 'When two pawns trade off a file, check both rooks before making a routine developing move.',
  },
  {
    id: 'exchange',
    group: 2,
    title: 'The poisoned e-pawn',
    pre: 'e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6',
    setup:
      'You recaptured with the d-pawn. Your queen now has a clear route down the d-file. White is eyeing e5.',
    normal: [
      'O-O',
      'White gets the king off the e-file. Black can protect e5 with f6. There is no knight on e5 to fork.',
    ],
    error: 'Nxe5',
    why: 'White wins a pawn for a moment. The loose knight and the pawn on e4 can be attacked together.',
    wrong: { Qe7: 'Also playable. For this exercise use the open d-file to attack the knight and e4 at once.' },
    steps: [
      [
        'Qd4',
        'Find a queen move that attacks the knight and the e4 pawn.',
        'The queen hits e5 diagonally and e4 along the rank.',
        'Nf3',
        'The knight retreats with an attack on your queen.',
      ],
      [
        'Qxe4+',
        'Move the queen with check and restore material balance.',
        'The e-file is open all the way to the king.',
        'Qe2',
        'White offers a queen trade to block the check.',
      ],
      [
        'Qxe2+',
        'Trade queens to draw the king off its starting square.',
        'White has to recapture with the king.',
        'Kxe2',
        'Material is level, but White has lost castling rights and you have both bishops.',
      ],
    ],
    takeaway:
      'A temporary pawn sacrifice can leave you with a better position. Develop the bishops while White untangles.',
  },
  {
    id: 'ark',
    group: 2,
    title: 'Noah’s Ark',
    pre: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4',
    setup:
      'The bishop on b3 has little room. Your b5 pawn controls a4 and c4. White’s own pawns occupy a2 and c2.',
    normal: ['c3', 'White makes c2 available to the bishop and challenges d4. The bishop has an escape route.'],
    error: 'Qxd4',
    why: 'The queen has landed where you can attack it with the c-pawn. Use the time to close the bishop’s last escape routes.',
    steps: [
      [
        'c5',
        'Chase the queen with a two-square pawn advance.',
        'The pawn attacks d4 and prepares a second advance against b3.',
        'Qd3',
        'In this line the queen retreats to d3. It still guards c4.',
      ],
      [
        'c4',
        'Fork the queen and bishop with the same pawn.',
        'Your pawn on b5 protects c4. The queen and bishop cannot both get away.',
        'Bxc4',
        'White gives up the bishop for a pawn to stop the fork.',
      ],
      [
        'bxc4',
        'Recapture with the pawn that guards c4.',
        'The queen can take the pawn, but you have won a bishop for two pawns.',
        'Qxc4',
        'Develop with Nf6 or Be7. You have a material advantage.',
      ],
    ],
    takeaway:
      'Count escape squares before starting a chase. If the queen instead goes to d5, defend a8 with Be6 before pushing c4.',
  },
]

// These branches share the same decision, then change the opponent's reply.
// Keep each teaching line explicit so its explanation follows the actual position.
function deepAlternative(id, at, reply, note, rest, takeaway) {
  const l = deepLines.find((x) => x.id === id),
    turn = l.steps[at]
  l.branch = { at, steps: [...l.steps.slice(0, at), [...turn.slice(0, 3), reply, note], ...rest], takeaway }
}
deepAlternative(
  'fork',
  0,
  'Na5',
  'Black attacks your bishop instead of saving the queen. Recheck both fork targets.',
  [
    [
      'Nxd8',
      'Take the more valuable target.',
      'Your knight takes the queen. The bishop on c4 is still attacked.',
      'Nxc4',
      'Black takes the bishop, but you have won the queen.',
    ],
  ],
  'A fork gives you a choice. Check which target is still available after the reply.',
)
deepAlternative(
  'liver',
  1,
  'Ke7',
  'The king stays away from e6. Who is defending the knight on d5 now?',
  [
    [
      'Qxd5',
      'Take the knight with the queen and offer a trade.',
      'The bishop on c4 backs up the queen on d5.',
      'Qxd5',
      'Black accepts the trade.',
    ],
    [
      'Bxd5',
      'Complete the exchange with your bishop.',
      'You recovered the sacrificed piece and have an extra pawn.',
    ],
  ],
  'The king on e7 could not defend d5. Once the material comes back, exchanging queens makes sense.',
)
deepAlternative(
  'diagonal',
  0,
  'a6',
  'Black supports b5 again but leaves the diagonal clear.',
  [
    [
      'Qxa8',
      'Follow the diagonal to its end.',
      'The corner rook falls. Keep an eye on your way back along the same diagonal.',
    ],
  ],
  'If the opponent ignores a threat, check that the path is still open before capturing.',
)
deepAlternative(
  'ark',
  0,
  'Qd5',
  'The queen attacks a8 along the diagonal. Pushing c4 immediately would lose the rook.',
  [
    [
      'Be6',
      'Move the c8 bishop with tempo to connect your queen to a8.',
      'The bishop attacks the queen on d5. If Qxa8, your queen can now recapture.',
      'Qc6+',
      'White interrupts with a check.',
    ],
    [
      'Bd7',
      'Block the check and attack the queen.',
      'The bishop on d7 blocks the diagonal to e8.',
      'Qd5',
      'The queen returns, but the back rank is clear now.',
    ],
    [
      'c4',
      'The rook is protected. Close the trap on b3.',
      'The bishop has no safe retreat.',
      'Bxc4',
      'White tries to recover two pawns for the piece.',
    ],
    [
      'bxc4',
      'Take the bishop with your b-pawn.',
      'The queen will take the c4 pawn.',
      'Qxc4',
      'Black has an extra bishop for two pawns.',
    ],
  ],
  'Always answer a forcing threat first. Clearing c8 saved the rook without giving up the attack.',
)
