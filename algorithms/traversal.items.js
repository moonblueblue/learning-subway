lessonItems["algorithms/traversal"] = [
  {
    "id": "traversal-1",
    "prompt": "너비 우선에서 C(3번)가 D(4번)보다 먼저 방문되는 까닭은?",
    "novel": false,
    "options": [
      {
        "text": "C는 A의 이웃이라 B를 꺼내기 전에 이미 큐에 있었다",
        "why": "큐는 먼저 들어간 점부터 꺼내므로, 한 칸 겹의 C가 두 칸 겹의 D보다 먼저입니다.",
        "correct": true
      },
      {
        "text": "알파벳에서 C가 D보다 빠르다",
        "why": "이름순 규칙만 본 답인데, 이름순은 한 점의 이웃끼리 순서를 정할 때만 씁니다. 깊이 우선에서는 D가 C보다 먼저입니다."
      },
      {
        "text": "C로 가는 선이 더 짧다",
        "why": "선마다 거리가 있다고 본 답인데, 이 그래프의 선에는 길이가 없고 지나는 선의 수만 셉니다."
      }
    ]
  },
  {
    "id": "traversal-2",
    "prompt": "점 P의 이웃이 Q와 R, Q의 이웃이 S, R의 이웃이 T인 그래프입니다(선은 P–Q, P–R, Q–S, R–T). P에서 깊이 우선(이름이 빠른 이웃부터)으로 탐색하면 방문 순서는?",
    "novel": true,
    "options": [
      {
        "text": "P, Q, S, R, T",
        "why": "Q로 들어가 갈 수 있는 S까지 간 뒤 막혀서 P로 되돌아와 R, T로 갑니다.",
        "correct": true
      },
      {
        "text": "P, Q, R, S, T",
        "why": "가까운 겹부터 보는 너비 우선의 순서입니다."
      },
      {
        "text": "P, R, T, Q, S",
        "why": "스택이니 이름이 늦은 이웃부터 간다고 본 답인데, 이 레슨은 이름이 빠른 이웃부터 들어가도록 정했습니다."
      }
    ]
  },
  {
    "id": "traversal-3",
    "prompt": "SNS에서 나와 친구인 사람, 그다음 친구의 친구까지만 추천하려고 합니다. 어울리는 탐색은?",
    "novel": true,
    "options": [
      {
        "text": "너비 우선",
        "why": "나에게서 선 1개, 2개 떨어진 사람을 겹 순서대로 볼 수 있어 2겹에서 멈추면 됩니다.",
        "correct": true
      },
      {
        "text": "깊이 우선",
        "why": "모든 사람을 빠짐없이 보니 어느 쪽이든 같다고 본 답인데, 깊이 우선은 한 친구의 친구의 친구…로 먼저 멀리 들어갑니다."
      },
      {
        "text": "둘 다 같다",
        "why": "결국 모든 점을 방문한다는 점만 본 답인데, 몇 겹에서 멈출지 정하려면 가까운 겹부터 보는 순서가 필요합니다."
      }
    ]
  },
  {
    "id": "traversal-4",
    "prompt": "미로에서 출구로 가는 길이 하나라도 있는지만 알고 싶고, 지나온 길만 기억해 두고 싶습니다. 어울리는 탐색은?",
    "novel": true,
    "options": [
      {
        "text": "깊이 우선",
        "why": "한 길을 따라가며 지나온 길만 스택에 쌓고, 막히면 되돌아오면 됩니다.",
        "correct": true
      },
      {
        "text": "너비 우선",
        "why": "가장 짧은 길을 찾는다는 장점만 본 답인데, 이번 질문은 짧은 길이 아니라 길이 있는지이고, 너비 우선은 한 겹의 갈림을 모두 큐에 들고 있어야 합니다."
      },
      {
        "text": "어느 쪽도 쓸 수 없다",
        "why": "미로는 그래프가 아니라고 본 답인데, 갈림목을 점, 통로를 선으로 그리면 미로도 그래프입니다."
      }
    ]
  }
];
lessonItemsText["algorithms/traversal"] = {
  "너비 우선에서 C(3번)가 D(4번)보다 먼저 방문되는 까닭은?": "In breadth-first search, why is C visited third before D fourth?",
  "C는 A의 이웃이라 B를 꺼내기 전에 이미 큐에 있었다": "C neighbours A and was already in the queue when B came out.",
  "큐는 먼저 들어간 점부터 꺼내므로, 한 칸 겹의 C가 두 칸 겹의 D보다 먼저입니다.": "The queue removes earlier entries first. C is one layer away and D is two.",
  "알파벳에서 C가 D보다 빠르다": "C precedes D alphabetically.",
  "이름순 규칙만 본 답인데, 이름순은 한 점의 이웃끼리 순서를 정할 때만 씁니다. 깊이 우선에서는 D가 C보다 먼저입니다.": "Alphabetical order applies only to neighbours of a single vertex. Depth-first search visits D before C.",
  "C로 가는 선이 더 짧다": "The edge to C is shorter.",
  "선마다 거리가 있다고 본 답인데, 이 그래프의 선에는 길이가 없고 지나는 선의 수만 셉니다.": "There is no distance assigned to these edges. Count how many edges the path uses.",
  "점 P의 이웃이 Q와 R, Q의 이웃이 S, R의 이웃이 T인 그래프입니다(선은 P–Q, P–R, Q–S, R–T). P에서 깊이 우선(이름이 빠른 이웃부터)으로 탐색하면 방문 순서는?": "The edges are P–Q, P–R, Q–S and R–T. What is the depth-first visit order from P when earlier names come first?",
  "P, Q, S, R, T": "P, Q, S, R, T",
  "Q로 들어가 갈 수 있는 S까지 간 뒤 막혀서 P로 되돌아와 R, T로 갑니다.": "Follow Q down to S, then backtrack to P and take R to T.",
  "P, Q, R, S, T": "P, Q, R, S, T",
  "가까운 겹부터 보는 너비 우선의 순서입니다.": "This is the order of breadth-first search by layers.",
  "P, R, T, Q, S": "P, R, T, Q, S",
  "스택이니 이름이 늦은 이웃부터 간다고 본 답인데, 이 레슨은 이름이 빠른 이웃부터 들어가도록 정했습니다.": "Depth-first here takes the earliest unvisited name, which is Q before R.",
  "SNS에서 나와 친구인 사람, 그다음 친구의 친구까지만 추천하려고 합니다. 어울리는 탐색은?": "A social network should suggest only friends and friends of friends. Which search fits?",
  "너비 우선": "Breadth-first",
  "나에게서 선 1개, 2개 떨어진 사람을 겹 순서대로 볼 수 있어 2겹에서 멈추면 됩니다.": "It visits those one and two edges away by layer and can stop after layer two.",
  "깊이 우선": "Depth-first",
  "모든 사람을 빠짐없이 보니 어느 쪽이든 같다고 본 답인데, 깊이 우선은 한 친구의 친구의 친구…로 먼저 멀리 들어갑니다.": "It can move far beyond two edges along one branch before a closer branch is seen.",
  "둘 다 같다": "Either one works equally well.",
  "결국 모든 점을 방문한다는 점만 본 답인데, 몇 겹에서 멈출지 정하려면 가까운 겹부터 보는 순서가 필요합니다.": "Stopping at a set number of layers requires visiting nearer layers first.",
  "미로에서 출구로 가는 길이 하나라도 있는지만 알고 싶고, 지나온 길만 기억해 두고 싶습니다. 어울리는 탐색은?": "You only need to know if a maze has any route to its exit, and want to keep the path taken. Which search fits?",
  "한 길을 따라가며 지나온 길만 스택에 쌓고, 막히면 되돌아오면 됩니다.": "Follow one path, recording it on the stack and backtracking at dead ends.",
  "가장 짧은 길을 찾는다는 장점만 본 답인데, 이번 질문은 짧은 길이 아니라 길이 있는지이고, 너비 우선은 한 겹의 갈림을 모두 큐에 들고 있어야 합니다.": "Breadth-first can find the shortest route by edges and holds the alternatives of a layer in a queue.",
  "어느 쪽도 쓸 수 없다": "Neither",
  "미로는 그래프가 아니라고 본 답인데, 갈림목을 점, 통로를 선으로 그리면 미로도 그래프입니다.": "Intersections are vertices and corridors are edges, so a maze can be represented by a graph."
};
