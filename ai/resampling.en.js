// English for this lesson: every Korean sentence the reader can see, as it is written in the lesson page.
// Words the shared frame and stage show (단계, 다음, 새로고침, 관찰 포인트 …) are in dist/shared/i18n.js, not here.
// The key is the Korean text exactly as written. Check: python3 scripts/check-i18n.py ai/resampling
window.lessonText = {
  "표본을 다시 뽑아 추정의 흔들림 보기": "Resampling to see estimate variability",
  "1장 수치와 실험": "Chapter 1 · Numbers",
  "같은 네 대에서 하나씩 뽑고 되돌려 놓기를 네 번 하면, 고장률 추정은 얼마나 달라질 수 있을까요?": "Drawing one of the same four and putting it back, four times, how different can the failure rate estimate be?",
  "같은 네 대를 다시 뽑기": "Drawing again from the same four",

  "원표본": "Sample",
  "실제로 모은 표본. 여기서는 펌프 A · B · C · D 네 대": "The sample actually collected: here the four pumps A, B, C, D",
  "복원추출": "With replacement",
  "하나 뽑고 되돌려 놓은 뒤 다시 뽑기. 같은 것이 여러 번 나올 수 있다": "Draw one, put it back, draw again. The same one can come up more than once",
  "재표본": "Resample",
  "원표본에서 복원추출로 원표본과 같은 크기만큼 다시 뽑은 표본": "A sample of the same size drawn again from the sample, with replacement",

  "문제": "Problem",
  "해 보기": "Try",
  "답": "Answer",
  "사례": "Case",
  "정리": "Summary",

  "네 대 중 한 대 고장, 25%. 다른 네 대였다면?": "One of four failed, 25%. What about four other pumps?",
  "펌프 네 대 A, B, C, D를 살폈더니 A만 고장이었습니다. 고장을 1, 정상을 0으로 적으면 (1, 0, 0, 0), 고장률은 1/4 = 25%입니다. 하지만 이 네 대는 우연히 고른 것입니다. 다른 네 대를 봤다면 몇 %가 나왔을까요?": "We checked four pumps A, B, C, D, and only A had failed. Writing failed as 1 and normal as 0 gives (1, 0, 0, 0): a failure rate of 1/4 = 25%. But these four were picked by chance. Had we looked at four others, what % would we have got?",
  "원표본 카드에 빨강 A 하나와 회색 B, C, D가 있고, 결과 판은 원표본 1/4 = 25%입니다.": "The sample card has one red A and gray B, C, D, and the result board says sample 1/4 = 25%.",
  "왼쪽 아래 원표본 카드(A 1, B 0, C 0, D 0)가 가운데 컴퓨터로 가고, 오른쪽 위 결과 판에 원표본 1/4 = 25%가 나옵니다.": "The sample card (A 1, B 0, C 0, D 0) at the lower left goes to the computer in the middle, and the result board at the upper right shows sample 1/4 = 25%.",

  "다시 뽑기": "Draw again",
  "하나 뽑고 되돌려 놓기를 네 번": "Draw one and put it back, four times",
  "다른 펌프를 더 볼 수 없으니, 가진 네 대에서 다시 뽑아 봅니다. 하나를 뽑아 적고 되돌려 놓기를 네 번 합니다. 이렇게 뽑는 것을 복원추출, 뽑아 만든 네 칸을 재표본이라고 합니다. 이번에는 A, A, C, D가 나와 2/4 = 50%입니다.": "We cannot look at more pumps, so we draw again from the four we have. Draw one, write it down, put it back, four times. This is drawing with replacement, and the four cells it makes are a resample. This time A, A, C, D came up: 2/4 = 50%.",
  "재표본 카드에 A A C D가 있고, 결과 판에 재표본 1 2/4 = 50%가 더해집니다.": "The resample card has A A C D, and the result board adds resample 1 2/4 = 50%.",
  "원표본에서 컴퓨터로, 컴퓨터에서 오른쪽 아래 재표본 카드로 A A C D가 가고, 재표본에서 결과 판으로 50%가 갑니다.": "From the sample to the computer, and from the computer to the resample card at the lower right, A A C D goes; 50% goes from the resample to the result board.",

  "또 뽑기": "Again",
  "다시 뽑으면 또 다릅니다": "Another draw, another value",
  "한 번 더 뽑습니다. 이번에는 B, C, D, B가 나와 A가 한 번도 없습니다. 고장률은 0/4 = 0%입니다. 같은 네 대에서 뽑았는데 추정이 50%에서 0%로 바뀌었습니다.": "We draw once more. This time B, C, D, B came up, with no A at all. The failure rate is 0/4 = 0%. Drawn from the same four, the estimate went from 50% to 0%.",
  "재표본 카드가 B C D B로 바뀌고, 결과 판에 재표본 2 0/4 = 0%가 더해집니다.": "The resample card turns to B C D B, and the result board adds resample 2 0/4 = 0%.",
  "재표본 카드가 B C D B가 되고, 결과 판에 0/4 = 0% 줄이 더해집니다.": "The resample card becomes B C D B, and the result board gets a 0/4 = 0% line.",

  "모든 경우": "Every case",
  "256가지를 모두 세면 0%에서 100%까지": "All 256 orders run from 0% to 100%",
  "네 번 뽑을 때마다 넷 중 하나가 나오니, 뽑는 순서는 4 × 4 × 4 × 4 = 256가지입니다. 모두 세어 고장률별로 쌓으면 25%가 108가지로 가장 많지만, 0%가 81가지, 50%가 54가지, 75%가 12가지, 100%도 1가지 있습니다. 네 대로 낸 추정은 이만큼 흔들립니다.": "Each of the four draws gives one of four, so there are 4 × 4 × 4 × 4 = 256 orders. Counting them all and stacking by failure rate, 25% is the most common with 108, but 0% has 81, 50% has 54, 75% has 12, and even 100% has 1. An estimate from four pumps wobbles this much.",
  "결과 판의 막대 다섯 개: 0% 81, 25% 108, 50% 54, 75% 12, 100% 1입니다.": "The result board's five bars: 0% 81, 25% 108, 50% 54, 75% 12, 100% 1.",
  "재표본 카드에 모든 순서 256가지가 적히고, 결과 판이 고장률별 막대 다섯 개(81, 108, 54, 12, 1)로 바뀝니다.": "The resample card says all 256 orders, and the result board turns into five bars by failure rate (81, 108, 54, 12, 1).",

  "같은 것이 두 번": "The same twice",
  "되돌려 놓으니 같은 펌프가 두 번 뽑힙니다": "Putting it back lets the same pump be drawn twice",
  "재표본 C, A, C, A를 봅니다. 뽑은 펌프를 되돌려 놓으니 A가 두 번 나왔고, 두 번 모두 고장으로 셉니다. 고장률은 2/4 = 50%입니다. C도 두 번 나와 B와 D는 빠졌습니다.": "Look at the resample C, A, C, A. Because each pump is put back, A came up twice, and both count as failures. The failure rate is 2/4 = 50%. C also came up twice, so B and D are missing.",
  "재표본 카드에 C A C A가 있고, 결과 판은 2/4 = 50%입니다.": "The resample card has C A C A, and the result board says 2/4 = 50%.",
  "재표본 카드가 C A C A가 되어 빨강 A 칸이 둘이고, 결과 판에 2/4 = 50%가 나옵니다.": "The resample card becomes C A C A with two red A cells, and the result board shows 2/4 = 50%.",

  "이름 붙이기": "Naming it",
  "다시 뽑아 보면 추정이 얼마나 흔들리는지 보입니다": "Resampling shows how much the estimate wobbles",
  "가진 원표본에서 복원추출로 같은 크기의 재표본을 여러 번 만들고, 재표본마다 추정을 다시 냅니다. 그 값들이 퍼진 폭이 추정의 흔들림입니다. 네 대뿐이면 0%에서 100%까지 퍼집니다.": "From the sample we have, we make many resamples of the same size by drawing with replacement, and work out the estimate again for each. How widely those values spread is the estimate's wobble. With only four pumps they spread from 0% to 100%.",
  "원표본 카드, 컴퓨터, 재표본 카드, 결과 판 옆 청록 이름을 봅니다.": "Look at the teal names by the sample card, the computer, the resample card and the result board.",
  "원표본 카드에 원표본, 컴퓨터에 복원추출, 재표본 카드에 재표본, 결과 판에 추정의 흔들림이라는 청록 이름이 붙습니다.": "Teal names appear: sample on the sample card, with replacement on the computer, resample on the resample card, estimate spread on the result board.",
  "같은 네 대를 다시 뽑아도 고장률은 0%에서 100%까지": "Drawing again from the same four, the rate runs from 0% to 100%",

  "범위": "Range",
  "256가지": "256 orders",
  "0–100%": "0–100%",
  "두 번": "twice",
  "뽑고 되돌리기": "draw, put back",
  "흔들림": "Spread",
  "고장률 1/4 = 25%": "Rate 1/4 = 25%",
  "고장률 2/4 = 50%": "Rate 2/4 = 50%",
  "고장률 0/4 = 0%": "Rate 0/4 = 0%",
  "실제로 본 네 대": "the four we saw",
  "다시 뽑은 네 칸": "drawn again",
  "순서 4⁴ = 256가지": "4⁴ = 256 orders",
  "고장률 추정": "Failure rate estimate",
  "재표본 1": "Resample 1",
  "재표본 2": "Resample 2",
  "추정의 흔들림": "Estimate spread",
  "재표본마다 다른 값": "per resample",
  "고장률 계산": "Failure rate",
  "하나 뽑고 되돌리기 × 4": "Draw, put back × 4",
  "뽑고 되돌려 놓기": "draw and put back"
};
