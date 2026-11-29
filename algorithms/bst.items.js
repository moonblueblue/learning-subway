lessonItems["algorithms/bst"] = [
  {
    "id": "bst-1",
    "prompt": "값 15개가 네 층에 퍼진 트리(뿌리 50)에서 트리에 없는 99를 찾습니다. 몇 번 비교하고 어떻게 끝날까요?",
    "novel": true,
    "options": [
      {
        "text": "50, 70, 80, 90과 4번 비교하고, 90의 오른쪽이 비어 있어 없다고 안다",
        "why": "99는 매번 더 커서 오른쪽으로만 가고, 갈 자리가 비면 거기서 끝납니다.",
        "correct": true
      },
      {
        "text": "15번 비교해야 없다고 안다",
        "why": "없는 값은 다 봐야 안다고 본 것인데, 99가 있을 수 있는 자리는 길 하나뿐입니다."
      },
      {
        "text": "뿌리와 1번 비교하고 끝난다",
        "why": "50보다 크니 바로 없다고 본 것인데, 오른쪽 가지에 50보다 큰 값들이 있어 끝까지 내려가 봐야 합니다."
      }
    ]
  },
  {
    "id": "bst-2",
    "prompt": "값 100만 개가 고르게 퍼진 이진 탐색 트리에서 값 하나를 찾으면 대략 몇 번 비교할까요?",
    "novel": true,
    "options": [
      {
        "text": "약 20번",
        "why": "층마다 노드가 두 배씩 늘어 20층이면 100만 개를 넘게 담고, 층마다 한 번씩 비교합니다.",
        "correct": true
      },
      {
        "text": "약 50만 번",
        "why": "절반쯤 보면 찾는다고 본 것인데, 비교할 때마다 남은 값의 절반을 통째로 버립니다."
      },
      {
        "text": "약 100만 번",
        "why": "트리도 노드를 따라 걷는 구조라 연결 리스트처럼 모두 지난다고 본 것인데, 고르게 퍼진 트리는 갈림길마다 한쪽만 갑니다."
      }
    ]
  },
  {
    "id": "bst-3",
    "prompt": "빈 트리에 40, 20, 60, 30을 차례로 넣고 작은 값부터(왼쪽–자신–오른쪽) 읽으면 어떤 순서로 나올까요?",
    "novel": true,
    "options": [
      {
        "text": "20, 30, 40, 60",
        "why": "30은 20의 오른쪽 자식이라 20 다음에 읽히고, 40은 왼쪽 가지(20, 30)를 다 읽은 뒤에 나옵니다.",
        "correct": true
      },
      {
        "text": "40, 20, 60, 30",
        "why": "넣은 순서대로 나온다고 본 것인데, 읽는 순서는 넣은 순서가 아니라 트리의 왼쪽·오른쪽이 정합니다."
      },
      {
        "text": "40, 20, 30, 60",
        "why": "뿌리부터 읽고 왼쪽, 오른쪽으로 간다고 본 것인데, 중위 순회는 자신을 왼쪽 가지 다음에 읽습니다."
      }
    ]
  },
  {
    "id": "bst-4",
    "prompt": "출석 번호 1번부터 500번까지를 번호 순서대로 이진 탐색 트리에 넣었더니 찾기가 느립니다. 까닭은?",
    "novel": true,
    "options": [
      {
        "text": "트리가 한 줄로 기울어 높이가 500이 됐다",
        "why": "새 번호가 늘 가장 큰 번호의 오른쪽에 붙어, 500번을 찾으려면 500개를 모두 지납니다.",
        "correct": true
      },
      {
        "text": "값이 500개나 되면 어떤 트리든 느리다",
        "why": "값이 많으면 늘 느리다고 본 것인데, 고르게 퍼졌다면 9층이면 500개를 담아 9번 안팎이면 찾습니다."
      },
      {
        "text": "노드가 메모리 여기저기 흩어져 있어서다",
        "why": "배열과 리스트의 차이를 떠올린 것인데, 그것은 고르게 퍼진 트리도 같고 이 경우 느린 까닭은 비교 수 500입니다."
      }
    ]
  }
];
lessonItemsText["algorithms/bst"] = {
  "값 15개가 네 층에 퍼진 트리(뿌리 50)에서 트리에 없는 99를 찾습니다. 몇 번 비교하고 어떻게 끝날까요?": "How does a search for the missing value 99 end in the four-level, 15-node tree rooted at 50?",
  "50, 70, 80, 90과 4번 비교하고, 90의 오른쪽이 비어 있어 없다고 안다": "Four comparisons with 50, 70, 80 and 90, then the right of 90 is empty.",
  "99는 매번 더 커서 오른쪽으로만 가고, 갈 자리가 비면 거기서 끝납니다.": "99 is larger at every comparison, so it goes right until that spot is empty.",
  "15번 비교해야 없다고 안다": "It takes 15 comparisons to know it is missing.",
  "없는 값은 다 봐야 안다고 본 것인데, 99가 있을 수 있는 자리는 길 하나뿐입니다.": "Only one path could contain 99.",
  "뿌리와 1번 비교하고 끝난다": "It stops after one comparison at the root.",
  "50보다 크니 바로 없다고 본 것인데, 오른쪽 가지에 50보다 큰 값들이 있어 끝까지 내려가 봐야 합니다.": "There are values larger than 50 on the right, so the search must follow that direction.",
  "값 100만 개가 고르게 퍼진 이진 탐색 트리에서 값 하나를 찾으면 대략 몇 번 비교할까요?": "About how many comparisons find one value in a well-balanced binary search tree of one million values?",
  "약 20번": "About 20",
  "층마다 노드가 두 배씩 늘어 20층이면 100만 개를 넘게 담고, 층마다 한 번씩 비교합니다.": "The node count doubles each level, so 20 levels can contain more than a million. One comparison per level suffices.",
  "약 50만 번": "About 500,000",
  "절반쯤 보면 찾는다고 본 것인데, 비교할 때마다 남은 값의 절반을 통째로 버립니다.": "Each comparison rules out half of the remaining values in this balanced tree.",
  "약 100만 번": "About one million",
  "트리도 노드를 따라 걷는 구조라 연결 리스트처럼 모두 지난다고 본 것인데, 고르게 퍼진 트리는 갈림길마다 한쪽만 갑니다.": "At a split, a balanced tree follows only one child rather than walking the whole list.",
  "빈 트리에 40, 20, 60, 30을 차례로 넣고 작은 값부터(왼쪽–자신–오른쪽) 읽으면 어떤 순서로 나올까요?": "Insert 40, 20, 60, 30 into an empty tree. In what order are they read by left, self, right traversal?",
  "20, 30, 40, 60": "20, 30, 40, 60",
  "30은 20의 오른쪽 자식이라 20 다음에 읽히고, 40은 왼쪽 가지(20, 30)를 다 읽은 뒤에 나옵니다.": "30 is the right child of 20, so read it after 20. Then read 40 after its full left subtree.",
  "40, 20, 60, 30": "40, 20, 60, 30",
  "넣은 순서대로 나온다고 본 것인데, 읽는 순서는 넣은 순서가 아니라 트리의 왼쪽·오른쪽이 정합니다.": "The traversal reads left and right subtrees around the node, so insertion order is different.",
  "40, 20, 30, 60": "40, 20, 30, 60",
  "뿌리부터 읽고 왼쪽, 오른쪽으로 간다고 본 것인데, 중위 순회는 자신을 왼쪽 가지 다음에 읽습니다.": "In-order traversal reads the node after its left subtree, not before it.",
  "출석 번호 1번부터 500번까지를 번호 순서대로 이진 탐색 트리에 넣었더니 찾기가 느립니다. 까닭은?": "Attendance numbers 1 through 500 were inserted in number order into a binary search tree. Why is lookup slow?",
  "트리가 한 줄로 기울어 높이가 500이 됐다": "The tree became a chain of height 500.",
  "새 번호가 늘 가장 큰 번호의 오른쪽에 붙어, 500번을 찾으려면 500개를 모두 지납니다.": "Each new number goes to the right of the largest. Finding 500 visits all 500.",
  "값이 500개나 되면 어떤 트리든 느리다": "Any tree with 500 values is slow.",
  "값이 많으면 늘 느리다고 본 것인데, 고르게 퍼졌다면 9층이면 500개를 담아 9번 안팎이면 찾습니다.": "A balanced tree holds 500 values in nine levels and takes at most about nine comparisons.",
  "노드가 메모리 여기저기 흩어져 있어서다": "The nodes are scattered in memory.",
  "배열과 리스트의 차이를 떠올린 것인데, 그것은 고르게 퍼진 트리도 같고 이 경우 느린 까닭은 비교 수 500입니다.": "That is also true of a balanced tree. The difference here is that the search makes 500 comparisons."
};
