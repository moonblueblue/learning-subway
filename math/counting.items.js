lessonItems["math/counting"] = [
  {
    "id": "counting-1",
    "prompt": "후보 A, B, C, D 네 명 중 회장 한 명과 부회장 한 명을 뽑는 방법은 몇 가지일까요?",
    "novel": false,
    "options": [
      {
        "text": "12가지",
        "why": "회장 4가지마다 부회장 후보가 3명 남아 4 × 3 = 12입니다.",
        "correct": true
      },
      {
        "text": "6가지",
        "why": "역할이 없는 대표 두 명을 센 답인데, 회장과 부회장은 역할이 달라 AB와 BA를 따로 셉니다."
      },
      {
        "text": "16가지",
        "why": "4 × 4로 센 답인데, 회장을 맡은 사람은 부회장 후보에서 빠집니다."
      }
    ]
  },
  {
    "id": "counting-2",
    "prompt": "공정한 주사위를 한 번 던져 4 이상이 나올 확률은?",
    "novel": false,
    "options": [
      {
        "text": "1/2",
        "why": "4, 5, 6 세 경우를 모든 경우 6으로 나누면 3/6 = 1/2입니다.",
        "correct": true
      },
      {
        "text": "1/3",
        "why": "4 이상을 4와 5로만 센 답인데, 6도 4 이상이라 원하는 경우는 3개입니다."
      },
      {
        "text": "1/6",
        "why": "한 눈이 나올 확률을 그대로 쓴 답인데, 원하는 눈이 세 개라 세 칸을 셉니다."
      }
    ]
  },
  {
    "id": "counting-3",
    "prompt": "숫자 0~9로 만든 4자리 비밀번호(0000~9999)는 몇 가지일까요?",
    "novel": true,
    "options": [
      {
        "text": "10,000가지",
        "why": "자리마다 10가지이고 네 자리가 이어지므로 10 × 10 × 10 × 10입니다.",
        "correct": true
      },
      {
        "text": "40가지",
        "why": "자리마다 10가지를 더한 답인데, 선택이 이어지면 더하지 않고 곱합니다."
      },
      {
        "text": "5,040가지",
        "why": "같은 숫자를 다시 못 쓴다고 보고 10 × 9 × 8 × 7로 센 답인데, 비밀번호는 1111처럼 같은 숫자를 다시 써도 됩니다."
      }
    ]
  },
  {
    "id": "counting-4",
    "prompt": "소문자 26자만 쓰던 비밀번호에 대문자와 숫자도 쓸 수 있게 해 한 자리에 쓸 수 있는 글자가 62개가 됐습니다. 8자리 비밀번호의 가짓수는 어떻게 될까요?",
    "novel": true,
    "options": [
      {
        "text": "26을 8번 곱한 수에서 62를 8번 곱한 수로 늘어 약 1,000배 넘게 커진다",
        "why": "자리마다 고를 수가 늘고 그 수를 8번 곱하므로, 62 ÷ 26 ≈ 2.4를 8번 곱한 약 1,045배가 됩니다.",
        "correct": true
      },
      {
        "text": "62 ÷ 26 ≈ 2.4배 커진다",
        "why": "한 자리에서 늘어난 비율만 본 답인데, 그 비율이 여덟 자리에서 모두 곱해집니다."
      },
      {
        "text": "36자 × 8자리만큼, 288가지가 더해진다",
        "why": "늘어난 글자 수를 자리 수만큼 더한 답인데, 선택이 이어지면 곱합니다."
      }
    ]
  },
  {
    "id": "counting-5",
    "prompt": "공정한 동전을 세 번 던져 앞면이 연속으로 나왔습니다. 네 번째에 앞면이 나올 확률은?",
    "novel": true,
    "options": [
      {
        "text": "1/2",
        "why": "동전은 앞의 결과를 기억하지 않아 네 번째 던지기의 두 경우는 여전히 똑같이 일어날 만합니다.",
        "correct": true
      },
      {
        "text": "1/2보다 작다",
        "why": "이제 뒷면이 나올 차례라고 본 답인데, 앞의 세 번은 네 번째 결과에 영향을 주지 않습니다."
      },
      {
        "text": "1/16",
        "why": "앞면 네 번 연속의 확률을 계산한 답인데, 앞의 세 번은 이미 일어났으므로 남은 것은 한 번의 던지기뿐입니다."
      }
    ]
  }
];
lessonItemsText["math/counting"] = {
  "후보 A, B, C, D 네 명 중 회장 한 명과 부회장 한 명을 뽑는 방법은 몇 가지일까요?": "How many ways can you choose a president and a vice president from candidates A, B, C and D?",
  "12가지": "12 ways",
  "회장 4가지마다 부회장 후보가 3명 남아 4 × 3 = 12입니다.": "Each of the four choices for president leaves three choices for vice president, so 4 × 3 = 12.",
  "6가지": "6 ways",
  "역할이 없는 대표 두 명을 센 답인데, 회장과 부회장은 역할이 달라 AB와 BA를 따로 셉니다.": "That counts two representatives without roles. AB and BA count separately for different roles.",
  "16가지": "16 ways",
  "4 × 4로 센 답인데, 회장을 맡은 사람은 부회장 후보에서 빠집니다.": "In 4 × 4 the president is still counted among eligible vice presidents.",
  "공정한 주사위를 한 번 던져 4 이상이 나올 확률은?": "What is the probability of rolling a 4 or higher on a fair die?",
  "1/2": "1/2",
  "4, 5, 6 세 경우를 모든 경우 6으로 나누면 3/6 = 1/2입니다.": "Divide the three outcomes 4, 5 and 6 by all six outcomes: 3/6 = 1/2.",
  "1/3": "1/3",
  "4 이상을 4와 5로만 센 답인데, 6도 4 이상이라 원하는 경우는 3개입니다.": "6 is also at least 4, so 4 and 5 alone miss an outcome.",
  "1/6": "1/6",
  "한 눈이 나올 확률을 그대로 쓴 답인데, 원하는 눈이 세 개라 세 칸을 셉니다.": "This is the chance of one face. Three faces are desired here.",
  "숫자 0~9로 만든 4자리 비밀번호(0000~9999)는 몇 가지일까요?": "How many four-digit passwords use the digits 0 to 9, from 0000 through 9999?",
  "10,000가지": "10,000 passwords",
  "자리마다 10가지이고 네 자리가 이어지므로 10 × 10 × 10 × 10입니다.": "There are ten choices at each of four places, so multiply 10 × 10 × 10 × 10.",
  "40가지": "40 passwords",
  "자리마다 10가지를 더한 답인데, 선택이 이어지면 더하지 않고 곱합니다.": "Additive counting misses combinations of choices across places.",
  "5,040가지": "5,040 passwords",
  "같은 숫자를 다시 못 쓴다고 보고 10 × 9 × 8 × 7로 센 답인데, 비밀번호는 1111처럼 같은 숫자를 다시 써도 됩니다.": "10 × 9 × 8 × 7 forbids repeats. A password such as 1111 is allowed.",
  "소문자 26자만 쓰던 비밀번호에 대문자와 숫자도 쓸 수 있게 해 한 자리에 쓸 수 있는 글자가 62개가 됐습니다. 8자리 비밀번호의 가짓수는 어떻게 될까요?": "A password uses lowercase letters. Adding capitals and digits increases the alphabet from 26 to 62 characters. How does that change the number of eight-character passwords?",
  "26을 8번 곱한 수에서 62를 8번 곱한 수로 늘어 약 1,000배 넘게 커진다": "It grows from multiplying eight 26s to multiplying eight 62s, a factor a little above 1,000.",
  "자리마다 고를 수가 늘고 그 수를 8번 곱하므로, 62 ÷ 26 ≈ 2.4를 8번 곱한 약 1,045배가 됩니다.": "Each position has about 62 ÷ 26 ≈ 2.4 times as many choices. Multiplying eight ratios gives about 1,045.",
  "62 ÷ 26 ≈ 2.4배 커진다": "It increases by a factor of 62 ÷ 26 ≈ 2.4.",
  "한 자리에서 늘어난 비율만 본 답인데, 그 비율이 여덟 자리에서 모두 곱해집니다.": "That describes one position. The ratio applies at each of eight positions.",
  "36자 × 8자리만큼, 288가지가 더해진다": "It adds 36 × 8 = 288 passwords.",
  "늘어난 글자 수를 자리 수만큼 더한 답인데, 선택이 이어지면 곱합니다.": "The counts of consecutive choices multiply.",
  "공정한 동전을 세 번 던져 앞면이 연속으로 나왔습니다. 네 번째에 앞면이 나올 확률은?": "A fair coin has landed heads three times in a row. What is the probability of heads on the fourth toss?",
  "동전은 앞의 결과를 기억하지 않아 네 번째 던지기의 두 경우는 여전히 똑같이 일어날 만합니다.": "The two outcomes of the next toss are still equally likely, regardless of previous outcomes.",
  "1/2보다 작다": "Less than 1/2",
  "이제 뒷면이 나올 차례라고 본 답인데, 앞의 세 번은 네 번째 결과에 영향을 주지 않습니다.": "The first three tosses do not change the fourth toss.",
  "1/16": "1/16",
  "앞면 네 번 연속의 확률을 계산한 답인데, 앞의 세 번은 이미 일어났으므로 남은 것은 한 번의 던지기뿐입니다.": "This would count four heads in a row from the start. The first three tosses have already happened."
};
