// English for this lesson: every Korean sentence the reader can see, as it is written in the lesson page.
// Words the shared frame and stage show (단계, 다음, 새로고침, 관찰 포인트 …) are in dist/shared/i18n.js, not here.
// The key is the Korean text exactly as written. Check: python3 scripts/check-i18n.py ai/confusion-matrix
window.lessonText = {
  "혼동행렬에서 건수 읽기": "Counting outcomes in a confusion matrix",
  "1장 판정": "Chapter 1 · Judgement",
  "경보와 실제 고장을 펌프마다 맞대면, 네 가지 결과는 몇 건씩일까요?": "Matching alarms and actual failures pump by pump, how many fall into each of the four outcomes?",
  "경보와 실제를 맞대기": "Alarms against what happened",

  "혼동행렬": "Confusion matrix",
  "실제(행)와 예측(열)을 맞대어 네 가지 결과의 건수를 센 표": "A table that matches actual (rows) against predicted (columns) and counts the four outcomes",
  "오탐": "False positive",
  "실제로는 정상인데 경보를 낸 것. 거짓 양성이라고도 한다": "An alarm for a pump that was actually normal: a false alarm",
  "미탐": "False negative",
  "실제로는 고장인데 경보를 내지 못한 것. 거짓 음성이라고도 한다": "No alarm for a pump that actually failed: a missed failure",

  "문제": "Problem",
  "해 보기": "Try",
  "답": "Answer",
  "사례": "Case",
  "정리": "Summary",

  "두 카드": "Two cards",
  "경보 셋, 고장 셋. 몇 건이 맞았을까요?": "Three alarms, three failures. How many were right?",
  "펌프 여섯 대 A–F 가운데 알림 프로그램은 A, B, C에 경보를 냈습니다. 점검해 보니 실제로 고장 난 펌프는 A, B, D였습니다. 경보 셋 가운데 몇 건이 맞았고, 고장은 몇 건을 놓쳤을까요?": "Of six pumps A–F, the alert program raised alarms for A, B and C. The inspection found that A, B and D actually failed. How many of the three alarms were right, and how many failures were missed?",
  "경보 카드에는 A, B, C가 1이고, 실제 고장 카드에는 A, B, D가 1입니다. 결과 표는 비어 있습니다.": "On the alarm card A, B and C are 1; on the actual failure card A, B and D are 1. The result table is empty.",
  "왼쪽 위 경보 카드(A, B, C가 1)와 왼쪽 아래 실제 고장 카드(A, B, D가 1)가 가운데 컴퓨터로 이어지고, 오른쪽 위 2 × 2 결과 표는 비어 있습니다.": "The alarm card at the upper left (A, B, C are 1) and the actual failure card at the lower left (A, B, D are 1) lead to the computer in the middle; the 2 × 2 result table at the upper right is empty.",

  "둘 다 1": "Both 1",
  "경보도 고장도 있으면 맞은 경보입니다": "An alarm with a failure is a right alarm",
  "같은 펌프끼리 두 카드를 맞댑니다. A와 B는 경보도 1, 실제 고장도 1입니다. 표에서 실제 고장 행과 경보 있음 열이 만나는 칸에 A, B가 들어가 2건입니다.": "We match the two cards pump by pump. A and B are 1 for the alarm and 1 for the actual failure. They go into the cell where the failure row meets the alarm column: 2.",
  "두 카드의 A, B에 초록 테두리가 있고, 표의 고장 · 경보 있음 칸에 A B, 2가 있습니다.": "A and B have green outlines on both cards, and the table's failure · alarm cell holds A B, 2.",
  "두 카드의 A, B 칸에 초록 테두리가 생기고, 컴퓨터를 거쳐 표의 초록 고장 · 경보 있음 칸에 A B, 2가 들어갑니다.": "Green outlines appear round A and B on both cards, and through the computer A B, 2 go into the table's green failure · alarm cell.",

  "한쪽만 1": "Only one 1",
  "한쪽만 1이면 헛경보이거나 놓친 고장입니다": "1 on only one side is a false alarm or a missed failure",
  "C는 경보만 1이고 실제로는 정상입니다. 헛경보라서 정상 · 경보 있음 칸에 들어갑니다. D는 경보 없이 실제로 고장 났습니다. 놓친 고장이라서 고장 · 경보 없음 칸에 들어갑니다. 정상인데 낸 경보를 오탐, 놓친 고장을 미탐이라고 합니다.": "C is 1 only for the alarm and was actually normal: a false alarm, in the normal · alarm cell. D failed with no alarm: a missed failure, in the failure · no alarm cell. An alarm for a normal pump is a false positive; a missed failure is a false negative.",
  "C는 주황 정상 · 경보 있음 칸에, D는 빨강 고장 · 경보 없음 칸에 1씩 들어갔습니다.": "C went into the amber normal · alarm cell and D into the red failure · no alarm cell, 1 each.",
  "두 카드의 C에 주황, D에 빨강 테두리가 생기고, 표의 주황 정상 · 경보 있음 칸에 C, 1, 빨강 고장 · 경보 없음 칸에 D, 1이 들어갑니다.": "C gets an amber and D a red outline on both cards; C, 1 goes into the amber normal · alarm cell and D, 1 into the red failure · no alarm cell.",

  "네 칸": "Four cells",
  "여섯 대가 네 칸에 한 번씩 들어갑니다": "Each of the six pumps lands in one of four cells",
  "E와 F는 경보도 고장도 0입니다. 정상 · 경보 없음 칸에 2건입니다. 네 칸을 더하면 2 + 1 + 1 + 2 = 6으로 펌프 여섯 대가 모두 한 번씩 들어갔습니다. 실제와 예측을 맞대 네 칸에 센 이 표를 혼동행렬이라고 합니다.": "E and F are 0 for both: 2 in the normal · no alarm cell. The four cells add up to 2 + 1 + 1 + 2 = 6, every pump once. This table counting actual against predicted in four cells is called a confusion matrix.",
  "표의 네 칸이 초록 A B 2, 주황 C 1, 빨강 D 1, 회색 E F 2이고, 표 아래 합이 6입니다.": "The table's four cells are green A B 2, amber C 1, red D 1, gray E F 2, and the sum under the table is 6.",
  "두 카드의 E, F에 회색 테두리가 생기고, 표의 회색 정상 · 경보 없음 칸에 E F, 2가 들어가며, 표 아래에 2 + 1 + 1 + 2 = 6이 나옵니다.": "E and F get gray outlines on both cards, E F, 2 go into the gray normal · no alarm cell, and 2 + 1 + 1 + 2 = 6 appears under the table.",

  "F가 고장이면": "If F failed",
  "실제가 바뀌면 펌프가 다른 칸으로 옮깁니다": "When the actual changes, the pump moves to another cell",
  "나중에 F도 고장이었다고 확인되면 실제 고장 카드의 F가 1이 됩니다. F는 경보가 없었으니 정상 · 경보 없음 칸에서 고장 · 경보 없음 칸으로 옮깁니다. 놓친 고장은 D, F 2건, 맞은 정상은 E 1건입니다.": "If F is later confirmed to have failed, F becomes 1 on the actual failure card. F had no alarm, so it moves from the normal · no alarm cell to the failure · no alarm cell. Missed failures are now D and F, 2; right normals E, 1.",
  "실제 고장 카드의 F가 1이고 빨강 테두리이며, 표의 빨강 칸이 D F 2, 회색 칸이 E 1입니다.": "F is 1 on the actual failure card with a red outline; the table's red cell is D F 2 and the gray cell E 1.",
  "실제 고장 카드의 F가 0에서 1로 바뀌고 빨강 테두리가 되며, 표의 빨강 칸이 D F 2, 회색 칸이 E 1로 바뀝니다.": "F changes from 0 to 1 on the actual failure card and turns red; the table's red cell becomes D F 2 and the gray cell E 1.",

  "이름 붙이기": "Naming it",
  "혼동행렬, 오탐, 미탐": "Confusion matrix, false positive, false negative",
  "실제와 예측을 맞대 네 칸에 센 표가 혼동행렬입니다. 정상인데 경보를 낸 칸이 오탐(거짓 양성), 고장인데 경보를 못 낸 칸이 미탐(거짓 음성)입니다.": "The table counting actual against predicted in four cells is a confusion matrix. The cell of alarms for normal pumps holds false positives; the cell of failures with no alarm holds false negatives.",
  "표의 머리, 주황 칸, 빨강 칸에 붙은 청록 이름을 봅니다.": "Look at the teal names on the table's head, the amber cell and the red cell.",
  "표의 머리에 혼동행렬, 주황 칸에 오탐, 빨강 칸에 미탐이라는 청록 이름이 붙습니다.": "Teal names appear: confusion matrix on the table's head, false positive on the amber cell, false negative on the red cell.",
  "펌프마다 실제와 경보를 맞대 네 칸에 센다": "Match actual and alarm pump by pump, count four cells",

  "맞은 경보": "Right alarm",
  "헛경보": "False alarm",
  "놓친 고장": "Missed",
  "6건": "6",
  "경보": "Alarm",
  "실제 고장": "Actual failure",
  "실제 × 경보": "Actual × alarm",
  "혼동행렬 = 실제 × 경보": "Confusion matrix = actual × alarm",
  "경보 있음": "Alarm",
  "경보 없음": "No alarm",
  "고장": "Failed",
  "정상": "Normal",
  "정상인데 경보": "false alarm",
  "고장인데 경보 없음": "missed failure",
  "같은 펌프끼리 맞대기": "Match pump by pump",
  "F → 놓친 고장": "F → missed",
  "F 1": "F 1",
  "0 → 1": "0 → 1"
};
