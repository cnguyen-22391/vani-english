// Cambridge Pre-A1 Starters Skills Practice Dataset
// Listening, Reading & Writing (Tick/Cross, Unscramble, Story Gap-Fill), and Speaking Cards

window.StartersData = window.StartersData || {};

window.StartersData.SKILLS = {
  listening: [
    {
      id: 'l1',
      part: 'Part 1 • Listen & Pick',
      prompt: 'Listen carefully! Which animal is sleeping on the sofa?',
      audioText: 'Look in the living room! There is a cute cat sleeping on the sofa.',
      options: [
        { label: 'Dog', icon: '🐶' },
        { label: 'Cat', icon: '🐱' },
        { label: 'Frog', icon: '🐸' },
        { label: 'Duck', icon: '🦆' }
      ],
      correctIndex: 1
    },
    {
      id: 'l2',
      part: 'Part 2 • Listen & Find the Color',
      prompt: 'What color is Anna\'s new hat?',
      audioText: 'Anna is going to the beach today. She is wearing a bright orange hat and blue shoes.',
      options: [
        { label: 'Blue', icon: '🔵' },
        { label: 'Pink', icon: '🩷' },
        { label: 'Orange', icon: '🟠' },
        { label: 'Green', icon: '🟢' }
      ],
      correctIndex: 2
    },
    {
      id: 'l3',
      part: 'Part 3 • Listen & Tick the Box',
      prompt: 'What does Ben want for breakfast?',
      audioText: 'Mum asks Ben, Would you like bread and eggs? Ben says, No thank you, Mum. Can I have a banana and milk, please?',
      options: [
        { label: 'Bread & Egg', icon: '🍞🥚' },
        { label: 'Chicken & Juice', icon: '🍗🧃' },
        { label: 'Banana & Milk', icon: '🍌🥛' },
        { label: 'Cake & Water', icon: '🎂💧' }
      ],
      correctIndex: 2
    },
    {
      id: 'l4',
      part: 'Part 3 • Listen & Tick the Box',
      prompt: 'How does Lucy go to school?',
      audioText: 'Lucy lives near the park. She does not go to school by car. She rides her yellow bus with her friends every morning.',
      options: [
        { label: 'By Car', icon: '🚗' },
        { label: 'By Bus', icon: '🚌' },
        { label: 'By Bike', icon: '🚲' },
        { label: 'By Boat', icon: '⛵' }
      ],
      correctIndex: 1
    },
    {
      id: 'l5',
      part: 'Part 4 • Listen & Locate',
      prompt: 'Where is Tom\'s toy robot?',
      audioText: 'Tom is looking for his robot. It is not on the chair and not in the kitchen. Oh! Look! The robot is under his bed in the bedroom.',
      options: [
        { label: 'In the kitchen', icon: '🍳' },
        { label: 'On the chair', icon: '🪑' },
        { label: 'Under the bed', icon: '🛏️' },
        { label: 'In the garden', icon: '🌻' }
      ],
      correctIndex: 2
    },
    {
      id: 'l6',
      part: 'Part 4 • Listen & Count',
      prompt: 'How many balloons are at the party?',
      audioText: 'Happy birthday, Sam! Look at the room. There are three red balloons and four blue balloons. That makes seven balloons!',
      options: [
        { label: 'Five (5)', icon: '5️⃣' },
        { label: 'Six (6)', icon: '6️⃣' },
        { label: 'Seven (7)', icon: '7️⃣' },
        { label: 'Eight (8)', icon: '8️⃣' }
      ],
      correctIndex: 2
    },
    {
      id: 'l7',
      part: 'Part 3 • Listen & Understand Actions',
      prompt: 'What is Grandpa doing right now?',
      audioText: 'Where is Grandpa? He is sitting by the river with his hat on. He loves fishing on sunny days.',
      options: [
        { label: 'Swimming', icon: '🏊' },
        { label: 'Fishing', icon: '🎣' },
        { label: 'Painting', icon: '🎨' },
        { label: 'Dancing', icon: '💃' }
      ],
      correctIndex: 1
    },
    {
      id: 'l8',
      part: 'Part 1 • Listen & Identify',
      prompt: 'Which school item does the teacher ask for?',
      audioText: 'Children, please open your bag and take out your ruler. We are going to draw a straight line.',
      options: [
        { label: 'Pencil', icon: '✏️' },
        { label: 'Rubber', icon: '🧽' },
        { label: 'Ruler', icon: '📏' },
        { label: 'Book', icon: '📖' }
      ],
      correctIndex: 2
    }
  ],

  reading: [
    {
      id: 'r1',
      type: 'truefalse',
      part: 'Part 1 • Tick (✔) or Cross (✘)',
      visual: '🐘',
      statement: 'This is a small mouse.',
      correct: false,
      explanation: 'Cross (✘)! This is a big elephant.'
    },
    {
      id: 'r2',
      type: 'truefalse',
      part: 'Part 1 • Tick (✔) or Cross (✘)',
      visual: '🎸',
      statement: 'This is a guitar.',
      correct: true,
      explanation: 'Tick (✔)! Yes, it is a guitar.'
    },
    {
      id: 'r3',
      type: 'truefalse',
      part: 'Part 1 • Tick (✔) or Cross (✘)',
      visual: '🚁',
      statement: 'This is a ship on the sea.',
      correct: false,
      explanation: 'Cross (✘)! This is a helicopter in the sky.'
    },
    {
      id: 'r4',
      type: 'truefalse',
      part: 'Part 2 • Look & Read (Yes / No)',
      visual: '🐒🍌',
      statement: 'The monkey is eating a banana.',
      correct: true,
      explanation: 'Yes (✔)! The monkey loves eating a banana.'
    },
    {
      id: 'r5',
      type: 'scramble',
      part: 'Part 3 • Spell the Word',
      visual: '🍎',
      hint: 'A sweet red or green fruit',
      answer: 'apple'
    },
    {
      id: 'r6',
      type: 'scramble',
      part: 'Part 3 • Spell the Word',
      visual: '🪑',
      hint: 'You sit on this at a table',
      answer: 'chair'
    },
    {
      id: 'r7',
      type: 'scramble',
      part: 'Part 3 • Spell the Word',
      visual: '🚲',
      hint: 'It has two wheels and you can ride it',
      answer: 'bike'
    },
    {
      id: 'r8',
      type: 'gapfill',
      part: 'Part 4 • Choose the Missing Word',
      visual: '🏫✏️',
      sentence: 'I go to _____ every morning with my backpack.',
      options: ['school', 'kitchen', 'ocean', 'banana'],
      correctIndex: 0
    },
    {
      id: 'r9',
      type: 'gapfill',
      part: 'Part 4 • Choose the Missing Word',
      visual: '🦒🌳',
      sentence: 'A giraffe is very _____ and eats leaves from trees.',
      options: ['short', 'tall', 'dirty', 'round'],
      correctIndex: 1
    },
    {
      id: 'r10',
      type: 'gapfill',
      part: 'Part 4 • Choose the Missing Word',
      visual: '🏊☀️',
      sentence: 'On hot days, we love _____ in the blue sea.',
      options: ['sleeping', 'writing', 'swimming', 'drawing'],
      correctIndex: 2
    }
  ],

  speaking: [
    {
      id: 's1',
      part: 'Part 1 • Personal Questions',
      icon: '👋',
      question: 'Hello! What is your name, and how old are you?',
      modelAnswer: 'Hello! My name is Alex. I am seven years old.',
      tip: 'Smile, look up, and speak in a clear voice!'
    },
    {
      id: 's2',
      part: 'Part 2 • Scene Description',
      icon: '🏞️🐶⚽',
      question: 'Look at this picture! What can you see in the park?',
      modelAnswer: 'I can see a happy dog and a football in the green park.',
      tip: 'Start with "I can see..." or "There is a..."'
    },
    {
      id: 's3',
      part: 'Part 3 • Object Questions',
      icon: '🍎🍌🍦',
      question: 'What is your favorite food? Do you like ice cream?',
      modelAnswer: 'My favorite food is pizza. Yes, I love ice cream!',
      tip: 'Try to give a full sentence, not just "Yes" or "No".'
    },
    {
      id: 's4',
      part: 'Part 3 • Animals & Abilities',
      icon: '🐸🐦🐟',
      question: 'What is your favorite animal? What can it do?',
      modelAnswer: 'My favorite animal is a bird. It can fly and sing!',
      tip: 'Use "can" to talk about what the animal does.'
    },
    {
      id: 's5',
      part: 'Part 4 • Daily Life & School',
      icon: '🏫🎒',
      question: 'Who is your best friend at school? What do you play together?',
      modelAnswer: 'My best friend is Mia. We play football and draw pictures together.',
      tip: 'Remember to say "We play..." or "We like..."'
    },
    {
      id: 's6',
      part: 'Part 4 • My Family & Home',
      icon: '🏡👨‍👩‍👧‍👦',
      question: 'Who lives in your house? What is in your bedroom?',
      modelAnswer: 'My mum, dad, and sister live in my house. There is a bed, a desk, and my toys in my bedroom.',
      tip: 'Count on your fingers as you list 2 or 3 things!'
    }
  ]
};
