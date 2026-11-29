lessonItems["math/vectors"] = [
  {
    "id": "vectors-1",
    "prompt": "점 (2, 1)을 [−3, 2]만큼 옮기면 어디로 갈까요?",
    "novel": false,
    "options": [
      {
        "text": "(−1, 3)",
        "why": "가로끼리 2 + (−3) = −1, 세로끼리 1 + 2 = 3을 더합니다.",
        "correct": true
      },
      {
        "text": "(−6, 2)",
        "why": "같은 자리끼리 곱한 답인데, 옮기기는 더하기입니다."
      },
      {
        "text": "(5, 3)",
        "why": "음수를 빼고 더한 답인데, −3은 왼쪽으로 3칸이라 가로는 2에서 −1로 줄어듭니다."
      }
    ]
  },
  {
    "id": "vectors-2",
    "prompt": "행렬 [[1, 0], [0, 3]]을 점 (2, 1)에 곱하면 어디로 갈까요?",
    "novel": false,
    "options": [
      {
        "text": "(2, 3)",
        "why": "첫 줄 [1, 0]·[2, 1] = 2, 둘째 줄 [0, 3]·[2, 1] = 3이라 세로만 세 배가 됩니다.",
        "correct": true
      },
      {
        "text": "(6, 3)",
        "why": "행렬 안의 3을 모든 성분에 곱한 답인데, 3은 둘째 줄에 있어 y 계산에만 들어갑니다."
      },
      {
        "text": "(2, 1)",
        "why": "행렬에 0이 있어 아무것도 안 바뀐다고 본 답인데, 둘째 줄의 3이 y를 1에서 3으로 바꿉니다."
      }
    ]
  },
  {
    "id": "vectors-3",
    "prompt": "영화 취향을 [액션 점수, 로맨스 점수]로 적었습니다. 세 사람의 화살표 길이는 모두 5로 같습니다. 지우는 [4, 3], 민지는 [3, 4], 서준은 [0, 5]입니다. 지우와 취향이 더 닮은 사람은?",
    "novel": true,
    "options": [
      {
        "text": "민지",
        "why": "지우·민지 = 4×3 + 3×4 = 24, 지우·서준 = 4×0 + 3×5 = 15로, 길이가 같으니 내적이 큰 민지 쪽이 더 같은 쪽을 봅니다.",
        "correct": true
      },
      {
        "text": "서준",
        "why": "내적이 작을수록 가깝다고(차이처럼) 본 답인데, 내적은 같은 쪽을 볼수록 커서 24인 민지가 더 닮았습니다."
      },
      {
        "text": "둘 다 같다",
        "why": "점수 합이 셋 모두 비슷하니 차이가 없다고 본 답인데, 닮음은 합이 아니라 같은 자리끼리 곱한 내적으로 재고 24와 15로 다릅니다."
      }
    ]
  },
  {
    "id": "vectors-4",
    "prompt": "빛이 [0, −1] 방향(아래쪽)으로 비춥니다. 바닥 면이 바라보는 방향은 [0, 1](위쪽)입니다. 면 방향과 '빛이 오는 쪽' [0, 1]의 내적이 클수록 밝다고 할 때, 바닥과 벽(면 방향 [1, 0]) 중 어디가 더 밝을까요?",
    "novel": true,
    "options": [
      {
        "text": "바닥",
        "why": "[0, 1]·[0, 1] = 1, 벽은 [1, 0]·[0, 1] = 0이라, 빛이 오는 쪽과 같은 쪽을 보는 바닥의 값이 큽니다.",
        "correct": true
      },
      {
        "text": "벽",
        "why": "벽이 더 크게 서 있으니 빛을 많이 받는다고 본 답인데, 벽은 빛과 직각이라 내적이 0입니다."
      },
      {
        "text": "둘 다 같다",
        "why": "같은 빛을 받으니 밝기도 같다고 본 답인데, 면이 빛 쪽을 보는 정도(내적)가 1과 0으로 다릅니다."
      }
    ]
  },
  {
    "id": "vectors-5",
    "prompt": "행렬 R = [[0, −1], [1, 0]]을 점 (1, 2)에 두 번 곱하면 어디로 갈까요?",
    "novel": true,
    "options": [
      {
        "text": "(−1, −2)",
        "why": "한 번이면 (−2, 1), 다시 곱하면 첫 줄 0×(−2) + (−1)×1 = −1, 둘째 줄 1×(−2) + 0×1 = −2로 모두 180° 돌았습니다.",
        "correct": true
      },
      {
        "text": "(−2, 1)",
        "why": "같은 행렬은 몇 번 곱해도 결과가 같다고 본 답인데, 둘째 곱은 (1, 2)가 아니라 이미 돈 (−2, 1)에 곱합니다."
      },
      {
        "text": "(1, 2)",
        "why": "두 번 돌리면 제자리로 온다고 본 답인데, 90°를 두 번이면 180°이고 제자리는 네 번 돌린 뒤입니다."
      }
    ]
  }
];
lessonItemsText["math/vectors"] = {
  "점 (2, 1)을 [−3, 2]만큼 옮기면 어디로 갈까요?": "Where does (2, 1) move after adding [−3, 2]?",
  "(−1, 3)": "(−1, 3)",
  "가로끼리 2 + (−3) = −1, 세로끼리 1 + 2 = 3을 더합니다.": "Add like components: 2 + (−3) = −1 horizontally and 1 + 2 = 3 vertically.",
  "(−6, 2)": "(−6, 2)",
  "같은 자리끼리 곱한 답인데, 옮기기는 더하기입니다.": "This multiplies matching components. To move the point you add them.",
  "(5, 3)": "(5, 3)",
  "음수를 빼고 더한 답인데, −3은 왼쪽으로 3칸이라 가로는 2에서 −1로 줄어듭니다.": "Adding −3 moves three spaces left, taking x from 2 to −1.",
  "행렬 [[1, 0], [0, 3]]을 점 (2, 1)에 곱하면 어디로 갈까요?": "Where does (2, 1) go when multiplied by [[1, 0], [0, 3]]?",
  "(2, 3)": "(2, 3)",
  "첫 줄 [1, 0]·[2, 1] = 2, 둘째 줄 [0, 3]·[2, 1] = 3이라 세로만 세 배가 됩니다.": "The first row gives [1, 0]·[2, 1] = 2. The second gives [0, 3]·[2, 1] = 3, so only y triples.",
  "(6, 3)": "(6, 3)",
  "행렬 안의 3을 모든 성분에 곱한 답인데, 3은 둘째 줄에 있어 y 계산에만 들어갑니다.": "The 3 is in the second row and affects only y.",
  "(2, 1)": "(2, 1)",
  "행렬에 0이 있어 아무것도 안 바뀐다고 본 답인데, 둘째 줄의 3이 y를 1에서 3으로 바꿉니다.": "The second row has a 3 that scales y from 1 to 3, even though the matrix contains zeros.",
  "영화 취향을 [액션 점수, 로맨스 점수]로 적었습니다. 세 사람의 화살표 길이는 모두 5로 같습니다. 지우는 [4, 3], 민지는 [3, 4], 서준은 [0, 5]입니다. 지우와 취향이 더 닮은 사람은?": "Movie tastes are [action score, romance score]. All three arrows have length 5: Jiwoo [4, 3], Minji [3, 4], and Seojun [0, 5]. Whose taste is closer to Jiwoo’s?",
  "민지": "Minji",
  "지우·민지 = 4×3 + 3×4 = 24, 지우·서준 = 4×0 + 3×5 = 15로, 길이가 같으니 내적이 큰 민지 쪽이 더 같은 쪽을 봅니다.": "Jiwoo·Minji = 4×3 + 3×4 = 24, and Jiwoo·Seojun = 4×0 + 3×5 = 15. At the same length, Minji’s larger dot product means a closer direction.",
  "서준": "Seojun",
  "내적이 작을수록 가깝다고(차이처럼) 본 답인데, 내적은 같은 쪽을 볼수록 커서 24인 민지가 더 닮았습니다.": "A dot product increases as equal-length arrows point more nearly in the same direction, so 24 means Minji is closer.",
  "둘 다 같다": "Both are equally bright.",
  "점수 합이 셋 모두 비슷하니 차이가 없다고 본 답인데, 닮음은 합이 아니라 같은 자리끼리 곱한 내적으로 재고 24와 15로 다릅니다.": "Comparing sums misses the direction. Multiplying matching scores and adding gives different results, 24 and 15.",
  "빛이 [0, −1] 방향(아래쪽)으로 비춥니다. 바닥 면이 바라보는 방향은 [0, 1](위쪽)입니다. 면 방향과 '빛이 오는 쪽' [0, 1]의 내적이 클수록 밝다고 할 때, 바닥과 벽(면 방향 [1, 0]) 중 어디가 더 밝을까요?": "Light shines downward [0, −1]. The floor faces up [0, 1]. If a surface is brighter when its direction has a larger dot product with the direction toward the light [0, 1], which is brighter, the floor or a wall facing [1, 0]?",
  "바닥": "The floor",
  "[0, 1]·[0, 1] = 1, 벽은 [1, 0]·[0, 1] = 0이라, 빛이 오는 쪽과 같은 쪽을 보는 바닥의 값이 큽니다.": "[0, 1]·[0, 1] = 1 for the floor and [1, 0]·[0, 1] = 0 for the wall. The floor faces toward the light.",
  "벽": "The wall",
  "벽이 더 크게 서 있으니 빛을 많이 받는다고 본 답인데, 벽은 빛과 직각이라 내적이 0입니다.": "The wall is at a right angle to the light, giving a dot product of 0.",
  "같은 빛을 받으니 밝기도 같다고 본 답인데, 면이 빛 쪽을 보는 정도(내적)가 1과 0으로 다릅니다.": "The same light meets differently angled surfaces. Their dot products are 1 and 0.",
  "행렬 R = [[0, −1], [1, 0]]을 점 (1, 2)에 두 번 곱하면 어디로 갈까요?": "Where does (1, 2) go after two multiplications by R = [[0, −1], [1, 0]]?",
  "(−1, −2)": "(−1, −2)",
  "한 번이면 (−2, 1), 다시 곱하면 첫 줄 0×(−2) + (−1)×1 = −1, 둘째 줄 1×(−2) + 0×1 = −2로 모두 180° 돌았습니다.": "First (−2, 1). Then the first row gives 0×(−2) + (−1)×1 = −1, and the second gives 1×(−2) + 0×1 = −2. The total turn is 180°.",
  "(−2, 1)": "(−2, 1)",
  "같은 행렬은 몇 번 곱해도 결과가 같다고 본 답인데, 둘째 곱은 (1, 2)가 아니라 이미 돈 (−2, 1)에 곱합니다.": "The second multiplication acts on the already rotated point (−2, 1).",
  "(1, 2)": "(1, 2)",
  "두 번 돌리면 제자리로 온다고 본 답인데, 90°를 두 번이면 180°이고 제자리는 네 번 돌린 뒤입니다.": "Two 90° turns make 180°. Four turns return to the original point."
};
