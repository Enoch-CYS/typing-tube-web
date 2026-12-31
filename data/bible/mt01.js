// 📖 영어 성경 — 마태복음 1장. docs/자료/영어성경/만들기.py 가 만든 파일입니다(본문을 손으로 고치지 않기).
// 영문: Berean Standard Bible(퍼블릭 도메인) · 한글 ko: 성경전서 개역한글판, 대한성서공회(한 글자도 고치지 않음)
// easy(쉬운 풀이)·notes(숙어)는 새로 쓴 글이며 윤석 님이 확인한 것만 넣습니다.
window.TT = window.TT || {};
(TT.bible = TT.bible || []).push({
  code: "mt", book: "마태복음", no: 1,
  days: [{"from": 1, "to": 11, "title": "아브라함에서 포로로 갈 때까지"}, {"from": 12, "to": 17, "title": "포로 이후 그리스도까지"}, {"from": 18, "to": 25, "title": "예수님의 나심"}],
  verses: [
    {"v": 1, "en": "This is the record of the genealogy of Jesus Christ, the son of David, the son of Abraham:", "ko": "아브라함과 다윗의 자손 예수 그리스도의 세계라", "easy": "「세계」는 온 세상이 아니라, 조상부터 이어진 집안의 차례를 적은 것이에요. 요즘 말로 족보예요."},
    {"v": 2, "en": "Abraham was the father of Isaac, Isaac the father of Jacob, and Jacob the father of Judah and his brothers.", "ko": "아브라함이 이삭을 낳고 이삭은 야곱을 낳고 야곱은 유다와 그의 형제를 낳고", "easy": "이제부터 예수님의 조상들 이름이 이어져요. 하나님이 아브라함에게 하신 약속이 예수님에게까지 이어진 것을 보여 줘요."},
    {"v": 3, "en": "Judah was the father of Perez and Zerah by Tamar, Perez the father of Hezron, and Hezron the father of Ram.", "ko": "유다는 다말에게서 베레스와 세라를 낳고 베레스는 헤스론을 낳고 헤스론은 람을 낳고", "easy": "「다말」은 여자의 이름이에요. 그때 족보에는 여자의 이름을 잘 적지 않았는데, 마태는 몇 사람을 적었어요."},
    {"v": 4, "en": "Ram was the father of Amminadab, Amminadab the father of Nahshon, and Nahshon the father of Salmon.", "ko": "람은 아미나답을 낳고 아미나답은 나손을 낳고 나손은 살몬을 낳고"},
    {"v": 5, "en": "Salmon was the father of Boaz by Rahab, Boaz the father of Obed by Ruth, Obed the father of Jesse,", "ko": "살몬은 라합에게서 보아스를 낳고 보아스는 룻에게서 오벳을 낳고 오벳은 이새를 낳고", "easy": "「라합」과 「룻」은 다른 민족에서 온 여자들이에요. 하나님은 다른 민족 사람도 예수님의 집안에 들어오게 하셨어요."},
    {"v": 6, "en": "and Jesse the father of David the king. Next: David was the father of Solomon by Uriah’s wife,", "ko": "이새는 다윗왕을 낳으니라 다윗은 우리야의 아내에게서 솔로몬을 낳고", "easy": "「우리야의 아내」는 밧세바예요. 다윗이 큰 잘못을 저지른 일을 떠올리게 해요. 하나님은 잘못이 있는 사람들의 집안을 통해서도 구원자를 보내셨어요."},
    {"v": 7, "en": "Solomon the father of Rehoboam, Rehoboam the father of Abijah, and Abijah the father of Asa.", "ko": "솔로몬은 르호보암을 낳고 르호보암은 아비야를 낳고 아비야는 아사를 낳고"},
    {"v": 8, "en": "Asa was the father of Jehoshaphat, Jehoshaphat the father of Joram, and Joram the father of Uzziah.", "ko": "아사는 여호사밧을 낳고 여호사밧은 요람을 낳고 요람은 웃시야를 낳고"},
    {"v": 9, "en": "Uzziah was the father of Jotham, Jotham the father of Ahaz, and Ahaz the father of Hezekiah.", "ko": "웃시야는 요담을 낳고 요담은 아하스를 낳고 아하스는 히스기야를 낳고"},
    {"v": 10, "en": "Hezekiah was the father of Manasseh, Manasseh the father of Amon, Amon the father of Josiah,", "ko": "히스기야는 므낫세를 낳고 므낫세는 아몬을 낳고 아몬은 요시야를 낳고"},
    {"v": 11, "en": "and Josiah the father of Jeconiah and his brothers at the time of the exile to Babylon.", "ko": "바벨론으로 이거할 때에 요시야는 여고냐와 그의 형제를 낳으니라", "easy": "「이거하다」는 옮겨 가서 산다는 뜻이에요. 이스라엘 사람들이 전쟁에 져서 바벨론으로 끌려간 일이에요."},
    {"v": 12, "en": "After the exile to Babylon: Jeconiah was the father of Shealtiel, Shealtiel the father of Zerubbabel,", "ko": "바벨론으로 이거한 후에 여고냐는 스알디엘을 낳고 스알디엘은 스룹바벨을 낳고"},
    {"v": 13, "en": "Zerubbabel the father of Abiud, Abiud the father of Eliakim, and Eliakim the father of Azor.", "ko": "스룹바벨은 아비훗을 낳고 아비훗은 엘리아김을 낳고 엘리아김은 아소르를 낳고"},
    {"v": 14, "en": "Azor was the father of Zadok, Zadok the father of Achim, and Achim the father of Eliud.", "ko": "아소르는 사독을 낳고 사독은 아킴을 낳고 아킴은 엘리웃을 낳고"},
    {"v": 15, "en": "Eliud was the father of Eleazar, Eleazar the father of Matthan, Matthan the father of Jacob,", "ko": "엘리웃은 엘르아살을 낳고 엘르아살은 맛단을 낳고 맛단은 야곱을 낳고"},
    {"v": 16, "en": "and Jacob the father of Joseph, the husband of Mary, of whom was born Jesus, who is called Christ.", "ko": "야곱은 마리아의 남편 요셉을 낳았으니 마리아에게서 그리스도라 칭하는 예수가 나시니라", "easy": "「칭하다」는 부른다는 뜻이에요. 다른 사람은 「누가 누구를 낳고」라고 적었지만, 예수님은 「마리아에게서 나셨다」고만 적었어요."},
    {"v": 17, "en": "In all, then, there were fourteen generations from Abraham to David, fourteen from David to the exile to Babylon, and fourteen from the exile to the Christ.", "ko": "그런즉 모든 대 수가 아브라함부터 다윗까지 열 네 대요 다윗부터 바벨론으로 이거할 때까지 열 네 대요 바벨론으로 이거한 후부터 그리스도까지 열 네 대러라", "easy": "「대」는 집안에서 이어지는 한 세대예요. 마태는 외우기 쉽도록 열네 대씩 세 묶음으로 간추린 것으로 보아요.", "notes": [{"en": "in all", "ko": "모두 합해서"}]},
    {"v": 18, "en": "This is how the birth of Jesus Christ came about: His mother Mary was pledged in marriage to Joseph, but before they came together, she was found to be with child through the Holy Spirit.", "ko": "예수 그리스도의 나심은 이러하니라 그 모친 마리아가 요셉과 정혼하고 동거하기 전에 성령으로 잉태된 것이 나타났더니", "easy": "「정혼하다」는 결혼하기로 굳게 약속한다는 뜻이에요. 「잉태되다」는 아기가 배 속에 생긴다는 뜻이에요. 예수님은 사람의 힘이 아니라 성령님의 능력으로 생기셨어요.", "notes": [{"en": "came about", "ko": "일어났다, 이루어졌다"}, {"en": "with child", "ko": "아기를 가진"}]},
    {"v": 19, "en": "Because Joseph her husband was a righteous man and was unwilling to disgrace her publicly, he resolved to divorce her quietly.", "ko": "그 남편 요셉은 의로운 사람이라 저를 드러내지 아니하고 가만히 끊고자하여", "easy": "「가만히 끊다」는 조용히 약속을 없던 일로 한다는 뜻이에요. 그때의 정혼은 결혼과 같아서 영어 성경은 「이혼」으로 옮겼어요. 요셉은 마리아가 창피를 당하지 않게 하려고 했어요."},
    {"v": 20, "en": "But after he had pondered these things, an angel of the Lord appeared to him in a dream and said, “Joseph, son of David, do not be afraid to embrace Mary as your wife, for the One conceived in her is from the Holy Spirit.", "ko": "이 일을 생각할 때에 주의 사자가 현몽하여 가로되 다윗의 자손 요셉아 네 아내 마리아 데려오기를 무서워 말라 저에게 잉태된 자는 성령으로 된 것이라", "easy": "「사자」는 여기서 짐승이 아니라 하나님이 보내신 천사예요. 「현몽하다」는 꿈에 나타난다는 뜻이에요.", "notes": [{"en": "in a dream", "ko": "꿈에"}]},
    {"v": 21, "en": "She will give birth to a Son, and you are to give Him the name Jesus, because He will save His people from their sins.”", "ko": "아들을 낳으리니 이름을 예수라 하라 이는 그가 자기 백성을 저희 죄에서 구원할 자이심이라 하니라", "easy": "「예수」라는 이름에는 「하나님이 구원하신다」는 뜻이 담겨 있어요.", "notes": [{"en": "give birth to", "ko": "~을 낳다"}]},
    {"v": 22, "en": "All this took place to fulfill what the Lord had said through the prophet:", "ko": "이 모든 일의 된 것은 주께서 선지자로 하신 말씀을 이루려 하심이니 가라사대", "easy": "「선지자」는 하나님의 말씀을 전하던 사람이에요. 여기서는 이사야를 말해요.", "notes": [{"en": "took place", "ko": "일어났다"}]},
    {"v": 23, "en": "“Behold, the virgin will be with child and will give birth to a son, and they will call Him Immanuel” (which means, “God with us”).", "ko": "보라 처녀가 잉태하여 아들을 낳을 것이요 그 이름은 임마누엘이라 하리라 하셨으니 이를 번역한즉 하나님이 우리와 함께 계시다 함이라", "easy": "「처녀」는 아직 결혼하지 않은 여자예요. 예수님이 오셔서 하나님이 우리와 함께 계시게 되었다는 말씀이에요."},
    {"v": 24, "en": "When Joseph woke up, he did as the angel of the Lord had commanded him, and embraced Mary as his wife.", "ko": "요셉이 잠을 깨어 일어나서 주의 사자의 분부대로 행하여 그 아내를 데려왔으나", "easy": "「분부」는 하라고 이른 말이에요. 요셉은 하나님의 말씀을 듣고 그대로 따랐어요.", "notes": [{"en": "woke up", "ko": "잠에서 깼다"}]},
    {"v": 25, "en": "But he had no union with her until she gave birth to a Son. And he gave Him the name Jesus.", "ko": "아들을 낳기까지 동침치 아니하더니 낳으매 이름을 예수라 하니라", "easy": "「동침하다」는 부부로 함께 지낸다는 뜻이에요."}
  ]
});
