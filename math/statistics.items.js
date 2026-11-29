lessonItems["math/statistics"] = [
  {
    "id": "statistics-1",
    "prompt": "다섯 명의 용돈이 3, 3, 4, 5, 35(만 원)일 때, \"보통 사람의 용돈\" 을 가장 잘 나타내는 값은?",
    "novel": false,
    "options": [
      {
        "text": "중앙값 4만 원",
        "why": "다섯 명 중 네 명이 5만 원 이하이고, 가운데 값은 35 하나에 끌려가지 않습니다.",
        "correct": true
      },
      {
        "text": "평균 10만 원",
        "why": "평균이 늘 대표값이라고 본 답인데, 35 하나가 합을 키워 네 사람보다 큰 값이 되었습니다."
      },
      {
        "text": "가장 큰 값 35만 원",
        "why": "가장 눈에 띄는 값을 고른 답인데, 다섯 중 한 명의 값일 뿐입니다."
      }
    ]
  },
  {
    "id": "statistics-2",
    "prompt": "웹 서비스 응답 시간이 100번 중 99번은 0.1초, 1번은 10초였습니다. 평균은 약 0.2초입니다. 이 보고에서 놓치는 것은?",
    "novel": true,
    "options": [
      {
        "text": "100번 중 1번은 10초나 걸렸다는 것",
        "why": "평균 하나로 줄이면 드물게 아주 늦은 경우가 숨어서, 늦은 쪽 끝을 따로 봐야 합니다.",
        "correct": true
      },
      {
        "text": "평균이 실제보다 작게 계산되었다는 것",
        "why": "계산이 틀렸다고 본 답인데, (99 × 0.1 + 10) ÷ 100 = 0.199초로 평균은 맞습니다."
      },
      {
        "text": "놓치는 것이 없다",
        "why": "평균이 모든 경우를 더했으니 다 담았다고 본 답인데, 더하고 나누는 순간 누가 얼마나 기다렸는지는 사라집니다."
      }
    ]
  },
  {
    "id": "statistics-3",
    "prompt": "하루 로그인 1억 건 중 1만 건이 공격입니다. 탐지기는 공격의 99%를 잡지만 정상 로그인의 1%에도 경보를 냅니다. 경보가 울린 로그인 중 실제 공격은 어느 정도일까요?",
    "novel": true,
    "options": [
      {
        "text": "약 1%",
        "why": "경보는 공격 9,900건과 정상 약 100만 건(9,999만 × 1%)에서 나와, 경보 가운데 공격은 9,900 ÷ 약 101만 ≈ 1%입니다.",
        "correct": true
      },
      {
        "text": "99%",
        "why": "탐지기가 공격의 99%를 잡는다는 숫자를 쓴 답인데, 분모가 공격 1만 건이 아니라 경보 전체입니다."
      },
      {
        "text": "약 50%",
        "why": "병 검사 예의 결과를 그대로 옮긴 답인데, 이번에는 공격이 0.01%로 훨씬 드물어 정상 쪽 잘못된 경보가 압도합니다."
      }
    ]
  },
  {
    "id": "statistics-4",
    "prompt": "새 기능을 먼저 써 보겠다고 신청한 사용자 2만 명 중 80%가 좋다고 답했습니다. 전체 사용자도 80%쯤 좋아한다고 말할 수 있을까요?",
    "novel": true,
    "options": [
      {
        "text": "말하기 어렵다",
        "why": "먼저 신청한 사람은 새 기능을 좋아하는 쪽으로 치우쳐 있을 수 있고, 2만 명으로 늘려도 신청하지 않은 사람은 표본에 0명입니다.",
        "correct": true
      },
      {
        "text": "말할 수 있다, 2만 명이면 충분히 많다",
        "why": "표본이 크면 정확하다고 본 답인데, 크기는 우연의 흔들림만 줄이고 빠진 무리는 되돌리지 못합니다."
      },
      {
        "text": "말할 수 있다, 신청자도 모두 실제 사용자이니까",
        "why": "표본이 사용자 안에서 나왔으면 된다고 본 답인데, 사용자 가운데 신청한 무리에서만 골랐으므로 신청하지 않은 사람은 표본에 0명입니다."
      }
    ]
  }
];
lessonItemsText["math/statistics"] = {
  "다섯 명의 용돈이 3, 3, 4, 5, 35(만 원)일 때, \"보통 사람의 용돈\" 을 가장 잘 나타내는 값은?": "Five allowances are 3, 3, 4, 5 and 35 in units of ₩10,000. Which is the best description of a typical allowance?",
  "중앙값 4만 원": "The median, ₩40,000",
  "다섯 명 중 네 명이 5만 원 이하이고, 가운데 값은 35 하나에 끌려가지 않습니다.": "Four of the five have ₩50,000 or less. The middle value is not pulled by the one allowance of 35.",
  "평균 10만 원": "The mean, ₩100,000",
  "평균이 늘 대표값이라고 본 답인데, 35 하나가 합을 키워 네 사람보다 큰 값이 되었습니다.": "The value 35 raises the sum and makes the mean larger than four of the five allowances.",
  "가장 큰 값 35만 원": "The largest value, ₩350,000",
  "가장 눈에 띄는 값을 고른 답인데, 다섯 중 한 명의 값일 뿐입니다.": "This is an eye-catching value, but only one person out of five receives it.",
  "웹 서비스 응답 시간이 100번 중 99번은 0.1초, 1번은 10초였습니다. 평균은 약 0.2초입니다. 이 보고에서 놓치는 것은?": "A web service took 0.1 seconds 99 times out of 100 and 10 seconds once. The report says the mean was about 0.2 seconds. What does it miss?",
  "100번 중 1번은 10초나 걸렸다는 것": "One request took as long as 10 seconds.",
  "평균 하나로 줄이면 드물게 아주 늦은 경우가 숨어서, 늦은 쪽 끝을 따로 봐야 합니다.": "A single mean can hide a rare very slow response. Look at the slow end separately.",
  "평균이 실제보다 작게 계산되었다는 것": "The mean was calculated too low.",
  "계산이 틀렸다고 본 답인데, (99 × 0.1 + 10) ÷ 100 = 0.199초로 평균은 맞습니다.": "The calculation is correct: (99 × 0.1 + 10) ÷ 100 = 0.199 seconds.",
  "놓치는 것이 없다": "It misses nothing.",
  "평균이 모든 경우를 더했으니 다 담았다고 본 답인데, 더하고 나누는 순간 누가 얼마나 기다렸는지는 사라집니다.": "Summing and dividing loses the information about who waited and how long.",
  "하루 로그인 1억 건 중 1만 건이 공격입니다. 탐지기는 공격의 99%를 잡지만 정상 로그인의 1%에도 경보를 냅니다. 경보가 울린 로그인 중 실제 공격은 어느 정도일까요?": "Of 100 million logins in a day, 10,000 are attacks. A detector flags 99% of attacks and 1% of normal logins. About what share of alerts are actual attacks?",
  "약 1%": "About 1%",
  "경보는 공격 9,900건과 정상 약 100만 건(9,999만 × 1%)에서 나와, 경보 가운데 공격은 9,900 ÷ 약 101만 ≈ 1%입니다.": "The alerts include 9,900 attacks and about one million normal logins. Dividing 9,900 by about 1.01 million gives around 1%.",
  "99%": "99%",
  "탐지기가 공격의 99%를 잡는다는 숫자를 쓴 답인데, 분모가 공격 1만 건이 아니라 경보 전체입니다.": "That uses the fraction of attacks flagged. The denominator here is all alerts.",
  "약 50%": "About 50%",
  "병 검사 예의 결과를 그대로 옮긴 답인데, 이번에는 공격이 0.01%로 훨씬 드물어 정상 쪽 잘못된 경보가 압도합니다.": "Attacks are much rarer at 0.01%, so false alerts from normal logins greatly outnumber attack alerts.",
  "새 기능을 먼저 써 보겠다고 신청한 사용자 2만 명 중 80%가 좋다고 답했습니다. 전체 사용자도 80%쯤 좋아한다고 말할 수 있을까요?": "Of 20,000 users who signed up to test a new feature, 80% liked it. Can we conclude that 80% of all users would like it?",
  "말하기 어렵다": "It is hard to conclude that.",
  "먼저 신청한 사람은 새 기능을 좋아하는 쪽으로 치우쳐 있을 수 있고, 2만 명으로 늘려도 신청하지 않은 사람은 표본에 0명입니다.": "Early volunteers may disproportionately like the feature. Even a large sample contains none of the people who did not sign up.",
  "말할 수 있다, 2만 명이면 충분히 많다": "Yes, 20,000 is enough.",
  "표본이 크면 정확하다고 본 답인데, 크기는 우연의 흔들림만 줄이고 빠진 무리는 되돌리지 못합니다.": "A larger sample reduces chance variation. It does not restore missing groups.",
  "말할 수 있다, 신청자도 모두 실제 사용자이니까": "Yes, everyone who signed up is an actual user.",
  "표본이 사용자 안에서 나왔으면 된다고 본 답인데, 사용자 가운데 신청한 무리에서만 골랐으므로 신청하지 않은 사람은 표본에 0명입니다.": "The sample comes from the volunteers among users, with zero users who did not sign up."
};
