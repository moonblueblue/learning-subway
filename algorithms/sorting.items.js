lessonItems["algorithms/sorting"] = [
  {
    "id": "sorting-1",
    "prompt": "이미 [1, 2, 3, 4, 5, 6, 7, 8]로 정렬된 막대 8개를 선택 정렬하면 비교는 몇 번일까요?",
    "novel": false,
    "options": [
      {
        "text": "28번",
        "why": "남은 값 중 무엇이 가장 작은지는 모두 견주어 봐야 알 수 있어서, 정렬돼 있어도 7 + 6 + … + 1번을 다 합니다.",
        "correct": true
      },
      {
        "text": "0번",
        "why": "정렬돼 있으면 할 일이 없다고 본 것인데, 선택 정렬은 정렬돼 있는지 먼저 알아보지 않고 매번 가장 작은 값을 찾습니다."
      },
      {
        "text": "7번",
        "why": "이웃끼리 한 번씩만 보면 된다고 본 것인데, 그것은 선택 정렬이 하는 일이 아니고 선택 정렬은 남은 값 전체를 봅니다."
      }
    ]
  },
  {
    "id": "sorting-2",
    "prompt": "카드 32장을 병합 정렬하면 한 개짜리 묶음까지 나눈 뒤 합치는 회차는 몇 개일까요?",
    "novel": true,
    "options": [
      {
        "text": "5개",
        "why": "32 → 16 → 8 → 4 → 2 → 1로 반으로 다섯 번 나누므로 합치는 회차도 다섯입니다.",
        "correct": true
      },
      {
        "text": "16개",
        "why": "반으로 나누니 32의 반만큼이라고 본 것인데, 회차 수는 반으로 나누는 횟수입니다."
      },
      {
        "text": "32개",
        "why": "카드마다 한 회차가라고 본 것인데, 한 회차에서 같은 크기의 묶음들을 한꺼번에 합칩니다."
      }
    ]
  },
  {
    "id": "sorting-3",
    "prompt": "번호순으로 놓인 시험지 1,000장 가운데 이웃한 두 장만 뒤바뀌어 있습니다. 비교가 훨씬 적은 쪽은?",
    "novel": true,
    "options": [
      {
        "text": "삽입 정렬",
        "why": "거의 모든 시험지가 바로 앞 장과 한 번 비교하고 멈춰서 1,000번 남짓이면 끝납니다.",
        "correct": true
      },
      {
        "text": "선택 정렬",
        "why": "교환이 거의 없으니 일이 적다고 본 것인데, 선택 정렬은 교환과 상관없이 비교를 약 50만 번(1,000 × 999 ÷ 2) 합니다."
      },
      {
        "text": "두 방법이 같다",
        "why": "둘 다 값이 두 배면 일이 약 네 배인 방법이라고 본 것인데, 그것은 최악일 때 이야기이고 삽입 정렬은 입력 모양에 따라 크게 줄어듭니다."
      }
    ]
  },
  {
    "id": "sorting-4",
    "prompt": "값 100만 개를 병합 정렬하면 비교는 대략 얼마 이하일까요?",
    "novel": true,
    "options": [
      {
        "text": "약 2,000만 번",
        "why": "회차가 약 20개(2를 20번 곱하면 약 100만)이고 회차마다 100만 번 이하라 100만 × 20입니다.",
        "correct": true
      },
      {
        "text": "약 5,000억 번",
        "why": "모든 쌍을 비교하는 방법과 같다고 본 것인데, 그것은 선택 정렬의 횟수이고 병합은 맨 앞끼리만 비교합니다."
      },
      {
        "text": "100만 번",
        "why": "값마다 한 번씩만 본다고 본 것인데, 값은 회차마다 한 번씩 다시 옮겨 적히고, 한 회차의 비교가 100만 번 가까이 됩니다."
      }
    ]
  }
];
lessonItemsText["algorithms/sorting"] = {
  "이미 [1, 2, 3, 4, 5, 6, 7, 8]로 정렬된 막대 8개를 선택 정렬하면 비교는 몇 번일까요?": "How many comparisons does selection sort make on the already sorted [1, 2, 3, 4, 5, 6, 7, 8]?",
  "28번": "28",
  "남은 값 중 무엇이 가장 작은지는 모두 견주어 봐야 알 수 있어서, 정렬돼 있어도 7 + 6 + … + 1번을 다 합니다.": "It still compares all remaining values to find the minimum, for 7 + 6 + … + 1.",
  "0번": "Zero",
  "정렬돼 있으면 할 일이 없다고 본 것인데, 선택 정렬은 정렬돼 있는지 먼저 알아보지 않고 매번 가장 작은 값을 찾습니다.": "Selection sort does not first check whether the input is sorted. It searches for a minimum at each step.",
  "7번": "Seven",
  "이웃끼리 한 번씩만 보면 된다고 본 것인데, 그것은 선택 정렬이 하는 일이 아니고 선택 정렬은 남은 값 전체를 봅니다.": "Selection sort checks the entire remaining range, not only neighbors.",
  "카드 32장을 병합 정렬하면 한 개짜리 묶음까지 나눈 뒤 합치는 회차는 몇 개일까요?": "After splitting 32 cards into groups of one, how many merging levels does merge sort use?",
  "5개": "Five",
  "32 → 16 → 8 → 4 → 2 → 1로 반으로 다섯 번 나누므로 합치는 회차도 다섯입니다.": "32 → 16 → 8 → 4 → 2 → 1 is five halvings and therefore five merging levels.",
  "16개": "16",
  "반으로 나누니 32의 반만큼이라고 본 것인데, 회차 수는 반으로 나누는 횟수입니다.": "A level corresponds to one round of halving, not half of the original count.",
  "32개": "32",
  "카드마다 한 회차가라고 본 것인데, 한 회차에서 같은 크기의 묶음들을 한꺼번에 합칩니다.": "Each level merges all groups of the same size.",
  "번호순으로 놓인 시험지 1,000장 가운데 이웃한 두 장만 뒤바뀌어 있습니다. 비교가 훨씬 적은 쪽은?": "Of 1,000 papers sorted by number, just two neighbors were switched. Which method makes far fewer comparisons?",
  "삽입 정렬": "Insertion sort",
  "거의 모든 시험지가 바로 앞 장과 한 번 비교하고 멈춰서 1,000번 남짓이면 끝납니다.": "Nearly every value compares with its predecessor and stops, for around 1,000 comparisons.",
  "선택 정렬": "Selection sort",
  "교환이 거의 없으니 일이 적다고 본 것인데, 선택 정렬은 교환과 상관없이 비교를 약 50만 번(1,000 × 999 ÷ 2) 합니다.": "Even with few swaps, it makes about 500,000 comparisons: 1,000 × 999 ÷ 2.",
  "두 방법이 같다": "They are the same.",
  "둘 다 값이 두 배면 일이 약 네 배인 방법이라고 본 것인데, 그것은 최악일 때 이야기이고 삽입 정렬은 입력 모양에 따라 크게 줄어듭니다.": "Worst-case growth by about four times when size doubles does not guarantee it on this input. Insertion sort does much less here.",
  "값 100만 개를 병합 정렬하면 비교는 대략 얼마 이하일까요?": "About how many comparisons at most does merge sort need for one million values?",
  "약 2,000만 번": "About 20 million",
  "회차가 약 20개(2를 20번 곱하면 약 100만)이고 회차마다 100만 번 이하라 100만 × 20입니다.": "There are about 20 levels, since multiplying twenty 2s gives about a million, each with at most one million comparisons.",
  "약 5,000억 번": "About 500 billion",
  "모든 쌍을 비교하는 방법과 같다고 본 것인데, 그것은 선택 정렬의 횟수이고 병합은 맨 앞끼리만 비교합니다.": "That is the count for selection sort. Merge sort only compares the fronts.",
  "100만 번": "One million",
  "값마다 한 번씩만 본다고 본 것인데, 값은 회차마다 한 번씩 다시 옮겨 적히고, 한 회차의 비교가 100만 번 가까이 됩니다.": "Values are written again at each level, which can make nearly one million comparisons."
};
