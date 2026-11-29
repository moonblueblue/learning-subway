lessonItems["programming-languages/compiler"] = [
  {
    "id": "compiler-1",
    "prompt": "int n = 10 * 60; 을 상수 접기까지 마치면 IR은 어떻게 될까요?",
    "novel": true,
    "options": [
      {
        "text": "n = 600",
        "why": "10과 60은 실행할 때마다 같으므로 곱셈을 컴파일할 때 미리 합니다.",
        "correct": true
      },
      {
        "text": "t1 = 10 * 60, n = t1",
        "why": "IR로 펼치기만 하고 멈춘 답인데, 상수 접기는 상수끼리의 계산을 미리 해 한 값으로 바꿉니다."
      },
      {
        "text": "n = 10 * 60 그대로, 곱셈은 실행할 때",
        "why": "계산은 늘 실행할 때 한다고 본 답인데, 실행 때마다 결과가 같은 계산은 미리 해도 됩니다."
      }
    ]
  },
  {
    "id": "compiler-2",
    "prompt": "언어 3가지를 CPU 4종에서 돌리려 합니다. 언어마다 앞단, CPU마다 뒷단을 만들고 IR에서 만나게 하면 앞단과 뒷단을 모두 몇 개 만들면 될까요?",
    "novel": true,
    "options": [
      {
        "text": "7개",
        "why": "앞단 3개와 뒷단 4개입니다. 앞단은 언어만, 뒷단은 CPU만 알면 되고 IR에서 이어집니다.",
        "correct": true
      },
      {
        "text": "12개",
        "why": "언어와 CPU의 짝마다 컴파일러를 따로 만든다고 본 답인데, IR이 그 짝을 나눠 주므로 3 + 4로 충분합니다."
      },
      {
        "text": "3개",
        "why": "언어마다 하나면 CPU는 상관없다고 본 답인데, CPU마다 기계어 표가 달라 뒷단은 CPU마다 따로 있어야 합니다."
      }
    ]
  },
  {
    "id": "compiler-3",
    "prompt": "int a = y * 2; int b = a + 1; 다음에 a를 화면에 보여 주는 줄만 있고 b는 어디서도 읽지 않습니다. 죽은 코드 제거로 지울 수 있는 줄은 무엇일까요?",
    "novel": true,
    "options": [
      {
        "text": "int b = a + 1;",
        "why": "b를 읽는 곳이 없으니 결과에 영향이 없습니다.",
        "correct": true
      },
      {
        "text": "int a = y * 2;",
        "why": "계산 줄은 무엇이든 줄일 수 있다고 본 답인데, 화면에 보여 주는 줄이 a를 읽습니다."
      },
      {
        "text": "아무 줄도 지울 수 없다",
        "why": "사람이 쓴 줄은 모두 필요하다고 본 답인데, 결과를 읽는 곳이 없는 줄은 지워도 같은 결과가 나옵니다."
      }
    ]
  },
  {
    "id": "compiler-4",
    "prompt": "같은 소스를 휴대폰 CPU용 기계어로도 만들려면 컴파일러의 어디를 바꾸면 될까요?",
    "novel": false,
    "options": [
      {
        "text": "뒷단만",
        "why": "IR까지는 어느 CPU와도 상관이 없고, 그 CPU의 명령 표로 옮기는 뒷단만 다릅니다.",
        "correct": true
      },
      {
        "text": "앞단부터 모두",
        "why": "다른 CPU면 소스 읽기부터 달라진다고 본 답인데, 토큰과 구문 트리는 언어의 규칙만 따릅니다."
      },
      {
        "text": "바꿀 것이 없다, 기계어는 어디서나 같다",
        "why": "기계어가 모든 CPU의 공통어라고 본 답인데, CPU마다 명령 표가 달라 같은 바이트가 다른 뜻이 됩니다."
      }
    ]
  }
];
lessonItemsText["programming-languages/compiler"] = {
  "int n = 10 * 60; 을 상수 접기까지 마치면 IR은 어떻게 될까요?": "After constant folding, what does int n = 10 * 60; become?",
  "n = 600": "n = 600",
  "10과 60은 실행할 때마다 같으므로 곱셈을 컴파일할 때 미리 합니다.": "10 and 60 are the same every time, so the compiler computes their product in advance.",
  "t1 = 10 * 60, n = t1": "t1 = 10 * 60, n = t1",
  "IR로 펼치기만 하고 멈춘 답인데, 상수 접기는 상수끼리의 계산을 미리 해 한 값으로 바꿉니다.": "That only expands the code into IR. Constant folding replaces the calculation by one value.",
  "n = 10 * 60 그대로, 곱셈은 실행할 때": "Keep n = 10 * 60 and multiply at runtime",
  "계산은 늘 실행할 때 한다고 본 답인데, 실행 때마다 결과가 같은 계산은 미리 해도 됩니다.": "A calculation with the same result every time can happen before runtime.",
  "언어 3가지를 CPU 4종에서 돌리려 합니다. 언어마다 앞단, CPU마다 뒷단을 만들고 IR에서 만나게 하면 앞단과 뒷단을 모두 몇 개 만들면 될까요?": "Three languages use the same IR with four CPUs. How many front and back ends does the compiler need in total?",
  "7개": "Seven",
  "앞단 3개와 뒷단 4개입니다. 앞단은 언어만, 뒷단은 CPU만 알면 되고 IR에서 이어집니다.": "There are three front ends and four back ends. Each knows only its language or CPU and they connect through IR.",
  "12개": "Twelve",
  "언어와 CPU의 짝마다 컴파일러를 따로 만든다고 본 답인데, IR이 그 짝을 나눠 주므로 3 + 4로 충분합니다.": "Sharing IR separates the front ends and back ends, so the total is 3 + 4.",
  "3개": "Three",
  "언어마다 하나면 CPU는 상관없다고 본 답인데, CPU마다 기계어 표가 달라 뒷단은 CPU마다 따로 있어야 합니다.": "Each CPU still needs a back end because its instructions differ.",
  "int a = y * 2; int b = a + 1; 다음에 a를 화면에 보여 주는 줄만 있고 b는 어디서도 읽지 않습니다. 죽은 코드 제거로 지울 수 있는 줄은 무엇일까요?": "Which line can be removed if the program displays only a from int a = y * 2; int b = a + 1;?",
  "int b = a + 1;": "int b = a + 1;",
  "b를 읽는 곳이 없으니 결과에 영향이 없습니다.": "No code reads b, so dropping this line preserves the result.",
  "int a = y * 2;": "int a = y * 2;",
  "계산 줄은 무엇이든 줄일 수 있다고 본 답인데, 화면에 보여 주는 줄이 a를 읽습니다.": "The line that displays a still reads its value.",
  "아무 줄도 지울 수 없다": "Neither line can be removed.",
  "사람이 쓴 줄은 모두 필요하다고 본 답인데, 결과를 읽는 곳이 없는 줄은 지워도 같은 결과가 나옵니다.": "A line whose result is never read can be removed when no other behavior changes.",
  "같은 소스를 휴대폰 CPU용 기계어로도 만들려면 컴파일러의 어디를 바꾸면 될까요?": "Which part of the compiler changes to produce machine code for a phone CPU from the same source?",
  "뒷단만": "Only the back end",
  "IR까지는 어느 CPU와도 상관이 없고, 그 CPU의 명령 표로 옮기는 뒷단만 다릅니다.": "The IR can stay the same. The CPU-specific part is the back end that emits its instructions.",
  "앞단부터 모두": "Everything from the front end onward",
  "다른 CPU면 소스 읽기부터 달라진다고 본 답인데, 토큰과 구문 트리는 언어의 규칙만 따릅니다.": "Tokenization and syntax trees depend on the language. A different CPU does not change them.",
  "바꿀 것이 없다, 기계어는 어디서나 같다": "Nothing changes because machine code is universal",
  "기계어가 모든 CPU의 공통어라고 본 답인데, CPU마다 명령 표가 달라 같은 바이트가 다른 뜻이 됩니다.": "CPU instruction tables differ, so the same byte can have different meanings."
};
