// English for this lesson: every Korean sentence the reader can see, as it is written in the lesson page.
// Words the shared frame and stage show (단계, 다음, 새로고침, 관찰 포인트 …) are in dist/shared/i18n.js, not here.
// The key is the Korean text exactly as written. Check: python3 scripts/check-i18n.py ai/dot-product
window.lessonText = {
  "내적과 가중합": "Dot products and weighted sums",
  "1장 수치와 실험": "Chapter 1 · Numbers",
  "특징 두 개를 가중치로 합친 점수는 어떻게 계산하고, 가중치 하나를 바꾸면 무엇이 바뀔까요?": "How is a score made from two features and their weights, and what changes when one weight changes?",
  "짝끼리 곱해 더하기": "Multiply, then add",

  "특징 벡터": "Feature vector",
  "한 대상의 특징 값을 정해진 순서로 늘어놓은 것. 펌프 J은 (온도 3, 진동 2)": "One thing's feature values in a fixed order. Pump J is (temperature 3, vibration 2)",
  "가중치": "Weights",
  "특징마다 곱하는 수. 클수록 그 특징이 점수에 많이 보탠다": "The number each feature is multiplied by. The bigger it is, the more that feature adds to the score",
  "내적": "Dot product",
  "두 벡터의 같은 자리끼리 곱해 모두 더한 값. 가중합이라고도 한다": "Multiply two vectors place by place and add it all up. Also called a weighted sum",

  "문제": "Problem",
  "해 보기": "Try",
  "답": "Answer",
  "사례": "Case",
  "정리": "Summary",

  "두 특징": "Two features",
  "온도와 진동을 점수 하나로 어떻게 합칠까요?": "How do temperature and vibration become one score?",
  "펌프 J의 특징은 온도 3, 진동 2입니다. 컴퓨터는 이 둘로 위험 점수 하나를 내야 합니다. 옆에는 특징마다 얼마나 중요하게 볼지 적은 가중치 카드가 있습니다: 온도 0.5, 진동 2.": "Pump J's features are temperature 3 and vibration 2. The computer must turn them into one risk score. Beside them is a weight card saying how much each feature counts: temperature 0.5, vibration 2.",
  "특징 카드와 가중치 카드에 온도 · 진동 두 줄이 있고, 결과 판은 아직 점수 ?입니다.": "The feature card and the weight card each have a temperature line and a vibration line, and the result board still says score ?.",
  "왼쪽 아래 특징 카드(온도 3, 진동 2)와 왼쪽 위 가중치 카드(온도 0.5, 진동 2)가 가운데 컴퓨터를 기다리고, 오른쪽 위 결과 판에는 점수 ?가 있습니다.": "The feature card (temperature 3, vibration 2) at the lower left and the weight card (temperature 0.5, vibration 2) at the upper left wait for the computer in the middle; the result board at the upper right shows score ?.",

  "짝끼리 곱": "Multiply pairs",
  "같은 줄끼리 곱합니다": "Multiply the matching lines",
  "두 카드가 컴퓨터로 들어갑니다. 컴퓨터는 같은 줄의 값끼리 곱합니다. 온도는 3 × 0.5 = 1.5, 진동은 2 × 2 = 4입니다. 각 특징이 점수에 보탤 몫입니다.": "Both cards go into the computer. It multiplies the values on the same line: temperature 3 × 0.5 = 1.5, vibration 2 × 2 = 4. These are the shares each feature adds to the score.",
  "결과 판에 온도 3 × 0.5 = 1.5, 진동 2 × 2 = 4가 나옵니다.": "The result board shows temperature 3 × 0.5 = 1.5 and vibration 2 × 2 = 4.",
  "두 카드에서 컴퓨터로 값이 가고, 결과 판에 온도 3 × 0.5 = 1.5와 진동 2 × 2 = 4 두 줄이 나옵니다.": "Values go from both cards to the computer, and the result board shows two lines: temperature 3 × 0.5 = 1.5 and vibration 2 × 2 = 4.",

  "더하기": "Add",
  "곱한 값을 더하면 점수입니다": "Add the products to get the score",
  "두 몫을 더하면 위험 점수입니다: 1.5 + 4 = 5.5. 같은 자리끼리 곱해 모두 더한 이 값을 내적, 또는 가중합이라고 합니다.": "Adding the two shares gives the risk score: 1.5 + 4 = 5.5. This value, made by multiplying place by place and adding it all up, is called the dot product, or weighted sum.",
  "결과 판 아래 줄에 합 5.5가 있습니다.": "The result board's bottom line has the sum 5.5.",
  "결과 판의 두 줄 아래에 합 1.5 + 4 = 5.5가 나옵니다.": "Under the board's two lines comes the sum 1.5 + 4 = 5.5.",

  "가중치 바꾸기": "Change a weight",
  "진동 가중치를 낮추면 진동 항만 줄어듭니다": "Lowering the vibration weight shrinks only the vibration term",
  "진동 가중치를 2에서 1로 낮춥니다. 진동 줄은 2 × 1 = 2가 되고, 온도 줄 1.5는 그대로입니다. 합은 1.5 + 2 = 3.5로, 줄어든 진동 몫 2만큼 낮아졌습니다.": "We lower the vibration weight from 2 to 1. The vibration line becomes 2 × 1 = 2, and the temperature line stays 1.5. The sum is 1.5 + 2 = 3.5, lower by exactly the 2 the vibration share lost.",
  "가중치 카드의 진동이 1이고, 결과 판은 진동 2 × 1 = 2, 합 3.5입니다. 온도 줄은 1.5 그대로입니다.": "The weight card's vibration is 1; the result board shows vibration 2 × 1 = 2 and sum 3.5. The temperature line is still 1.5.",
  "가중치 카드의 진동 칸이 빨강 1로 바뀌고, 결과 판의 진동 줄이 2 × 1 = 2, 합이 3.5가 됩니다.": "The weight card's vibration cell turns to a red 1, the board's vibration line becomes 2 × 1 = 2 and the sum 3.5.",

  "가중치 0": "Weight 0",
  "가중치가 0이면 그 특징은 보태지 않습니다": "A weight of 0 means the feature adds nothing",
  "진동 가중치를 0으로 두면 진동 줄은 2 × 0 = 0입니다. 합은 온도 몫 1.5뿐입니다. 진동이 얼마든 점수는 바뀌지 않습니다.": "With a vibration weight of 0, the vibration line is 2 × 0 = 0. The sum is just the temperature share, 1.5. Whatever the vibration, the score does not change.",
  "가중치 카드의 진동이 0이고, 결과 판은 진동 2 × 0 = 0, 합 1.5입니다.": "The weight card's vibration is 0; the result board shows vibration 2 × 0 = 0 and sum 1.5.",
  "가중치 카드의 진동 칸이 빨강 0으로 바뀌고, 결과 판의 진동 줄이 2 × 0 = 0, 합이 1.5가 됩니다.": "The weight card's vibration cell turns to a red 0, the board's vibration line becomes 2 × 0 = 0 and the sum 1.5.",

  "이름 붙이기": "Naming it",
  "짝끼리 곱해 더한 값이 내적입니다": "Multiplying pairs and adding is the dot product",
  "특징을 순서대로 늘어놓은 것이 특징 벡터 x, 특징마다 곱하는 수를 늘어놓은 것이 가중치 w입니다. 같은 자리끼리 곱해 모두 더한 값이 내적 x · w이고, 가중치가 큰 특징일수록 점수에 많이 보탭니다.": "The features in order are the feature vector x; the numbers each feature is multiplied by are the weights w. Multiplying place by place and adding it all up gives the dot product x · w, and the bigger a feature's weight, the more it adds to the score.",
  "특징 카드, 가중치 카드, 결과 판의 합 옆 청록 이름을 봅니다.": "Look at the teal names by the feature card, the weight card and the board's sum.",
  "특징 카드에 특징 벡터 x, 가중치 카드에 가중치 w, 결과 판의 합에 내적이라는 청록 이름이 붙습니다.": "Teal names appear: feature vector x on the feature card, weights w on the weight card, dot product on the board's sum.",

  "온도 항": "Temp term",
  "진동 항": "Vib. term",
  "합": "Sum",
  "온도": "Temp",
  "진동": "Vibration",
  "펌프 J 특징": "Pump J features",
  "위험 점수": "Risk score",
  "특징 벡터 x": "Feature vector x",
  "특징을 순서대로": "features in order",
  "가중치 w": "Weights w",
  "특징마다 곱하는 수": "a number per feature",
  "짝끼리 곱해 더함": "multiply pairs, add",
  "점수 계산": "Score it"
};
