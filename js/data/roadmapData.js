// 3-Month (12-Week) Cambridge Pre-A1 Starters Study Roadmap

window.StartersData = window.StartersData || {};

window.StartersData.ROADMAP = [
  {
    month: 1,
    title: 'Month 1: Foundation & Everyday Words',
    subtitle: 'Weeks 1–4 • Build core vocabulary (80 words) & phonics confidence',
    color: '#3B82F6',
    badge: '🌱',
    dailyRoutine: '10 min New Words (10/day) • 10 min Listening & Spelling • 5 min Speak Aloud',
    weeks: [
      {
        id: 'w1',
        week: 1,
        title: 'Animals, Colors & Greetings',
        focus: 'Learn your first 30 Starters words and basic "This is a..." sentences.',
        topics: ['animals', 'colors', 'family'],
        tasks: [
          { id: 'w1_t1', text: 'Learn 10 words: Animals', action: { view: 'vocabulary', topicId: 'animals' } },
          { id: 'w1_t2', text: 'Learn 10 words: Colors', action: { view: 'vocabulary', topicId: 'colors' } },
          { id: 'w1_t3', text: 'Learn 10 words: Family & Friends', action: { view: 'vocabulary', topicId: 'family' } },
          { id: 'w1_t4', text: 'Practice Speaking: Introduce yourself & family', action: { view: 'skills', tab: 'speaking' } }
        ]
      },
      {
        id: 'w2',
        week: 2,
        title: 'Food, Body & Describing',
        focus: 'Use "I like / I don\'t like" and "It has got..." for people and animals.',
        topics: ['food', 'body'],
        tasks: [
          { id: 'w2_t1', text: 'Learn 10 words: Food & Drink', action: { view: 'vocabulary', topicId: 'food' } },
          { id: 'w2_t2', text: 'Learn 10 words: My Body', action: { view: 'vocabulary', topicId: 'body' } },
          { id: 'w2_t3', text: 'Complete Listening Practice Set 1', action: { view: 'skills', tab: 'listening' } },
          { id: 'w2_t4', text: 'Review Week 1 words (Flashcards)', action: { view: 'vocabulary', topicId: 'animals' } }
        ]
      },
      {
        id: 'w3',
        week: 3,
        title: 'Clothes & At Home',
        focus: 'Describe what people wear ("wearing") and where things are (in, on, under).',
        topics: ['clothes', 'home'],
        tasks: [
          { id: 'w3_t1', text: 'Learn 10 words: Clothes', action: { view: 'vocabulary', topicId: 'clothes' } },
          { id: 'w3_t2', text: 'Learn 10 words: At Home', action: { view: 'vocabulary', topicId: 'home' } },
          { id: 'w3_t3', text: 'Practice Reading & Writing: Tick or Cross', action: { view: 'skills', tab: 'reading' } },
          { id: 'w3_t4', text: 'Speak aloud: Name 5 things in your bedroom', action: { view: 'skills', tab: 'speaking' } }
        ]
      },
      {
        id: 'w4',
        week: 4,
        title: 'At School & Month 1 Review',
        focus: 'Master classroom words and review all 80 Month 1 words!',
        topics: ['school'],
        tasks: [
          { id: 'w4_t1', text: 'Learn 10 words: At School', action: { view: 'vocabulary', topicId: 'school' } },
          { id: 'w4_t2', text: 'Complete Spelling Scramble challenge', action: { view: 'skills', tab: 'reading' } },
          { id: 'w4_t3', text: 'Listening check: Colors, Animals & School', action: { view: 'skills', tab: 'listening' } },
          { id: 'w4_t4', text: 'Celebrate! Reach 80+ mastered words in Month 1', action: { view: 'dashboard' } }
        ]
      }
    ]
  },
  {
    month: 2,
    title: 'Month 2: Sentences & Exam Skills',
    subtitle: 'Weeks 5–8 • Complete all 150 words & master Starters exam tasks',
    color: '#10B981',
    badge: '🚀',
    dailyRoutine: '10 min New Words (10/day) • 15 min Reading/Listening • 5 min Speaking Cards',
    weeks: [
      {
        id: 'w5',
        week: 5,
        title: 'Toys, Games & Sports',
        focus: 'Practice "I can / I can\'t" and talking about hobbies.',
        topics: ['toys', 'sports'],
        tasks: [
          { id: 'w5_t1', text: 'Learn 10 words: Toys & Games', action: { view: 'vocabulary', topicId: 'toys' } },
          { id: 'w5_t2', text: 'Learn 10 words: Sports & Hobbies', action: { view: 'vocabulary', topicId: 'sports' } },
          { id: 'w5_t3', text: 'Practice Listening: Find the right picture', action: { view: 'skills', tab: 'listening' } },
          { id: 'w5_t4', text: 'Speaking: Talk about your favorite toy & sport', action: { view: 'skills', tab: 'speaking' } }
        ]
      },
      {
        id: 'w6',
        week: 6,
        title: 'Transport & Nature',
        focus: 'Describe outdoor scenes using "There is / There are".',
        topics: ['transport', 'nature'],
        tasks: [
          { id: 'w6_t1', text: 'Learn 10 words: Transport', action: { view: 'vocabulary', topicId: 'transport' } },
          { id: 'w6_t2', text: 'Learn 10 words: Nature & Sky', action: { view: 'vocabulary', topicId: 'nature' } },
          { id: 'w6_t3', text: 'Reading & Writing: Fill in the story gaps', action: { view: 'skills', tab: 'reading' } },
          { id: 'w6_t4', text: 'Review Month 1 weak words', action: { view: 'vocabulary' } }
        ]
      },
      {
        id: 'w7',
        week: 7,
        title: 'Places Around Us & Actions',
        focus: 'Use present continuous ("He is swimming", "She is reading").',
        topics: ['places', 'verbs'],
        tasks: [
          { id: 'w7_t1', text: 'Learn 10 words: Places Around Us', action: { view: 'vocabulary', topicId: 'places' } },
          { id: 'w7_t2', text: 'Learn 10 words: Action Verbs', action: { view: 'vocabulary', topicId: 'verbs' } },
          { id: 'w7_t3', text: 'Practice Listening: What are they doing?', action: { view: 'skills', tab: 'listening' } },
          { id: 'w7_t4', text: 'Speaking: Describe actions in full sentences', action: { view: 'skills', tab: 'speaking' } }
        ]
      },
      {
        id: 'w8',
        week: 8,
        title: 'Describing Words & Full Wordlist',
        focus: 'Finish all 150 Starters words and build sentence fluency.',
        topics: ['adjectives'],
        tasks: [
          { id: 'w8_t1', text: 'Learn 10 words: Describing Words', action: { view: 'vocabulary', topicId: 'adjectives' } },
          { id: 'w8_t2', text: 'Reading & Writing: Complete all exercises', action: { view: 'skills', tab: 'reading' } },
          { id: 'w8_t3', text: 'Listening: Score 80%+ on Listening Practice', action: { view: 'skills', tab: 'listening' } },
          { id: 'w8_t4', text: 'Milestone: All 15 vocabulary topics unlocked!', action: { view: 'vocabulary' } }
        ]
      }
    ]
  },
  {
    month: 3,
    title: 'Month 3: Exam Mastery & Confidence',
    subtitle: 'Weeks 9–12 • Spaced review, exam timing & Starters readiness',
    color: '#F59E0B',
    badge: '🏆',
    dailyRoutine: '10 min Word Review • 15 min Mixed Skills Test • 10 min Mock Speaking',
    weeks: [
      {
        id: 'w9',
        week: 9,
        title: 'Listening Mastery Week',
        focus: 'Train careful listening for names, numbers, colors, and prepositions.',
        topics: ['animals', 'colors', 'home'],
        tasks: [
          { id: 'w9_t1', text: 'Listen & Score 100% on Listening Practice', action: { view: 'skills', tab: 'listening' } },
          { id: 'w9_t2', text: 'Review 30 words: Animals, Colors & Home', action: { view: 'vocabulary' } },
          { id: 'w9_t3', text: 'Practice listening at normal speed (1.0x)', action: { view: 'skills', tab: 'listening' } },
          { id: 'w9_t4', text: 'Parent check: Dictate 10 words for spelling', action: { view: 'history' } }
        ]
      },
      {
        id: 'w10',
        week: 10,
        title: 'Reading & Writing Speed Week',
        focus: 'Accurate spelling and fast understanding of short texts.',
        topics: ['food', 'school', 'clothes'],
        tasks: [
          { id: 'w10_t1', text: 'Master all Reading & Writing challenges', action: { view: 'skills', tab: 'reading' } },
          { id: 'w10_t2', text: 'Review 30 words: Food, School & Clothes', action: { view: 'vocabulary' } },
          { id: 'w10_t3', text: 'Practice Spelling Scramble without hints', action: { view: 'skills', tab: 'reading' } },
          { id: 'w10_t4', text: 'Write 5 short sentences about your day', action: { view: 'skills', tab: 'reading' } }
        ]
      },
      {
        id: 'w11',
        week: 11,
        title: 'Speaking Confidence Week',
        focus: 'Answer examiner questions clearly with smiles and full sentences.',
        topics: ['family', 'sports', 'places'],
        tasks: [
          { id: 'w11_t1', text: 'Complete all Speaking Prompt Cards', action: { view: 'skills', tab: 'speaking' } },
          { id: 'w11_t2', text: 'Practice "Object & Scene" Q&A with a parent', action: { view: 'skills', tab: 'speaking' } },
          { id: 'w11_t3', text: 'Review 30 words: Family, Sports & Places', action: { view: 'vocabulary' } },
          { id: 'w11_t4', text: 'Record or speak 3 sentences about a picture', action: { view: 'skills', tab: 'speaking' } }
        ]
      },
      {
        id: 'w12',
        week: 12,
        title: 'Final Starters Countdown!',
        focus: 'Light review, fun mini-mocks, and big confidence for exam day!',
        topics: ['verbs', 'adjectives', 'nature'],
        tasks: [
          { id: 'w12_t1', text: 'Complete a full Listening + Reading + Speaking session', action: { view: 'skills', tab: 'listening' } },
          { id: 'w12_t2', text: 'Final review of favorite & tricky words', action: { view: 'vocabulary' } },
          { id: 'w12_t3', text: 'Export progress report to celebrate with family', action: { view: 'history' } },
          { id: 'w12_t4', text: 'Ready for Cambridge Pre-A1 Starters! 🌟', action: { view: 'dashboard' } }
        ]
      }
    ]
  }
];
