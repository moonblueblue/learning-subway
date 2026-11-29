lessonItems["math/graph"] = [
  {
    "id": "graph-1",
    "prompt": "선이 6개인 친구 그래프가 있습니다. 모든 사람의 차수를 더하면 얼마일까요?",
    "novel": true,
    "options": [
      {
        "text": "12",
        "why": "선마다 양 끝 두 사람의 차수를 하나씩 올리므로 6 × 2 = 12입니다.",
        "correct": true
      },
      {
        "text": "6",
        "why": "차수의 합을 선 수로 본 답인데, 선 하나가 차수를 두 번 올립니다."
      },
      {
        "text": "사람 수를 알아야 정할 수 있다",
        "why": "사람이 많을수록 합이 커진다고 본 답인데, 합은 선의 수만으로 정해집니다."
      }
    ]
  },
  {
    "id": "graph-2",
    "prompt": "팔로우 그림에서 가람 → 나래 화살표가 있습니다. 나래는 가람을 팔로우할까요?",
    "novel": false,
    "options": [
      {
        "text": "아니다",
        "why": "나래에서 가람으로 가는 화살표가 따로 없습니다. 방향 그래프에서는 반대 방향을 별도 화살표로 그립니다.",
        "correct": true
      },
      {
        "text": "그렇다, 두 사람이 선으로 이어져 있으니까",
        "why": "방향 없는 친구 선처럼 읽은 답인데, 화살표는 한쪽으로만 갑니다."
      },
      {
        "text": "그렇다, 다온과 마루처럼",
        "why": "이어진 두 사람은 모두 서로 팔로우한다고 본 답인데, 다온과 마루는 화살표가 두 개라서 서로 팔로우합니다."
      }
    ]
  },
  {
    "id": "graph-3",
    "prompt": "같은 팔로우 그림에서 마루가 올린 소식이 화살표 방향으로만 전해진다면 가람에게 닿을까요?",
    "novel": true,
    "options": [
      {
        "text": "닿지 않는다",
        "why": "마루에서 나가는 화살표는 다온뿐이고, 다온에서는 마루로만 나갑니다.",
        "correct": true
      },
      {
        "text": "닿는다, 가람에서 마루로 가는 경로를 거꾸로 가면 되니까",
        "why": "화살표를 반대로도 갈 수 있다고 본 답인데, 방향 그래프에서는 촉이 향한 쪽으로만 갑니다."
      },
      {
        "text": "닿는다, 모든 사람이 선으로 이어져 있으니까",
        "why": "이어져 있기만 하면 된다고 본 답인데, 화살표의 방향이 맞아야 지나갈 수 있습니다."
      }
    ]
  },
  {
    "id": "graph-4",
    "prompt": "역 A–B–C–D가 한 줄로 이어져 있고, A와 D를 바로 잇는 선이 하나 더 있습니다. A에서 D까지 가장 짧은 경로의 길이는 얼마일까요?",
    "novel": true,
    "options": [
      {
        "text": "1",
        "why": "A와 D를 바로 잇는 선 하나만 지나면 됩니다.",
        "correct": true
      },
      {
        "text": "3",
        "why": "줄을 따라 모든 역을 지나야 한다고 본 답인데, 바로 잇는 선이 있으면 그 길이 더 짧습니다."
      },
      {
        "text": "2",
        "why": "사이에 있는 역 B, C의 수를 센 답인데, 경로의 길이는 지나는 선의 수입니다."
      }
    ]
  }
];
lessonItemsText["math/graph"] = {
  "선이 6개인 친구 그래프가 있습니다. 모든 사람의 차수를 더하면 얼마일까요?": "There are six friendship edges. What is the sum of everyone’s degrees?",
  "12": "12",
  "선마다 양 끝 두 사람의 차수를 하나씩 올리므로 6 × 2 = 12입니다.": "Each edge adds one to two people’s degrees, for 6 × 2 = 12.",
  "6": "6",
  "차수의 합을 선 수로 본 답인데, 선 하나가 차수를 두 번 올립니다.": "One edge raises the degree twice, once at each end.",
  "사람 수를 알아야 정할 수 있다": "You need the number of people.",
  "사람이 많을수록 합이 커진다고 본 답인데, 합은 선의 수만으로 정해집니다.": "The degree sum depends only on how many edges there are.",
  "팔로우 그림에서 가람 → 나래 화살표가 있습니다. 나래는 가람을 팔로우할까요?": "The follow graph has Garam → Narae. Does Narae follow Garam?",
  "아니다": "No",
  "나래에서 가람으로 가는 화살표가 따로 없습니다. 방향 그래프에서는 반대 방향을 별도 화살표로 그립니다.": "There is no arrow from Narae to Garam. The reverse direction needs a separate arrow.",
  "그렇다, 두 사람이 선으로 이어져 있으니까": "Yes, because an edge connects them.",
  "방향 없는 친구 선처럼 읽은 답인데, 화살표는 한쪽으로만 갑니다.": "An arrow goes one way, unlike an undirected friendship edge.",
  "그렇다, 다온과 마루처럼": "Yes, as with Daon and Maru.",
  "이어진 두 사람은 모두 서로 팔로우한다고 본 답인데, 다온과 마루는 화살표가 두 개라서 서로 팔로우합니다.": "Daon and Maru have two arrows, one for each follow.",
  "같은 팔로우 그림에서 마루가 올린 소식이 화살표 방향으로만 전해진다면 가람에게 닿을까요?": "In the follow graph, can Maru’s news reach Garam by following arrows?",
  "닿지 않는다": "No",
  "마루에서 나가는 화살표는 다온뿐이고, 다온에서는 마루로만 나갑니다.": "Maru leads only to Daon, and Daon leads only back to Maru.",
  "닿는다, 가람에서 마루로 가는 경로를 거꾸로 가면 되니까": "Yes, by reversing the path from Garam to Maru.",
  "화살표를 반대로도 갈 수 있다고 본 답인데, 방향 그래프에서는 촉이 향한 쪽으로만 갑니다.": "Travel only in the direction of each arrow.",
  "닿는다, 모든 사람이 선으로 이어져 있으니까": "Yes, since everyone is connected.",
  "이어져 있기만 하면 된다고 본 답인데, 화살표의 방향이 맞아야 지나갈 수 있습니다.": "The edges must also point in the correct direction.",
  "역 A–B–C–D가 한 줄로 이어져 있고, A와 D를 바로 잇는 선이 하나 더 있습니다. A에서 D까지 가장 짧은 경로의 길이는 얼마일까요?": "Stations A–B–C–D lie on a line, with one added edge directly from A to D. What is the shortest path length from A to D?",
  "1": "1",
  "A와 D를 바로 잇는 선 하나만 지나면 됩니다.": "Use the single edge that directly connects A and D.",
  "3": "3",
  "줄을 따라 모든 역을 지나야 한다고 본 답인데, 바로 잇는 선이 있으면 그 길이 더 짧습니다.": "The direct edge avoids the original three-edge route.",
  "2": "2",
  "사이에 있는 역 B, C의 수를 센 답인데, 경로의 길이는 지나는 선의 수입니다.": "That counts the stations between A and D on the longer path. Length counts edges."
};
