lessonItems["algorithms/dynamic"] = [
  {
    "id": "dynamic-1",
    "prompt": "메모 표를 쓰는 fib로 fib(6)을 구합니다. 실제로 하는 덧셈은 몇 번일까요? (fib(1) = fib(2) = 1)",
    "novel": false,
    "options": [
      {
        "text": "4번",
        "why": "fib(3), fib(4), fib(5), fib(6)을 한 번씩 더해 구하고, 다시 나오는 것은 표에서 읽습니다.",
        "correct": true
      },
      {
        "text": "7번",
        "why": "메모 표 없이 호출 나무에서 더하는 마디를 센 답인데, 표를 쓰면 같은 fib(3), fib(4)를 다시 더하지 않습니다."
      },
      {
        "text": "6번",
        "why": "fib(1)부터 fib(6)까지 모두 덧셈으로 구한다고 본 답인데, fib(1)과 fib(2)는 기저 조건이라 덧셈 없이 1입니다."
      }
    ]
  },
  {
    "id": "dynamic-2",
    "prompt": "한 번에 1칸 또는 2칸씩 오를 때, 계단 5칸을 오르는 방법은 몇 가지일까요?",
    "novel": false,
    "options": [
      {
        "text": "8가지",
        "why": "ways(4) + ways(3) = 5 + 3 = 8입니다.",
        "correct": true
      },
      {
        "text": "6가지",
        "why": "한 칸 늘 때마다 하나씩 는다고 본 답인데, 바로 앞 두 칸의 답을 더해야 합니다."
      },
      {
        "text": "10가지",
        "why": "ways(4)를 두 배 한 답인데, 마지막 걸음이 2칸인 경우는 4칸이 아니라 3칸에서 출발합니다."
      }
    ]
  },
  {
    "id": "dynamic-3",
    "prompt": "한 번에 1칸, 2칸, 3칸까지 오를 수 있습니다. ways(1) = 1, ways(2) = 2, ways(3) = 4일 때 ways(4)는?",
    "novel": true,
    "options": [
      {
        "text": "7",
        "why": "마지막 걸음이 1칸, 2칸, 3칸인 세 경우라 ways(3) + ways(2) + ways(1) = 4 + 2 + 1 = 7입니다.",
        "correct": true
      },
      {
        "text": "6",
        "why": "레슨에서 본 대로 앞 두 칸만 더한 답인데, 마지막 걸음의 종류가 셋이 되면 세 칸을 더해야 합니다."
      },
      {
        "text": "5",
        "why": "1칸·2칸 계단의 ways(4)를 그대로 가져온 답인데, 오를 수 있는 걸음이 늘었으니 방법도 늡니다."
      }
    ]
  },
  {
    "id": "dynamic-4",
    "prompt": "재귀로 5! = 5 × 4!을 한 번 계산합니다. 메모 표를 붙이면 이 계산이 얼마나 줄어들까요?",
    "novel": true,
    "options": [
      {
        "text": "거의 줄지 않는다",
        "why": "5!, 4!, 3!, 2!, 1!이 한 번씩만 나와 표에서 다시 읽을 일이 없습니다.",
        "correct": true
      },
      {
        "text": "절반쯤 준다",
        "why": "메모 표를 쓰면 언제나 빨라진다고 본 답인데, 표가 줄여 주는 것은 다시 나오는 문제뿐입니다."
      },
      {
        "text": "피보나치처럼 2억 번이 77번으로 준다",
        "why": "재귀면 모두 같은 계산을 되풀이한다고 본 답인데, 팩토리얼은 호출이 한 줄로 이어져 겹치는 문제가 없습니다."
      }
    ]
  }
];
lessonItemsText["algorithms/dynamic"] = {
  "메모 표를 쓰는 fib로 fib(6)을 구합니다. 실제로 하는 덧셈은 몇 번일까요? (fib(1) = fib(2) = 1)": "How many actual additions does fib(6) make with a memo table when fib(1) = fib(2) = 1?",
  "4번": "Four",
  "fib(3), fib(4), fib(5), fib(6)을 한 번씩 더해 구하고, 다시 나오는 것은 표에서 읽습니다.": "Each of fib(3), fib(4), fib(5) and fib(6) is calculated by adding once. A repeated subproblem is read from the table.",
  "7번": "Seven",
  "메모 표 없이 호출 나무에서 더하는 마디를 센 답인데, 표를 쓰면 같은 fib(3), fib(4)를 다시 더하지 않습니다.": "That counts the calls that would add without a table. With a table, fib(3) and fib(4) do not add again.",
  "6번": "Six",
  "fib(1)부터 fib(6)까지 모두 덧셈으로 구한다고 본 답인데, fib(1)과 fib(2)는 기저 조건이라 덧셈 없이 1입니다.": "The two base cases return 1 without adding.",
  "한 번에 1칸 또는 2칸씩 오를 때, 계단 5칸을 오르는 방법은 몇 가지일까요?": "How many ways are there to climb five stairs using steps of one or two stairs?",
  "8가지": "Eight",
  "ways(4) + ways(3) = 5 + 3 = 8입니다.": "ways(4) + ways(3) = 5 + 3 = 8.",
  "6가지": "Six",
  "한 칸 늘 때마다 하나씩 는다고 본 답인데, 바로 앞 두 칸의 답을 더해야 합니다.": "Add the counts for the two preceding cases rather than adding one.",
  "10가지": "Ten",
  "ways(4)를 두 배 한 답인데, 마지막 걸음이 2칸인 경우는 4칸이 아니라 3칸에서 출발합니다.": "A double last step starts from stair three, so it contributes ways(3), not ways(4).",
  "한 번에 1칸, 2칸, 3칸까지 오를 수 있습니다. ways(1) = 1, ways(2) = 2, ways(3) = 4일 때 ways(4)는?": "You may climb one, two or three stairs per step. If ways(1) = 1, ways(2) = 2 and ways(3) = 4, what is ways(4)?",
  "7": "Seven",
  "마지막 걸음이 1칸, 2칸, 3칸인 세 경우라 ways(3) + ways(2) + ways(1) = 4 + 2 + 1 = 7입니다.": "The three possible last steps give ways(3) + ways(2) + ways(1) = 4 + 2 + 1 = 7.",
  "6": "Six",
  "레슨에서 본 대로 앞 두 칸만 더한 답인데, 마지막 걸음의 종류가 셋이 되면 세 칸을 더해야 합니다.": "A third possible last step adds a third preceding case to the sum.",
  "5": "Five",
  "1칸·2칸 계단의 ways(4)를 그대로 가져온 답인데, 오를 수 있는 걸음이 늘었으니 방법도 늡니다.": "Five counts only single and double steps. Allowing a triple step gives more ways.",
  "재귀로 5! = 5 × 4!을 한 번 계산합니다. 메모 표를 붙이면 이 계산이 얼마나 줄어들까요?": "You calculate 5! = 5 × 4! recursively once. How much calculation does a memo table save?",
  "거의 줄지 않는다": "Almost none",
  "5!, 4!, 3!, 2!, 1!이 한 번씩만 나와 표에서 다시 읽을 일이 없습니다.": "5!, 4!, 3!, 2! and 1! occur only once, so the table is never read again.",
  "절반쯤 준다": "About half",
  "메모 표를 쓰면 언제나 빨라진다고 본 답인데, 표가 줄여 주는 것은 다시 나오는 문제뿐입니다.": "Memoization saves work only on subproblems that come back.",
  "피보나치처럼 2억 번이 77번으로 준다": "It drops from 200 million calls to 77 like Fibonacci.",
  "재귀면 모두 같은 계산을 되풀이한다고 본 답인데, 팩토리얼은 호출이 한 줄로 이어져 겹치는 문제가 없습니다.": "Factorial follows one chain without overlapping subproblems."
};
