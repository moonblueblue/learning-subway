lessonItems["computer-architecture/alu"] = [
  {
    "id": "alu-1",
    "prompt": "1비트 ALU에서 A=1, B=0으로 두고 AND를 골랐습니다. 출력 램프는?",
    "novel": false,
    "options": [
      {
        "text": "꺼진다",
        "why": "1 AND 0은 0이고, 선택기는 AND의 결과를 내보냅니다.",
        "correct": true
      },
      {
        "text": "켜진다, 입력에 1이 하나 있어서",
        "why": "AND를 OR처럼 본 답인데, AND는 둘 다 1일 때만 1입니다."
      },
      {
        "text": "켜진다, OR와 XOR가 1이라서",
        "why": "게이트 가운데 하나라도 1이면 나간다고 본 답인데, 선택기는 고른 게이트 하나의 결과만 내보냅니다."
      }
    ]
  },
  {
    "id": "alu-2",
    "prompt": "A=1, B=1에서 연산을 AND에서 XOR로 바꾼 직후, AND 게이트의 출력은 몇일까요?",
    "novel": false,
    "options": [
      {
        "text": "1 그대로",
        "why": "세 게이트는 언제나 함께 계산하고, 연산 신호는 선택기가 고르는 선만 바꿉니다.",
        "correct": true
      },
      {
        "text": "0",
        "why": "고르지 않은 게이트는 꺼진다고 본 답인데, 흐려진 것은 선택기로 가는 선의 표시일 뿐 AND는 계속 1을 냅니다."
      },
      {
        "text": "계산하지 않아 값이 없다",
        "why": "고른 연산만 계산한다고 본 답인데, ALU는 모든 연산을 한꺼번에 해 두고 하나를 고릅니다."
      }
    ]
  },
  {
    "id": "alu-3",
    "prompt": "3비트 ALU에 A=7, B=1을 넣고 ADD를 골랐습니다. 결과 칸과 램프는?",
    "novel": true,
    "options": [
      {
        "text": "결과 000, Z 켜짐, C 켜짐",
        "why": "7 + 1 = 8은 3비트에 들어가지 않아 앞자리 올림이 넘치고 000만 남습니다.",
        "correct": true
      },
      {
        "text": "결과 1000, Z 꺼짐, C 꺼짐",
        "why": "결과 칸이 자리를 늘려 8을 담는다고 본 답인데, 결과 칸은 3비트뿐입니다."
      },
      {
        "text": "결과 000, Z 켜짐, C 꺼짐",
        "why": "결과만 보고 올림을 놓친 답인데, 3비트를 넘친 올림이 C를 켭니다."
      }
    ]
  },
  {
    "id": "alu-4",
    "prompt": "컴퓨터가 5와 2를 비교하려고 ALU에서 5 − 2를 했습니다. 램프를 보고 어떻게 판단할까요?",
    "novel": true,
    "options": [
      {
        "text": "Z 꺼짐, C 꺼짐이라 5는 2와 같지 않고 2보다 작지도 않다",
        "why": "결과 011은 0이 아니고, 5에서 2를 빼는 데 빌림이 없습니다.",
        "correct": true
      },
      {
        "text": "C 켜짐이라 5가 더 크다",
        "why": "C를 \"앞의 수가 크다\"로 본 답인데, C는 빌림이 있을 때, 곧 앞의 수가 작을 때 켜집니다."
      },
      {
        "text": "Z 켜짐이라 결과가 나왔다",
        "why": "Z를 \"결과가 있다\"로 본 답인데, Z는 결과가 0일 때만 켜집니다."
      }
    ]
  }
];
lessonItemsText["computer-architecture/alu"] = {
  "1비트 ALU에서 A=1, B=0으로 두고 AND를 골랐습니다. 출력 램프는?": "In the 1-bit ALU, A=1, B=0 and AND is chosen. What does the output lamp do?",
  "꺼진다": "It is off.",
  "1 AND 0은 0이고, 선택기는 AND의 결과를 내보냅니다.": "1 AND 0 is 0, and the selector sends out the AND result.",
  "켜진다, 입력에 1이 하나 있어서": "It is on, because one input is 1.",
  "AND를 OR처럼 본 답인데, AND는 둘 다 1일 때만 1입니다.": "This treats AND like OR, but AND is 1 only when both inputs are 1.",
  "켜진다, OR와 XOR가 1이라서": "It is on, because OR and XOR are 1.",
  "게이트 가운데 하나라도 1이면 나간다고 본 답인데, 선택기는 고른 게이트 하나의 결과만 내보냅니다.": "This assumes any gate's 1 goes out, but the selector sends out only the chosen gate's result.",
  "A=1, B=1에서 연산을 AND에서 XOR로 바꾼 직후, AND 게이트의 출력은 몇일까요?": "With A=1 and B=1, right after switching the operation from AND to XOR, what does the AND gate output?",
  "1 그대로": "Still 1",
  "세 게이트는 언제나 함께 계산하고, 연산 신호는 선택기가 고르는 선만 바꿉니다.": "All three gates always compute together; the operation signal only changes which wire the selector picks.",
  "0": "0",
  "고르지 않은 게이트는 꺼진다고 본 답인데, 흐려진 것은 선택기로 가는 선의 표시일 뿐 AND는 계속 1을 냅니다.": "This assumes an unchosen gate switches off, but only its wire into the selector is drawn faint; AND still outputs 1.",
  "계산하지 않아 값이 없다": "It has no value because it is not computed",
  "고른 연산만 계산한다고 본 답인데, ALU는 모든 연산을 한꺼번에 해 두고 하나를 고릅니다.": "This assumes only the chosen operation is computed, but the ALU computes them all at once and picks one.",
  "3비트 ALU에 A=7, B=1을 넣고 ADD를 골랐습니다. 결과 칸과 램프는?": "A 3-bit ALU gets A=7, B=1 and ADD. What do the result box and lamps show?",
  "결과 000, Z 켜짐, C 켜짐": "Result 000, Z on, C on",
  "7 + 1 = 8은 3비트에 들어가지 않아 앞자리 올림이 넘치고 000만 남습니다.": "7 + 1 = 8 does not fit in 3 bits, so the top carry overflows and only 000 remains.",
  "결과 1000, Z 꺼짐, C 꺼짐": "Result 1000, Z off, C off",
  "결과 칸이 자리를 늘려 8을 담는다고 본 답인데, 결과 칸은 3비트뿐입니다.": "This assumes the result box grows a place to hold 8, but it has only 3 bits.",
  "결과 000, Z 켜짐, C 꺼짐": "Result 000, Z on, C off",
  "결과만 보고 올림을 놓친 답인데, 3비트를 넘친 올림이 C를 켭니다.": "This looks only at the result and misses the carry; the carry out of 3 bits turns C on.",
  "컴퓨터가 5와 2를 비교하려고 ALU에서 5 − 2를 했습니다. 램프를 보고 어떻게 판단할까요?": "To compare 5 and 2, a computer does 5 − 2 in the ALU. What does it conclude from the lamps?",
  "Z 꺼짐, C 꺼짐이라 5는 2와 같지 않고 2보다 작지도 않다": "Z off and C off, so 5 is neither equal to 2 nor smaller than 2",
  "결과 011은 0이 아니고, 5에서 2를 빼는 데 빌림이 없습니다.": "The result 011 is not 0, and taking 2 from 5 needs no borrow.",
  "C 켜짐이라 5가 더 크다": "C is on, so 5 is larger",
  "C를 \"앞의 수가 크다\"로 본 답인데, C는 빌림이 있을 때, 곧 앞의 수가 작을 때 켜집니다.": "This reads C as \"the first number is larger\", but C comes on when there is a borrow, that is, when the first number is smaller.",
  "Z 켜짐이라 결과가 나왔다": "Z is on, so there is a result",
  "Z를 \"결과가 있다\"로 본 답인데, Z는 결과가 0일 때만 켜집니다.": "This reads Z as \"there is a result\", but Z comes on only when the result is 0."
};
