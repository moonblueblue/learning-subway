lessonItems["math/modular"] = [
  {
    "id": "modular-1",
    "prompt": "12시간 시계에서 10시부터 30시간이 지나면 몇 시일까요?",
    "novel": false,
    "options": [
      {
        "text": "4시",
        "why": "10 + 30 = 40이고, 40에서 12 묶음 세 개를 빼면 4가 남습니다.",
        "correct": true
      },
      {
        "text": "6시",
        "why": "30 % 12 = 6만 구하고 출발한 10시를 더하지 않은 답입니다."
      },
      {
        "text": "16시",
        "why": "10 + 6 = 16에서 12를 한 번 더 빼지 않은 답인데, 시각은 12보다 작아질 때까지 뺀 나머지입니다."
      }
    ]
  },
  {
    "id": "modular-2",
    "prompt": "오늘이 수요일입니다. 100일 뒤는 무슨 요일일까요?",
    "novel": true,
    "options": [
      {
        "text": "금요일",
        "why": "요일은 7일마다 돌아오고 100 = 7 × 14 + 2이라, 수요일에서 이틀 뒤입니다.",
        "correct": true
      },
      {
        "text": "목요일",
        "why": "오늘을 첫날로 세어 하루를 덜 간 답인데, 나머지 2는 오늘 다음 날부터 센 이틀입니다."
      },
      {
        "text": "수요일",
        "why": "몫 14만 보고 꼭 맞는 주라고 본 답인데, 14주를 빼고도 2일이 남습니다."
      }
    ]
  },
  {
    "id": "modular-3",
    "prompt": "칸이 10개인 표에 수 % 10으로 자리를 정합니다. 1234는 몇 번 칸에 들어갈까요?",
    "novel": true,
    "options": [
      {
        "text": "4번",
        "why": "1234 = 123 × 10 + 4라 10으로 나눈 나머지는 끝 자리 4입니다.",
        "correct": true
      },
      {
        "text": "123번",
        "why": "몫을 칸 번호로 본 답인데, 칸 번호는 남은 값입니다."
      },
      {
        "text": "넣을 수 없다",
        "why": "수가 칸 수보다 크면 안 된다고 본 답인데, 10으로 나눈 나머지는 언제나 0~9라 늘 칸이 있습니다."
      }
    ]
  },
  {
    "id": "modular-4",
    "prompt": "이진수 1 0 1 1(십진수 11)을 2로 나눈 나머지는 얼마일까요?",
    "novel": true,
    "options": [
      {
        "text": "1",
        "why": "맨 오른쪽 비트가 1이라 홀수이고, 2로 나눈 나머지는 1입니다.",
        "correct": true
      },
      {
        "text": "3",
        "why": "오른쪽 두 비트 1 1을 함께 읽은 답인데, 2 자리는 2 묶음 하나라 나머지에 들어가지 않습니다."
      },
      {
        "text": "십진수로 바꿔 나눠 봐야 알 수 있다",
        "why": "바꾸지 않으면 모른다고 본 답인데, 맨 오른쪽 비트 하나만 보면 됩니다."
      }
    ]
  },
  {
    "id": "modular-5",
    "prompt": "어떤 수를 12로 나눈 나머지가 3이었습니다. 원래 수는 무엇일까요?",
    "novel": true,
    "options": [
      {
        "text": "3, 15, 27 … 가운데 하나라 하나로 정할 수 없다",
        "why": "나머지는 12 묶음을 몇 개 뺐는지를 버리므로, 같은 나머지 3을 갖는 수가 끝없이 많습니다.",
        "correct": true
      },
      {
        "text": "3",
        "why": "나머지가 곧 원래 수라고 본 답인데, 15나 27도 나머지가 3입니다."
      },
      {
        "text": "15",
        "why": "12 묶음 하나에 3을 더한 수 하나뿐이라고 본 답인데, 묶음이 둘(27)이거나 없을(3) 수도 있습니다."
      }
    ]
  }
];
lessonItemsText["math/modular"] = {
  "12시간 시계에서 10시부터 30시간이 지나면 몇 시일까요?": "What time does a 12-hour clock show 30 hours after 10 o’clock?",
  "4시": "4 o’clock",
  "10 + 30 = 40이고, 40에서 12 묶음 세 개를 빼면 4가 남습니다.": "10 + 30 = 40. Remove three groups of 12 and 4 remains.",
  "6시": "6 o’clock",
  "30 % 12 = 6만 구하고 출발한 10시를 더하지 않은 답입니다.": "Using 30 % 12 = 6 alone omits the starting hour of 10.",
  "16시": "16 o’clock",
  "10 + 6 = 16에서 12를 한 번 더 빼지 않은 답인데, 시각은 12보다 작아질 때까지 뺀 나머지입니다.": "10 + 6 = 16 still contains a group of 12. Subtract until the remainder is below 12.",
  "오늘이 수요일입니다. 100일 뒤는 무슨 요일일까요?": "Today is Wednesday. What day is it 100 days from today?",
  "금요일": "Friday",
  "요일은 7일마다 돌아오고 100 = 7 × 14 + 2이라, 수요일에서 이틀 뒤입니다.": "A week cycles every 7 days. Since 100 = 7 × 14 + 2, the day is two days after Wednesday.",
  "목요일": "Thursday",
  "오늘을 첫날로 세어 하루를 덜 간 답인데, 나머지 2는 오늘 다음 날부터 센 이틀입니다.": "Today is not the first elapsed day. The remainder of 2 counts two full days after today.",
  "수요일": "Wednesday",
  "몫 14만 보고 꼭 맞는 주라고 본 답인데, 14주를 빼고도 2일이 남습니다.": "There are 14 whole weeks and 2 more days.",
  "칸이 10개인 표에 수 % 10으로 자리를 정합니다. 1234는 몇 번 칸에 들어갈까요?": "Which slot does 1234 reach in a table numbered 0 through 9 using % 10?",
  "4번": "Slot 4",
  "1234 = 123 × 10 + 4라 10으로 나눈 나머지는 끝 자리 4입니다.": "1234 = 123 × 10 + 4, so the remainder is the last digit, 4.",
  "123번": "Slot 123",
  "몫을 칸 번호로 본 답인데, 칸 번호는 남은 값입니다.": "123 is the quotient. The slot is the remainder.",
  "넣을 수 없다": "There is no slot.",
  "수가 칸 수보다 크면 안 된다고 본 답인데, 10으로 나눈 나머지는 언제나 0~9라 늘 칸이 있습니다.": "Every remainder after division by 10 is between 0 and 9, even for a large number.",
  "이진수 1 0 1 1(십진수 11)을 2로 나눈 나머지는 얼마일까요?": "What is the remainder when binary 1011 is divided by 2?",
  "1": "1",
  "맨 오른쪽 비트가 1이라 홀수이고, 2로 나눈 나머지는 1입니다.": "The rightmost bit is 1, so it is odd and the remainder is 1.",
  "3": "It is 3.",
  "오른쪽 두 비트 1 1을 함께 읽은 답인데, 2 자리는 2 묶음 하나라 나머지에 들어가지 않습니다.": "The two rightmost bits read together are 11, but the 2 place is a whole group of 2.",
  "십진수로 바꿔 나눠 봐야 알 수 있다": "We need to convert to decimal and divide.",
  "바꾸지 않으면 모른다고 본 답인데, 맨 오른쪽 비트 하나만 보면 됩니다.": "The rightmost bit alone is enough.",
  "어떤 수를 12로 나눈 나머지가 3이었습니다. 원래 수는 무엇일까요?": "A number leaves remainder 3 when divided by 12. What can you say about the number?",
  "3, 15, 27 … 가운데 하나라 하나로 정할 수 없다": "It could be 3, 15, 27 and so on. There is no single answer.",
  "나머지는 12 묶음을 몇 개 뺐는지를 버리므로, 같은 나머지 3을 갖는 수가 끝없이 많습니다.": "The remainder omits the number of groups of 12. Infinitely many numbers can leave 3.",
  "나머지가 곧 원래 수라고 본 답인데, 15나 27도 나머지가 3입니다.": "The remainder need not be the entire number. For example, 15 and 27 also leave 3.",
  "15": "It is 15.",
  "12 묶음 하나에 3을 더한 수 하나뿐이라고 본 답인데, 묶음이 둘(27)이거나 없을(3) 수도 있습니다.": "There can be more than one group of 12, or none."
};
