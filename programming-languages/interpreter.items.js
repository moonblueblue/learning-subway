lessonItems["programming-languages/interpreter"] = [
  {
    "id": "interpreter-1",
    "prompt": "count = 2 + 3 * 4 를 렉서가 자르면 토큰은 몇 개일까요?",
    "novel": true,
    "options": [
      {
        "text": "7개",
        "why": "이름 count, 기호 =, 숫자 2, 기호 +, 숫자 3, 기호 *, 숫자 4입니다.",
        "correct": true
      },
      {
        "text": "4개",
        "why": "이름과 숫자만 토큰이라고 본 답인데, =, +, * 같은 기호도 토큰입니다."
      },
      {
        "text": "17개",
        "why": "글자를 하나씩 센 답인데, 이어진 글자는 한 토큰이 되고 띄어쓰기는 버립니다."
      }
    ]
  },
  {
    "id": "interpreter-2",
    "prompt": "x = (2 + 3) * 4 를 실행기가 계산할 때 가장 먼저 값을 내는 노드와, 마지막에 x에 적히는 값은 무엇일까요?",
    "novel": true,
    "options": [
      {
        "text": "더하기 2 + 3 = 5, x = 20",
        "why": "괄호 안 더하기가 나무의 가장 아래 연산이라 먼저 5를 내고, 그 위 곱하기가 5 × 4 = 20을 냅니다.",
        "correct": true
      },
      {
        "text": "곱하기 3 * 4 = 12, x = 14",
        "why": "곱하기가 늘 먼저라고 본 답인데, 괄호가 더하기를 곱하기 아래로 내려 순서가 바뀝니다."
      },
      {
        "text": "대입이 먼저, x = (2 + 3) * 4 그대로",
        "why": "나무의 위에 있는 노드가 먼저라고 본 답인데, 대입은 아래 가지의 값이 모두 나와야 쓸 수 있습니다."
      }
    ]
  },
  {
    "id": "interpreter-3",
    "prompt": "\"할인일이면 total = prize * 3\" 이라는 줄에 price를 prize로 잘못 썼습니다. 할인일이 아닌 날에 프로그램을 열 번 실행했는데 오류가 한 번도 나지 않았습니다. 왜 그랬고, 언제 오류가 날까요?",
    "novel": true,
    "options": [
      {
        "text": "그 줄이 한 번도 실행되지 않았기 때문이고, 할인일에 실행기가 그 줄을 계산하며 prize를 찾을 때 이름 오류가 난다",
        "why": "이름 오류는 실행기가 그 줄에 닿아야 드러납니다.",
        "correct": true
      },
      {
        "text": "처음 실행할 때 파서가 이미 잡았어야 하니 오타가 아니다",
        "why": "오타를 문법 오류로 본 답인데, prize * 3은 규칙에 맞는 줄이라 파서를 통과합니다."
      },
      {
        "text": "열 번 모두 문제없었으니 이 줄은 앞으로도 괜찮다",
        "why": "실행해 본 횟수만 본 답인데, 실행되지 않은 줄의 오류는 아직 드러나지 않은 것입니다."
      }
    ]
  },
  {
    "id": "interpreter-4",
    "prompt": "인터프리터에 변수 표가 없다면 무엇을 할 수 없을까요?",
    "novel": false,
    "options": [
      {
        "text": "앞 줄에서 만든 값을 다음 줄에서 쓰기",
        "why": "total = 4100을 적어 두어야 다음 줄이 total을 찾을 수 있습니다.",
        "correct": true
      },
      {
        "text": "숫자 더하기",
        "why": "계산 자체에 표가 필요하다고 본 답인데, 3600 + 500은 나무의 두 가지 값만으로 계산합니다."
      },
      {
        "text": "토큰 자르기",
        "why": "렉서도 표를 본다고 본 답인데, 렉서는 글자의 종류만 보고 이름의 값은 보지 않습니다."
      }
    ]
  }
];
lessonItemsText["programming-languages/interpreter"] = {
  "count = 2 + 3 * 4 를 렉서가 자르면 토큰은 몇 개일까요?": "How many tokens does the lexer find in count = 2 + 3 * 4?",
  "7개": "7",
  "이름 count, 기호 =, 숫자 2, 기호 +, 숫자 3, 기호 *, 숫자 4입니다.": "There is the name count, symbols =, + and *, and the numbers 2, 3 and 4.",
  "4개": "4",
  "이름과 숫자만 토큰이라고 본 답인데, =, +, * 같은 기호도 토큰입니다.": "Names and numbers matter, but =, + and * are tokens too.",
  "17개": "17",
  "글자를 하나씩 센 답인데, 이어진 글자는 한 토큰이 되고 띄어쓰기는 버립니다.": "Characters are grouped into tokens, and spaces are discarded.",
  "x = (2 + 3) * 4 를 실행기가 계산할 때 가장 먼저 값을 내는 노드와, 마지막에 x에 적히는 값은 무엇일까요?": "When evaluating x = (2 + 3) * 4, what produces the first value, and what ends up in x?",
  "더하기 2 + 3 = 5, x = 20": "Addition: 2 + 3 = 5, then x = 20",
  "괄호 안 더하기가 나무의 가장 아래 연산이라 먼저 5를 내고, 그 위 곱하기가 5 × 4 = 20을 냅니다.": "Addition in the parentheses is the deepest operation. It returns 5, and multiplication gives 5 × 4 = 20.",
  "곱하기 3 * 4 = 12, x = 14": "Multiplication: 3 * 4 = 12, then x = 14",
  "곱하기가 늘 먼저라고 본 답인데, 괄호가 더하기를 곱하기 아래로 내려 순서가 바뀝니다.": "Parentheses put addition below multiplication and change the order.",
  "대입이 먼저, x = (2 + 3) * 4 그대로": "Assignment first: x = (2 + 3) * 4 stays as written",
  "나무의 위에 있는 노드가 먼저라고 본 답인데, 대입은 아래 가지의 값이 모두 나와야 쓸 수 있습니다.": "Assignment waits for the value from the branch below it.",
  "\"할인일이면 total = prize * 3\" 이라는 줄에 price를 prize로 잘못 썼습니다. 할인일이 아닌 날에 프로그램을 열 번 실행했는데 오류가 한 번도 나지 않았습니다. 왜 그랬고, 언제 오류가 날까요?": "A line says “on a discount day, total = prize * 3” with price misspelled as prize. Ten runs on non-discount days gave no error. Why, and when will an error appear?",
  "그 줄이 한 번도 실행되지 않았기 때문이고, 할인일에 실행기가 그 줄을 계산하며 prize를 찾을 때 이름 오류가 난다": "The line never ran. On a discount day the evaluator will look up prize and raise a name error.",
  "이름 오류는 실행기가 그 줄에 닿아야 드러납니다.": "A name error only appears if execution reaches the line.",
  "처음 실행할 때 파서가 이미 잡았어야 하니 오타가 아니다": "The parser would have already caught it, so it is not a typo.",
  "오타를 문법 오류로 본 답인데, prize * 3은 규칙에 맞는 줄이라 파서를 통과합니다.": "The line prize * 3 follows the grammar, so it passes parsing.",
  "열 번 모두 문제없었으니 이 줄은 앞으로도 괜찮다": "Ten runs went well, so it will always work.",
  "실행해 본 횟수만 본 답인데, 실행되지 않은 줄의 오류는 아직 드러나지 않은 것입니다.": "An error in an unexecuted line has not had a chance to appear.",
  "인터프리터에 변수 표가 없다면 무엇을 할 수 없을까요?": "What could an interpreter not do without a variable table?",
  "앞 줄에서 만든 값을 다음 줄에서 쓰기": "Use a value saved by the previous line.",
  "total = 4100을 적어 두어야 다음 줄이 total을 찾을 수 있습니다.": "It needs to record total = 4100 so the next line can find total.",
  "숫자 더하기": "Add numbers.",
  "계산 자체에 표가 필요하다고 본 답인데, 3600 + 500은 나무의 두 가지 값만으로 계산합니다.": "The addition 3600 + 500 uses the two values already in the tree.",
  "토큰 자르기": "Split text into tokens.",
  "렉서도 표를 본다고 본 답인데, 렉서는 글자의 종류만 보고 이름의 값은 보지 않습니다.": "The lexer groups characters. It does not look up name values."
};
