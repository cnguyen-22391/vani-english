// 10 Full Cambridge Pre-A1 Starters Mock Tests
// Each test includes:
// - Paper 1: Listening (Parts 1–4, 8 questions)
// - Paper 2: Reading & Writing (Parts 1–5, 10 questions)
// - Paper 3: Speaking (Parts 1–4, 4 examiner cards)

window.StartersData = window.StartersData || {};

(function () {
  function makeTest(cfg) {
    return {
      id: cfg.id,
      number: cfg.number,
      title: cfg.title,
      icon: cfg.icon,
      themeColor: cfg.color,
      durationMin: 25,
      listening: cfg.listening,
      reading: cfg.reading,
      speaking: cfg.speaking
    };
  }

  window.StartersData.MOCK_TESTS = [
    makeTest({
      id: 'st_test_1', number: 1, title: 'Test 1: At the Zoo', icon: '🦁', color: '#F59E0B',
      listening: [
        { part: 'Listening Part 1', prompt: 'Who is feeding the elephant?', audio: 'Look at the zoo! Sam is taking a photo, and Anna is feeding the big grey elephant.', options: ['Sam', 'Anna', 'Ben'], correct: 1 },
        { part: 'Listening Part 1', prompt: 'Who is standing next to the monkey?', audio: 'Where is Ben? Oh, look! Ben is laughing next to the funny monkey.', options: ['Ben', 'Lucy', 'Tom'], correct: 0 },
        { part: 'Listening Part 2', prompt: 'How many ducks are in the lake?', audio: 'Can you see the ducks on the water? Let us count: one, two, three, four, five! There are five yellow ducks.', options: ['3', '5', '7'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'How old is the baby giraffe?', audio: 'That giraffe is very young. How old is it? It is two years old today!', options: ['2', '4', '6'], correct: 0 },
        { part: 'Listening Part 3', prompt: 'Which animal is Lucy\'s favorite?', audio: 'Do you like crocodiles, Lucy? No, they have big teeth! I love frogs because they can jump high.', options: ['🐊 Crocodile', '🐸 Frog', '🐎 Horse'], correct: 1 },
        { part: 'Listening Part 3', prompt: 'What is the monkey eating?', audio: 'Look up in the tree! The monkey is not eating an apple. It is eating a sweet yellow banana.', options: ['🍎 Apple', '🍌 Banana', '🎂 Cake'], correct: 1 },
        { part: 'Listening Part 4', prompt: 'What color should you color the bird on the fence?', audio: 'Can you see the little bird sitting on the fence? Please color that bird blue.', options: ['🔴 Red', '🔵 Blue', '🟢 Green'], correct: 1 },
        { part: 'Listening Part 4', prompt: 'Where is the green lizard?', audio: 'Find the lizard near the water. It is sitting under the big rock.', options: ['Under the rock', 'On the bus', 'In the bag'], correct: 0 }
      ],
      reading: [
        { type: 'tf', part: 'R&W Part 1 • Tick or Cross', visual: '🐘', text: 'This is an elephant.', correct: true },
        { type: 'tf', part: 'R&W Part 1 • Tick or Cross', visual: '🦆', text: 'This is a spider.', correct: false },
        { type: 'tf', part: 'R&W Part 2 • Yes or No', visual: '🐵🍌', text: 'The monkey has got a banana.', correct: true },
        { type: 'tf', part: 'R&W Part 2 • Yes or No', visual: '🐊🛏️', text: 'The crocodile is sleeping in a bed.', correct: false },
        { type: 'scramble', part: 'R&W Part 3 • Spell the Word', visual: '🐸', hint: 'A green animal that jumps', answer: 'frog' },
        { type: 'scramble', part: 'R&W Part 3 • Spell the Word', visual: '🐦', hint: 'An animal that can fly', answer: 'bird' },
        { type: 'mcq', part: 'R&W Part 4 • Story Gap-Fill', visual: '🦒🌳', text: 'A giraffe is very tall and eats leaves from a _____.', options: ['tree', 'shoe', 'clock', 'chair'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 4 • Story Gap-Fill', visual: '🐟🌊', text: 'Fish live and _____ in the water.', options: ['fly', 'swim', 'read', 'write'], correct: 1 },
        { type: 'mcq', part: 'R&W Part 5 • Story Question', visual: '👧🦁📸', text: 'Story: Mia goes to the zoo with Dad. She takes a photo of a lion. — What animal does Mia photograph?', options: ['A lion', 'A duck', 'A cat', 'A dog'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 5 • Story Question', visual: '🍦☀️', text: 'Story: After the zoo, Dad buys two ice creams. — How many ice creams does Dad buy?', options: ['One', 'Two', 'Five', 'Ten'], correct: 1 }
      ],
      speaking: [
        { part: 'Speaking Part 1', icon: '🦁🐘🐵', question: 'Hello! Look at the zoo picture. What animals can you see?', model: 'Hello! I can see a lion, an elephant, and a funny monkey.' },
        { part: 'Speaking Part 2', icon: '🐸', question: 'What is this animal? What color is it?', model: 'This is a frog. It is green and it can jump!' },
        { part: 'Speaking Part 3', icon: '🐦🌳', question: 'Where is the bird? What is it doing?', model: 'The bird is in the tree. It is singing a song.' },
        { part: 'Speaking Part 4', icon: '🐾', question: 'Do you like going to the zoo? What is your favorite animal?', model: 'Yes, I love the zoo! My favorite animal is the elephant.' }
      ]
    }),

    makeTest({
      id: 'st_test_2', number: 2, title: 'Test 2: Birthday Party', icon: '🎂', color: '#EC4899',
      listening: [
        { part: 'Listening Part 1', prompt: 'Who is holding the red balloon?', audio: 'Welcome to the party! Look at Grace. Grace is holding a big red balloon.', options: ['Grace', 'Alex', 'Nick'], correct: 0 },
        { part: 'Listening Part 1', prompt: 'Who is playing the guitar?', audio: 'Listen to the music! Nick is sitting on the sofa and playing his guitar.', options: ['May', 'Nick', 'Kim'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'How old is Kim today?', audio: 'Happy birthday, Kim! How old are you today? I am eight years old!', options: ['6', '8', '9'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'How many candles are on the cake?', audio: 'Look at the chocolate cake! Mum put eight little candles on top.', options: ['5', '8', '10'], correct: 1 },
        { part: 'Listening Part 3', prompt: 'What present did Kim get from Grandma?', audio: 'Did Grandma give you a doll, Kim? No, she gave me a cool toy robot!', options: ['🪆 Doll', '🤖 Robot', '🪁 Kite'], correct: 1 },
        { part: 'Listening Part 3', prompt: 'What drink do the children want?', audio: 'Would you like milk or water? No thank you, can we have orange juice, please?', options: ['🥛 Milk', '💧 Water', '🧃 Orange juice'], correct: 2 },
        { part: 'Listening Part 4', prompt: 'What color is the birthday hat on the table?', audio: 'Look at the party hat next to the cake. Please color that hat purple.', options: ['🟣 Purple', '🟡 Yellow', '⚫ Black'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'Where is the teddy bear present?', audio: 'Can you see the brown teddy bear? Put it on the chair.', options: ['On the chair', 'In the kitchen', 'Under the car'], correct: 0 }
      ],
      reading: [
        { type: 'tf', part: 'R&W Part 1 • Tick or Cross', visual: '🎂', text: 'This is a birthday cake.', correct: true },
        { type: 'tf', part: 'R&W Part 1 • Tick or Cross', visual: '🎈', text: 'This is a school bus.', correct: false },
        { type: 'tf', part: 'R&W Part 2 • Yes or No', visual: '👧👗', text: 'The girl is wearing a dress.', correct: true },
        { type: 'tf', part: 'R&W Part 2 • Yes or No', visual: '👦😢', text: 'The boy is very happy and smiling.', correct: false },
        { type: 'scramble', part: 'R&W Part 3 • Spell the Word', visual: '🎂', hint: 'Sweet birthday food', answer: 'cake' },
        { type: 'scramble', part: 'R&W Part 3 • Spell the Word', visual: '🎁', hint: 'You play with this toy', answer: 'doll' },
        { type: 'mcq', part: 'R&W Part 4 • Story Gap-Fill', visual: '🎉🎶', text: 'At the party, the children _____ happy birthday songs.', options: ['sing', 'sleep', 'swim', 'drive'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 4 • Story Gap-Fill', visual: '🧃🍰', text: 'We eat cake and _____ cold juice.', options: ['kick', 'drink', 'wear', 'fly'], correct: 1 },
        { type: 'mcq', part: 'R&W Part 5 • Story Question', visual: '👦🚲🎁', text: 'Story: Alex opens a big box. Inside is a blue bike! — What color is Alex\'s new bike?', options: ['Red', 'Blue', 'Green', 'Pink'], correct: 1 },
        { type: 'mcq', part: 'R&W Part 5 • Story Question', visual: '👨‍👩‍👧‍👦🏠', text: 'Story: Six friends come to Alex\'s house. — How many friends come?', options: ['Three', 'Four', 'Six', 'Nine'], correct: 2 }
      ],
      speaking: [
        { part: 'Speaking Part 1', icon: '🎂🎈🎁', question: 'Look at the party! What can you see on the table?', model: 'I can see a big birthday cake, balloons, and presents.' },
        { part: 'Speaking Part 2', icon: '🎸', question: 'What is this? Can you play it?', model: 'It is a guitar. No, I cannot play it, but I like music!' },
        { part: 'Speaking Part 3', icon: '👧🎈', question: 'What is the girl holding?', model: 'The girl is holding a red balloon.' },
        { part: 'Speaking Part 4', icon: '🎉', question: 'How old are you? What food do you like at parties?', model: 'I am seven years old. I love cake and ice cream at parties!' }
      ]
    }),

    makeTest({
      id: 'st_test_3', number: 3, title: 'Test 3: A Day at School', icon: '🎒', color: '#3B82F6',
      listening: [
        { part: 'Listening Part 1', prompt: 'Who is writing on the board?', audio: 'Look in the classroom! Miss Green is writing new English words on the board.', options: ['Miss Green', 'Pat', 'Dan'], correct: 0 },
        { part: 'Listening Part 1', prompt: 'Who is reading a book at the desk?', audio: 'Where is Pat? Pat is sitting at the front desk reading a story book.', options: ['Dan', 'Pat', 'Jill'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'What is the classroom number?', audio: 'Which classroom are we in? We are in Classroom Four.', options: ['2', '4', '9'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'How many pencils are in Dan\'s bag?', audio: 'Dan opens his school bag. He has got three sharp pencils.', options: ['3', '6', '8'], correct: 0 },
        { part: 'Listening Part 3', prompt: 'What does Jill need to draw a straight line?', audio: 'Excuse me, teacher! Can I borrow a ruler? I want to draw a straight line.', options: ['🧽 Rubber', '📏 Ruler', '📖 Book'], correct: 1 },
        { part: 'Listening Part 3', prompt: 'What do the children do in the playground?', audio: 'When the bell rings, the children run outside and play football in the playground.', options: ['⚽ Play football', '😴 Sleep', '🍳 Cook'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'What color is the school bag under the desk?', audio: 'Find the school bag under the teacher\'s desk. Color it green, please.', options: ['🟢 Green', '🟠 Orange', '🩷 Pink'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'Where is the big clock?', audio: 'Look up in the classroom! The big white clock is on the wall.', options: ['On the wall', 'Under the bed', 'In the sea'], correct: 0 }
      ],
      reading: [
        { type: 'tf', part: 'R&W Part 1 • Tick or Cross', visual: '✏️', text: 'This is a pencil.', correct: true },
        { type: 'tf', part: 'R&W Part 1 • Tick or Cross', visual: '🎒', text: 'This is a chicken.', correct: false },
        { type: 'tf', part: 'R&W Part 2 • Yes or No', visual: '👩‍🏫📋', text: 'The teacher is in the classroom.', correct: true },
        { type: 'tf', part: 'R&W Part 2 • Yes or No', visual: '📖🪑', text: 'The book is swimming in the pool.', correct: false },
        { type: 'scramble', part: 'R&W Part 3 • Spell the Word', visual: '📖', hint: 'You read stories in this', answer: 'book' },
        { type: 'scramble', part: 'R&W Part 3 • Spell the Word', visual: '🖥️', hint: 'You sit and write at this in class', answer: 'desk' },
        { type: 'mcq', part: 'R&W Part 4 • Story Gap-Fill', visual: '🖊️📝', text: 'I _____ my name neatly with a blue pen.', options: ['write', 'eat', 'jump', 'fly'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 4 • Story Gap-Fill', visual: '🚌🏫', text: 'Every morning, I go to school on the yellow _____.', options: ['bus', 'sofa', 'mirror', 'frog'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 5 • Story Question', visual: '🖍️🌈', text: 'Story: In art class, Sam draws a rainbow with seven colors. — What does Sam draw?', options: ['A rainbow', 'A ship', 'A robot', 'A hat'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 5 • Story Question', visual: '👩‍🏫⭐', text: 'Story: The teacher smiles and gives Sam a gold star. — What does the teacher give Sam?', options: ['A star', 'A ball', 'A shoe', 'An egg'], correct: 0 }
      ],
      speaking: [
        { part: 'Speaking Part 1', icon: '🏫📚✏️', question: 'Look at the classroom. Point and tell me three things you see.', model: 'I can see a desk, a book, and a yellow pencil.' },
        { part: 'Speaking Part 2', icon: '🎒', question: 'What is this? What is inside your school bag?', model: 'This is a school bag. Inside my bag are my books, pens, and a ruler.' },
        { part: 'Speaking Part 3', icon: '👩‍🏫', question: 'Who is this? What is she doing?', model: 'She is a teacher. She is helping the children.' },
        { part: 'Speaking Part 4', icon: '🤝', question: 'Who is your best friend at school? What do you like doing at school?', model: 'My best friend is Ben. I like drawing and reading English stories at school.' }
      ]
    }),

    makeTest({
      id: 'st_test_4', number: 4, title: 'Test 4: Sunny Beach', icon: '🏖️', color: '#06B6D4',
      listening: [
        { part: 'Listening Part 1', prompt: 'Who is building a sandcastle?', audio: 'It is a hot day at the beach! Look at Sue. Sue is building a big castle in the sand.', options: ['Sue', 'Mark', 'Hugo'], correct: 0 },
        { part: 'Listening Part 1', prompt: 'Who is swimming in the sea?', audio: 'Can you see Hugo? Yes! Hugo is swimming in the blue sea.', options: ['Sue', 'Hugo', 'Eva'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'How many boats are on the sea?', audio: 'Look out at the ocean! I can see three small white boats.', options: ['2', '3', '6'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'How many shells did Eva find?', audio: 'Eva walked on the beach and found nine pretty pink shells!', options: ['4', '7', '9'], correct: 2 },
        { part: 'Listening Part 3', prompt: 'What is Mark wearing on his head?', audio: 'The sun is very bright today, so Mark is wearing his yellow sun hat.', options: ['👒 Sun hat', '🧥 Jacket', '🧦 Socks'], correct: 0 },
        { part: 'Listening Part 3', prompt: 'What is flying in the sky above the beach?', audio: 'Look up! There is a colorful kite flying high in the windy sky.', options: ['🚂 Train', '🪁 Kite', '🚗 Car'], correct: 1 },
        { part: 'Listening Part 4', prompt: 'What color should you color the beach ball?', audio: 'Look at the ball next to the towel. Please color it orange.', options: ['🟠 Orange', '🟤 Brown', '⚫ Black'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'Where is Dad sitting?', audio: 'Dad is reading a newspaper on a chair under the big tree.', options: ['Under the tree', 'In the bathroom', 'On the bus'], correct: 0 }
      ],
      reading: [
        { type: 'tf', part: 'R&W Part 1 • Tick or Cross', visual: '⛵', text: 'This is a boat.', correct: true },
        { type: 'tf', part: 'R&W Part 1 • Tick or Cross', visual: '☀️', text: 'This is the moon.', correct: false },
        { type: 'tf', part: 'R&W Part 2 • Yes or No', visual: '🏊🌊', text: 'The boy is swimming in the sea.', correct: true },
        { type: 'tf', part: 'R&W Part 2 • Yes or No', visual: '🏖️❄️', text: 'It is snowing on the hot beach.', correct: false },
        { type: 'scramble', part: 'R&W Part 3 • Spell the Word', visual: '☀️', hint: 'Bright and yellow in the sky', answer: 'sun' },
        { type: 'scramble', part: 'R&W Part 3 • Spell the Word', visual: '⛵', hint: 'It travels on water', answer: 'boat' },
        { type: 'mcq', part: 'R&W Part 4 • Story Gap-Fill', visual: '🏖️⏳', text: 'The children love playing in the warm yellow _____.', options: ['sand', 'bed', 'pen', 'skirt'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 4 • Story Gap-Fill', visual: '🍦☀️', text: 'We eat cold _____ when it is sunny.', options: ['ice cream', 'glasses', 'rulers', 'chairs'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 5 • Story Question', visual: '🐟🌊', text: 'Story: Hugo puts on his goggles and sees four orange fish. — What color are the fish?', options: ['Orange', 'Purple', 'Black', 'Brown'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 5 • Story Question', visual: '🚗🏡', text: 'Story: At five o\'clock, the family drives home in their car. — How do they go home?', options: ['By car', 'By plane', 'By ship', 'By train'], correct: 0 }
      ],
      speaking: [
        { part: 'Speaking Part 1', icon: '🏖️☀️⛵', question: 'Look at the beach picture! What is the weather like?', model: 'It is very sunny and warm! I can see the blue sea and a boat.' },
        { part: 'Speaking Part 2', icon: '🪁', question: 'What is this? Where can you fly it?', model: 'This is a kite. You can fly it at the beach or in the park.' },
        { part: 'Speaking Part 3', icon: '🏊', question: 'What is this child doing?', model: 'He is swimming in the sea!' },
        { part: 'Speaking Part 4', icon: '🌊', question: 'Do you like the beach? Can you swim?', model: 'Yes, I love the beach! Yes, I can swim very well.' }
      ]
    }),

    makeTest({
      id: 'st_test_5', number: 5, title: 'Test 5: At Home with Family', icon: '🏡', color: '#10B981',
      listening: [
        { part: 'Listening Part 1', prompt: 'Where is Dad cooking dinner?', audio: 'Smell that yummy food! Dad is cooking chicken and rice in the kitchen.', options: ['Kitchen', 'Bedroom', 'Garden'], correct: 0 },
        { part: 'Listening Part 1', prompt: 'Who is watching TV on the sofa?', audio: 'Grandpa and the little cat are sitting together on the big sofa.', options: ['Grandpa', 'Sister', 'Teacher'], correct: 0 },
        { part: 'Listening Part 2', prompt: 'How many chairs are around the table?', audio: 'Come and sit down! There are four wooden chairs around our dining table.', options: ['2', '4', '8'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'How many bedrooms are in the house?', audio: 'Our house is nice and cozy. It has got three bedrooms.', options: ['1', '3', '5'], correct: 1 },
        { part: 'Listening Part 3', prompt: 'Where does Anna brush her teeth?', audio: 'Before bed, Anna goes into the bathroom to wash her face and brush her teeth.', options: ['🛁 Bathroom', '🍳 Kitchen', '🏫 Classroom'], correct: 0 },
        { part: 'Listening Part 3', prompt: 'What is the baby playing with?', audio: 'Look at the baby on the rug! He is smiling and playing with a soft teddy bear.', options: ['🧸 Teddy bear', '🎸 Guitar', '🚲 Bike'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'What color is the lamp next to the bed?', audio: 'Look at the lamp on the small table in the bedroom. Color it yellow.', options: ['🟡 Yellow', '⚫ Black', '🔵 Blue'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'Where are Mum\'s glasses?', audio: 'Mum is looking for her glasses. Oh! Look! They are on the mirror table.', options: ['On the table', 'In the zoo', 'Under the plane'], correct: 0 }
      ],
      reading: [
        { type: 'tf', part: 'R&W Part 1 • Tick or Cross', visual: '🛋️', text: 'This is a sofa.', correct: true },
        { type: 'tf', part: 'R&W Part 1 • Tick or Cross', visual: '🕰️', text: 'This is a banana.', correct: false },
        { type: 'tf', part: 'R&W Part 2 • Yes or No', visual: '🛌😴', text: 'The boy is sleeping in his bed.', correct: true },
        { type: 'tf', part: 'R&W Part 2 • Yes or No', visual: '👵🎂', text: 'Grandma is flying a helicopter.', correct: false },
        { type: 'scramble', part: 'R&W Part 3 • Spell the Word', visual: '🛏️', hint: 'You sleep on this at night', answer: 'bed' },
        { type: 'scramble', part: 'R&W Part 3 • Spell the Word', visual: '🪑', hint: 'You sit on this', answer: 'chair' },
        { type: 'mcq', part: 'R&W Part 4 • Story Gap-Fill', visual: '🪞😊', text: 'I can see my happy smile in the _____.', options: ['mirror', 'garden', 'train', 'duck'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 4 • Story Gap-Fill', visual: '🌻🏡', text: 'There are pretty red flowers in our _____.', options: ['garden', 'handbag', 'shoe', 'pencil'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 5 • Story Question', visual: '🐱🛋️', text: 'Story: Our pet cat Mimi loves sleeping on the green sofa. — What is the cat\'s name?', options: ['Mimi', 'Sam', 'Tom', 'Alex'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 5 • Story Question', visual: '📖🌙', text: 'Story: Every night, Mother reads a bedtime story to Leo. — Who reads to Leo?', options: ['Mother', 'Grandpa', 'Teacher', 'Cousin'], correct: 0 }
      ],
      speaking: [
        { part: 'Speaking Part 1', icon: '🏡🛋️🛏️', question: 'Look at this house! What rooms can you name?', model: 'I can see a bedroom, a kitchen, a living room, and a bathroom.' },
        { part: 'Speaking Part 2', icon: '🕰️', question: 'What is this? Have you got one in your house?', model: 'It is a clock. Yes, we have got a big clock on the wall.' },
        { part: 'Speaking Part 3', icon: '🍳👨', question: 'Where is Dad? What is he doing?', model: 'Dad is in the kitchen. He is cooking dinner.' },
        { part: 'Speaking Part 4', icon: '👨‍👩‍👧‍👦', question: 'Who lives in your house with you?', model: 'My mum, my dad, and my little sister live in my house with me.' }
      ]
    }),

    makeTest({
      id: 'st_test_6', number: 6, title: 'Test 6: Sports Day Fun', icon: '🏅', color: '#14B8A6',
      listening: [
        { part: 'Listening Part 1', prompt: 'Who is playing tennis?', audio: 'It is Sports Day! Look at May. May is playing tennis with a green racket.', options: ['May', 'Bill', 'Matt'], correct: 0 },
        { part: 'Listening Part 1', prompt: 'Who is running fast in the race?', audio: 'Go, Bill, go! Bill is running very fast and smiling!', options: ['May', 'Bill', 'Alice'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'What number is on Matt\'s football shirt?', audio: 'Matt loves football! His blue football shirt has number ten on the back.', options: ['4', '7', '10'], correct: 2 },
        { part: 'Listening Part 2', prompt: 'How many basketballs are in the box?', audio: 'Teacher puts six orange basketballs into the sports box.', options: ['3', '6', '9'], correct: 1 },
        { part: 'Listening Part 3', prompt: 'What sport is Alice good at?', audio: 'Alice jumps into the blue pool! She is very good at swimming.', options: ['🏊 Swimming', '🎣 Fishing', '🎨 Painting'], correct: 0 },
        { part: 'Listening Part 3', prompt: 'What should the children drink after running?', audio: 'Good job, everyone! Please drink a big glass of cold water.', options: ['💧 Water', '🎂 Cake', '🍞 Bread'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'What color are Bill\'s running shoes?', audio: 'Look at Bill\'s sports shoes. Please color them red.', options: ['🔴 Red', '🟣 Purple', '🟤 Brown'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'Where is the big trophy?', audio: 'Look at the shiny gold trophy! It is on the teacher\'s table.', options: ['On the table', 'In the sea', 'Under the bed'], correct: 0 }
      ],
      reading: [
        { type: 'tf', part: 'R&W Part 1 • Tick or Cross', visual: '🏀', text: 'This is a basketball.', correct: true },
        { type: 'tf', part: 'R&W Part 1 • Tick or Cross', visual: '🎾', text: 'This is an elephant.', correct: false },
        { type: 'tf', part: 'R&W Part 2 • Yes or No', visual: '🏃🏅', text: 'The boy is running in a race.', correct: true },
        { type: 'tf', part: 'R&W Part 2 • Yes or No', visual: '🎣🐟', text: 'Grandpa is riding a motorbike.', correct: false },
        { type: 'scramble', part: 'R&W Part 3 • Spell the Word', visual: '⚽', hint: 'You kick this in a game', answer: 'ball' },
        { type: 'scramble', part: 'R&W Part 3 • Spell the Word', visual: '🏊', hint: 'Move in water', answer: 'swim' },
        { type: 'mcq', part: 'R&W Part 4 • Story Gap-Fill', visual: '⚽🏃', text: 'We _____ the football to our friends.', options: ['kick', 'sleep', 'read', 'eat'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 4 • Story Gap-Fill', visual: '👟🧦', text: 'Put on your sports _____ before running.', options: ['shoes', 'clocks', 'apples', 'books'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 5 • Story Question', visual: '👧🎾🏆', text: 'Story: May plays tennis and wins a shiny star badge! — What sport does May play?', options: ['Tennis', 'Fishing', 'Dancing', 'Singing'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 5 • Story Question', visual: '🍎💧', text: 'Story: After the games, the kids eat red apples. — What fruit do they eat?', options: ['Apples', 'Bananas', 'Cakes', 'Eggs'], correct: 0 }
      ],
      speaking: [
        { part: 'Speaking Part 1', icon: '⚽🏀🎾', question: 'Look at these sports! Which sports can you name?', model: 'I can see football, basketball, and tennis!' },
        { part: 'Speaking Part 2', icon: '🚲', question: 'What is this? Can you ride a bike?', model: 'It is a bike. Yes, I can ride my bike in the park!' },
        { part: 'Speaking Part 3', icon: '🏃‍♂️', question: 'What is the boy doing?', model: 'The boy is running very fast.' },
        { part: 'Speaking Part 4', icon: '🏅', question: 'What is your favorite sport? Who do you play with?', model: 'My favorite sport is swimming. I swim with my dad on Sundays.' }
      ]
    }),

    makeTest({
      id: 'st_test_7', number: 7, title: 'Test 7: In the Park', icon: '🏞️', color: '#22C55E',
      listening: [
        { part: 'Listening Part 1', prompt: 'Who is walking a brown dog?', audio: 'It is a lovely afternoon in the park. Look! Tom is walking his happy brown dog.', options: ['Tom', 'Lucy', 'Grace'], correct: 0 },
        { part: 'Listening Part 1', prompt: 'Who is painting a picture of flowers?', audio: 'Look under the big tree! Grace is painting pink flowers.', options: ['Tom', 'Grace', 'Ben'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'How many swings are in the playground?', audio: 'Children love the park playground! There are three swings.', options: ['3', '5', '8'], correct: 0 },
        { part: 'Listening Part 2', prompt: 'How many birds are sitting on the bench?', audio: 'Be quiet! Two little grey birds are sitting on the wooden bench.', options: ['2', '6', '9'], correct: 0 },
        { part: 'Listening Part 3', prompt: 'What is Ben riding on the path?', audio: 'Watch out! Ben is riding his cool skateboard down the park path.', options: ['🛹 Skateboard', '🚢 Ship', '🚁 Helicopter'], correct: 0 },
        { part: 'Listening Part 3', prompt: 'What appears in the sky after a little rain?', audio: 'Look up! The sun came out and there is a beautiful rainbow in the sky!', options: ['🌈 Rainbow', '🌙 Moon', '🛏️ Bed'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'What color should you color the flower near the dog?', audio: 'Find the big flower next to Tom\'s dog. Please color it pink.', options: ['🩷 Pink', '⚫ Black', '🟤 Brown'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'Where is the lost hat?', audio: 'Oh! Someone left a blue hat on the green grass.', options: ['On the grass', 'In the kitchen', 'On the board'], correct: 0 }
      ],
      reading: [
        { type: 'tf', part: 'R&W Part 1 • Tick or Cross', visual: '🌳', text: 'This is a tree.', correct: true },
        { type: 'tf', part: 'R&W Part 1 • Tick or Cross', visual: '🌸', text: 'This is a truck.', correct: false },
        { type: 'tf', part: 'R&W Part 2 • Yes or No', visual: '🐶⚽', text: 'The dog is playing with a ball.', correct: true },
        { type: 'tf', part: 'R&W Part 2 • Yes or No', visual: '☁️☀️', text: 'The clouds are under the table.', correct: false },
        { type: 'scramble', part: 'R&W Part 3 • Spell the Word', visual: '🌳', hint: 'Tall and green in the park', answer: 'tree' },
        { type: 'scramble', part: 'R&W Part 3 • Spell the Word', visual: '🐶', hint: 'A friendly pet that barks', answer: 'dog' },
        { type: 'mcq', part: 'R&W Part 4 • Story Gap-Fill', visual: '🛝👧', text: 'My friends play on the swings in the _____.', options: ['playground', 'bathroom', 'handbag', 'soup'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 4 • Story Gap-Fill', visual: '🌈☀️', text: 'A rainbow has got seven pretty _____.', options: ['colors', 'chairs', 'shoes', 'eggs'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 5 • Story Question', visual: '🦆🍞', text: 'Story: Lucy sits by the lake and watches four white ducks. — How many ducks does Lucy see?', options: ['Four', 'Two', 'Seven', 'Ten'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 5 • Story Question', visual: '🚲👦', text: 'Story: Tom rides his green bike home for lunch. — What color is Tom\'s bike?', options: ['Green', 'Red', 'Yellow', 'Black'], correct: 0 }
      ],
      speaking: [
        { part: 'Speaking Part 1', icon: '🏞️🌳🌸🐶', question: 'Look at the park! What can you see?', model: 'I can see green trees, pink flowers, and a happy dog.' },
        { part: 'Speaking Part 2', icon: '🌈', question: 'What is this? Name three colors in it!', model: 'It is a rainbow! It has red, yellow, and blue.' },
        { part: 'Speaking Part 3', icon: '🎨👧', question: 'What is the girl doing under the tree?', model: 'She is painting a picture of flowers.' },
        { part: 'Speaking Part 4', icon: '🛝', question: 'Do you go to the park? What do you like playing there?', model: 'Yes! I go to the park on Sunday and play on the swings.' }
      ]
    }),

    makeTest({
      id: 'st_test_8', number: 8, title: 'Test 8: Yummy Picnic', icon: '🍎', color: '#EF4444',
      listening: [
        { part: 'Listening Part 1', prompt: 'Who brought the basket of fruit?', audio: 'Time for our picnic! Look, Mum brought a big basket of apples and bananas.', options: ['Mum', 'Sam', 'Grandpa'], correct: 0 },
        { part: 'Listening Part 1', prompt: 'Who is pouring the milk?', audio: 'Thank you, Dad! Dad is pouring cold white milk into the cups.', options: ['Mum', 'Dad', 'Baby'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'How many eggs are in the picnic box?', audio: 'We have got five boiled eggs for our lunch!', options: ['2', '5', '9'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'How many slices of bread are on the plate?', audio: 'Count the fresh bread on the plate: one, two, three, four!', options: ['4', '7', '10'], correct: 0 },
        { part: 'Listening Part 3', prompt: 'What is Sam\'s favorite food at the picnic?', audio: 'Do you want bread, Sam? No, I love warm chicken! Chicken is my favorite.', options: ['🍗 Chicken', '🍞 Bread', '🥚 Egg'], correct: 0 },
        { part: 'Listening Part 3', prompt: 'Which funny animal wants to eat a banana?', audio: 'Oh look! A little bird landed near the basket, and a monkey in the story wants a banana!', options: ['🐵 Monkey', '🐟 Fish', '🐊 Crocodile'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'What color is the big picnic mat?', audio: 'Look at the mat on the grass. Please color it red.', options: ['🔴 Red', '⚫ Black', '🟤 Brown'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'Where is the bottle of orange juice?', audio: 'Can you pass the juice? It is right next to the cake.', options: ['Next to the cake', 'On the roof', 'In the shoe'], correct: 0 }
      ],
      reading: [
        { type: 'tf', part: 'R&W Part 1 • Tick or Cross', visual: '🍌', text: 'This is a banana.', correct: true },
        { type: 'tf', part: 'R&W Part 1 • Tick or Cross', visual: '🥛', text: 'This is a ruler.', correct: false },
        { type: 'tf', part: 'R&W Part 2 • Yes or No', visual: '👦🍎', text: 'The boy is eating a red apple.', correct: true },
        { type: 'tf', part: 'R&W Part 2 • Yes or No', visual: '🍗❄️', text: 'The chicken is wearing glasses.', correct: false },
        { type: 'scramble', part: 'R&W Part 3 • Spell the Word', visual: '🥛', hint: 'A healthy white drink', answer: 'milk' },
        { type: 'scramble', part: 'R&W Part 3 • Spell the Word', visual: '🥚', hint: 'Chickens lay this', answer: 'egg' },
        { type: 'mcq', part: 'R&W Part 4 • Story Gap-Fill', visual: '🧼✋', text: 'Always wash your _____ before eating lunch.', options: ['hands', 'ears', 'shoes', 'books'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 4 • Story Gap-Fill', visual: '🍊🧃', text: 'Orange _____ is sweet and cold.', options: ['juice', 'sand', 'hair', 'desk'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 5 • Story Question', visual: '🎂🍓', text: 'Story: Grandma makes a sweet pink cake for the picnic. — Who makes the cake?', options: ['Grandma', 'Brother', 'Teacher', 'Friend'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 5 • Story Question', visual: '☀️🧺', text: 'Story: Everyone feels happy and full after the picnic. — How does everyone feel?', options: ['Happy', 'Sad', 'Dirty', 'Short'], correct: 0 }
      ],
      speaking: [
        { part: 'Speaking Part 1', icon: '🍎🍌🍞🥛', question: 'Look at this picnic food! What can you see?', model: 'I can see an apple, a banana, bread, and a glass of milk.' },
        { part: 'Speaking Part 2', icon: '🍦', question: 'What is this? Do you like it?', model: 'It is ice cream! Yes, I love chocolate ice cream!' },
        { part: 'Speaking Part 3', icon: '🍗🍽️', question: 'What do you eat for lunch?', model: 'I eat chicken, rice, and fruit for lunch.' },
        { part: 'Speaking Part 4', icon: '🥤', question: 'What is your favorite drink?', model: 'My favorite drink is orange juice!' }
      ]
    }),

    makeTest({
      id: 'st_test_9', number: 9, title: 'Test 9: Toy Shop & Town', icon: '🧸', color: '#8B5CF6',
      listening: [
        { part: 'Listening Part 1', prompt: 'Who is looking at the toy train?', audio: 'We are in the big toy shop! Look at Leo. Leo is playing with the red toy train.', options: ['Leo', 'Mia', 'Anna'], correct: 0 },
        { part: 'Listening Part 1', prompt: 'Who wants to buy a board game?', audio: 'Mia loves games! She is holding a fun board game for her family.', options: ['Leo', 'Mia', 'Ben'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'How many robots are on the shelf?', audio: 'Count the shiny silver robots on the top shelf: one, two, three, four!', options: ['2', '4', '7'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'How many dollars is the kite?', audio: 'Excuse me, how much is this kite? It is five dollars, please.', options: ['3', '5', '8'], correct: 1 },
        { part: 'Listening Part 3', prompt: 'Where do Leo and Mum go after the toy shop?', audio: 'Let us have some juice and cake! Mum and Leo walk to the cozy cafe.', options: ['☕ Cafe', '🚜 Farm', '🏫 School'], correct: 0 },
        { part: 'Listening Part 3', prompt: 'What vehicle drives down the busy street?', audio: 'Look out the window! A big yellow taxi is driving down the street.', options: ['🚕 Taxi', '⛵ Boat', '✈️ Plane'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'What color is the toy truck in the window?', audio: 'Can you see the big toy truck in the shop window? Color it blue.', options: ['🔵 Blue', '🩷 Pink', '🟢 Green'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'Where is the doll sitting?', audio: 'Look at the pretty doll with brown hair. She is sitting inside the toy house.', options: ['In the toy house', 'In the sea', 'On the moon'], correct: 0 }
      ],
      reading: [
        { type: 'tf', part: 'R&W Part 1 • Tick or Cross', visual: '🤖', text: 'This is a robot.', correct: true },
        { type: 'tf', part: 'R&W Part 1 • Tick or Cross', visual: '🚂', text: 'This is a flower.', correct: false },
        { type: 'tf', part: 'R&W Part 2 • Yes or No', visual: '🧸🛏️', text: 'The teddy bear is on the bed.', correct: true },
        { type: 'tf', part: 'R&W Part 2 • Yes or No', visual: '🚕🌊', text: 'The taxi is swimming under the water.', correct: false },
        { type: 'scramble', part: 'R&W Part 3 • Spell the Word', visual: '🚂', hint: 'Goes on a track: choo-choo!', answer: 'train' },
        { type: 'scramble', part: 'R&W Part 3 • Spell the Word', visual: '🏪', hint: 'You buy toys and food here', answer: 'shop' },
        { type: 'mcq', part: 'R&W Part 4 • Story Gap-Fill', visual: '🛣️👀', text: 'Look left and right before crossing the _____.', options: ['street', 'sofa', 'mirror', 'banana'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 4 • Story Gap-Fill', visual: '📚🤫', text: 'We read quiet story books in the _____.', options: ['library', 'beach', 'kitchen', 'shoe'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 5 • Story Question', visual: '👦🤖', text: 'Story: Leo buys a small green robot that can walk! — What can Leo\'s robot do?', options: ['Walk', 'Swim', 'Cook', 'Drive'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 5 • Story Question', visual: '👩👜', text: 'Story: Mum puts the receipt inside her brown handbag. — What color is Mum\'s handbag?', options: ['Brown', 'Yellow', 'White', 'Orange'], correct: 0 }
      ],
      speaking: [
        { part: 'Speaking Part 1', icon: '🧸🤖🚂🎈', question: 'Look at the toy shop! Which toys can you see?', model: 'I can see a teddy bear, a robot, a train, and a balloon!' },
        { part: 'Speaking Part 2', icon: '🎲', question: 'What is this? Do you play games with your family?', model: 'It is a board game. Yes, I play board games with my family on Sunday!' },
        { part: 'Speaking Part 3', icon: '🏪', question: 'Where can you buy books or toys in your town?', model: 'I can buy toys at the toy shop and read books at the library.' },
        { part: 'Speaking Part 4', icon: '🧸', question: 'What is your favorite toy at home?', model: 'My favorite toy is my brown teddy bear.' }
      ]
    }),

    makeTest({
      id: 'st_test_10', number: 10, title: 'Test 10: Starters Grand Challenge', icon: '🏆', color: '#F59E0B',
      listening: [
        { part: 'Listening Part 1', prompt: 'Who is wearing glasses and reading?', audio: 'Look at our big family photo! Grandpa is wearing his glasses and reading a book.', options: ['Grandpa', 'Baby', 'Sister'], correct: 0 },
        { part: 'Listening Part 1', prompt: 'Who is riding a horse on the farm?', audio: 'On the farm, Eva is smiling and riding a tall brown horse!', options: ['Eva', 'Hugo', 'Nick'], correct: 0 },
        { part: 'Listening Part 2', prompt: 'How many legs has a spider got?', audio: 'Our science teacher asks: How many legs has a spider got? Eight legs!', options: ['4', '6', '8'], correct: 2 },
        { part: 'Listening Part 2', prompt: 'How many stars are in the picture?', audio: 'Look at the night sky! Count the bright stars: one, two, three, four, five, six, seven!', options: ['5', '7', '10'], correct: 1 },
        { part: 'Listening Part 3', prompt: 'How does Uncle Dan travel to another country?', audio: 'Uncle Dan goes to the airport and flies high above the clouds in a big plane!', options: ['✈️ Plane', '🚲 Bike', '🚌 Bus'], correct: 0 },
        { part: 'Listening Part 3', prompt: 'What is the funny clown doing?', audio: 'Everyone is laughing! The funny clown is dancing and jumping with three balls.', options: ['💃 Dancing & jumping', '😴 Sleeping', '📖 Reading'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'What color is the jacket on the chair?', audio: 'Look at the warm jacket hanging on the chair. Please color it green.', options: ['🟢 Green', '🔴 Red', '🟡 Yellow'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'Where is the clean white cat?', audio: 'Can you find the white cat? Look! It is sitting happily in the garden.', options: ['In the garden', 'In the bag', 'On the clock'], correct: 0 }
      ],
      reading: [
        { type: 'tf', part: 'R&W Part 1 • Tick or Cross', visual: '✈️', text: 'This is a plane.', correct: true },
        { type: 'tf', part: 'R&W Part 1 • Tick or Cross', visual: '👓', text: 'These are trousers.', correct: false },
        { type: 'tf', part: 'R&W Part 2 • Yes or No', visual: '🌙⭐', text: 'We can see the moon and stars at night.', correct: true },
        { type: 'tf', part: 'R&W Part 2 • Yes or No', visual: '🐘🐁', text: 'An elephant is smaller than a mouse.', correct: false },
        { type: 'scramble', part: 'R&W Part 3 • Spell the Word', visual: '🐴', hint: 'A fast farm animal you can ride', answer: 'horse' },
        { type: 'scramble', part: 'R&W Part 3 • Spell the Word', visual: '😊', hint: 'How you feel when you win!', answer: 'happy' },
        { type: 'mcq', part: 'R&W Part 4 • Story Gap-Fill', visual: '🚜🐄', text: 'Cows, ducks, and horses live on a _____.', options: ['farm', 'flat', 'clock', 'shirt'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 4 • Story Gap-Fill', visual: '🦅☁️', text: 'Birds use their wings to _____ high in the sky.', options: ['fly', 'drink', 'write', 'sit'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 5 • Story Question', visual: '👧🎓⭐', text: 'Story: Anna finishes all ten Starters tests and earns five gold shields! — How many shields does Anna earn?', options: ['Five', 'Two', 'Three', 'One'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 5 • Story Question', visual: '👨‍👩‍👧‍👦🎉', text: 'Story: Her family is very proud and goes to the cafe for ice cream! — Where do they go?', options: ['The cafe', 'The library', 'The classroom', 'The street'], correct: 0 }
      ],
      speaking: [
        { part: 'Speaking Part 1', icon: '🌟🏆', question: 'Hello! Tell me your name, your age, and one thing you love doing.', model: 'Hello! My name is Mia. I am eight years old, and I love drawing and speaking English!' },
        { part: 'Speaking Part 2', icon: '✈️', question: 'What is this? Where does it go?', model: 'It is a plane. It flies high in the sky above the clouds!' },
        { part: 'Speaking Part 3', icon: '🚜🐴', question: 'What animals can you see on a farm?', model: 'I can see horses, ducks, dogs, and cows on a farm.' },
        { part: 'Speaking Part 4', icon: '😊', question: 'Are you ready for Cambridge Pre-A1 Starters?', model: 'Yes! I practiced every day and I feel happy and ready!' }
      ]
    })
  ];
})();
