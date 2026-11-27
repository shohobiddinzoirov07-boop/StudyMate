# StudyMate

Kasrlar, Present Simple va JavaScript asoslari bo‘yicha o‘quv mashqi. Har bir mavzuda qisqa izoh, ishlangan misol va 5 ta savol bor.

## Ishga tushirish

1. ZIP faylni oching va loyiha papkasini VS Code’da oching.
2. Live Server (Ritwick Dey) kengaytmasini o‘rnating.
3. `index.html` faylini o‘ng tugma bilan bosib, **Open with Live Server** ni tanlang.
4. Tarixni tekshirish uchun shu brauzer va shu localhost manzilidan foydalaning.

Ilova oddiy HTML, CSS va JavaScript bilan ishlaydi. API kaliti va tashqi kutubxonalar kerak emas.

## Kod qanday ishlaydi?

- `index.html` sahifalarni joylashtiradi va avval `data.js`, keyin `app.js` ni yuklaydi.
- `style.css` kartalar, variantlar va telefon ko‘rinishini boshqaradi.
- `data.js` dagi `TOPICS` ro‘yxatida 15 ta savol bor. `correctIndex` 0 dan boshlanadi.
- `app.js` har savolda oxirgi belgilangan variantni saqlaydi. Yakunda tanlovlar `correctIndex` bilan solishtiriladi. Har bir to‘g‘ri javob 20 foizga teng. `localStorage` oxirgi 5 ta natijani saqlaydi.

## Manbalar va yordam qaydi

Dizayn uchun imtihon ZIP’idagi `UI_maket_kodi` ishlatildi. Savollar loyiha papkasidagi `data.js` dan olindi. Kasrlar savollari imtihon namunasiga asoslangan. ChatGPT sahifalarni ulash, javob tahlili va tarix mantiqini yaxshilash hamda yo‘riqnoma yozishda ishlatildi.

`Gemini_promptlar.txt` — topshiriq bilan berilgan 3 ta prompt namunasi. O‘zingiz Gemini’da ishlatgan promptlarni va qaysi javoblarni tekshirganingizni qayd qiling. Savollarni ustoz bilan tekshirgach, sana va tuzatishlarni yozing.

## Demo ssenariysi (75 soniya)

- **0–12 soniya.** Bosh sahifada uchta mavzuni ko‘rsating. Kasrlarni tanlab, izoh va misolni oching.
- **12–38 soniya.** Testni boshlang. Javob belgilanmaganda “Keyingi savol” o‘chiq turishini ko‘rsating. Birinchi savolda avval boshqa variantni, keyin C ni tanlang. Qolgan savollarga B, D, A, B javoblarini bering.
- **38–55 soniya.** 3/5 va 60% natijani ko‘rsating. Bitta xato savolda tanlovingiz, to‘g‘ri javob va izohni o‘qing.
- **55–75 soniya.** “Yana ishlash” tugmasini bosib, birinchi savolga qaytganingizni ko‘rsating. Bosh sahifaga o‘ting va brauzerni yangilab, 60% natija tarixda qolganini ko‘rsating.

Himoyaga mashq uchun `selectOption`, `finishQuiz` va `saveHistory` funksiyalarini navbat bilan tushuntiring. Keyin mustaqil ravishda 80% yoki undan yuqori natijada “Ajoyib!” yozuvini chiqarib ko‘ring.
