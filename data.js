// StudyMate — 3 ta mavzu, har birida 5 tadan savol.
const TOPICS = [
  {
    "id": "kasrlar",
    "title": "Kasrlar",
    "subject": "Matematika",
    "icon": "½",
    "summary": "Kasr butunning teng qismlarini bildiradi: yuqoridagi son surat, pastdagi son maxraj deyiladi. Maxrajlari teng kasrlarda suratlarni qo‘shamiz yoki ayiramiz; maxrajlar turlicha bo‘lsa, avval ularni tenglashtiramiz. Kasrni butun songa ko‘paytirishda suratni shu songa ko‘paytiramiz, maxrajni o‘zgartirmaymiz. Surat va maxrajni bir xil noldan farqli songa ko‘paytirish yoki bo‘lish kasr qiymatini o‘zgartirmaydi. Biror miqdorning choragini topish uchun uni 4 ga bo‘lamiz.",
    "example": "1/2 + 1/4 ni hisoblaymiz. 1/2 = 2/4. Endi 2/4 + 1/4 = 3/4.",
    "questions": [
      {
        "id": "kasrlar-q1",
        "question": "1/2 + 1/4 nechaga teng?",
        "options": ["1/4", "1/2", "3/4", "1"],
        "correctIndex": 2,
        "explanation": "1/2 = 2/4. Shuning uchun 2/4 + 1/4 = 3/4."
      },
      {
        "id": "kasrlar-q2",
        "question": "3/4 - 1/4 nechaga teng?",
        "options": ["1/4", "1/2", "3/4", "1"],
        "correctIndex": 1,
        "explanation": "3/4 - 1/4 = 2/4. 2/4 ni qisqartirsak, 1/2 bo‘ladi."
      },
      {
        "id": "kasrlar-q3",
        "question": "2/3 ni 2 ga ko‘paytirsak, qanday kasr chiqadi?",
        "options": ["2/6", "4/6", "2/3", "4/3"],
        "correctIndex": 3,
        "explanation": "Kasrni 2 ga ko‘paytirishda suratni 2 ga ko‘paytiramiz: (2 × 2)/3 = 4/3."
      },
      {
        "id": "kasrlar-q4",
        "question": "Qaysi kasr 1/2 ga teng?",
        "options": ["1/4", "2/4", "3/4", "2/3"],
        "correctIndex": 1,
        "explanation": "1/2 ning surati va maxrajini 2 ga ko‘paytirsak, 2/4 hosil bo‘ladi."
      },
      {
        "id": "kasrlar-q5",
        "question": "8 ta olmaning choragi, ya’ni 1/4 qismi nechta olma?",
        "options": ["1 ta", "4 ta", "2 ta", "8 ta"],
        "correctIndex": 2,
        "explanation": "Chorakni topish uchun 8 ni 4 ga bo‘lamiz: 8 ÷ 4 = 2."
      }
    ]
  },
  {
    "id": "present-simple",
    "title": "Present Simple",
    "subject": "Ingliz tili",
    "icon": "Aa",
    "summary": "Present Simple kundalik yoki takrorlanuvchi ishlarni ifodalaydi. I, you, we, they bilan fe’l asosiy shaklda keladi, he, she, it bilan esa odatda -s yoki -es qo‘shiladi. Inkor gaplarda don’t yoki doesn’t dan keyin fe’l asosiy shaklda keladi. So‘roq gaplarda Do yoki Does gap boshida keladi va asosiy fe’l o‘zgarmaydi.",
    "example": "She plays tennis every Sunday. — U yakshanba kuni tennis o‘ynaydi. (she + play + s)",
    "questions": [
      {
        "id": "ps-q1",
        "question": "He ___ to school every day.",
        "options": ["go", "goes", "going", "went"],
        "correctIndex": 1,
        "explanation": "He bilan go fe’liga -es qo‘shiladi: go → goes."
      },
      {
        "id": "ps-q2",
        "question": "Qaysi gap TO‘G‘RI?",
        "options": ["I likes tea.", "She like tea.", "They like tea.", "He like tea."],
        "correctIndex": 2,
        "explanation": "they bilan fe’l o‘zgarmaydi: They like tea."
      },
      {
        "id": "ps-q3",
        "question": "We ___ at home on Sundays.",
        "options": ["stays", "stay", "staying", "to stay"],
        "correctIndex": 1,
        "explanation": "we bilan fe’l o‘zgarishsiz qoladi: stay."
      },
      {
        "id": "ps-q4",
        "question": "Does she ___ coffee?",
        "options": ["likes", "like", "liking", "to like"],
        "correctIndex": 1,
        "explanation": "Does bilan so‘roqda fe’l asosiy shaklda keladi: like."
      },
      {
        "id": "ps-q5",
        "question": "They ___ play football on Mondays.",
        "options": ["doesn't", "don't", "isn't", "aren't"],
        "correctIndex": 1,
        "explanation": "they bilan inkor don’t bilan yasaladi: don't."
      }
    ]
  },
  {
    "id": "javascript-asoslari",
    "title": "JavaScript asoslari",
    "subject": "Dasturlash",
    "icon": "JS",
    "summary": "O‘zgaruvchi qiymatga nom beradi: let bilan e’lon qilingan nomga yangi qiymat berish mumkin, const bilan e’lon qilingan nomga esa qayta qiymat berib bo‘lmaydi. if/else shartga qarab qaysi kod bajarilishini tanlaydi. Funksiya qayta chaqirish mumkin bo‘lgan kod blokidir. Massiv tartiblangan ro‘yxat bo‘lib, birinchi elementi 0 indeksda joylashadi. Arifmetik ifodada ko‘paytirish qo‘shishdan oldin bajariladi.",
    "example": "let yosh = 14; if (yosh >= 14) { console.log('O‘quvchi'); } else { console.log('Kichik'); }",
    "questions": [
      {
        "id": "js-q1",
        "question": "Qaysi kalit so‘z bilan e’lon qilingan nomga qayta qiymat berib bo‘lmaydi?",
        "options": ["let", "var", "const", "change"],
        "correctIndex": 2,
        "explanation": "const bilan e’lon qilingan nomga qaytadan qiymat tayinlab bo‘lmaydi."
      },
      {
        "id": "js-q2",
        "question": "let a = [10, 20, 30]; a[1] nechaga teng?",
        "options": ["10", "20", "30", "1"],
        "correctIndex": 1,
        "explanation": "Massiv indekslari 0 dan boshlanadi: a[0]=10, a[1]=20, a[2]=30."
      },
      {
        "id": "js-q3",
        "question": "5 > 3 ifodaning qiymati nima?",
        "options": ["true", "false", "5", "3"],
        "correctIndex": 0,
        "explanation": "5 haqiqatan 3 dan katta, shuning uchun natija true."
      },
      {
        "id": "js-q4",
        "question": "Qaysi belgi funksiya tanasini boshlaydi?",
        "options": ["(", ")", "{", ";"],
        "correctIndex": 2,
        "explanation": "Funksiya tanasi { belgisi bilan boshlanadi va } bilan tugaydi."
      },
      {
        "id": "js-q5",
        "question": "console.log(2 + 3 * 4) natijasi necha?",
        "options": ["20", "14", "11", "24"],
        "correctIndex": 1,
        "explanation": "Avval ko‘paytirish: 3 * 4 = 12, keyin 2 + 12 = 14."
      }
    ]
  }
];
