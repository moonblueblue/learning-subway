// English for this lesson: every Korean sentence the reader can see, as it is written in the lesson page.
// Words the shared frame and stage show (단계, 다음, 새로고침, 관찰 포인트 …) are in dist/shared/i18n.js, not here.
// The key is the Korean text exactly as written. Check: python3 scripts/check-i18n.py ai/minibatch-epoch
window.lessonText = {
  "미니배치와 한 에폭": "Mini-batches and an epoch",
  "1장 일반화": "Chapter 1 · Generalisation",
  "행을 몇 개씩 묶어 학습할 때, 가중치는 몇 번 바뀌고 한 에폭은 언제 끝날까요?": "Training on rows in groups, how many times do the weights change, and when does one epoch end?",
  "묶음마다 한 번씩": "Once per batch",

  "미니배치": "Mini-batch",
  "한 번의 갱신에 함께 쓰는 학습 행 묶음. 묶음의 크기를 배치 크기라고 한다": "A group of training rows used together for one update. Its size is the batch size",
  "갱신": "Update",
  "묶음의 행 기울기를 평균 내서 가중치를 한 번 고치는 것": "Averaging a batch's row gradients and changing the weights once",
  "에폭": "Epoch",
  "모든 학습 행을 한 번씩 다 본 학습의 한 바퀴": "One round of training that sees every training row once",

  "문제": "Problem",
  "해 보기": "Try",
  "답": "Answer",
  "사례": "Case",
  "정리": "Summary",

  "다섯 행": "Five rows",
  "두 개씩 학습하면 몇 번 바뀔까요?": "Two at a time: how many changes?",
  "학습 행이 A부터 E까지 다섯 개 있습니다. 컴퓨터는 행을 한꺼번에 다 쓰지 않고 두 개씩 묶어 학습합니다. 가중치는 몇 번 바뀌고, 다섯 행을 다 보는 한 바퀴는 언제 끝날까요?": "There are five training rows, A to E. The computer does not use them all at once; it trains on them two at a time. How many times do the weights change, and when does the round that sees all five end?",
  "학습 행 카드에 A–E 다섯 칸이 있고, 학습 기록 판은 ?입니다.": "The rows card has five cells A–E, and the training record board shows ?.",
  "왼쪽 아래 학습 행 카드(A, B, C, D, E)가 가운데 컴퓨터를 기다리고, 오른쪽 위 학습 기록 판은 ?입니다.": "The rows card (A, B, C, D, E) at the lower left waits for the computer in the middle; the training record board at the upper right shows ?.",

  "묶기": "Group",
  "두 개씩 묶으면 묶음이 셋입니다": "Groups of two make three batches",
  "두 개씩 묶으면 [A, B], [C, D], [E]입니다. E는 혼자 남지만 버리지 않고 짧은 묶음으로 씁니다. 한 번의 갱신에 함께 쓰는 이 묶음을 미니배치라고 하고, 묶음의 크기 2를 배치 크기라고 합니다.": "Grouping two at a time gives [A, B], [C, D], [E]. E is left alone but not thrown away: it is used as a short batch. A group used together for one update is a mini-batch, and its size, 2, is the batch size.",
  "학습 행 카드에 주황 [A, B], 보라 [C, D], 초록 [E] 테두리가 생겼습니다.": "The rows card gets outlines: amber [A, B], violet [C, D], green [E].",
  "학습 행 카드에 묶음 테두리 셋이 생깁니다: 주황 [A, B], 보라 [C, D], 초록 [E].": "Three batch outlines appear on the rows card: amber [A, B], violet [C, D], green [E].",

  "첫 묶음": "First batch",
  "묶음의 기울기를 평균 내 한 번 갱신합니다": "Average the batch's gradients, update once",
  "첫 묶음 [A, B]가 컴퓨터로 갑니다. 두 행의 기울기가 2와 4이면 평균 (2 + 4) / 2 = 3으로 가중치를 한 번 고칩니다. 이것이 갱신 1번입니다. 지금까지 본 행은 2개입니다.": "The first batch, [A, B], goes to the computer. If the two rows' gradients are 2 and 4, their mean (2 + 4) / 2 = 3 changes the weights once. That is update 1. Rows seen so far: 2.",
  "[A, B]가 컴퓨터로 가고, 학습 기록 판에 갱신 1 · 본 행 2가 생깁니다.": "[A, B] goes to the computer, and the record board shows update 1 · rows seen 2.",
  "주황 묶음 [A, B]가 컴퓨터로 가서 기울기 평균 (2 + 4) / 2 = 3으로 한 번 갱신하고, 판 첫 줄에 갱신 1 · 본 행 2가 나옵니다.": "The amber batch [A, B] goes to the computer, which updates once with the mean gradient (2 + 4) / 2 = 3; the board's first line shows update 1 · rows seen 2.",

  "한 에폭": "One epoch",
  "세 번 갱신하면 다섯 행을 다 봅니다": "Three updates see all five rows",
  "[C, D]로 갱신 2번, [E]로 갱신 3번을 합니다. 본 행은 2 → 4 → 5로 늘어 다섯 행을 모두 한 번씩 봤습니다. 모든 학습 행을 한 번씩 다 본 이 한 바퀴를 에폭이라고 합니다. 한 에폭에 갱신은 3번입니다.": "[C, D] gives update 2 and [E] update 3. Rows seen go 2 → 4 → 5: all five have been seen once. One round that sees every training row once is an epoch. One epoch here takes 3 updates.",
  "학습 기록 판에 갱신 1 · 2 · 3, 본 행 2 · 4 · 5, 1 에폭이 있습니다.": "The record board shows updates 1 · 2 · 3, rows seen 2 · 4 · 5, and 1 epoch.",
  "보라 [C, D]와 초록 [E]가 차례로 컴퓨터로 가고, 판에 갱신 2 · 본 행 4, 갱신 3 · 본 행 5, 1 에폭이 나옵니다.": "Violet [C, D] and green [E] go to the computer in turn, and the board shows update 2 · rows 4, update 3 · rows 5, and 1 epoch.",

  "크기 3": "Size 3",
  "묶음이 크면 갱신이 줄어듭니다": "Bigger batches, fewer updates",
  "배치 크기를 3으로 높이면 [A, B, C]와 [D, E] 두 묶음입니다. 갱신은 2번, 본 행은 3 → 5로 한 에폭이 끝납니다. 묶음이 클수록 한 에폭의 갱신 횟수가 줄어듭니다.": "With a batch size of 3 there are two batches, [A, B, C] and [D, E]. Two updates, rows seen 3 → 5, and the epoch ends. The bigger the batches, the fewer updates per epoch.",
  "학습 행 카드에 [A, B, C]와 [D, E] 테두리가 있고, 판에 갱신 1 · 2, 본 행 3 · 5, 1 에폭이 있습니다.": "The rows card has outlines [A, B, C] and [D, E], and the board shows updates 1 · 2, rows seen 3 · 5, and 1 epoch.",
  "학습 행 카드의 테두리가 주황 [A, B, C]와 보라 [D, E]로 바뀌고, 판에 갱신 1 · 본 행 3, 갱신 2 · 본 행 5, 1 에폭이 나옵니다.": "The rows card's outlines become amber [A, B, C] and violet [D, E], and the board shows update 1 · rows 3, update 2 · rows 5, and 1 epoch.",

  "이름 붙이기": "Naming it",
  "미니배치, 갱신, 에폭": "Mini-batch, update, epoch",
  "한 번의 갱신에 쓰는 행 묶음이 미니배치, 묶음마다 기울기를 평균 내서 가중치를 고치는 것이 갱신, 모든 행을 한 번씩 다 본 한 바퀴가 에폭입니다. 행 수를 배치 크기로 나눠 올림하면 한 에폭의 갱신 횟수입니다.": "A group of rows used for one update is a mini-batch; averaging a batch's gradients and changing the weights is an update; one round that sees every row once is an epoch. The number of rows divided by the batch size, rounded up, is the number of updates in an epoch.",
  "학습 행 카드의 묶음, 컴퓨터 위, 판의 에폭 줄 옆 청록 이름을 봅니다.": "Look at the teal names by the rows card's batches, over the computer and by the board's epoch line.",
  "학습 행 카드의 묶음에 미니배치, 컴퓨터 위에 갱신, 판의 에폭 줄에 에폭이라는 청록 이름이 붙습니다.": "Teal names appear: mini-batch on the rows card's batches, update over the computer, epoch on the board's epoch line.",
  "묶음마다 한 번 갱신, 다 보면 한 에폭": "One update per batch; all rows seen is one epoch",

  "본 행": "Rows seen",
  "본 행 수": "Seen",
  "배치 크기": "Batch size",
  "묶음": "Batch",
  "3개": "3",
  "마지막 묶음": "Last batch",
  "E 하나": "E only",
  "← 행마다 기울기": "← each row's gradient",
  "2개씩": "2 at a time",
  "3번": "3",
  "1바퀴": "1 round",
  "한 번에 쓰는 행 묶음": "rows used together",
  "학습 행": "Training rows",
  "학습 기록": "Training record",
  "다섯 행 다 봄 → 1 에폭": "all five seen → 1 epoch",
  "모든 행을 한 번씩": "every row once",
  "묶음마다 한 번": "once per batch",
  "평균 3으로 가중치 고침": "Fix weights by mean 3",
  "기울기 평균 (2+4)/2 = 3": "mean gradient (2+4)/2 = 3"
};
