lessonItems["algorithms/shortest"] = [
  {
    "id": "shortest-1",
    "prompt": "다익스트라 알고리즘이 매번 다음으로 확정하는 점은?",
    "novel": false,
    "options": [
      {
        "text": "아직 확정하지 않은 점 중 후보 시간이 가장 작은 점",
        "why": "그 점보다 빨리 가는 길이 남아 있을 수 없어 안심하고 확정합니다.",
        "correct": true
      },
      {
        "text": "방금 확정한 점의 첫 이웃",
        "why": "너비 우선처럼 이웃을 차례로 따라간다고 본 답인데, 다익스트라는 그래프 전체의 후보 중 가장 작은 것을 고릅니다."
      },
      {
        "text": "선이 가장 적은 점",
        "why": "너비 우선의 기준을 가져온 답인데, 가중 그래프에서는 선의 수가 아니라 시간의 합을 봅니다."
      }
    ]
  },
  {
    "id": "shortest-2",
    "prompt": "집에서 학교로 바로 가는 길은 10분, 집에서 편의점까지 3분, 편의점에서 학교까지 4분입니다. 집에서 학교까지 최단 경로는 몇 분일까요?",
    "novel": true,
    "options": [
      {
        "text": "7분",
        "why": "편의점을 거치면 3 + 4 = 7분으로 바로 가는 10분보다 작습니다.",
        "correct": true
      },
      {
        "text": "10분",
        "why": "선이 하나뿐인 길이 가장 빠르다고 본 답인데, 선의 수가 아니라 가중치의 합을 견줘야 합니다."
      },
      {
        "text": "3분",
        "why": "첫 선의 가중치만 본 답인데, 학교까지 가려면 편의점–학교 4분도 지나야 합니다."
      }
    ]
  },
  {
    "id": "shortest-3",
    "prompt": "모든 선의 시간이 똑같이 1분인 그래프가 있습니다. 가장 빠른 길을 찾을 때 너비 우선 탐색으로도 충분한 까닭은?",
    "novel": true,
    "options": [
      {
        "text": "시간이 선의 수와 같아지기 때문이다",
        "why": "선마다 1분이면 선이 가장 적은 길이 곧 시간이 가장 짧은 길이고, 너비 우선은 선이 가장 적은 길을 찾습니다.",
        "correct": true
      },
      {
        "text": "너비 우선이 다익스트라보다 언제나 정확하기 때문이다",
        "why": "두 방법을 같은 것으로 본 답인데, 시간이 다르면 너비 우선은 이 레슨의 14분 길처럼 느린 길을 냅니다."
      },
      {
        "text": "충분하지 않다, 언제나 다익스트라가 필요하다",
        "why": "다익스트라만 최단 경로를 찾는다고 본 답인데, 모든 가중치가 같으면 너비 우선의 답과 같습니다."
      }
    ]
  },
  {
    "id": "shortest-4",
    "prompt": "지도 앱이 교통 정보를 받을 때마다 길을 다시 계산하는 까닭은?",
    "novel": false,
    "options": [
      {
        "text": "선의 가중치(걸리는 시간)가 바뀌었기 때문이다",
        "why": "같은 방법이라도 입력인 가중치가 바뀌면 최단 경로가 달라집니다.",
        "correct": true
      },
      {
        "text": "알고리즘이 바뀌었기 때문이다",
        "why": "결과가 달라졌으니 방법이 달라졌다고 본 답인데, 13단계에서도 방법은 그대로였습니다."
      },
      {
        "text": "점의 위치가 바뀌었기 때문이다",
        "why": "지도 모양이 바뀐다고 본 답인데, 바뀐 것은 H–I 한 선의 시간뿐입니다."
      }
    ]
  }
];
lessonItemsText["algorithms/shortest"] = {
  "다익스트라 알고리즘이 매번 다음으로 확정하는 점은?": "What vertex does Dijkstra’s algorithm settle next?",
  "아직 확정하지 않은 점 중 후보 시간이 가장 작은 점": "The unsettled vertex with the smallest best time so far.",
  "그 점보다 빨리 가는 길이 남아 있을 수 없어 안심하고 확정합니다.": "No remaining path can reach that vertex faster, so it can be settled.",
  "방금 확정한 점의 첫 이웃": "The first neighbour of the vertex just settled.",
  "너비 우선처럼 이웃을 차례로 따라간다고 본 답인데, 다익스트라는 그래프 전체의 후보 중 가장 작은 것을 고릅니다.": "Dijkstra compares best times across all unsettled vertices.",
  "선이 가장 적은 점": "The vertex with the fewest edges from the start.",
  "너비 우선의 기준을 가져온 답인데, 가중 그래프에서는 선의 수가 아니라 시간의 합을 봅니다.": "A weighted graph uses the sum of travel times, rather than the number of edges.",
  "집에서 학교로 바로 가는 길은 10분, 집에서 편의점까지 3분, 편의점에서 학교까지 4분입니다. 집에서 학교까지 최단 경로는 몇 분일까요?": "Home to school directly is ten minutes. Home to a shop is three and shop to school is four. How long is the shortest path?",
  "7분": "Seven minutes",
  "편의점을 거치면 3 + 4 = 7분으로 바로 가는 10분보다 작습니다.": "Via the shop takes 3 + 4 = 7, shorter than ten.",
  "10분": "Ten minutes",
  "선이 하나뿐인 길이 가장 빠르다고 본 답인데, 선의 수가 아니라 가중치의 합을 견줘야 합니다.": "One edge can take longer than two. Compare sums of weights.",
  "3분": "Three minutes",
  "첫 선의 가중치만 본 답인데, 학교까지 가려면 편의점–학교 4분도 지나야 합니다.": "The shop to school leg is also needed and takes four minutes.",
  "모든 선의 시간이 똑같이 1분인 그래프가 있습니다. 가장 빠른 길을 찾을 때 너비 우선 탐색으로도 충분한 까닭은?": "Every edge in a graph takes exactly one minute. Why can breadth-first search find the fastest path?",
  "시간이 선의 수와 같아지기 때문이다": "Time is the number of edges.",
  "선마다 1분이면 선이 가장 적은 길이 곧 시간이 가장 짧은 길이고, 너비 우선은 선이 가장 적은 길을 찾습니다.": "With a minute per edge, the fewest edges give the shortest time. Breadth-first finds that path.",
  "너비 우선이 다익스트라보다 언제나 정확하기 때문이다": "Breadth-first search is always more accurate than Dijkstra.",
  "두 방법을 같은 것으로 본 답인데, 시간이 다르면 너비 우선은 이 레슨의 14분 길처럼 느린 길을 냅니다.": "With unequal times, it can return a slower route such as the fourteen-minute example.",
  "충분하지 않다, 언제나 다익스트라가 필요하다": "It cannot. Dijkstra is always required.",
  "다익스트라만 최단 경로를 찾는다고 본 답인데, 모든 가중치가 같으면 너비 우선의 답과 같습니다.": "When weights are equal, the two methods give the same minimum travel time.",
  "지도 앱이 교통 정보를 받을 때마다 길을 다시 계산하는 까닭은?": "Why does a map app recalculate the route when it gets new traffic data?",
  "선의 가중치(걸리는 시간)가 바뀌었기 때문이다": "The edge weights, meaning travel times, have changed.",
  "같은 방법이라도 입력인 가중치가 바뀌면 최단 경로가 달라집니다.": "The same method can find a different shortest path after the weights change.",
  "알고리즘이 바뀌었기 때문이다": "The algorithm changed.",
  "결과가 달라졌으니 방법이 달라졌다고 본 답인데, 13단계에서도 방법은 그대로였습니다.": "The same algorithm was used again when H–I slowed down.",
  "점의 위치가 바뀌었기 때문이다": "The vertices moved.",
  "지도 모양이 바뀐다고 본 답인데, 바뀐 것은 H–I 한 선의 시간뿐입니다.": "The map layout stayed in place. Only the time for H–I changed."
};
