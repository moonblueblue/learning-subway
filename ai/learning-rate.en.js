// English for this lesson: every Korean sentence the reader can see, as it is written in the lesson page.
// Words the shared frame and stage show (단계, 다음, 새로고침, 관찰 포인트 …) are in dist/shared/i18n.js, not here.
// The key is the Korean text exactly as written. Check: python3 scripts/check-i18n.py ai/learning-rate
window.lessonText = {
  "학습률과 발산 진단": "Learning rate and divergence",
  "1장 손실과 학습": "Chapter 1 · Loss and learning",
  "같은 손실 골짜기에서 학습률을 바꾸면, 언제 바닥으로 수렴하고 언제 발산할까요?": "On the same loss valley, when does changing the learning rate make w converge to the bottom, and when does it diverge?",
  "한 걸음의 크기": "The size of one step",

  "학습률": "Learning rate",
  "한 걸음의 크기. 기울기에 곱해 w를 얼마나 옮길지 정한다": "The size of one step: multiplied by the slope, it sets how far w moves",
  "수렴": "Convergence",
  "걸음마다 바닥에 다가가 손실이 줄어드는 것": "Getting closer to the bottom with each step, the loss going down",
  "발산": "Divergence",
  "걸음이 너무 커서 바닥을 넘어 멀어지고 손실이 커지는 것": "Steps so big they jump past the bottom and move away, the loss going up",

  "문제": "Problem",
  "해 보기": "Try",
  "답": "Answer",
  "사례": "Case",
  "정리": "Summary",

  "골짜기": "Valley",
  "한 걸음을 얼마나 크게 할까요?": "How big should one step be?",
  "손실 L = (w − 3)²은 w = 3에서 가장 낮은 골짜기입니다. 공은 w = 1, 손실 4에 있습니다. 컴퓨터는 기울기를 보고 w ← w − η × 기울기로 한 걸음씩 옮깁니다. 한 걸음의 크기 η, 학습률을 얼마로 할까요?": "The loss L = (w − 3)² is a valley, lowest at w = 3. The ball sits at w = 1, loss 4. The computer looks at the slope and moves w one step at a time: w ← w − η × slope. How big should the step η, the learning rate, be?",
  "골짜기 판에 공이 w = 1(손실 4)에 있고, 바닥은 w = 3입니다. 학습률 카드는 ?입니다.": "On the valley board the ball is at w = 1 (loss 4) and the bottom is at w = 3. The learning rate card shows ?.",
  "왼쪽 아래 학습률 카드(?)가 가운데 컴퓨터를 기다리고, 오른쪽 위 골짜기 판에 손실 곡선과 w = 1의 공, 바닥 w = 3이 있습니다.": "The learning rate card (?) at the lower left waits for the computer in the middle; the valley board at the upper right shows the loss curve, the ball at w = 1 and the bottom at w = 3.",

  "작은 걸음": "Small steps",
  "η = 0.25이면 바닥에 다가갑니다": "η = 0.25 closes in on the bottom",
  "학습률 0.25로 두 걸음 갑니다. w는 1 → 2 → 2.5로 바닥 3에 다가가고, 손실은 4 → 1 → 0.25로 줄어듭니다. 걸음마다 바닥에 다가가는 것을 수렴이라고 합니다.": "Two steps with learning rate 0.25: w goes 1 → 2 → 2.5, closing in on the bottom at 3, and the loss falls 4 → 1 → 0.25. Getting closer to the bottom with each step is called convergence.",
  "골짜기 판에 초록 화살 두 개가 1 → 2 → 2.5로 바닥 쪽으로 내려갑니다.": "On the valley board two green arrows go down toward the bottom: 1 → 2 → 2.5.",
  "학습률 카드가 초록 0.25가 되고, 골짜기 판에 공이 1 → 2 → 2.5로 옮겨 가는 초록 화살 두 개가 나옵니다.": "The learning rate card turns to a green 0.25, and two green arrows move the ball 1 → 2 → 2.5 on the valley board.",

  "큰 걸음": "Big steps",
  "η = 1.25이면 바닥을 넘어 멀어집니다": "η = 1.25 jumps past the bottom and away",
  "같은 자리에서 학습률 1.25로 두 걸음 갑니다. w는 1 → 6 → −1.5로 바닥을 넘어 양쪽을 번갈아 뛰고, 손실은 4 → 9 → 20.25로 커집니다. 이렇게 멀어지는 것을 발산이라고 합니다.": "From the same spot, two steps with learning rate 1.25: w goes 1 → 6 → −1.5, jumping over the bottom from side to side, and the loss grows 4 → 9 → 20.25. Moving away like this is called divergence.",
  "골짜기 판에 빨강 화살 두 개가 1 → 6 → −1.5로 바닥을 넘어 위로 올라갑니다.": "On the valley board two red arrows jump over the bottom and climb: 1 → 6 → −1.5.",
  "학습률 카드가 빨강 1.25가 되고, 골짜기 판에 공이 1 → 6 → −1.5로 바닥을 넘나들며 올라가는 빨강 화살 두 개가 나옵니다.": "The learning rate card turns to a red 1.25, and two red arrows move the ball 1 → 6 → −1.5 on the valley board, crossing the bottom and climbing.",

  "두 길": "Two paths",
  "걸음이 너무 크면 발산합니다": "Too big a step diverges",
  "두 길을 함께 봅니다. 학습률 0.25의 초록 길은 손실이 줄며 바닥에 다가가고, 1.25의 빨강 길은 손실이 커지며 멀어집니다. 같은 골짜기, 같은 출발점인데 걸음 크기만 달랐습니다.": "Both paths together: the green path with learning rate 0.25 closes in on the bottom as the loss falls; the red path with 1.25 moves away as the loss grows. Same valley, same start; only the step size differed.",
  "골짜기 판에 초록 길(수렴)과 빨강 길(발산)이 함께 있습니다.": "The valley board shows the green path (converging) and the red path (diverging) together.",
  "골짜기 판에 초록 길 1 → 2 → 2.5와 빨강 길 1 → 6 → −1.5가 함께 그려집니다.": "The valley board draws the green path 1 → 2 → 2.5 and the red path 1 → 6 → −1.5 together.",

  "한 걸음 더": "One more",
  "작은 걸음은 계속 다가갑니다": "Small steps keep closing in",
  "w = 2.5에서 학습률 0.25로 한 걸음 더 갑니다. 기울기는 2 × (2.5 − 3) = −1이라 w는 2.5 + 0.25 = 2.75, 바닥까지 0.25 남습니다. 손실은 0.0625입니다.": "One more step from w = 2.5 with learning rate 0.25. The slope is 2 × (2.5 − 3) = −1, so w becomes 2.5 + 0.25 = 2.75, 0.25 from the bottom. The loss is 0.0625.",
  "골짜기 판의 초록 길이 2.5 → 2.75로 한 칸 더 이어집니다.": "The green path on the valley board goes one step further, 2.5 → 2.75.",
  "골짜기 판의 초록 길 끝에서 2.5 → 2.75로 가는 화살이 하나 더 나옵니다.": "One more arrow, 2.5 → 2.75, leaves the end of the green path on the valley board.",

  "이름 붙이기": "Naming it",
  "학습률, 수렴, 발산": "Learning rate, convergence, divergence",
  "한 걸음의 크기를 학습률이라고 합니다. 알맞은 학습률이면 걸음마다 바닥에 다가가 수렴하고, 너무 크면 바닥을 넘어 멀어져 발산합니다. 손실이 걸음마다 커지면 학습률을 줄입니다.": "The size of one step is the learning rate. With a suitable rate each step gets closer to the bottom: it converges. Too big, and the steps jump past the bottom and away: it diverges. If the loss grows with each step, lower the learning rate.",
  "학습률 카드와 골짜기 판의 두 길 옆 청록 이름을 봅니다.": "Look at the teal names by the learning rate card and the valley board's two paths.",
  "학습률 카드에 학습률, 초록 길에 수렴, 빨강 길에 발산이라는 청록 이름이 붙습니다.": "Teal names appear: learning rate on the card, convergence on the green path, divergence on the red path.",
  "걸음이 너무 크면 바닥을 넘어 멀어진다": "Too big a step jumps past the bottom and away",

  "학습률 η": "Rate η",
  "손실": "Loss",
  "η 0.25": "η 0.25",
  "η 1.25": "η 1.25",
  "출발": "Start",
  "걸음 크기": "Step size",
  "손실 감소": "loss falls",
  "손실 증가": "loss grows",
  "한 걸음의 크기": "the size of one step",
  "손실 L = (w − 3)²": "Loss L = (w − 3)²",
  "바닥": "bottom",
  "공 = w": "ball = w",
  "손실이 준다": "loss falls",
  "손실이 커진다": "loss grows",
  "한 걸음 갱신": "Take a step",
  "두 길": "two paths"
};
