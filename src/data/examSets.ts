import { ExamSet } from "@/types/exam";

export const EXAM_SETS: ExamSet[] = [
  {
    id: "real-exam-16-12-2026",
    title: "Real Exam · 16.12.2026",
    subtitle: "City vs Village · Clothes, Pets & Music · Failure · Free University",
    date: "16.12.2026",
    level: "B2 Multi-Level",
    part1_1: [
      {
        id: "p11-q1",
        topic: "Clothes",
        question: "What type of clothes do you usually wear?",
        prepSeconds: 10,
        speakSeconds: 30,
        sampleAnswer:
          "I'm more of a casual dresser, to be honest. On weekdays I usually wear jeans, a plain shirt and comfortable trainers, because I spend most of the day on my feet. For special occasions like weddings, I dress up in a suit, but in general I prefer clothes that are practical rather than fashionable.",
        keyPhrases: ["casual dresser", "on my feet", "dress up", "practical"]
      },
      {
        id: "p11-q2",
        topic: "Pets",
        question: "Do you have a pet?",
        prepSeconds: 10,
        speakSeconds: 30,
        sampleAnswer:
          "Yes, I do. We have a cat called Mosh, and she's been part of the family for about three years. She's quite lazy and spends most of the day curled up on the sofa, but she always greets me at the door when I come home. Looking after her has also taught me to be more responsible.",
        keyPhrases: ["part of the family", "curled up", "greets me at the door", "responsible"]
      },
      {
        id: "p11-q3",
        topic: "Music",
        question: "What kind of music do you listen to?",
        prepSeconds: 10,
        speakSeconds: 30,
        sampleAnswer:
          "I listen to a wide range of music, but my favourite is pop and some Uzbek songs. I usually put on something upbeat in the morning to get me going, and when I'm studying I prefer calm instrumental music because it helps me stay focused.",
        keyPhrases: ["a wide range of", "upbeat", "get me going", "stay focused"]
      }
    ],
    part1_2: {
      topic: "City Life vs Village Life",
      picture1: {
        label: "Picture 1 — City Life",
        imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=80",
        alt: "Young woman getting on a city bus on a busy street"
      },
      picture2: {
        label: "Picture 2 — Village Life",
        imageUrl: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=900&q=80",
        alt: "Man working in a fresh vegetable garden in the countryside"
      },
      questions: [
        {
          id: "p12-q1",
          question: "What do you see in these pictures?",
          prepSeconds: 10,
          speakSeconds: 45,
          sampleAnswer:
            "In the first picture, I can see a young woman getting on a bus on a busy street in a big city. She's carrying a backpack and seems to be in a hurry, probably on her way to work or university. In the second picture, a man is working in a vegetable garden in the countryside. He's picking fresh vegetables and looks calm and relaxed. The main difference is that the first picture shows the fast pace of city life, while the second one shows a much slower and calmer lifestyle close to nature, with plenty of fresh air.",
          keyPhrases: ["busy street", "in a hurry", "vegetable garden", "fast pace of city life", "slower and calmer lifestyle", "fresh air"]
        },
        {
          id: "p12-q2",
          question: "What are the advantages of living in a village?",
          prepSeconds: 10,
          speakSeconds: 30,
          sampleAnswer:
            "First of all, village life is much healthier. The air is clean, there's hardly any traffic, and people often walk or cycle instead of driving. Also, people in villages usually know each other well, so there's a strong sense of community, and the cost of living is much lower than in the city.",
          keyPhrases: ["healthier", "hardly any traffic", "sense of community", "cost of living"]
        },
        {
          id: "p12-q3",
          question: "Why do many people prefer living in a city?",
          prepSeconds: 10,
          speakSeconds: 30,
          sampleAnswer:
            "Mainly because cities offer far more opportunities. There are better jobs, universities and hospitals, and public transport makes it easy to get around. On top of that, there's always something to do, like cinemas, cafés and shopping centres, so city life is rarely boring.",
          keyPhrases: ["opportunities", "public transport", "boring"]
        }
      ]
    },
    part2: {
      prompt: "Describe a time when you failed at something.",
      bullets: [
        "What did you fail at, and why?",
        "What did you learn from this experience?"
      ],
      imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Person reflecting on a challenging experience",
      prepSeconds: 60,
      speakSeconds: 120,
      sampleAnswer:
        "I'd like to talk about a time when I failed my first driving test. It happened about two years ago, just after my eighteenth birthday. I was so confident that I would pass easily, because I had been driving with my father for a few months.\n\nOn the day of the test, however, everything went wrong. I was extremely nervous, and in the first five minutes I forgot to check my mirrors before changing lanes. Then, while I was trying to park, I hit the kerb. The examiner stopped the test early and told me I needed more practice. Honestly, I felt embarrassed and disappointed in myself, especially because I had told all my friends that I would pass.\n\nThe main reason I failed was that I was overconfident. I had only practised on quiet streets near my house and had never driven in heavy traffic or under pressure.\n\nLooking back, this failure taught me a really valuable lesson. I realised that preparation matters much more than confidence. I took ten more lessons with a professional instructor and passed the test with flying colours a month later. Since then, whenever I face a challenge, I remind myself that failure is not the end — it's just a stepping stone to success.",
      keyPhrases: [
        "failed",
        "confident",
        "went wrong",
        "nervous",
        "embarrassed",
        "disappointed in myself",
        "overconfident",
        "heavy traffic",
        "valuable lesson",
        "preparation",
        "with flying colours",
        "face a challenge",
        "stepping stone"
      ]
    },
    part3: {
      statement: "University education should be free.",
      forPoints: [
        "everyone gets an equal chance, whatever their family's income",
        "graduates won't start their careers in debt",
        "a more educated population benefits the whole economy"
      ],
      againstPoints: [
        "it costs the government a huge amount of money",
        "students may value their studies less if they pay nothing",
        "taxpayers who never went to university would pay for others"
      ],
      prepSeconds: 60,
      speakSeconds: 120,
      sampleAnswer:
        "The question of whether university education should be free is a hot topic these days, and there are strong arguments on both sides.\n\nOn the one hand, free higher education gives everyone an equal chance to study, whatever their family's income. At the moment, many talented young people simply can't afford tuition fees, so they miss out on a degree. Free education also means that graduates don't start their careers in debt. What is more, a well-educated population benefits the whole economy, because it creates more skilled workers and new businesses.\n\nOn the other hand, free universities would cost the government a fortune, and that money would have to come from higher taxes. In addition, some students might take their studies for granted if they didn't pay anything, and they might not work as hard. It also seems unfair that taxpayers who never went to university would have to pay for other people's degrees.\n\nAll things considered, I believe the best solution is a compromise: university should be free for talented students from low-income families, while others pay reasonable fees. This way, education stays accessible without putting too much pressure on the state budget.",
      keyPhrases: [
        "hot topic",
        "equal chance",
        "talented",
        "in debt",
        "benefits the whole economy",
        "cost the government a fortune",
        "take their studies for granted",
        "taxpayers",
        "compromise",
        "reasonable fees",
        "accessible"
      ]
    },
    vocabulary: [
      { id: 1, part: "PART 1.1", english: "casual dresser", uzbek: "oddiy kiyinadigan odam" },
      { id: 2, part: "PART 1.1", english: "on my feet", uzbek: "tik oyoqda, harakatda" },
      { id: 3, part: "PART 1.1", english: "dress up", uzbek: "chiroyli kiyinmoq" },
      { id: 4, part: "PART 1.1", english: "practical", uzbek: "amaliy, qulay" },
      { id: 5, part: "PART 1.1", english: "part of the family", uzbek: "oila a'zosi" },
      { id: 6, part: "PART 1.1", english: "curled up", uzbek: "g'ujanak bo'lib" },
      { id: 7, part: "PART 1.1", english: "greet sb at the door", uzbek: "eshik oldida kutib olmoq" },
      { id: 8, part: "PART 1.1", english: "responsible", uzbek: "mas'uliyatli" },
      { id: 9, part: "PART 1.1", english: "a wide range of", uzbek: "turli xil" },
      { id: 10, part: "PART 1.1", english: "upbeat", uzbek: "quvnoq, ko'tarinki" },
      { id: 11, part: "PART 1.1", english: "get me going", uzbek: "g'ayrat bermoq" },
      { id: 12, part: "PART 1.1", english: "stay focused", uzbek: "diqqatni jamlamoq" },
      { id: 13, part: "PART 1.2", english: "busy street", uzbek: "gavjum ko'cha" },
      { id: 14, part: "PART 1.2", english: "in a hurry", uzbek: "shoshilib" },
      { id: 15, part: "PART 1.2", english: "vegetable garden", uzbek: "sabzavot bog'i, tomorqa" },
      { id: 16, part: "PART 1.2", english: "fresh air", uzbek: "toza havo" },
      { id: 17, part: "PART 1.2", english: "fast pace of city life", uzbek: "shahar hayotining tez sur'ati" },
      { id: 18, part: "PART 1.2", english: "slower and calmer lifestyle", uzbek: "sekinroq va osoyishta hayot" },
      { id: 19, part: "PART 1.2", english: "hardly any traffic", uzbek: "deyarli tirbandlik yo'q" },
      { id: 20, part: "PART 1.2", english: "sense of community", uzbek: "jamoa hissi, ahillik" },
      { id: 21, part: "PART 1.2", english: "cost of living", uzbek: "yashash xarajatlari" },
      { id: 22, part: "PART 1.2", english: "opportunities", uzbek: "imkoniyatlar" },
      { id: 23, part: "PART 1.2", english: "public transport", uzbek: "jamoat transporti" },
      { id: 24, part: "PART 2", english: "fail", uzbek: "muvaffaqiyatsizlikka uchramoq, yiqilmoq" },
      { id: 25, part: "PART 2", english: "confident", uzbek: "o'ziga ishongan" },
      { id: 26, part: "PART 2", english: "go wrong", uzbek: "yomon ketmoq, buzilmoq" },
      { id: 27, part: "PART 2", english: "nervous", uzbek: "hayajonlangan" },
      { id: 28, part: "PART 2", english: "embarrassed", uzbek: "uyalgan" },
      { id: 29, part: "PART 2", english: "disappointed in myself", uzbek: "o'zimdan hafsalam pir bo'lgan" },
      { id: 30, part: "PART 2", english: "overconfident", uzbek: "o'ziga haddan tashqari ishongan" },
      { id: 31, part: "PART 2", english: "heavy traffic", uzbek: "tig'iz harakat" },
      { id: 32, part: "PART 2", english: "valuable lesson", uzbek: "qimmatli saboq" },
      { id: 33, part: "PART 2", english: "with flying colours", uzbek: "a'lo natija bilan" },
      { id: 34, part: "PART 2", english: "face a challenge", uzbek: "qiyinchilikka duch kelmoq" },
      { id: 35, part: "PART 2", english: "stepping stone", uzbek: "pog'ona, qadam" },
      { id: 36, part: "PART 3", english: "hot topic", uzbek: "dolzarb mavzu" },
      { id: 37, part: "PART 3", english: "equal chance", uzbek: "teng imkoniyat" },
      { id: 38, part: "PART 3", english: "talented", uzbek: "iqtidorli" },
      { id: 39, part: "PART 3", english: "in debt", uzbek: "qarzda" },
      { id: 40, part: "PART 3", english: "benefit the whole economy", uzbek: "butun iqtisodiyotga foyda keltirmoq" },
      { id: 41, part: "PART 3", english: "cost a fortune", uzbek: "juda qimmatga tushmoq" },
      { id: 42, part: "PART 3", english: "take sth for granted", uzbek: "qadriga yetmaslik" },
      { id: 43, part: "PART 3", english: "taxpayers", uzbek: "soliq to'lovchilar" },
      { id: 44, part: "PART 3", english: "compromise", uzbek: "murosa" },
      { id: 45, part: "PART 3", english: "reasonable fees", uzbek: "o'rtacha to'lov" },
      { id: 46, part: "PART 3", english: "accessible", uzbek: "hamma uchun ochiq" }
    ]
  },
  {
    id: "travel-plane-vs-train",
    title: "Practice Set 2 · Travel & Transport",
    subtitle: "Plane vs Train · Daily Routine, Food & Hobbies · Memorable Trip · Remote Work",
    date: "Practice Set",
    level: "B2 Multi-Level",
    part1_1: [
      {
        id: "t-p11-q1",
        topic: "Daily Routine",
        question: "What is your favourite part of the day?",
        prepSeconds: 10,
        speakSeconds: 30,
        sampleAnswer:
          "My favourite part of the day is definitely the early morning. Everything is quiet and peaceful, and I can enjoy a cup of tea while planning my tasks. It helps me start the day with a clear mind.",
        keyPhrases: ["peaceful", "clear mind"]
      },
      {
        id: "t-p11-q2",
        topic: "Food",
        question: "Do you prefer eating at home or in restaurants?",
        prepSeconds: 10,
        speakSeconds: 30,
        sampleAnswer:
          "I generally prefer home-cooked meals because they are healthier and much more affordable. However, on weekends I enjoy eating out with friends to try new dishes and relax.",
        keyPhrases: ["home-cooked meals", "affordable", "eating out"]
      },
      {
        id: "t-p11-q3",
        topic: "Hobbies",
        question: "What do you like doing in your free time?",
        prepSeconds: 10,
        speakSeconds: 30,
        sampleAnswer:
          "In my spare time, I love reading non-fiction books and going for long walks in the park. Both activities help me unwind after a busy week at work or university.",
        keyPhrases: ["spare time", "unwind"]
      }
    ],
    part1_2: {
      topic: "Travelling by Plane vs Travelling by Train",
      picture1: {
        label: "Picture 1 — Travelling by Plane",
        imageUrl: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=80",
        alt: "Airplane flying above the clouds"
      },
      picture2: {
        label: "Picture 2 — Travelling by Train",
        imageUrl: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=900&q=80",
        alt: "Passenger train travelling through scenic countryside"
      },
      questions: [
        {
          id: "t-p12-q1",
          question: "What do you see in these pictures?",
          prepSeconds: 10,
          speakSeconds: 45,
          sampleAnswer:
            "In the first picture, I can see an aeroplane flying high above the clouds, which represents air travel. In the second picture, there is a passenger train moving along a railway track through green countryside. While flying is much faster and ideal for long-distance journeys, travelling by train allows passengers to enjoy scenic views and a more relaxed pace.",
          keyPhrases: ["air travel", "long-distance journeys", "scenic views", "relaxed pace"]
        },
        {
          id: "t-p12-q2",
          question: "What are the advantages of travelling by train?",
          prepSeconds: 10,
          speakSeconds: 30,
          sampleAnswer:
            "Train travel is usually more comfortable because you have more legroom and can walk around freely. It's also more environmentally friendly than flying, and train stations are often located right in the city centre.",
          keyPhrases: ["legroom", "environmentally friendly", "city centre"]
        },
        {
          id: "t-p12-q3",
          question: "Why do many people choose to travel by plane?",
          prepSeconds: 10,
          speakSeconds: 30,
          sampleAnswer:
            "The biggest reason is speed. A flight can save hours or even days compared to a train or car journey, which is essential for business travellers or people with limited holiday time.",
          keyPhrases: ["speed", "business travellers", "limited holiday time"]
        }
      ]
    },
    part2: {
      prompt: "Describe a memorable journey you have taken.",
      bullets: [
        "Where did you go and how did you travel?",
        "Why was this journey memorable for you?"
      ],
      imageUrl: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Scenic road trip through mountains",
      prepSeconds: 60,
      speakSeconds: 120,
      sampleAnswer:
        "I'd like to talk about a memorable train journey I took to Samarkand last spring. I travelled with two of my closest friends on the high-speed Afrosiyob train.\n\nThe journey itself was smooth and comfortable, and we spent the whole time chatting, drinking tea, and admiring the changing landscapes outside the window. Once we arrived, we visited Registan Square and explored the historic bazaars.\n\nIt was unforgettable because it was the first time we had organised a trip completely on our own, and it brought us even closer together.",
      keyPhrases: ["high-speed", "admiring", "unforgettable", "on our own"]
    },
    part3: {
      statement: "Remote work should replace traditional office work.",
      forPoints: [
        "saves commuting time and reduces traffic",
        "offers better work-life balance and flexibility",
        "companies save money on office rent"
      ],
      againstPoints: [
        "harder to collaborate and build team spirit",
        "employees may feel isolated at home",
        "blurring the line between work and personal life"
      ],
      prepSeconds: 60,
      speakSeconds: 120,
      sampleAnswer:
        "Whether remote work should replace traditional offices is a major debate in the modern workplace. On the one hand, working from home eliminates daily commuting, saves money, and gives employees greater flexibility. On the other hand, face-to-face collaboration is much easier in an office, and working alone can lead to feelings of isolation. Overall, a hybrid model that combines both approaches seems to be the most practical solution.",
      keyPhrases: ["commuting", "flexibility", "face-to-face collaboration", "isolation", "hybrid model"]
    },
    vocabulary: [
      { id: 1, part: "PART 1.1", english: "clear mind", uzbek: "tiniq fikr" },
      { id: 2, part: "PART 1.1", english: "affordable", uzbek: "hamyonbop" },
      { id: 3, part: "PART 1.1", english: "unwind", uzbek: "dam olmoq, charchoqni chiqarmoq" },
      { id: 4, part: "PART 1.2", english: "scenic views", uzbek: "go'zal manzaralar" },
      { id: 5, part: "PART 1.2", english: "environmentally friendly", uzbek: "ekologik toza" },
      { id: 6, part: "PART 2", english: "unforgettable", uzbek: "unutilmas" },
      { id: 7, part: "PART 3", english: "commuting", uzbek: "ishga qatnash" },
      { id: 8, part: "PART 3", english: "hybrid model", uzbek: "gibrid (aralash) usul" }
    ]
  }
];
