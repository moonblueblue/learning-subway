lessonItems["algorithms/linked"] = [
  {
    "id": "linked-1",
    "prompt": "음악 앱에서 \"37번째 곡 재생\"을 자주 누릅니다. 곡 목록을 어느 구조로 담는 것이 걸음이 적을까요?",
    "novel": true,
    "options": [
      {
        "text": "배열",
        "why": "37번째 곡의 번지를 '시작 + 36'으로 계산해 한 걸음에 갑니다.",
        "correct": true
      },
      {
        "text": "연결 리스트",
        "why": "리스트가 넣기에 빠르니 늘 빠르다고 본 것인데, 37번째 곡에 닿으려면 앞의 노드 36개를 거쳐야 합니다."
      },
      {
        "text": "둘 다 같다",
        "why": "같은 곡을 담았으니 걸음도 같다고 본 것인데, 값이 놓인 방법이 달라 읽는 걸음이 다릅니다."
      }
    ]
  },
  {
    "id": "linked-2",
    "prompt": "실행 취소 기록처럼 새 항목을 늘 맨 앞에 넣습니다. 항목이 1,000개 쌓였을 때 새 항목 하나를 넣는 걸음이 적은 쪽은?",
    "novel": true,
    "options": [
      {
        "text": "연결 리스트",
        "why": "새 노드를 쓰고 그 다음 번지와 head만 쓰면 되어 항목이 몇 개든 3걸음입니다.",
        "correct": true
      },
      {
        "text": "배열",
        "why": "배열이 읽기에 빠르니 넣기도 빠르다고 본 것인데, 맨 앞에 넣으려면 1,000개를 모두 한 칸씩 옮겨야 합니다."
      },
      {
        "text": "항목이 많으면 둘 다 1,000걸음쯤 든다",
        "why": "값이 많으면 어느 쪽이든 다 건드린다고 본 것인데, 리스트의 맨 앞 넣기는 기존 노드를 건드리지 않습니다."
      }
    ]
  },
  {
    "id": "linked-3",
    "prompt": "연결 리스트 맨 앞에 X를 넣을 때, X의 다음 번지를 쓰기 전에 head부터 X로 바꾸면 어떻게 될까요?",
    "novel": false,
    "options": [
      {
        "text": "A~F로 가는 길을 잃는다",
        "why": "A의 번지 340은 head에만 적혀 있었는데 그것을 먼저 덮어써서 X에서 A로 이을 번지를 알 수 없습니다.",
        "correct": true
      },
      {
        "text": "아무 문제 없다",
        "why": "두 걸음의 순서는 상관없다고 본 것인데, head를 덮어쓰는 순간 340이라는 번지가 어디에도 남지 않습니다."
      },
      {
        "text": "A~F를 한 칸씩 옮겨야 한다",
        "why": "배열처럼 자리가 밀린다고 본 것인데, 노드는 옮겨지지 않고 연결만 끊깁니다."
      }
    ]
  },
  {
    "id": "linked-4",
    "prompt": "A~F가 100~105번지에 있는 배열의 맨 끝(106번지)에 G를 넣으면 몇 걸음일까요?",
    "novel": false,
    "options": [
      {
        "text": "1걸음",
        "why": "뒤에 밀어낼 값이 없어 빈 106번지에 G를 쓰기만 합니다.",
        "correct": true
      },
      {
        "text": "7걸음",
        "why": "맨 앞에 넣을 때와 같다고 본 것인데, 옮길 값은 넣는 자리 뒤에 있는 값뿐이고 맨 끝 뒤에는 없습니다."
      },
      {
        "text": "6걸음",
        "why": "넣을 자리를 찾으려면 A~F를 한 번씩 봐야 한다고 본 것인데, 배열은 106번지를 계산해 바로 갑니다."
      }
    ]
  }
];
lessonItemsText["algorithms/linked"] = {
  "음악 앱에서 \"37번째 곡 재생\"을 자주 누릅니다. 곡 목록을 어느 구조로 담는 것이 걸음이 적을까요?": "A music app often jumps to the 37th track. Which structure takes fewer steps to read it?",
  "배열": "An array",
  "37번째 곡의 번지를 '시작 + 36'으로 계산해 한 걸음에 갑니다.": "Calculate start address + 36 to reach the track in one step.",
  "연결 리스트": "A linked list",
  "리스트가 넣기에 빠르니 늘 빠르다고 본 것인데, 37번째 곡에 닿으려면 앞의 노드 36개를 거쳐야 합니다.": "Reading the 37th track requires visiting the previous 36 nodes.",
  "둘 다 같다": "Both take the same number.",
  "같은 곡을 담았으니 걸음도 같다고 본 것인데, 값이 놓인 방법이 달라 읽는 걸음이 다릅니다.": "The values are the same, but their arrangement changes how many steps a read takes.",
  "실행 취소 기록처럼 새 항목을 늘 맨 앞에 넣습니다. 항목이 1,000개 쌓였을 때 새 항목 하나를 넣는 걸음이 적은 쪽은?": "New items are always added at the front of an undo history. With 1,000 entries already stored, which structure takes fewer steps?",
  "새 노드를 쓰고 그 다음 번지와 head만 쓰면 되어 항목이 몇 개든 3걸음입니다.": "Write the new node, its next address and the head. This takes three steps at any size.",
  "배열이 읽기에 빠르니 넣기도 빠르다고 본 것인데, 맨 앞에 넣으려면 1,000개를 모두 한 칸씩 옮겨야 합니다.": "A front insertion moves all 1,000 existing values by one cell.",
  "항목이 많으면 둘 다 1,000걸음쯤 든다": "Both take about 1,000 steps.",
  "값이 많으면 어느 쪽이든 다 건드린다고 본 것인데, 리스트의 맨 앞 넣기는 기존 노드를 건드리지 않습니다.": "A linked list front insertion touches none of the existing nodes.",
  "연결 리스트 맨 앞에 X를 넣을 때, X의 다음 번지를 쓰기 전에 head부터 X로 바꾸면 어떻게 될까요?": "When inserting X at the front of a linked list, what happens if you change head to X before writing X’s next address?",
  "A~F로 가는 길을 잃는다": "The path to A–F is lost.",
  "A의 번지 340은 head에만 적혀 있었는데 그것을 먼저 덮어써서 X에서 A로 이을 번지를 알 수 없습니다.": "Only head held address 340 for A. Once overwritten, you lack the address to link X to A.",
  "아무 문제 없다": "Nothing goes wrong.",
  "두 걸음의 순서는 상관없다고 본 것인데, head를 덮어쓰는 순간 340이라는 번지가 어디에도 남지 않습니다.": "Changing head first discards the only stored copy of address 340.",
  "A~F를 한 칸씩 옮겨야 한다": "A to F must move by one cell.",
  "배열처럼 자리가 밀린다고 본 것인데, 노드는 옮겨지지 않고 연결만 끊깁니다.": "The nodes stay in place. Only the connection is lost.",
  "A~F가 100~105번지에 있는 배열의 맨 끝(106번지)에 G를 넣으면 몇 걸음일까요?": "A–F occupy array addresses 100 through 105. How many steps does adding G to the end at 106 take?",
  "1걸음": "One step",
  "뒤에 밀어낼 값이 없어 빈 106번지에 G를 쓰기만 합니다.": "Write G into the empty address 106. There are no later cells to shift.",
  "7걸음": "Seven steps",
  "맨 앞에 넣을 때와 같다고 본 것인데, 옮길 값은 넣는 자리 뒤에 있는 값뿐이고 맨 끝 뒤에는 없습니다.": "Only values after the insertion position would move. Here there are none.",
  "6걸음": "Six steps",
  "넣을 자리를 찾으려면 A~F를 한 번씩 봐야 한다고 본 것인데, 배열은 106번지를 계산해 바로 갑니다.": "An array can compute address 106 directly without visiting A–F."
};
