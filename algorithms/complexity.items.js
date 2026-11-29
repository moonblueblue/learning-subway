lessonItems["algorithms/complexity"] = [
  {
    "id": "complexity-1",
    "prompt": "반 학생 100명의 이름 목록에서 같은 이름이 있는지 모든 쌍을 비교합니다. 비교는 몇 번일까요?",
    "novel": true,
    "options": [
      {
        "text": "4,950번",
        "why": "100 × 99 ÷ 2 = 4,950이고, 자기 자신과는 비교하지 않으며 같은 쌍은 한 번만 셉니다.",
        "correct": true
      },
      {
        "text": "10,000번",
        "why": "100 × 100으로 센 것인데, 이러면 자기 자신과의 비교와 순서만 바꾼 같은 쌍까지 들어갑니다."
      },
      {
        "text": "100번",
        "why": "한 사람씩 한 번만 보면 된다고 본 것인데, 같은 이름이 있는지 알려면 한 사람을 나머지 모두와 견주어야 합니다."
      }
    ]
  },
  {
    "id": "complexity-2",
    "prompt": "정렬된 64칸에서 맨 오른쪽 값을 이진 탐색으로 찾으면 몇 번 비교할까요?",
    "novel": false,
    "options": [
      {
        "text": "7번",
        "why": "후보가 64 → 32 → 16 → 8 → 4 → 2 → 1로 줄고, 마지막 한 칸까지 확인하면 7번입니다.",
        "correct": true
      },
      {
        "text": "32번",
        "why": "반씩 버리니 n의 반만큼 본다고 본 것인데, 반으로 나누는 일을 몇 번 되풀이하는지가 비교 수입니다."
      },
      {
        "text": "12번",
        "why": "32칸에서 6번이었으니 두 배라고 본 것인데, 칸이 두 배가 되면 비교는 한 번만 늡니다."
      }
    ]
  },
  {
    "id": "complexity-3",
    "prompt": "어떤 프로그램이 값 1,000개를 처리하는 데 1초, 2,000개를 처리하는 데 약 4초 걸렸습니다. 이 일은 어느 모양에 가까울까요?",
    "novel": true,
    "options": [
      {
        "text": "O(n²)",
        "why": "값이 두 배일 때 일이 약 네 배가 되는 것은 모든 쌍 비교와 같은 모양입니다.",
        "correct": true
      },
      {
        "text": "O(n)",
        "why": "값이 늘수록 시간도 늘었으니 선형이라고 본 것인데, 선형이면 두 배일 때 2초여야 합니다."
      },
      {
        "text": "O(log n)",
        "why": "시간이 늘어나는 정도만 보고 고른 것인데, 로그라면 두 배일 때 한 번만 늘어 거의 1초 그대로입니다."
      }
    ]
  },
  {
    "id": "complexity-4",
    "prompt": "값이 100만 개일 때, 1초에 1억 번 일하는 컴퓨터로 모든 쌍을 비교하면 얼마나 걸릴까요?",
    "novel": true,
    "options": [
      {
        "text": "1시간 넘게",
        "why": "쌍이 약 5,000억 개(1,000,000 × 999,999 ÷ 2)라 1억으로 나누면 약 5,000초, 1시간 23분쯤입니다.",
        "correct": true
      },
      {
        "text": "1초 안",
        "why": "1억 번이면 100만보다 훨씬 많으니 충분하다고 본 것인데, 쌍의 수는 값의 수보다 훨씬 빨리 늘어 100만의 약 50만 배입니다."
      },
      {
        "text": "100년 넘게",
        "why": "제곱이면 무조건 감당할 수 없다고 본 것인데, 실제로 계산하면 약 5,000초입니다."
      }
    ]
  }
];
lessonItemsText["algorithms/complexity"] = {
  "반 학생 100명의 이름 목록에서 같은 이름이 있는지 모든 쌍을 비교합니다. 비교는 몇 번일까요?": "There are 100 students. How many comparisons does checking every pair of names take?",
  "4,950번": "4,950",
  "100 × 99 ÷ 2 = 4,950이고, 자기 자신과는 비교하지 않으며 같은 쌍은 한 번만 셉니다.": "100 × 99 ÷ 2 = 4,950. There are no self-comparisons, and each pair is counted once.",
  "10,000번": "10,000",
  "100 × 100으로 센 것인데, 이러면 자기 자신과의 비교와 순서만 바꾼 같은 쌍까지 들어갑니다.": "100 × 100 includes self-comparisons and counts each pair in both orders.",
  "100번": "100",
  "한 사람씩 한 번만 보면 된다고 본 것인데, 같은 이름이 있는지 알려면 한 사람을 나머지 모두와 견주어야 합니다.": "Checking one value at a time does not compare every name with every other name.",
  "정렬된 64칸에서 맨 오른쪽 값을 이진 탐색으로 찾으면 몇 번 비교할까요?": "How many comparisons does binary search take to find the far-right value among 64 sorted cells?",
  "7번": "Seven",
  "후보가 64 → 32 → 16 → 8 → 4 → 2 → 1로 줄고, 마지막 한 칸까지 확인하면 7번입니다.": "The candidates shrink 64 → 32 → 16 → 8 → 4 → 2 → 1. Include the check of the last cell.",
  "32번": "32",
  "반씩 버리니 n의 반만큼 본다고 본 것인데, 반으로 나누는 일을 몇 번 되풀이하는지가 비교 수입니다.": "Halving discards that many on the first check. The comparisons follow successive halvings.",
  "12번": "12",
  "32칸에서 6번이었으니 두 배라고 본 것인데, 칸이 두 배가 되면 비교는 한 번만 늡니다.": "Doubling 32 cells to 64 adds one comparison, rather than doubling six.",
  "어떤 프로그램이 값 1,000개를 처리하는 데 1초, 2,000개를 처리하는 데 약 4초 걸렸습니다. 이 일은 어느 모양에 가까울까요?": "A program takes one second for 1,000 values and about four seconds for 2,000. What growth pattern does this resemble?",
  "O(n²)": "O(n²)",
  "값이 두 배일 때 일이 약 네 배가 되는 것은 모든 쌍 비교와 같은 모양입니다.": "About four times the work when the input doubles matches comparing all pairs.",
  "O(n)": "O(n)",
  "값이 늘수록 시간도 늘었으니 선형이라고 본 것인데, 선형이면 두 배일 때 2초여야 합니다.": "Linear time would double to about two seconds.",
  "O(log n)": "O(log n)",
  "시간이 늘어나는 정도만 보고 고른 것인데, 로그라면 두 배일 때 한 번만 늘어 거의 1초 그대로입니다.": "Doubling would add one operation and leave the runtime near one second.",
  "값이 100만 개일 때, 1초에 1억 번 일하는 컴퓨터로 모든 쌍을 비교하면 얼마나 걸릴까요?": "How long would one million values take to compare in pairs on a computer doing 100 million operations per second?",
  "1시간 넘게": "More than an hour",
  "쌍이 약 5,000억 개(1,000,000 × 999,999 ÷ 2)라 1억으로 나누면 약 5,000초, 1시간 23분쯤입니다.": "There are about 500 billion pairs. Dividing by 100 million gives about 5,000 seconds, or one hour 23 minutes.",
  "1초 안": "Less than one second",
  "1억 번이면 100만보다 훨씬 많으니 충분하다고 본 것인데, 쌍의 수는 값의 수보다 훨씬 빨리 늘어 100만의 약 50만 배입니다.": "The pair count is about 500,000 times the number of input values.",
  "100년 넘게": "More than 100 years",
  "제곱이면 무조건 감당할 수 없다고 본 것인데, 실제로 계산하면 약 5,000초입니다.": "The calculation gives about 5,000 seconds."
};
