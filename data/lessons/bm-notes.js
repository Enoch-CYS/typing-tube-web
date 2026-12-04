// 📖 교재 노트 — 「요약 노트」 기본값(2026-12-04)
// 책 글을 옮긴 것이 아니라, Claude가 단원의 쓰임을 자기 말로 요약하고 예문·대화는 새로 지은 것입니다.
// 관리자 화면에서만 보이고, 아빠가 ✎ 내용 넣기로 고쳐 저장하면 그 내용(이 기기·곡 창고)이 우선합니다.
window.TT = window.TT || {};
TT.bookNoteDefaults = Object.assign(TT.bookNoteDefaults || {}, {
  "bm-u01": {
    vid: "bm-u01",
    source: "summary",
    head: { topic: "임시로 정한 것을 말하는 for now", stars: 1, en: "Let's go with this plan for now.", ko: "일단은 이 계획으로 가자." },
    intro: {
      q: "「일단은」「지금은」을 영어로 어떻게 말할까요?",
      p: "for now는 「지금 이 순간만큼은」이라는 뜻이에요. 나중에 바뀔 수 있는 임시 결정을 말할 때 문장 끝에 붙여요. 같은 틀로 기간만 바꿔 for today(오늘은), for tonight(오늘 밤은), for the day(오늘 하루는), for the week(이번 주는)처럼 쓰고, 조금 더 긴 「당분간」은 for the time being이라고 해요."
    },
    secs: {
      how: [
        { en: "Let's go with this plan for now.", ko: "일단은 이 계획으로 가자." },
        { en: "That's all I can tell you for now.", ko: "지금은 그것밖에 말해 줄 수 없어." },
        { en: "This old bag will do for now.", ko: "일단은 이 낡은 가방이면 돼." }
      ],
      dialogue: [
        { sp: "A", en: "We still need a name for our team.", ko: "우리 아직 팀 이름이 필요해." },
        { sp: "B", en: "How about the Blue Rockets?", ko: "블루 로케츠 어때?" },
        { sp: "A", en: "Hmm, I'm not sure it's perfect.", ko: "음, 딱 좋은지는 잘 모르겠어." },
        { sp: "B", en: "Let's use it for now and change it later if we want.", ko: "일단은 그걸 쓰고, 원하면 나중에 바꾸자." },
        { sp: "A", en: "Okay. For now, we're the Blue Rockets.", ko: "좋아. 일단 우리는 블루 로케츠야." }
      ],
      p1: [
        { en: "The tape will hold the cover on for now.", ko: "일단은 테이프로 덮개가 붙어 있을 거야." },
        { en: "I'm going to skip the club meeting for now and catch up later.", ko: "일단은 동아리 모임을 빠지고 나중에 따라잡을게." },
        { en: "For now, try to practice only the first page.", ko: "지금은 첫 쪽만 연습해 봐." }
      ],
      p2: [
        { en: "That's enough screen time for today.", ko: "오늘은 화면 보는 시간은 이만하면 됐어." },
        { en: "The bakery is sold out for the day.", ko: "그 빵집은 오늘 하루 다 팔렸어." },
        { en: "No more snacks for tonight, okay?", ko: "오늘 밤은 간식 그만, 알았지?" }
      ],
      further: [
        { en: "We'll share a room for the time being.", ko: "당분간은 방을 같이 쓸 거야." },
        { en: "The road is closed for the time being.", ko: "그 길은 당분간 막혀 있어." }
      ]
    },
    points: {
      p1: { title: "for now의 위치", text: "for now는 맥락과 문장의 구성에 따라서 다양하게 위치할 수 있습니다. 위치가 달라지면 강조되는 부분이 달라질 뿐, 전반적인 내용이나 의미에는 차이가 없어요." },
      further: { title: "기간을 바꿔 말하기", text: "한국어로 '오늘은' '오늘밤에는' '이번 주에는' '당분간은'이라고 하듯이, 영어도 마찬가지예요." }
    },
    tip: {
      title: "for now와 right now는 달라요",
      text: "for now는 「임시로, 일단은」이라는 느낌이고, right now는 「지금 당장」처럼 서두르는 느낌이에요. for now는 문장 끝에 두는 것이 가장 자연스럽고, 강조하고 싶을 때는 For now, ~처럼 맨 앞에 둬요."
    },
    updatedAt: "2026-12-04T00:00:00.000Z"
  }
});

// CHAPTER 4 UNIT 2~15 요약 노트(2026-12-04) — 설명은 Claude의 요약, 문장·대화는 새로 지음
TT.bookNoteDefaults = Object.assign(TT.bookNoteDefaults, {
 "bm-u02": {
  "vid": "bm-u02",
  "source": "summary",
  "head": {
   "topic": "대부분 그렇다고 말하는 for the most part",
   "stars": 1,
   "en": "The new schedule works for the most part.",
   "ko": "새 시간표는 대체로 잘 맞아."
  },
  "intro": {
   "q": "「대체로」「대부분은」을 영어로 어떻게 말할까요?",
   "p": "for the most part는 「전부는 아니지만 큰 틀에서는」이라는 뜻이에요. 좋거나 맞는 점이 많지만 몇 가지 예외가 있을 때 써요. 문장 앞이나 끝에 둘 수 있고, 짧게 대답할 때도 써요."
  },
  "secs": {
   "how": [
    {
     "en": "The new schedule works for the most part.",
     "ko": "새 시간표는 대체로 잘 맞아."
    },
    {
     "en": "For the most part, the hike was easy.",
     "ko": "대체로 그 등산은 쉬웠어."
    },
    {
     "en": "My answers were right for the most part.",
     "ko": "내 답은 대부분 맞았어."
    }
   ],
   "dialogue": [
    {
     "sp": "A",
     "en": "How was your first week at the new school?",
     "ko": "새 학교 첫 주는 어땠어?"
    },
    {
     "sp": "B",
     "en": "Good, for the most part.",
     "ko": "대체로 좋았어."
    },
    {
     "sp": "A",
     "en": "Only for the most part?",
     "ko": "대체로만?"
    },
    {
     "sp": "B",
     "en": "The lunch line is really long, but everything else is great.",
     "ko": "급식 줄이 정말 긴 것만 빼면 다 좋아."
    }
   ],
   "p1": [
    {
     "en": "For the most part, our neighbors are quiet.",
     "ko": "대체로 우리 이웃들은 조용해."
    },
    {
     "en": "The museum was interesting for the most part.",
     "ko": "그 박물관은 대체로 재미있었어."
    },
    {
     "en": "For the most part, I agree with your idea.",
     "ko": "대체로 네 생각에 동의해."
    }
   ],
   "p2": [
    {
     "en": "Is your room clean? For the most part.",
     "ko": "방 깨끗해? 대체로는."
    },
    {
     "en": "The weather stayed sunny for the most part.",
     "ko": "날씨는 대체로 화창했어."
    },
    {
     "en": "For the most part, the team played well together.",
     "ko": "대체로 팀이 손발이 잘 맞았어."
    }
   ],
   "further": [
    {
     "en": "There were a few bumps, but the move went smoothly for the most part.",
     "ko": "몇 가지 문제는 있었지만, 이사는 대체로 순조로웠어."
    },
    {
     "en": "For the most part, learning a new skill takes patience.",
     "ko": "대체로 새 기술을 배우는 데는 인내가 필요해."
    }
   ]
  },
  "tip": {
   "title": "짧은 대답으로도 써요",
   "text": "질문에 「응, 대체로」라고 답할 때 For the most part, yes.처럼 짧게 말할 수 있어요. 「완전히는 아니지만」을 앞에 붙이면 뜻이 더 분명해져요."
  },
  "updatedAt": "2026-12-04T00:00:00.000Z"
 },
 "bm-u03": {
  "vid": "bm-u03",
  "keys": ["for a first try", "for December", "for a first grader", "for its size", "for his age", "for the price", "for a small town", "for a Friday", "for someone who", "for a team that", "for a rainy day"],
  "source": "summary",
  "head": {
   "topic": "기준에 비해 어떤지 말하는 for",
   "stars": 2,
   "en": "It's pretty warm for December.",
   "ko": "12월치고는 꽤 따뜻하네."
  },
  "intro": {
   "q": "「~치고는」「~에 비해」를 영어로 어떻게 말할까요?",
   "p": "for 뒤에 기준이 되는 말을 붙이면 「그 기준치고는」이라는 뜻이 돼요. 사람, 날짜, 물건, 값 등 무엇이든 기준이 될 수 있어요. 기준이 길면 for someone who ~처럼 늘여서 말해요."
  },
  "secs": {
   "how": [
    {
     "en": "It's pretty warm for December.",
     "ko": "12월치고는 꽤 따뜻하네."
    },
    {
     "en": "You run fast for a first grader.",
     "ko": "1학년치고는 빨리 달리네."
    },
    {
     "en": "This tent is light for its size.",
     "ko": "이 텐트는 크기에 비해 가벼워."
    }
   ],
   "dialogue": [
    {
     "sp": "A",
     "en": "Did you make this cake by yourself?",
     "ko": "이 케이크 혼자 만들었어?"
    },
    {
     "sp": "B",
     "en": "Yes, it's my first try.",
     "ko": "응, 처음 해 본 거야."
    },
    {
     "sp": "A",
     "en": "It looks great for a first try!",
     "ko": "처음치고는 정말 근사하다!"
    },
    {
     "sp": "B",
     "en": "Thanks. The top is a little flat, though.",
     "ko": "고마워. 윗면이 좀 납작하긴 해."
    }
   ],
   "p1": [
    {
     "en": "For a Friday, the library is really quiet.",
     "ko": "금요일치고는 도서관이 정말 조용하네."
    },
    {
     "en": "He's very tall for his age.",
     "ko": "그 애는 나이에 비해 키가 아주 커."
    },
    {
     "en": "The shoes are comfortable for the price.",
     "ko": "그 신발은 값에 비해 편해."
    }
   ],
   "p2": [
    {
     "en": "For a small town, it has a lot of parks.",
     "ko": "작은 동네치고는 공원이 많아."
    },
    {
     "en": "Your English is great for someone who just moved here.",
     "ko": "막 이사 온 사람치고는 영어를 정말 잘하네."
    },
    {
     "en": "For a rainy day, a lot of people came.",
     "ko": "비 오는 날치고는 사람들이 많이 왔어."
    }
   ],
   "further": [
    {
     "en": "For someone who hates mornings, you woke up early.",
     "ko": "아침을 싫어하는 사람치고는 일찍 일어났네."
    },
    {
     "en": "For a team that started last month, they played well.",
     "ko": "지난달에 시작한 팀치고는 잘했어."
    }
   ]
  },
  "tip": {
   "title": "칭찬할 때 많이 써요",
   "text": "for 뒤의 기준 덕분에 「그 조건을 생각하면 잘했다」는 칭찬이 돼요. 다만 상대에 따라 「기대가 낮았다」는 뜻으로 들릴 수 있으니 말투를 부드럽게 하세요."
  },
  "updatedAt": "2026-12-04T00:00:00.000Z"
 },
 "bm-u04": {
  "vid": "bm-u04",
  "keys": ["It's not like", "it's not like"],
  "source": "summary",
  "head": {
   "topic": "「~인 것도 아니잖아」라고 말하는 It's not like",
   "stars": 2,
   "en": "It's not like we're in a hurry.",
   "ko": "우리가 바쁜 것도 아니잖아."
  },
  "intro": {
   "q": "「~인 것도 아니잖아」를 영어로 어떻게 말할까요?",
   "p": "It's not like 뒤에 문장을 붙이면 「그런 것도 아닌데 왜 그래?」라는 느낌이 돼요. 상대의 걱정을 덜어 주거나, 내가 그렇게 큰 잘못을 한 건 아니라고 말할 때 써요."
  },
  "secs": {
   "how": [
    {
     "en": "It's not like we're in a hurry.",
     "ko": "우리가 바쁜 것도 아니잖아."
    },
    {
     "en": "It's not like I forget every time.",
     "ko": "내가 매번 잊어버리는 것도 아니잖아."
    },
    {
     "en": "It's not like the test counts for much.",
     "ko": "그 시험이 크게 중요한 것도 아니잖아."
    }
   ],
   "dialogue": [
    {
     "sp": "A",
     "en": "Why are you so nervous about the speech?",
     "ko": "발표 때문에 왜 그렇게 떨어?"
    },
    {
     "sp": "B",
     "en": "Everyone will be looking at me.",
     "ko": "다들 나를 볼 거잖아."
    },
    {
     "sp": "A",
     "en": "It's not like they've never seen you before.",
     "ko": "애들이 너를 처음 보는 것도 아니잖아."
    },
    {
     "sp": "B",
     "en": "True. They're my classmates.",
     "ko": "맞아. 다 반 친구들이지."
    }
   ],
   "p1": [
    {
     "en": "Just ask. It's not like she'll say no.",
     "ko": "그냥 물어봐. 그 애가 싫다고 할 것도 아니잖아."
    },
    {
     "en": "It's not like we have homework tonight.",
     "ko": "오늘 밤에 숙제가 있는 것도 아니잖아."
    },
    {
     "en": "Don't worry. It's not like the cake is ruined.",
     "ko": "걱정 마. 케이크가 망한 것도 아니잖아."
    }
   ],
   "p2": [
    {
     "en": "It's not like I'm the only one who was late.",
     "ko": "늦은 게 나 혼자인 것도 아니잖아."
    },
    {
     "en": "Let's try again. It's not like this is our last game.",
     "ko": "다시 해 보자. 이게 마지막 경기인 것도 아니잖아."
    },
    {
     "en": "It's not like I have to win every time.",
     "ko": "내가 매번 이겨야 하는 것도 아니잖아."
    }
   ],
   "further": [
    {
     "en": "It's not like I said anything wrong, did I?",
     "ko": "내가 틀린 말을 한 것도 아니잖아, 그렇지?"
    },
    {
     "en": "Let him choose the song; it's not like any of us cares much.",
     "ko": "그 애가 노래를 고르게 해. 우리 중 누가 크게 신경 쓰는 것도 아니잖아."
    }
   ]
  },
  "tip": {
   "title": "like의 발음을 연습해요",
   "text": "It's not like는 말할 때 「잇츠낫라익」처럼 한 덩어리로 빨리 이어져요. 덩어리째 여러 번 소리 내어 연습하면 자연스럽게 나와요."
  },
  "updatedAt": "2026-12-04T00:00:00.000Z"
 },
 "bm-u05": {
  "vid": "bm-u05",
  "source": "summary",
  "head": {
   "topic": "두 가지 뜻을 가진 otherwise",
   "stars": 3,
   "en": "Bring a map, otherwise we might get lost.",
   "ko": "지도를 챙겨. 안 그러면 길을 잃을지도 몰라."
  },
  "intro": {
   "q": "otherwise는 언제 쓸까요?",
   "p": "otherwise에는 두 가지 쓰임이 있어요. 하나는 「그렇지 않으면」(경고나 조건), 다른 하나는 「그 점만 빼면」(작은 흠을 말한 뒤)이에요. think otherwise(다르게 생각하다), suggest otherwise(그렇지 않다는 걸 보여 주다)처럼 「다르게」라는 뜻으로도 써요."
  },
  "secs": {
   "how": [
    {
     "en": "Bring a map, otherwise we might get lost.",
     "ko": "지도를 챙겨. 안 그러면 길을 잃을지도 몰라."
    },
    {
     "en": "The sofa is a bit old. Otherwise, it's very comfortable.",
     "ko": "소파가 좀 낡았어. 그것 말고는 아주 편해."
    },
    {
     "en": "Charge your tablet, otherwise it'll die during class.",
     "ko": "태블릿을 충전해. 안 그러면 수업 중에 꺼질 거야."
    }
   ],
   "dialogue": [
    {
     "sp": "A",
     "en": "How was the camping trip?",
     "ko": "캠핑 여행 어땠어?"
    },
    {
     "sp": "B",
     "en": "The tent leaked a little on the first night.",
     "ko": "첫날 밤에 텐트가 조금 샜어."
    },
    {
     "sp": "A",
     "en": "Oh no!",
     "ko": "어떡해!"
    },
    {
     "sp": "B",
     "en": "Otherwise, it was the best trip ever.",
     "ko": "그것 말고는 최고의 여행이었어."
    }
   ],
   "p1": [
    {
     "en": "Leave now. Otherwise, you'll miss the train.",
     "ko": "지금 출발해. 안 그러면 기차를 놓칠 거야."
    },
    {
     "en": "Write your name on it, otherwise someone may take it.",
     "ko": "이름을 써 둬. 안 그러면 누가 가져갈지도 몰라."
    },
    {
     "en": "I'm busy on Saturday. Otherwise, I'd help you.",
     "ko": "토요일엔 바빠. 그렇지 않으면 도와줄 텐데."
    }
   ],
   "p2": [
    {
     "en": "The room is small. Otherwise, the hotel is perfect.",
     "ko": "방이 좁아. 그것 말고는 호텔이 완벽해."
    },
    {
     "en": "He says he's fine, but his face says otherwise.",
     "ko": "괜찮다고 하지만 얼굴은 그렇지 않다고 말해."
    },
    {
     "en": "Some people think it's easy, but I think otherwise.",
     "ko": "쉽다는 사람도 있지만 나는 다르게 생각해."
    }
   ],
   "further": [
    {
     "en": "A flat tire spoiled what would otherwise have been a smooth drive.",
     "ko": "타이어 펑크만 아니었으면 순조로웠을 길을 망쳤어."
    },
    {
     "en": "Unless you hear otherwise, the game starts at three.",
     "ko": "다른 소식이 없으면 경기는 3시에 시작해."
    }
   ]
  },
  "tip": {
   "title": "쉼표와 마침표 위치",
   "text": "「그렇지 않으면」 뜻일 때는 문장 중간에 쉼표 뒤에, 「그것 말고는」 뜻일 때는 앞 문장을 끝낸 뒤 Otherwise, 로 새 문장을 시작하는 경우가 많아요."
  },
  "updatedAt": "2026-12-04T00:00:00.000Z"
 },
 "bm-u06": {
  "vid": "bm-u06",
  "source": "summary",
  "head": {
   "topic": "살펴보고 다시 짚어 보는 go over",
   "stars": 1,
   "en": "Let's go over the map before we leave.",
   "ko": "출발 전에 지도를 한번 살펴보자."
  },
  "intro": {
   "q": "「한번 훑어보다」「다시 짚어 보다」를 영어로 어떻게 말할까요?",
   "p": "go over는 무언가를 처음부터 끝까지 확인하거나 설명하며 짚어 볼 때 써요. 숙제·계획·규칙을 점검할 때도, 이미 이야기한 것을 다시 말할 때도 써요. 과거는 went over, 완료는 gone over예요."
  },
  "secs": {
   "how": [
    {
     "en": "Let's go over the map before we leave.",
     "ko": "출발 전에 지도를 한번 살펴보자."
    },
    {
     "en": "Can you go over my answers?",
     "ko": "내 답 좀 훑어봐 줄 수 있어?"
    },
    {
     "en": "We went over the steps twice.",
     "ko": "우리는 순서를 두 번 짚어 봤어."
    }
   ],
   "dialogue": [
    {
     "sp": "A",
     "en": "I'm not sure how to start the science project.",
     "ko": "과학 과제를 어떻게 시작할지 모르겠어."
    },
    {
     "sp": "B",
     "en": "Let's go over the instructions together.",
     "ko": "설명서를 같이 살펴보자."
    },
    {
     "sp": "A",
     "en": "Thanks. I read them once, but I'm confused.",
     "ko": "고마워. 한 번 읽었는데 헷갈려."
    },
    {
     "sp": "B",
     "en": "After we go over them, it'll make more sense.",
     "ko": "같이 살펴보고 나면 더 이해될 거야."
    }
   ],
   "p1": [
    {
     "en": "The coach went over our mistakes after the game.",
     "ko": "코치님이 경기 뒤에 우리 실수를 짚어 주셨어."
    },
    {
     "en": "I'll go over my notes on the bus.",
     "ko": "버스에서 필기를 훑어볼 거야."
    },
    {
     "en": "Let's go over the plan one more time.",
     "ko": "계획을 한 번 더 짚어 보자."
    }
   ],
   "p2": [
    {
     "en": "Mom went over the grocery list with me.",
     "ko": "엄마가 나와 장보기 목록을 함께 훑어보셨어."
    },
    {
     "en": "Before you send it, go over every line.",
     "ko": "보내기 전에 한 줄 한 줄 살펴봐."
    },
    {
     "en": "The pilot went over the safety rules before takeoff.",
     "ko": "조종사가 이륙 전에 안전 수칙을 짚어 줬어."
    }
   ],
   "further": [
    {
     "en": "Let's go over what went wrong so it doesn't happen again.",
     "ko": "다시 그러지 않도록 뭐가 잘못됐는지 짚어 보자."
    },
    {
     "en": "The teacher went over each answer so we could check our own work.",
     "ko": "선생님이 답을 하나씩 짚어 주셔서 우리 것을 스스로 확인할 수 있었어."
    }
   ]
  },
  "tip": {
   "title": "over의 느낌",
   "text": "over에는 「전체를 넘어 훑는다」는 느낌이 있어요. 그래서 go over는 한 부분이 아니라 처음부터 끝까지 살핀다는 뜻으로 들려요."
  },
  "updatedAt": "2026-12-04T00:00:00.000Z"
 },
 "bm-u07": {
  "vid": "bm-u07",
  "source": "summary",
  "head": {
   "topic": "꼭 확인하라고 말하는 make sure",
   "stars": 1,
   "en": "Make sure you bring your water bottle.",
   "ko": "꼭 물병을 챙겨."
  },
  "intro": {
   "q": "「꼭 ~해」「확실히 ~하도록 해」를 영어로 어떻게 말할까요?",
   "p": "make sure는 무언가가 틀림없이 되도록 확인한다는 뜻이에요. 뒤에 문장을 붙이거나(make sure you ~) to + 동사를 붙여요(make sure to ~). 내가 책임지겠다고 할 때는 I'll make sure of it.이라고 해요."
  },
  "secs": {
   "how": [
    {
     "en": "Make sure you bring your water bottle.",
     "ko": "꼭 물병을 챙겨."
    },
    {
     "en": "Make sure to close the gate.",
     "ko": "대문을 꼭 닫아."
    },
    {
     "en": "I'll make sure the dog gets fed.",
     "ko": "강아지 밥은 내가 꼭 챙길게."
    }
   ],
   "dialogue": [
    {
     "sp": "A",
     "en": "We're leaving for the beach at seven.",
     "ko": "우리 7시에 바닷가로 출발해."
    },
    {
     "sp": "B",
     "en": "Okay. What should I bring?",
     "ko": "알았어. 뭘 챙길까?"
    },
    {
     "sp": "A",
     "en": "Make sure you pack sunscreen and a hat.",
     "ko": "선크림이랑 모자를 꼭 챙겨."
    },
    {
     "sp": "B",
     "en": "Got it. I'll make sure of it.",
     "ko": "알았어. 꼭 챙길게."
    }
   ],
   "p1": [
    {
     "en": "Make sure your shoes are dry before you go.",
     "ko": "나가기 전에 신발이 말랐는지 꼭 확인해."
    },
    {
     "en": "Did you make sure to save the file?",
     "ko": "파일 저장하는 거 확실히 했어?"
    },
    {
     "en": "I made sure everyone had a seat.",
     "ko": "모두 자리가 있는지 꼭 확인했어."
    }
   ],
   "p2": [
    {
     "en": "Make sure to thank your host.",
     "ko": "초대해 주신 분께 꼭 감사 인사를 드려."
    },
    {
     "en": "We need to make sure nobody gets lost.",
     "ko": "아무도 길을 잃지 않게 꼭 해야 해."
    },
    {
     "en": "The lifeguard made sure every child was out of the pool.",
     "ko": "안전 요원이 아이들이 모두 수영장에서 나왔는지 꼭 확인했어."
    }
   ],
   "further": [
    {
     "en": "Make sure you read the question twice before you answer.",
     "ko": "답하기 전에 질문을 꼭 두 번 읽어."
    },
    {
     "en": "Make sure the label faces out so people can read it.",
     "ko": "사람들이 읽을 수 있게 이름표가 바깥을 보도록 꼭 해 줘."
    }
   ]
  },
  "tip": {
   "title": "double-check와 함께",
   "text": "make sure to double-check(꼭 다시 확인해)처럼 함께 쓰면 「한 번 더 꼼꼼히」라는 뜻이 강해져요."
  },
  "updatedAt": "2026-12-04T00:00:00.000Z"
 },
 "bm-u08": {
  "vid": "bm-u08",
  "source": "summary",
  "head": {
   "topic": "속도를 맞춰 따라가는 keep up (with)",
   "stars": 2,
   "en": "Wait for me! I can't keep up.",
   "ko": "기다려! 못 따라가겠어."
  },
  "intro": {
   "q": "「따라가다」「뒤처지지 않다」를 영어로 어떻게 말할까요?",
   "p": "keep up은 걷기·공부·소식 등에서 속도를 맞춰 뒤처지지 않는다는 뜻이에요. 무엇을 따라가는지 말할 때는 keep up with ~를 써요. 이미 뒤처진 것을 따라잡을 때는 catch up (on/with)을 써요."
  },
  "secs": {
   "how": [
    {
     "en": "Wait for me! I can't keep up.",
     "ko": "기다려! 못 따라가겠어."
    },
    {
     "en": "It's hard to keep up with my older brother.",
     "ko": "형을 따라가기가 힘들어."
    },
    {
     "en": "She reads the news to keep up with the world.",
     "ko": "그 애는 세상 소식을 따라가려고 뉴스를 읽어."
    }
   ],
   "dialogue": [
    {
     "sp": "A",
     "en": "How's the new math class?",
     "ko": "새 수학 수업 어때?"
    },
    {
     "sp": "B",
     "en": "It moves so fast. I can barely keep up.",
     "ko": "진도가 너무 빨라. 겨우 따라가."
    },
    {
     "sp": "A",
     "en": "Do you want to study together after school?",
     "ko": "방과 후에 같이 공부할래?"
    },
    {
     "sp": "B",
     "en": "That would help me catch up. Thanks!",
     "ko": "그러면 따라잡는 데 도움이 될 거야. 고마워!"
    }
   ],
   "p1": [
    {
     "en": "I practice every day to keep up with the team.",
     "ko": "팀을 따라가려고 매일 연습해."
    },
    {
     "en": "My grandpa tries to keep up with new apps.",
     "ko": "할아버지는 새 앱을 따라가려고 애쓰셔."
    },
    {
     "en": "Keep up the good work!",
     "ko": "지금처럼 계속 잘해!"
    }
   ],
   "p2": [
    {
     "en": "I was sick for a week, so I have a lot to catch up on.",
     "ko": "일주일 아팠더니 따라잡을 게 많아."
    },
    {
     "en": "Let's walk faster to catch up with the others.",
     "ko": "더 빨리 걸어서 다른 애들을 따라잡자."
    },
    {
     "en": "If you skip practice, catching up takes twice as long.",
     "ko": "연습을 빠지면 따라잡는 데 두 배는 걸려."
    }
   ],
   "further": [
    {
     "en": "Small stores struggle to keep up with big online shops.",
     "ko": "작은 가게들은 큰 온라인 상점을 따라가느라 애써."
    },
    {
     "en": "Things change so fast that it's hard to keep up.",
     "ko": "모든 게 너무 빨리 변해서 따라가기 힘들어."
    }
   ]
  },
  "tip": {
   "title": "keep up과 catch up",
   "text": "keep up은 「나란히 계속 가다」, catch up은 「뒤에서 따라붙다」예요. 이미 늦었다면 catch up, 아직 함께 가고 있다면 keep up이에요."
  },
  "updatedAt": "2026-12-04T00:00:00.000Z"
 },
 "bm-u09": {
  "vid": "bm-u09",
  "source": "summary",
  "head": {
   "topic": "놓치지 않고 챙기는 keep track of",
   "stars": 2,
   "en": "I use a calendar to keep track of my lessons.",
   "ko": "나는 달력으로 수업 일정을 챙겨."
  },
  "intro": {
   "q": "「계속 파악하다」「기록해 두다」를 영어로 어떻게 말할까요?",
   "p": "keep track of는 여러 가지가 바뀌거나 쌓일 때 놓치지 않고 계속 알고 있거나 적어 둔다는 뜻이에요. 반대로 놓쳐서 모르게 되면 lose track of라고 해요. 시간 가는 줄 몰랐다는 말도 이 틀로 해요."
  },
  "secs": {
   "how": [
    {
     "en": "I use a calendar to keep track of my lessons.",
     "ko": "나는 달력으로 수업 일정을 챙겨."
    },
    {
     "en": "Can you keep track of the time for us?",
     "ko": "우리 대신 시간 좀 봐 줄래?"
    },
    {
     "en": "This chart keeps track of how much water I drink.",
     "ko": "이 표에 내가 물을 얼마나 마시는지 기록돼."
    }
   ],
   "dialogue": [
    {
     "sp": "A",
     "en": "Whose turn is it to feed the fish?",
     "ko": "물고기 밥 줄 차례가 누구야?"
    },
    {
     "sp": "B",
     "en": "I'm not sure. I lost track.",
     "ko": "잘 모르겠어. 놓쳤어."
    },
    {
     "sp": "A",
     "en": "Let's make a chart to keep track of it.",
     "ko": "표를 만들어서 챙기자."
    },
    {
     "sp": "B",
     "en": "Good idea. We can stick it on the fridge.",
     "ko": "좋은 생각이야. 냉장고에 붙이면 되겠다."
    }
   ],
   "p1": [
    {
     "en": "Our coach keeps track of everyone's scores.",
     "ko": "코치님은 모두의 점수를 기록해 두셔."
    },
    {
     "en": "It's hard to keep track of so many group chats.",
     "ko": "그 많은 단체 대화방을 다 챙기기 어려워."
    },
    {
     "en": "I keep track of the books I read in a notebook.",
     "ko": "읽은 책을 공책에 기록해 둬."
    }
   ],
   "p2": [
    {
     "en": "We talked so long that we lost track of time.",
     "ko": "너무 오래 이야기해서 시간 가는 줄 몰랐어."
    },
    {
     "en": "I lost track of how many cookies I ate.",
     "ko": "쿠키를 몇 개 먹었는지 세다가 놓쳤어."
    },
    {
     "en": "Don't lose track of your ticket.",
     "ko": "표 잃어버리지 않게 잘 챙겨."
    }
   ],
   "further": [
    {
     "en": "Teachers need a simple way to keep track of who has turned in homework.",
     "ko": "선생님들은 누가 숙제를 냈는지 쉽게 챙길 방법이 필요해."
    },
    {
     "en": "Hiking apps keep track of your route so you can find your way back.",
     "ko": "등산 앱은 길을 기록해 줘서 돌아오는 길을 찾을 수 있어."
    }
   ]
  },
  "tip": {
   "title": "track은 「발자취」",
   "text": "track은 지나간 자국이에요. keep track of는 「자국을 계속 따라간다」, lose track of는 「자국을 놓친다」로 그려 보면 쉽게 기억돼요."
  },
  "updatedAt": "2026-12-04T00:00:00.000Z"
 },
 "bm-u10": {
  "vid": "bm-u10",
  "keys": ["It's not about", "It's not just about", "It's about", "isn't about", "is about", "is all about", "it's all about", "isn't about", "it's about"],
  "source": "summary",
  "head": {
   "topic": "정말 중요한 것을 말하는 It's about ~",
   "stars": 2,
   "en": "It's not about the prize. It's about trying.",
   "ko": "상이 중요한 게 아니야. 도전하는 게 중요해."
  },
  "intro": {
   "q": "「중요한 건 ~야」를 영어로 어떻게 말할까요?",
   "p": "It's about ~은 「핵심은 ~이야」, It's not about ~은 「~이 중요한 게 아니야」라는 뜻이에요. 둘을 이어서 무엇이 덜 중요하고 무엇이 더 중요한지 대비해 말할 때 많이 써요. It's all about ~(결국 ~이 전부야)도 함께 익혀요."
  },
  "secs": {
   "how": [
    {
     "en": "It's not about the prize. It's about trying.",
     "ko": "상이 중요한 게 아니야. 도전하는 게 중요해."
    },
    {
     "en": "It's about helping each other.",
     "ko": "중요한 건 서로 돕는 거야."
    },
    {
     "en": "Friendship isn't about always agreeing.",
     "ko": "우정은 늘 같은 생각을 하는 게 아니야."
    }
   ],
   "dialogue": [
    {
     "sp": "A",
     "en": "We lost the debate again.",
     "ko": "토론에서 또 졌어."
    },
    {
     "sp": "B",
     "en": "But you spoke so clearly this time.",
     "ko": "그래도 이번엔 정말 또박또박 말했잖아."
    },
    {
     "sp": "A",
     "en": "I still wanted to win.",
     "ko": "그래도 이기고 싶었어."
    },
    {
     "sp": "B",
     "en": "It's not just about winning. It's about growing.",
     "ko": "이기는 것만 중요한 게 아니야. 성장하는 게 중요해."
    }
   ],
   "p1": [
    {
     "en": "It's not about how fast you read. It's about understanding.",
     "ko": "얼마나 빨리 읽느냐가 아니라 이해하는 게 중요해."
    },
    {
     "en": "Good cooking is about fresh ingredients.",
     "ko": "좋은 요리는 신선한 재료가 핵심이야."
    },
    {
     "en": "This trip is about relaxing together.",
     "ko": "이번 여행은 함께 쉬는 게 목적이야."
    }
   ],
   "p2": [
    {
     "en": "It's not about the price. It's about how it feels.",
     "ko": "값이 중요한 게 아니야. 느낌이 중요해."
    },
    {
     "en": "Leadership is about listening first.",
     "ko": "리더십은 먼저 듣는 게 핵심이야."
    },
    {
     "en": "For our team, it's all about practice.",
     "ko": "우리 팀에겐 결국 연습이 전부야."
    }
   ],
   "further": [
    {
     "en": "A birthday party isn't about the gifts; it's about the people who come.",
     "ko": "생일 파티는 선물이 아니라 와 주는 사람들이 중요해."
    },
    {
     "en": "A good story isn't about big words; it's about clear feelings.",
     "ko": "좋은 이야기는 어려운 말이 아니라 분명한 감정이 핵심이야."
    }
   ]
  },
  "tip": {
   "title": "not just ~ / also ~",
   "text": "It's not just about A. It's also about B.처럼 쓰면 「A만이 아니라 B도 중요하다」는 부드러운 말이 돼요."
  },
  "updatedAt": "2026-12-04T00:00:00.000Z"
 },
 "bm-u11": {
  "vid": "bm-u11",
  "keys": ["a good job", "a great job", "an amazing job", "a very good job"],
  "source": "summary",
  "head": {
   "topic": "잘 해낸 것을 칭찬하는 do a good job",
   "stars": 1,
   "en": "You did a good job on your poster.",
   "ko": "포스터 정말 잘 만들었다."
  },
  "intro": {
   "q": "「~을 잘했다」를 영어로 어떻게 말할까요?",
   "p": "do a good job은 일이나 과제를 잘 해냈다는 칭찬이에요. 무엇을 잘했는지는 on + 명사, of + -ing로 덧붙여요. good 자리에 great, amazing, terrible을 넣어 정도를 바꿀 수 있어요."
  },
  "secs": {
   "how": [
    {
     "en": "You did a good job on your poster.",
     "ko": "포스터 정말 잘 만들었다."
    },
    {
     "en": "She does a good job of keeping her notes neat.",
     "ko": "그 애는 필기를 깔끔하게 정리를 잘해."
    },
    {
     "en": "You're doing a great job. Keep going!",
     "ko": "정말 잘하고 있어. 계속해!"
    }
   ],
   "dialogue": [
    {
     "sp": "A",
     "en": "I finished painting the fence.",
     "ko": "울타리 칠하기 끝냈어요."
    },
    {
     "sp": "B",
     "en": "Wow, you did a good job of covering every spot.",
     "ko": "와, 빈틈없이 정말 잘 칠했구나."
    },
    {
     "sp": "A",
     "en": "It took me all morning.",
     "ko": "오전 내내 걸렸어요."
    },
    {
     "sp": "B",
     "en": "It was worth it. It looks brand new.",
     "ko": "그럴 만했어. 새것 같구나."
    }
   ],
   "p1": [
    {
     "en": "The cook did a great job with the soup.",
     "ko": "요리사가 수프를 정말 잘 만들었어."
    },
    {
     "en": "Our class did a good job of cleaning the park.",
     "ko": "우리 반은 공원 청소를 잘 해냈어."
    },
    {
     "en": "This bag does a good job of keeping things dry.",
     "ko": "이 가방은 물건이 젖지 않게 잘 지켜 줘."
    }
   ],
   "p2": [
    {
     "en": "I think I did a good job on my speech.",
     "ko": "발표를 잘한 것 같아."
    },
    {
     "en": "My little sister did a good job of feeding the cat all week.",
     "ko": "동생이 일주일 내내 고양이 밥을 잘 챙겼어."
    },
    {
     "en": "The umbrella didn't do a very good job in the strong wind.",
     "ko": "그 우산은 센 바람에서는 제 역할을 잘 못했어."
    }
   ],
   "further": [
    {
     "en": "The documentary does a great job of explaining a hard topic simply.",
     "ko": "그 다큐멘터리는 어려운 주제를 쉽게 잘 설명해."
    },
    {
     "en": "Whoever planned the festival did an amazing job with the details.",
     "ko": "축제를 계획한 사람은 세세한 부분까지 정말 잘 챙겼어."
    }
   ]
  },
  "tip": {
   "title": "칭찬은 구체적으로",
   "text": "그냥 Good job!보다 You did a good job of ~ing처럼 무엇을 잘했는지 붙이면 칭찬이 더 진심으로 들려요."
  },
  "updatedAt": "2026-12-04T00:00:00.000Z"
 },
 "bm-u12": {
  "vid": "bm-u12",
  "source": "summary",
  "head": {
   "topic": "버리지 않고 쓰는 make use of",
   "stars": 2,
   "en": "Let's make use of these empty jars.",
   "ko": "이 빈 병들을 활용하자."
  },
  "intro": {
   "q": "「활용하다」를 영어로 어떻게 말할까요?",
   "p": "make use of는 가진 것을 버리지 않고 쓸모 있게 쓴다는 뜻이에요. 잘 활용하면 make good use of, 더 잘 활용했어야 했다면 make better use of라고 해요. make the most of는 「최대한 살리다」예요."
  },
  "secs": {
   "how": [
    {
     "en": "Let's make use of these empty jars.",
     "ko": "이 빈 병들을 활용하자."
    },
    {
     "en": "We can make use of the extra paper for drawing.",
     "ko": "남는 종이는 그림 그릴 때 활용할 수 있어."
    },
    {
     "en": "She makes good use of her free periods.",
     "ko": "그 애는 빈 시간을 잘 활용해."
    }
   ],
   "dialogue": [
    {
     "sp": "A",
     "en": "What should we do with this old blanket?",
     "ko": "이 낡은 담요는 어떻게 할까?"
    },
    {
     "sp": "B",
     "en": "Wait, I have an idea for it.",
     "ko": "잠깐, 그걸로 할 게 생각났어."
    },
    {
     "sp": "A",
     "en": "Really? How can we make use of it?",
     "ko": "정말? 어떻게 활용할 수 있는데?"
    },
    {
     "sp": "B",
     "en": "Sure. It'll make a perfect bed for the dog.",
     "ko": "그럼. 강아지 침대로 딱이야."
    }
   ],
   "p1": [
    {
     "en": "I make use of my bus ride to review words.",
     "ko": "버스 타는 시간에 단어를 복습해."
    },
    {
     "en": "The school made use of the empty room as a reading corner.",
     "ko": "학교는 빈 교실을 독서 공간으로 활용했어."
    },
    {
     "en": "Make good use of the time you have left.",
     "ko": "남은 시간을 잘 활용해."
    }
   ],
   "p2": [
    {
     "en": "The farmer makes use of rainwater for his garden.",
     "ko": "그 농부는 빗물을 텃밭에 활용해."
    },
    {
     "en": "Grandma makes use of every bit of the vegetables.",
     "ko": "할머니는 채소를 조금도 버리지 않고 쓰셔."
    },
    {
     "en": "Let's make the most of our last day here.",
     "ko": "여기서의 마지막 날을 최대한 즐기자."
    }
   ],
   "further": [
    {
     "en": "Smart designers make use of every corner in a small apartment.",
     "ko": "똑똑한 디자이너는 작은 집의 구석구석을 활용해."
    },
    {
     "en": "He has a lot of talent, but he isn't making full use of it.",
     "ko": "그 애는 재능이 많은데 다 살리지 못하고 있어."
    }
   ]
  },
  "tip": {
   "title": "use를 두 번 쓰지 않아요",
   "text": "make use of에서 use는 명사예요. 「잘」을 넣을 때는 make good use of처럼 use 앞에 good을 넣어요."
  },
  "updatedAt": "2026-12-04T00:00:00.000Z"
 },
 "bm-u13": {
  "vid": "bm-u13",
  "keys": ["worth of"],
  "source": "summary",
  "head": {
   "topic": "값이나 시간만큼의 양을 말하는 's worth of",
   "stars": 2,
   "en": "I bought five dollars' worth of stickers.",
   "ko": "스티커를 5달러어치 샀어."
  },
  "intro": {
   "q": "「~어치」「~분량」을 영어로 어떻게 말할까요?",
   "p": "금액이나 시간 뒤에 's worth of를 붙이면 「그만큼의 양」이 돼요. 금액이면 「~어치」, 시간이면 「~치 분량」이에요. 복수 명사 뒤에는 dollars' worth처럼 아포스트로피만 붙여요."
  },
  "secs": {
   "how": [
    {
     "en": "I bought five dollars' worth of stickers.",
     "ko": "스티커를 5달러어치 샀어."
    },
    {
     "en": "We packed two days' worth of clothes.",
     "ko": "이틀 치 옷을 쌌어."
    },
    {
     "en": "That's a year's worth of photos on my phone.",
     "ko": "그건 내 휴대폰에 있는 1년 치 사진이야."
    }
   ],
   "dialogue": [
    {
     "sp": "A",
     "en": "Why is your backpack so heavy?",
     "ko": "가방이 왜 그렇게 무거워?"
    },
    {
     "sp": "B",
     "en": "I have a week's worth of books in it.",
     "ko": "일주일 치 책이 들어 있어."
    },
    {
     "sp": "A",
     "en": "You don't need all of them today.",
     "ko": "오늘 그게 다 필요하진 않잖아."
    },
    {
     "sp": "B",
     "en": "You're right. I'll leave some in my locker.",
     "ko": "맞아. 몇 권은 사물함에 둘게."
    }
   ],
   "p1": [
    {
     "en": "He gave me ten dollars' worth of snacks.",
     "ko": "그 애가 나한테 10달러어치 간식을 줬어."
    },
    {
     "en": "The storm knocked out a whole day's worth of power.",
     "ko": "폭풍 때문에 하루 내내 전기가 나갔어."
    },
    {
     "en": "She brought a summer's worth of stories from her trip.",
     "ko": "그 애는 여행에서 여름 내내의 이야기를 가득 가져왔어."
    }
   ],
   "p2": [
    {
     "en": "This box holds a month's worth of cat food.",
     "ko": "이 상자에는 한 달 치 고양이 사료가 들어 있어."
    },
    {
     "en": "We drank a week's worth of juice in two days.",
     "ko": "우리는 일주일 치 주스를 이틀 만에 마셨어."
    },
    {
     "en": "I have three days' worth of homework to finish.",
     "ko": "끝내야 할 숙제가 사흘 치나 있어."
    }
   ],
   "further": [
    {
     "en": "The library received thousands of dollars' worth of new books.",
     "ko": "도서관에 수천 달러어치 새 책이 들어왔어."
    },
    {
     "en": "Scientists collected ten years' worth of weather data.",
     "ko": "과학자들은 10년 치 날씨 자료를 모았어."
    }
   ]
  },
  "tip": {
   "title": "아포스트로피 자리",
   "text": "a dollar's worth(단수), five dollars' worth(복수)처럼 아포스트로피 자리가 달라요. 말할 때는 둘 다 「달러즈 워스」처럼 들려요."
  },
  "updatedAt": "2026-12-04T00:00:00.000Z"
 },
 "bm-u14": {
  "vid": "bm-u14",
  "source": "summary",
  "head": {
   "topic": "상황에 달렸다고 말하는 depend on",
   "stars": 1,
   "en": "It depends on how tired I am.",
   "ko": "내가 얼마나 피곤한지에 따라 달라."
  },
  "intro": {
   "q": "「~에 따라 달라」를 영어로 어떻게 말할까요?",
   "p": "It depends.는 「상황에 따라 달라」라는 짧은 대답이에요. 무엇에 달렸는지는 on 뒤에 붙여요(It depends on ~). depend on + 사람은 「~에게 기대다, 믿다」라는 뜻도 있어요. depending on ~은 「~에 따라」예요."
  },
  "secs": {
   "how": [
    {
     "en": "It depends on how tired I am.",
     "ko": "내가 얼마나 피곤한지에 따라 달라."
    },
    {
     "en": "It depends on the traffic.",
     "ko": "교통 상황에 따라 달라."
    },
    {
     "en": "You can always depend on your sister.",
     "ko": "언니는 언제든 믿고 기대도 돼."
    }
   ],
   "dialogue": [
    {
     "sp": "A",
     "en": "Are you coming to the park on Saturday?",
     "ko": "토요일에 공원에 올 거야?"
    },
    {
     "sp": "B",
     "en": "It depends.",
     "ko": "상황 봐서."
    },
    {
     "sp": "A",
     "en": "On what?",
     "ko": "뭐에 따라?"
    },
    {
     "sp": "B",
     "en": "On whether I finish my project on Friday.",
     "ko": "금요일에 과제를 끝내느냐에 따라."
    }
   ],
   "p1": [
    {
     "en": "It depends on which bus comes first.",
     "ko": "어느 버스가 먼저 오느냐에 따라 달라."
    },
    {
     "en": "Our plan depends on the weather.",
     "ko": "우리 계획은 날씨에 달렸어."
    },
    {
     "en": "How long it takes depends on the line.",
     "ko": "얼마나 걸릴지는 줄에 따라 달라."
    }
   ],
   "p2": [
    {
     "en": "Prices change depending on the season.",
     "ko": "가격은 계절에 따라 바뀌어."
    },
    {
     "en": "Well, that depends.",
     "ko": "글쎄, 그건 상황에 따라 달라."
    },
    {
     "en": "The team depends on her to score goals.",
     "ko": "팀은 골을 넣는 데 그 애를 믿고 기대."
    }
   ],
   "further": [
    {
     "en": "Whether we can go camping depends on whether the campsite is open.",
     "ko": "캠핑을 갈 수 있는지는 캠핑장이 여는지에 달렸어."
    },
    {
     "en": "The best study method depends on the person and the subject.",
     "ko": "가장 좋은 공부법은 사람과 과목에 따라 달라."
    }
   ]
  },
  "tip": {
   "title": "depend on 뒤에 문장을 붙이려면",
   "text": "It depends on 뒤에 how, what, whether 같은 말을 붙이면 문장 전체를 기준으로 쓸 수 있어요. It depends on whether it rains.처럼요."
  },
  "updatedAt": "2026-12-04T00:00:00.000Z"
 },
 "bm-u15": {
  "vid": "bm-u15",
  "source": "summary",
  "head": {
   "topic": "어느 정도는 인정하는 on some level",
   "stars": 3,
   "en": "On some level, I knew this day would come.",
   "ko": "마음 한편으로는 이날이 올 줄 알았어."
  },
  "intro": {
   "q": "「어느 정도는」「마음 한편으로는」을 영어로 어떻게 말할까요?",
   "p": "on some level은 겉으로 말하진 않았지만 속으로는 어느 정도 알거나 느끼고 있었다고 할 때 써요. 비슷하게 to an extent(어느 정도까지만), in some ways(어떤 면에서는), on many levels(여러 면에서)처럼 정도를 나타내는 말도 함께 익혀요."
  },
  "secs": {
   "how": [
    {
     "en": "On some level, I knew this day would come.",
     "ko": "마음 한편으로는 이날이 올 줄 알았어."
    },
    {
     "en": "I understand his choice on some level.",
     "ko": "어느 정도는 그 애 선택이 이해돼."
    },
    {
     "en": "On some level, everyone wants to feel useful.",
     "ko": "어느 정도는 누구나 쓸모 있다고 느끼고 싶어 해."
    }
   ],
   "dialogue": [
    {
     "sp": "A",
     "en": "Were you surprised that the shop closed?",
     "ko": "그 가게가 문 닫아서 놀랐어?"
    },
    {
     "sp": "B",
     "en": "Not really. It was always empty.",
     "ko": "별로. 늘 손님이 없었거든."
    },
    {
     "sp": "A",
     "en": "So you saw it coming?",
     "ko": "그럼 그럴 줄 알았던 거야?"
    },
    {
     "sp": "B",
     "en": "On some level, yes. But I'll still miss it.",
     "ko": "어느 정도는. 그래도 아쉬울 거야."
    }
   ],
   "p1": [
    {
     "en": "On some level, my dog seems to know when I'm sad.",
     "ko": "우리 개는 내가 슬플 때 어느 정도는 아는 것 같아."
    },
    {
     "en": "On some level, I was relieved when the trip was canceled.",
     "ko": "여행이 취소됐을 때 마음 한편으론 안도했어."
    },
    {
     "en": "On some level, the quiet kid in class understands everyone best.",
     "ko": "어느 정도는 반의 조용한 아이가 모두를 가장 잘 이해해."
    }
   ],
   "p2": [
    {
     "en": "The plan works, but only to an extent.",
     "ko": "그 계획은 효과가 있지만 어느 정도까지만이야."
    },
    {
     "en": "In some ways, the new school is better.",
     "ko": "어떤 면에서는 새 학교가 더 나아."
    },
    {
     "en": "Moving changed our family on many levels.",
     "ko": "이사는 여러 면에서 우리 가족을 바꿨어."
    }
   ],
   "further": [
    {
     "en": "On some level, the movie is really about letting go of the past.",
     "ko": "어느 정도는 그 영화는 과거를 떠나보내는 이야기야."
    },
    {
     "en": "Living in the countryside is harder in some ways and easier in others.",
     "ko": "시골살이는 어떤 면에서는 더 힘들고 다른 면에서는 더 쉬워."
    }
   ]
  },
  "tip": {
   "title": "level의 느낌",
   "text": "level은 「층」이에요. on some level은 「마음속 어느 한 층에서는」이라는 그림이라, 겉으로 드러나지 않은 생각을 말할 때 잘 어울려요."
  },
  "updatedAt": "2026-12-04T00:00:00.000Z"
 }
});
