lessonItems["graphics/graphics"] = [
  {
    "id": "graphics-1",
    "prompt": "(0, 0)에서 (3, 1)까지 선을 칸으로 그립니다. x마다 선의 높이에 가장 가까운 칸을 고르면 어느 칸들이 칠해질까요?",
    "novel": true,
    "options": [
      {
        "text": "(0, 0), (1, 0), (2, 1), (3, 1)",
        "why": "x=1의 높이 0.33은 0에, x=2의 높이 0.67은 1에 가까워 두 칸씩 계단이 됩니다.",
        "correct": true
      },
      {
        "text": "(0, 0), (1, 0), (2, 0), (3, 1)",
        "why": "높이의 소수점을 버린다고 본 답인데, 0.67은 0보다 1에 가까우니 1을 골라야 합니다."
      },
      {
        "text": "(0, 0), (3, 1)",
        "why": "선은 끝점 두 개로 정해지니 끝점만 칠한다고 본 답인데, 그러면 화면에 선이 아니라 점 두 개가 보입니다."
      }
    ]
  },
  {
    "id": "graphics-2",
    "prompt": "깊이 버퍼의 한 칸에 깊이 4가 적혀 있고, 새로 그리는 삼각형의 그 칸 깊이는 7입니다. 이 칸의 색은 어떻게 될까요?",
    "novel": true,
    "options": [
      {
        "text": "바뀌지 않는다",
        "why": "7이 4보다 멀어 깊이 비교에서 지므로 이미 칠한 색이 남습니다.",
        "correct": true
      },
      {
        "text": "새 삼각형 색으로 바뀐다",
        "why": "나중에 그린 것이 덮는다고 본 답인데, 칠하기 전에 깊이를 먼저 비교합니다."
      },
      {
        "text": "새 색으로 바뀌고 깊이 7이 적힌다",
        "why": "깊이 수가 클수록 앞이라고 본 답인데, 이 레슨에서 깊이는 작을수록 가깝습니다."
      }
    ]
  },
  {
    "id": "graphics-3",
    "prompt": "가로 1920칸, 세로 1080칸 화면에서 칸마다 빨강·초록·파랑을 1바이트씩 쓰면 프레임 버퍼 하나는 얼마쯤일까요?",
    "novel": true,
    "options": [
      {
        "text": "약 600만 바이트",
        "why": "1920 × 1080 × 3 = 6,220,800바이트입니다.",
        "correct": true
      },
      {
        "text": "약 200만 바이트",
        "why": "칸 수 2,073,600만 센 답인데, 칸 하나에 채널 세 개, 3바이트가 듭니다."
      },
      {
        "text": "약 6천 바이트",
        "why": "칸 수를 수천 개로 어림한 답인데, 이 화면의 칸은 200만 개가 넘습니다."
      }
    ]
  },
  {
    "id": "graphics-4",
    "prompt": "같은 크기의 화면에서 칸을 가로세로 두 배로 촘촘하게 하고 같은 비스듬한 선을 그립니다. 어떻게 보일까요?",
    "novel": true,
    "options": [
      {
        "text": "칸이 약 두 배(8칸 → 약 15칸) 쓰이고 계단 한 칸이 작아져 더 매끈해 보인다",
        "why": "칸이 작을수록 계단 하나의 크기도 작아집니다.",
        "correct": true
      },
      {
        "text": "계단이 완전히 사라져 곧은 선이 된다",
        "why": "촘촘하면 칸이 없어진다고 본 답인데, 아무리 작아도 칸은 네모라 계단이 남습니다."
      },
      {
        "text": "끝점이 같으니 칸 8개로 똑같이 그려진다",
        "why": "칸 수는 선이 걸친 열(x)의 수로 정해지는데, 촘촘하면 같은 길이에 열이 약 두 배입니다."
      }
    ]
  }
];
lessonItemsText["graphics/graphics"] = {
  "(0, 0)에서 (3, 1)까지 선을 칸으로 그립니다. x마다 선의 높이에 가장 가까운 칸을 고르면 어느 칸들이 칠해질까요?": "Draw a line from (0, 0) to (3, 1), choosing the nearest cell for each x. Which cells are painted?",
  "(0, 0), (1, 0), (2, 1), (3, 1)": "(0, 0), (1, 0), (2, 1), (3, 1)",
  "x=1의 높이 0.33은 0에, x=2의 높이 0.67은 1에 가까워 두 칸씩 계단이 됩니다.": "At x = 1 the height 0.33 is closer to 0. At x = 2 the height 0.67 is closer to 1.",
  "(0, 0), (1, 0), (2, 0), (3, 1)": "(0, 0), (1, 0), (2, 0), (3, 1)",
  "높이의 소수점을 버린다고 본 답인데, 0.67은 0보다 1에 가까우니 1을 골라야 합니다.": "0.67 is closer to 1, so rounding gives 1 at x = 2.",
  "(0, 0), (3, 1)": "(0, 0), (3, 1)",
  "선은 끝점 두 개로 정해지니 끝점만 칠한다고 본 답인데, 그러면 화면에 선이 아니라 점 두 개가 보입니다.": "These are just the endpoints. You would see two points rather than a line.",
  "깊이 버퍼의 한 칸에 깊이 4가 적혀 있고, 새로 그리는 삼각형의 그 칸 깊이는 7입니다. 이 칸의 색은 어떻게 될까요?": "A cell’s depth buffer stores 4. A new triangle has depth 7 there. What happens to the colour?",
  "바뀌지 않는다": "It stays the same.",
  "7이 4보다 멀어 깊이 비교에서 지므로 이미 칠한 색이 남습니다.": "Depth 7 is farther than 4 and does not pass the comparison.",
  "새 삼각형 색으로 바뀐다": "It changes to the new triangle’s colour.",
  "나중에 그린 것이 덮는다고 본 답인데, 칠하기 전에 깊이를 먼저 비교합니다.": "The depth test runs before painting.",
  "새 색으로 바뀌고 깊이 7이 적힌다": "It changes, and the depth becomes 7.",
  "깊이 수가 클수록 앞이라고 본 답인데, 이 레슨에서 깊이는 작을수록 가깝습니다.": "Smaller depth numbers are closer in this lesson.",
  "가로 1920칸, 세로 1080칸 화면에서 칸마다 빨강·초록·파랑을 1바이트씩 쓰면 프레임 버퍼 하나는 얼마쯤일까요?": "A screen is 1920 cells wide and 1080 high. Each cell uses a byte for each of red, green and blue. About how big is one frame buffer?",
  "약 600만 바이트": "About six million bytes",
  "1920 × 1080 × 3 = 6,220,800바이트입니다.": "1920 × 1080 × 3 = 6,220,800 bytes.",
  "약 200만 바이트": "About two million bytes",
  "칸 수 2,073,600만 센 답인데, 칸 하나에 채널 세 개, 3바이트가 듭니다.": "There are 2,073,600 cells, but each contains 3 bytes.",
  "약 6천 바이트": "About six thousand bytes",
  "칸 수를 수천 개로 어림한 답인데, 이 화면의 칸은 200만 개가 넘습니다.": "The screen has more than two million cells.",
  "같은 크기의 화면에서 칸을 가로세로 두 배로 촘촘하게 하고 같은 비스듬한 선을 그립니다. 어떻게 보일까요?": "On the same physical screen, double the density of cells in both directions and draw the same slanted line. How will it look?",
  "칸이 약 두 배(8칸 → 약 15칸) 쓰이고 계단 한 칸이 작아져 더 매끈해 보인다": "It uses about twice as many cells, from 8 to about 15, and smaller steps look smoother.",
  "칸이 작을수록 계단 하나의 크기도 작아집니다.": "Smaller cells make each step smaller.",
  "계단이 완전히 사라져 곧은 선이 된다": "The steps completely disappear.",
  "촘촘하면 칸이 없어진다고 본 답인데, 아무리 작아도 칸은 네모라 계단이 남습니다.": "The cells are still squares, so the steps remain.",
  "끝점이 같으니 칸 8개로 똑같이 그려진다": "It uses the same eight cells because the endpoints have not moved.",
  "칸 수는 선이 걸친 열(x)의 수로 정해지는데, 촘촘하면 같은 길이에 열이 약 두 배입니다.": "The line spans roughly twice as many columns at the new density."
};
