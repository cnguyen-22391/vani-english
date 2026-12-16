// 10 Full Cambridge A1 Movers Mock Tests
// Each test includes:
// - Paper 1: Listening (Parts 1–5, 8 questions)
// - Paper 2: Reading & Writing (Parts 1–6, 10 questions)
// - Paper 3: Speaking (Parts 1–4, 4 examiner cards)

window.MoversData = window.MoversData || {};

(function () {
  function makeTest(cfg) {
    return {
      id: cfg.id,
      number: cfg.number,
      title: cfg.title,
      icon: cfg.icon,
      themeColor: cfg.color,
      durationMin: 35,
      listening: cfg.listening,
      reading: cfg.reading,
      speaking: cfg.speaking
    };
  }

  window.MoversData.MOCK_TESTS = [
    makeTest({
      id: 'mv_test_1', number: 1, title: 'Test 1: Ocean & Island Trip', icon: '🏝️', color: '#0EA5E9',
      listening: [
        { part: 'Listening Part 1', prompt: 'Who is taking photos of the dolphins?', audio: 'Look at our boat trip! Vicky is waving, and Fred is taking photos of the playful dolphins.', options: ['Vicky', 'Fred', 'Paul'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'What day did they sail to the island?', audio: 'When did your family sail to the sunny island? We went last Saturday morning!', options: ['Monday', 'Wednesday', 'Saturday'], correct: 2 },
        { part: 'Listening Part 2', prompt: 'How many sharks did they see at the aquarium?', audio: 'At the ocean park, we saw a huge whale and four grey sharks.', options: ['2', '4', '8'], correct: 1 },
        { part: 'Listening Part 3', prompt: 'What did Sally do on Tuesday?', audio: 'Sally had a great holiday! On Monday she swam in the sea, and on Tuesday she explored the island forest.', options: ['🌲 Explored the forest', '🎬 Went to the cinema', '⛸️ Went ice skating'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'Which animal jumped right next to the boat?', audio: 'Look out! Did you see a penguin? No, it is too warm here! Three clever dolphins jumped out of the water!', options: ['🐧 Penguin', '🐬 Dolphins', '🦘 Kangaroo'], correct: 1 },
        { part: 'Listening Part 4', prompt: 'What did Dad forget to pack for the sunny boat trip?', audio: 'Dad remembered the map, the water bottles, and the sandwiches, but he left his sun hat in the car!', options: ['🗺️ Map', '👒 Sun hat', '🥪 Sandwiches'], correct: 1 },
        { part: 'Listening Part 5', prompt: 'What color should you color the parrot on the island?', audio: 'Find the parrot sitting above the waterfall. Please color its wings green.', options: ['🟢 Green', '⚫ Black', '🟤 Brown'], correct: 0 },
        { part: 'Listening Part 5', prompt: 'Where did they hide the picnic basket?', audio: 'To keep the fruit cool, they put the picnic basket below the big rock.', options: ['Below the rock', 'On the roof', 'In the basement'], correct: 0 }
      ],
      reading: [
        { type: 'mcq', part: 'R&W Part 1 • Definition', visual: '🏝️🌊', text: 'A piece of land with sea all around it: an _____.', options: ['island', 'village', 'basement', 'balcony'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 1 • Definition', visual: '🐋🌊', text: 'The biggest animal that lives in the ocean: a _____.', options: ['whale', 'rabbit', 'puppy', 'parrot'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 2 • Best Reply', visual: '💬⛵', text: 'Paul: "Did you enjoy the boat trip?" — Vicky: "_____"', options: ['Yes, it was brilliant!', 'I am sailing tomorrow.', 'It is near the market.', 'No, I have a scarf.'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 2 • Best Reply', visual: '💬🐬', text: 'Paul: "What did you see in the sea?" — Vicky: "_____"', options: ['We saw three dolphins!', 'I like pancakes.', 'Yes, it is sunny.', 'At four o\'clock.'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 3 • Story Gap-Fill', visual: '📸💦', text: 'We walked through the jungle and _____ photos of a tall waterfall.', options: ['take', 'took', 'taking', 'takes'], correct: 1 },
        { type: 'mcq', part: 'R&W Part 4 • Grammar', visual: '🐋🐬', text: 'A whale is much _____ than a dolphin.', options: ['big', 'bigger', 'biggest', 'more big'], correct: 1 },
        { type: 'mcq', part: 'R&W Part 4 • Connector', visual: '🧥💨', text: 'We wore our jackets _____ it was windy on the boat.', options: ['because', 'opposite', 'above', 'inside'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 5 • Story Check', visual: '🧺🥪', text: 'Story: After swimming, Fred was hungry, so he ate two cheese sandwiches. — Why did Fred eat sandwiches?', options: ['Because he was hungry', 'Because he was afraid', 'Because it was snowy', 'Because he had a cough'], correct: 0 },
        { type: 'scramble', part: 'R&W Part 6 • Spelling', visual: '🐬', hint: 'A clever sea animal that jumps', answer: 'dolphin' },
        { type: 'tf', part: 'R&W Part 6 • Reading Check', visual: '🐧❄️', text: 'Penguins are birds that love swimming in cold water.', correct: true }
      ],
      speaking: [
        { part: 'Speaking Part 1 • Differences', icon: '☀️⛵ vs 🌧️🚢', question: 'Look at the two sea pictures. Tell me two differences!', model: 'In Picture 1, it is sunny and there is a small boat. In Picture 2, it is rainy and there is a big ship.' },
        { part: 'Speaking Part 2 • Picture Story', icon: '⛵🏝️🐬📸', question: 'Tell the story: Vicky and Fred go on an island boat trip.', model: 'Last Saturday, Vicky and Fred sailed to an island. Suddenly, dolphins jumped near their boat, and Fred took exciting photos!' },
        { part: 'Speaking Part 3 • Odd One Out', icon: '🐬 🐋 🦈 🦘', question: 'Which one is different and why?', model: 'The kangaroo is different because it lives on land and jumps, while the others swim in the sea.' },
        { part: 'Speaking Part 4 • Personal', icon: '🏖️', question: 'Have you ever been on a boat? What sea animals do you like?', model: 'Yes, I went on a boat last summer! My favorite sea animal is the dolphin.' }
      ]
    }),

    makeTest({
      id: 'mv_test_2', number: 2, title: 'Test 2: A Visit to the Doctor', icon: '🩺', color: '#EF4444',
      listening: [
        { part: 'Listening Part 1', prompt: 'Who is sitting in the waiting room with a scarf?', audio: 'Look inside the hospital! Daisy is reading a comic, and Charlie is wearing a warm red scarf.', options: ['Daisy', 'Charlie', 'Jack'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'What time is Charlie\'s appointment?', audio: 'Good morning! When will the doctor see Charlie? At ten o\'clock.', options: ['8 o\'clock', '10 o\'clock', '2 o\'clock'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'How many days must Charlie rest at home?', audio: 'The doctor says Charlie should stay warm and rest at home for two days.', options: ['2 days', '5 days', '7 days'], correct: 0 },
        { part: 'Listening Part 3', prompt: 'What happened to Jack on Monday?', audio: 'Jack had a terrible Monday! He ate too many sweets and got a bad toothache, so he visited the dentist.', options: ['🦷 Toothache', '👂 Earache', '🤕 Headache'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'What did the nurse give Daisy?', audio: 'Daisy fell off her bike and hurt her knee. The kind nurse cleaned it and gave her a bandage.', options: ['🩹 A bandage', '🍦 Ice cream', '🎸 A guitar'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'What drink helps a sore throat and cough?', audio: 'Doctor says: Drink warm water with honey and hot vegetable soup for your cough.', options: ['🍲 Warm soup & honey water', '🧊 Cold ice', '☕ Black coffee'], correct: 0 },
        { part: 'Listening Part 5', prompt: 'What color is the blanket on the hospital bed?', audio: 'Look at the soft blanket on the bed. Please color it blue.', options: ['🔵 Blue', '🟡 Yellow', '⚫ Black'], correct: 0 },
        { part: 'Listening Part 5', prompt: 'Where is the hospital located?', audio: 'Take the bus to the town square. The hospital is opposite the park.', options: ['Opposite the park', 'Inside the jungle', 'Below the lake'], correct: 0 }
      ],
      reading: [
        { type: 'mcq', part: 'R&W Part 1 • Definition', visual: '🦷👩‍⚕️', text: 'This person checks your teeth and keeps them healthy: a _____.', options: ['dentist', 'farmer', 'pirate', 'clown'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 1 • Definition', visual: '🏥🧑‍⚕️', text: 'You go to this big building when you are very ill: a _____.', options: ['hospital', 'cinema', 'supermarket', 'car park'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 2 • Best Reply', visual: '💬🤕', text: 'Doctor: "What is the matter with you today?" — Charlie: "_____"', options: ['I have got a headache and a cough.', 'I went to the zoo.', 'My favorite color is blue.', 'It is opposite the library.'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 2 • Best Reply', visual: '💬🌡️', text: 'Nurse: "Do you feel tired?" — Charlie: "_____"', options: ['Yes, I feel very tired and weak.', 'No, it is a waterfall.', 'I ate pasta yesterday.', 'At the bus station.'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 3 • Story Gap-Fill', visual: '☔🧥', text: 'Yesterday, Jack walked in the rain without a _____ and caught a cold.', options: ['coat', 'mirror', 'tractor', 'ticket'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 4 • Grammar', visual: '🪥🦷', text: 'You _____ brush your teeth every morning and night.', options: ['must', 'did', 'were', 'had'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 4 • Grammar', visual: '🛏️😴', text: 'Charlie _____ to bed early last night because he felt ill.', options: ['go', 'went', 'going', 'goes'], correct: 1 },
        { type: 'mcq', part: 'R&W Part 5 • Story Check', visual: '🍲😊', text: 'Story: Mum made hot vegetable soup for Charlie. Two days later, he felt strong again! — What did Mum make?', options: ['Hot vegetable soup', 'Cold ice cream', 'Cheese sandwiches', 'Pancakes'], correct: 0 },
        { type: 'scramble', part: 'R&W Part 6 • Spelling', visual: '👩‍⚕️', hint: 'Helps sick people get better', answer: 'doctor' },
        { type: 'tf', part: 'R&W Part 6 • Reading Check', visual: '🤒🌡️', text: 'A nurse checks your temperature when you feel hot and ill.', correct: true }
      ],
      speaking: [
        { part: 'Speaking Part 1 • Differences', icon: '🤒🛏️ vs 😊⚽', question: 'Compare the two pictures of Charlie!', model: 'In Picture 1, Charlie is ill in bed with a temperature. In Picture 2, he is healthy and playing football outside.' },
        { part: 'Speaking Part 2 • Picture Story', icon: '🌧️😷👩‍⚕️🍲', question: 'Tell the story: Jack catches a cold in the rain.', model: 'Jack played in the cold rain without a coat. The next day he had a cough, so he saw the doctor. Mum made warm soup and soon he felt better!' },
        { part: 'Speaking Part 3 • Odd One Out', icon: '🤕 🤒 😷 🎂', question: 'Which one is different and why?', model: 'The birthday cake is different because it is food for a party, while the others are illnesses.' },
        { part: 'Speaking Part 4 • Personal', icon: '💪', question: 'What do you do to stay strong and healthy?', model: 'I eat fruit and vegetables, drink lots of water, and play sports every week!' }
      ]
    }),

    makeTest({
      id: 'mv_test_3', number: 3, title: 'Test 3: Busy Day in Town', icon: '🏙️', color: '#6366F1',
      listening: [
        { part: 'Listening Part 1', prompt: 'Who is carrying shopping bags out of the supermarket?', audio: 'Look at the busy street! Peter is waiting at the bus station, and Clare is carrying two big bags out of the supermarket.', options: ['Peter', 'Clare', 'Jim'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'Which bus number goes to the sports centre?', audio: 'Excuse me, driver! Does bus number twelve go to the sports centre? Yes, hop on!', options: ['5', '12', '20'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'What day is the street market open?', audio: 'Grandma loves the street market! It is open every Thursday morning.', options: ['Tuesday', 'Thursday', 'Sunday'], correct: 1 },
        { part: 'Listening Part 3', prompt: 'Where did Jim go on Friday evening?', audio: 'On Friday evening, Jim bought two tickets and watched an exciting pirate film at the cinema!', options: ['🎬 Cinema', '🏥 Hospital', '🚜 Farm'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'Where did Mum park the car?', audio: 'Do not look on the street — Mum parked our silver car inside the new car park.', options: ['🅿️ Car park', '🏊 Swimming pool', '🏛️ Town square'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'What did Clare buy at the market?', audio: 'At the market, Clare did not buy shoes. She bought fresh salad, cheese, and bright flowers.', options: ['🥗 Salad, cheese & flowers', '🥾 Boots', '🎸 A guitar'], correct: 0 },
        { part: 'Listening Part 5', prompt: 'What color is the roof of the library?', audio: 'Look at the library in the town square. Please color its roof red.', options: ['🔴 Red', '🟢 Green', '🟣 Purple'], correct: 0 },
        { part: 'Listening Part 5', prompt: 'Where is the cozy cafe?', audio: 'If you are thirsty, there is a nice cafe near the swimming pool.', options: ['Near the swimming pool', 'In the forest', 'On the mountain'], correct: 0 }
      ],
      reading: [
        { type: 'mcq', part: 'R&W Part 1 • Definition', visual: '🎬🎟️', text: 'You buy a ticket and watch big films in this dark room: a _____.', options: ['cinema', 'balcony', 'basement', 'field'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 1 • Definition', visual: '🛒🥛', text: 'A huge shop where families buy food and drinks: a _____.', options: ['supermarket', 'waterfall', 'helmet', 'blanket'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 2 • Best Reply', visual: '💬🚏', text: 'Tourist: "Excuse me, where is the bus station?" — Peter: "_____"', options: ['It is opposite the town square.', 'I like swimming.', 'Yes, I ate pasta.', 'Because it is cloudy.'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 2 • Best Reply', visual: '💬🎬', text: 'Clare: "Shall we go to the cinema this afternoon?" — Jim: "_____"', options: ['Great idea! Let us buy tickets.', 'It was yesterday.', 'I am a farmer.', 'No, it is a mountain.'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 3 • Story Gap-Fill', visual: '🛍️🍎', text: 'Dad _____ fresh fruit and bread at the supermarket yesterday.', options: ['buy', 'bought', 'buying', 'buys'], correct: 1 },
        { type: 'mcq', part: 'R&W Part 4 • Grammar', visual: '🌆🏘️', text: 'A city is much _____ and busier than a small village.', options: ['loud', 'louder', 'loudest', 'more loud'], correct: 1 },
        { type: 'mcq', part: 'R&W Part 4 • Preposition', visual: '📚🛒', text: 'The library is right _____ the supermarket across the street.', options: ['opposite', 'below', 'inside', 'after'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 5 • Story Check', visual: '🏟️🏊', text: 'Story: Every Friday after school, Peter swims at the sports centre. — When does Peter go swimming?', options: ['Friday after school', 'Monday morning', 'Sunday night', 'Wednesday noon'], correct: 0 },
        { type: 'scramble', part: 'R&W Part 6 • Spelling', visual: '🧺', hint: 'Open-air place to buy fresh food', answer: 'market' },
        { type: 'tf', part: 'R&W Part 6 • Reading Check', visual: '🏘️🌳', text: 'A village is usually quieter and smaller than a big city.', correct: true }
      ],
      speaking: [
        { part: 'Speaking Part 1 • Differences', icon: '🚌🏙️ vs 🚜🏘️', question: 'How is Picture 1 different from Picture 2?', model: 'In Picture 1, there is a yellow bus in a busy city. In Picture 2, there is a green tractor in a quiet village.' },
        { part: 'Speaking Part 2 • Picture Story', icon: '🛒🌧️☂️🚕', question: 'Tell the story: Clare goes shopping in town.', model: 'Clare bought food at the supermarket. When she walked outside, it started raining! She opened her umbrella and took a taxi home.' },
        { part: 'Speaking Part 3 • Odd One Out', icon: '🎬 🛒 🏥 🍌', question: 'Which one is different and why?', model: 'The banana is different because it is a fruit you eat, while the cinema, supermarket, and hospital are buildings in town.' },
        { part: 'Speaking Part 4 • Personal', icon: '🏙️', question: 'What is your favorite place to visit in your town or city?', model: 'My favorite place in town is the library because I love reading comics and story books!' }
      ]
    }),

    makeTest({
      id: 'mv_test_4', number: 4, title: 'Test 4: Snowy Mountain Holiday', icon: '⛰️', color: '#3B82F6',
      listening: [
        { part: 'Listening Part 1', prompt: 'Who is building a giant snowman?', audio: 'Look at the snowy mountain! Jane is throwing a snowball, and Zoe is building a giant snowman with a carrot nose.', options: ['Jane', 'Zoe', 'Lily'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'How many pairs of warm boots did the family pack?', audio: 'There are four people in our family, so we packed four pairs of strong winter boots.', options: ['2', '4', '6'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'What day did it start snowing heavily?', audio: 'On Saturday it was cloudy, and then on Sunday morning it started snowing heavily!', options: ['Friday', 'Saturday', 'Sunday'], correct: 2 },
        { part: 'Listening Part 3', prompt: 'What sport did Lily try on the frozen lake?', audio: 'Lily put on white skates and had so much fun ice skating on the lake!', options: ['⛸️ Ice skating', '⛵ Sailing', '🏊 Swimming'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'What clothes keep Zoe\'s neck warm?', audio: 'It is freezing outside! Zoe wrapped a long knitted scarf around her neck.', options: ['🧣 Scarf', '🩱 Swimsuit', '👒 Sun hat'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'What hot meal did they eat after playing in the snow?', audio: 'When they came back inside the warm cabin, Grandma served hot tomato soup and pancakes!', options: ['🍲 Soup & pancakes', '🥗 Cold salad', '🍦 Ice cream'], correct: 0 },
        { part: 'Listening Part 5', prompt: 'What color should you color Jane\'s wool sweater?', audio: 'Look at Jane\'s cozy winter sweater. Please color it purple.', options: ['🟣 Purple', '🟢 Green', '⚫ Black'], correct: 0 },
        { part: 'Listening Part 5', prompt: 'Where are the skis stored?', audio: 'When we finish skiing, we put our skis downstairs in the basement.', options: ['In the basement', 'On the balcony', 'In the kitchen'], correct: 0 }
      ],
      reading: [
        { type: 'mcq', part: 'R&W Part 1 • Definition', visual: '🧣❄️', text: 'You wear this long warm piece of clothing around your neck: a _____.', options: ['scarf', 'helmet', 'towel', 'pocket'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 1 • Definition', visual: '⛰️☁️', text: 'Very high land that often has snow on top: a _____.', options: ['mountain', 'river', 'field', 'square'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 2 • Best Reply', visual: '💬❄️', text: 'Zoe: "What is the weather like outside?" — Jane: "_____"', options: ['It is snowy and very cold!', 'I am ten years old.', 'Yes, I saw a panda.', 'My bedroom is upstairs.'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 2 • Best Reply', visual: '💬⛸️', text: 'Lily: "Are you good at ice skating?" — Zoe: "_____"', options: ['I am learning, and it is fun!', 'In the supermarket.', 'She bought a comic.', 'Because it is Monday.'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 3 • Story Gap-Fill', visual: '⛄❄️', text: 'Yesterday, the children _____ a huge snowman in the garden.', options: ['make', 'made', 'making', 'makes'], correct: 1 },
        { type: 'mcq', part: 'R&W Part 4 • Grammar', visual: '🧊⚠️', text: 'Be _____! The ice on the path is very slippery.', options: ['careful', 'naughty', 'hungry', 'loud'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 4 • Grammar', visual: '🧥❄️', text: 'My winter coat is _____ than my autumn jacket.', options: ['warm', 'warmer', 'warmest', 'more warm'], correct: 1 },
        { type: 'mcq', part: 'R&W Part 5 • Story Check', visual: '🛏️🛌', text: 'Story: At night, Jane pulled two warm blankets over her bed because the mountain air was cold. — How many blankets did Jane use?', options: ['Two', 'One', 'Four', 'Five'], correct: 0 },
        { type: 'scramble', part: 'R&W Part 6 • Spelling', visual: '🧶', hint: 'A warm knitted top for cold weather', answer: 'sweater' },
        { type: 'tf', part: 'R&W Part 6 • Reading Check', visual: '🧤🥾', text: 'You should wear a swimsuit when walking in the snow.', correct: false }
      ],
      speaking: [
        { part: 'Speaking Part 1 • Differences', icon: '⛄🧣 vs 🏖️🕶️', question: 'Describe two differences between these two holiday pictures!', model: 'In Picture 1, it is snowy and cold, and there is a snowman. In Picture 2, it is sunny and hot at the beach.' },
        { part: 'Speaking Part 2 • Picture Story', icon: '❄️🧥⛄🍲', question: 'Tell the story: A snowy day in the mountains.', model: 'On Sunday, it snowed! Zoe put on her warm coat and scarf and built a funny snowman. Then she went inside and drank hot soup.' },
        { part: 'Speaking Part 3 • Odd One Out', icon: '🧥 🧣 🥾 🩱', question: 'Which item of clothing is different and why?', model: 'The swimsuit is different because you wear it in hot weather for swimming, while the others are for cold winter weather.' },
        { part: 'Speaking Part 4 • Personal', icon: '🌦️', question: 'What is your favorite kind of weather? Why?', model: 'My favorite weather is sunny and cool because I can ride my bike and play outside!' }
      ]
    }),

    makeTest({
      id: 'mv_test_5', number: 5, title: 'Test 5: At Home & Upstairs', icon: '🛋️', color: '#10B981',
      listening: [
        { part: 'Listening Part 1', prompt: 'Who is watering plants on the balcony?', audio: 'Look at our apartment! Mum is cooking downstairs, and Grandma is watering the flowers on the sunny balcony.', options: ['Mum', 'Grandma', 'Dad'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'How many stairs lead up to the bedrooms?', audio: 'Count carefully as you walk up! There are fifteen wooden stairs.', options: ['10', '15', '25'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'What time does Ben wake up on school days?', audio: 'Ben\'s alarm clock rings at seven o\'clock every school morning.', options: ['6 o\'clock', '7 o\'clock', '9 o\'clock'], correct: 1 },
        { part: 'Listening Part 3', prompt: 'What did Ben do after football practice on Wednesday?', audio: 'Ben was very muddy after football on Wednesday, so he had a hot shower and used a big blue towel.', options: ['🚿 Had a shower', '🎬 Went to the cinema', '⛵ Went sailing'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'Where did the naughty puppy hide Ben\'s shoe?', audio: 'Ben looked upstairs and downstairs! Finally, he found his shoe inside the basement box.', options: ['📦 In the basement', '🪴 On the balcony', '🏠 On the roof'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'What did Ben forget to pack for Grandma\'s house?', audio: 'Ben packed his pyjamas, sweater, and comic book, but he forgot his toothbrush!', options: ['🪥 Toothbrush', '🛌 Pyjamas', '🦸 Comic book'], correct: 0 },
        { part: 'Listening Part 5', prompt: 'What color are Ben\'s star pyjamas?', audio: 'Look at Ben\'s bedtime pyjamas on the bed. Please color them yellow.', options: ['🟡 Yellow', '🔴 Red', '⚫ Black'], correct: 0 },
        { part: 'Listening Part 5', prompt: 'Where is the cat sitting?', audio: 'Look out the window! A clever orange cat is sitting carefully on the roof.', options: ['On the roof', 'In the soup bowl', 'At the bus station'], correct: 0 }
      ],
      reading: [
        { type: 'mcq', part: 'R&W Part 1 • Definition', visual: '🪥🦷', text: 'You use this every morning and night to clean your teeth: a _____.', options: ['toothbrush', 'blanket', 'waterfall', 'ticket'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 1 • Definition', visual: '🧻💧', text: 'You use this soft cloth to dry yourself after a shower: a _____.', options: ['towel', 'helmet', 'button', 'map'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 2 • Best Reply', visual: '💬⬆️', text: 'Dad: "Where is your bedroom, Ben?" — Ben: "_____"', options: ['It is upstairs next to the bathroom.', 'I am eating pancakes.', 'Yes, it was windy.', 'At three o\'clock.'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 2 • Best Reply', visual: '💬🍽️', text: 'Mum: "Come downstairs! Dinner is ready!" — Ben: "_____"', options: ['I am coming! I am really hungry.', 'I saw a whale.', 'It is a tall mountain.', 'No, I have a toothache.'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 3 • Story Gap-Fill', visual: '🔍👟', text: 'After looking everywhere, Ben finally _____ his lost shoe.', options: ['find', 'found', 'finding', 'finds'], correct: 1 },
        { type: 'mcq', part: 'R&W Part 4 • Grammar', visual: '🧼✋', text: 'Always wash your hands _____ you eat dinner.', options: ['before', 'above', 'opposite', 'slow'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 4 • Grammar', visual: '🐕🫣', text: 'The naughty puppy loves to _____ under the sofa.', options: ['hide', 'hid', 'hiding', 'hides'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 5 • Story Check', visual: '🪴🌅', text: 'Story: Every evening, the family sits on the balcony to watch the orange sunset. — Where do they watch the sunset?', options: ['On the balcony', 'In the basement', 'At the market', 'In the library'], correct: 0 },
        { type: 'scramble', part: 'R&W Part 6 • Spelling', visual: '🛏️', hint: 'Keeps you warm in bed', answer: 'blanket' },
        { type: 'tf', part: 'R&W Part 6 • Reading Check', visual: '🪜⬇️', text: 'The basement is the highest room at the top of a house.', correct: false }
      ],
      speaking: [
        { part: 'Speaking Part 1 • Differences', icon: '🪴☀️ vs 🛏️🌙', question: 'Tell me what is different in these two home pictures!', model: 'In Picture 1, it is daytime on a sunny balcony with plants. In Picture 2, it is nighttime in a cozy bedroom.' },
        { part: 'Speaking Part 2 • Picture Story', icon: '🐕👟🔍😂', question: 'Tell the story: The naughty puppy hides a shoe.', model: 'Ben could not find his shoe. He looked upstairs and downstairs! Then he saw his naughty puppy hiding with the shoe under the bed, and everyone laughed!' },
        { part: 'Speaking Part 3 • Odd One Out', icon: '🚿 🪥 🧻 🚜', question: 'Which one is different and why?', model: 'The tractor is different because a farmer drives it on a farm, while the others are things you use in the bathroom.' },
        { part: 'Speaking Part 4 • Personal', icon: '🏡', question: 'Tell me about your bedroom! What is your favorite thing in it?', model: 'My bedroom is cozy and bright. My favorite thing in it is my bookshelf full of comics!' }
      ]
    }),

    makeTest({
      id: 'mv_test_6', number: 6, title: 'Test 6: School & Homework', icon: '📝', color: '#2563EB',
      listening: [
        { part: 'Listening Part 1', prompt: 'Who is looking up a word in the picture dictionary?', audio: 'In English class, Sam is writing an email, and Anna is checking a spelling in her blue dictionary.', options: ['Sam', 'Anna', 'Nick'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'How many pages of English homework do they have?', audio: 'Teacher says: Please complete two short pages of reading practice tonight.', options: ['2 pages', '6 pages', '10 pages'], correct: 0 },
        { part: 'Listening Part 2', prompt: 'What day is the class science quiz?', audio: 'Do not forget to study! Our fun science quiz is on Thursday.', options: ['Monday', 'Thursday', 'Saturday'], correct: 1 },
        { part: 'Listening Part 3', prompt: 'What did Nick do on the school website?', audio: 'Nick opened the English website and practiced twenty new animal words!', options: ['🌐 Practiced on website', '⛵ Sailed a boat', '🍳 Cooked soup'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'What does Anna love reading during break time?', audio: 'Anna finished her text early, so she sat quietly reading a funny superhero comic.', options: ['🦸 Comic', '🗺️ Map', '🎟️ Ticket'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'What should you do when you make a spelling mistake?', audio: 'Our kind teacher always says: Do not be sad about a mistake — just fix it and try again!', options: ['✏️ Fix it and try again', '😢 Stop learning', '🗣️ Shout loudly'], correct: 0 },
        { part: 'Listening Part 5', prompt: 'What color is the laptop on the teacher\'s desk?', audio: 'Find the laptop on the front desk. Please color it silver or grey.', options: ['⚪ Grey/Silver', '🟠 Orange', '🩷 Pink'], correct: 0 },
        { part: 'Listening Part 5', prompt: 'Where should students be very quiet?', audio: 'Remember the school rule: always speak in a quiet voice inside the library.', options: ['Inside the library', 'At the sports centre', 'In the playground'], correct: 0 }
      ],
      reading: [
        { type: 'mcq', part: 'R&W Part 1 • Definition', visual: '📘🔤', text: 'A book that helps you find the meaning and spelling of words: a _____.', options: ['dictionary', 'sandwich', 'waterfall', 'helmet'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 1 • Definition', visual: '📝🏠', text: 'School work that your teacher gives you to do at home: _____.', options: ['homework', 'treasure', 'weather', 'picnic'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 2 • Best Reply', visual: '💬📝', text: 'Mum: "Have you finished your homework yet?" — Sam: "_____"', options: ['Yes, I finished it before dinner!', 'It is opposite the park.', 'I saw a shark.', 'Wear your warm boots.'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 2 • Best Reply', visual: '💬✏️', text: 'Classmate: "Can I borrow your rubber, please?" — Anna: "_____"', options: ['Of course! Here you are.', 'Yesterday was rainy.', 'I went ice skating.', 'A whale is huge.'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 3 • Story Gap-Fill', visual: '📧👩‍🏫', text: 'Dad sent an _____ to my teacher to ask about our school trip.', options: ['email', 'island', 'scarf', 'bowl'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 4 • Grammar', visual: '📚🤫', text: 'Please be _____ when other children are reading in the library.', options: ['quiet', 'loud', 'hungry', 'snowy'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 4 • Grammar', visual: '🎯⭐', text: 'She _____ practices ten English words every day!', options: ['always', 'yesterday', 'below', 'because'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 5 • Story Check', visual: '💻🐼', text: 'Story: Sam used the internet to find three cool facts about giant pandas. — What animal did Sam research?', options: ['Giant pandas', 'Dolphins', 'Kangaroos', 'Bats'], correct: 0 },
        { type: 'scramble', part: 'R&W Part 6 • Spelling', visual: '🌐', hint: 'A page you visit on the internet', answer: 'website' },
        { type: 'tf', part: 'R&W Part 6 • Reading Check', visual: '🧑‍🤝‍🧑🏫', text: 'A classmate is someone who learns in the same class as you.', correct: true }
      ],
      speaking: [
        { part: 'Speaking Part 1 • Differences', icon: '📚✏️ vs 💻🌐', question: 'How are these two study pictures different?', model: 'In Picture 1, the child is studying with books and a pencil. In Picture 2, the child is learning on a laptop website.' },
        { part: 'Speaking Part 2 • Picture Story', icon: '📝🤔📘💡', question: 'Tell the story: Anna solves a hard homework question.', model: 'Anna was doing her homework and found a difficult word. She opened her dictionary, learned the meaning, and finished with a big smile!' },
        { part: 'Speaking Part 3 • Odd One Out', icon: '📘 📝 💻 🥪', question: 'Which one is different and why?', model: 'The sandwich is different because it is food for lunch, while the others are things you use for studying.' },
        { part: 'Speaking Part 4 • Personal', icon: '🏫', question: 'What is your favorite subject at school? Why do you like it?', model: 'My favorite subject is English because I love learning new words and speaking with friends!' }
      ]
    }),

    makeTest({
      id: 'mv_test_7', number: 7, title: 'Test 7: Weekend Hobbies & Fun', icon: '🛼', color: '#14B8A6',
      listening: [
        { part: 'Listening Part 1', prompt: 'Who is wearing a safety helmet while roller skating?', audio: 'Look at the park track! Tom is skipping, and Eva is wearing a bright blue helmet on her roller skates.', options: ['Tom', 'Eva', 'Dan'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'How many goals did Dan score in the match?', audio: 'Hooray! Dan played brilliantly and scored three goals for his team!', options: ['1', '3', '5'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'What time does the school band start playing?', audio: 'Come to the concert hall! Our school band begins playing at four o\'clock.', options: ['2 o\'clock', '4 o\'clock', '6 o\'clock'], correct: 1 },
        { part: 'Listening Part 3', prompt: 'What hobby did Eva try on Saturday morning?', audio: 'On Saturday morning, Eva went climbing at the adventure park with her cousin!', options: ['🧗 Climbing', '🏥 Hospital', '🛒 Shopping'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'What must you show to enter the music concert?', audio: 'Hold onto your paper ticket — you need to show it at the door!', options: ['🎟️ Ticket', '🪥 Toothbrush', '☂️ Umbrella'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'What game are the girls playing in the yard?', audio: 'Look at the girls counting to twenty! They are skipping with a long rope.', options: ['🪢 Skipping', '🎣 Fishing', '😴 Sleeping'], correct: 0 },
        { part: 'Listening Part 5', prompt: 'What color should you color Eva\'s roller skates?', audio: 'Look at Eva\'s cool new roller skates. Please color them pink.', options: ['🩷 Pink', '🟤 Brown', '⚫ Black'], correct: 0 },
        { part: 'Listening Part 5', prompt: 'Where did they go sailing?', audio: 'It was sunny and windy, so Grandpa took us sailing on the big lake.', options: ['On the lake', 'In the basement', 'On the street'], correct: 0 }
      ],
      reading: [
        { type: 'mcq', part: 'R&W Part 1 • Definition', visual: '⛑️🚲', text: 'You wear this hard hat to protect your head when biking or skating: a _____.', options: ['helmet', 'scarf', 'towel', 'blanket'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 1 • Definition', visual: '🥁🎸', text: 'A group of people who play music together: a _____.', options: ['band', 'jungle', 'market', 'village'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 2 • Best Reply', visual: '💬🛼', text: 'Dan: "What did you do last weekend?" — Eva: "_____"', options: ['I went roller skating in the park!', 'It is opposite the cafe.', 'I have a toothbrush.', 'Yes, it is a penguin.'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 2 • Best Reply', visual: '💬🥅', text: 'Tom: "Are you good at football?" — Dan: "_____"', options: ['Yes, I scored a goal yesterday!', 'No, it is snowy.', 'My coat has pockets.', 'In the dictionary.'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 3 • Story Gap-Fill', visual: '⚾👦', text: 'Tom jumped high in the air and _____ the fast ball!', options: ['catch', 'caught', 'catching', 'catches'], correct: 1 },
        { type: 'mcq', part: 'R&W Part 4 • Grammar', visual: '🧗🌟', text: 'Eva is very good at _____ walls at the sports centre.', options: ['climb', 'climbing', 'climbed', 'climbs'], correct: 1 },
        { type: 'mcq', part: 'R&W Part 4 • Grammar', visual: '🐇🐢', text: 'A rabbit is much _____ than a turtle on land.', options: ['quick', 'quicker', 'quickest', 'more quick'], correct: 1 },
        { type: 'mcq', part: 'R&W Part 5 • Story Check', visual: '🎵🎉', text: 'Story: After the band finished, everyone clapped loudly because the music was brilliant! — Why did everyone clap?', options: ['Because the music was brilliant', 'Because it started raining', 'Because they were hungry', 'Because they lost a ticket'], correct: 0 },
        { type: 'scramble', part: 'R&W Part 6 • Spelling', visual: '⛵', hint: 'Moving on water using the wind', answer: 'sailing' },
        { type: 'tf', part: 'R&W Part 6 • Reading Check', visual: '⛑️🛼', text: 'Wearing a helmet helps keep your head safe when riding a bike.', correct: true }
      ],
      speaking: [
        { part: 'Speaking Part 1 • Differences', icon: '🛼☀️ vs ⛸️❄️', question: 'Compare these two skating pictures!', model: 'In Picture 1, the girl is roller skating on a sunny day. In Picture 2, she is ice skating in winter.' },
        { part: 'Speaking Part 2 • Picture Story', icon: '⚽🏃🥅🏆', question: 'Tell the story: Dan\'s exciting football match.', model: 'On Saturday, Dan played football with his team. He ran quickly, kicked the ball, and scored the winning goal! Everyone cheered!' },
        { part: 'Speaking Part 3 • Odd One Out', icon: '⛸️ 🛼 ⛵ 🩺', question: 'Which one is different and why?', model: 'The stethoscope is different because a doctor uses it at the hospital, while the others are fun sports and hobbies.' },
        { part: 'Speaking Part 4 • Personal', icon: '🎵', question: 'What hobbies do you enjoy on weekends?', model: 'On weekends, I love riding my bike, listening to music, and playing with my friends!' }
      ]
    }),

    makeTest({
      id: 'mv_test_8', number: 8, title: 'Test 8: Farm & Countryside', icon: '🚜', color: '#22C55E',
      listening: [
        { part: 'Listening Part 1', prompt: 'Who is driving the big green tractor?', audio: 'Welcome to Sunny Farm! Uncle Bill is driving the big green tractor across the field.', options: ['Uncle Bill', 'Lucy', 'Fred'], correct: 0 },
        { part: 'Listening Part 2', prompt: 'How many sheep are eating grass in the field?', audio: 'Look over the wooden fence! There are twelve fluffy white sheep in the field.', options: ['6', '12', '18'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'What time does the farmer feed the animals?', audio: 'Life on a farm starts early! The farmer wakes up and feeds the cows at six o\'clock.', options: ['6 o\'clock', '9 o\'clock', '11 o\'clock'], correct: 0 },
        { part: 'Listening Part 3', prompt: 'What did Lucy find near the river on Sunday?', audio: 'While walking by the river on Sunday, Lucy saw a cute brown rabbit hopping behind a rock!', options: ['🐇 A rabbit', '🐋 A whale', '🦈 A shark'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'What food did they eat at the farm picnic?', audio: 'Under the big apple tree, they ate warm cheese sandwiches, salad, and fresh apples.', options: ['🥪 Sandwiches & salad', '🍝 Pasta', '☕ Coffee'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'Which animal woke up at night in the forest?', audio: 'When the moon came out, a little black bat flew silently above the forest trees.', options: ['🦇 Bat', '🐧 Penguin', '🐬 Dolphin'], correct: 0 },
        { part: 'Listening Part 5', prompt: 'What color is the fallen leaf on the path?', audio: 'Look at the autumn leaf next to the farmer\'s boots. Please color it orange.', options: ['🟠 Orange', '🔵 Blue', '🟣 Purple'], correct: 0 },
        { part: 'Listening Part 5', prompt: 'Where did the farmer park the tractor?', audio: 'After working in the field, Uncle Bill parked the tractor near the barn.', options: ['Near the barn', 'Inside the cinema', 'On the balcony'], correct: 0 }
      ],
      reading: [
        { type: 'mcq', part: 'R&W Part 1 • Definition', visual: '🚜🌾', text: 'A strong vehicle that farmers drive in fields: a _____.', options: ['tractor', 'skateboard', 'helicopter', 'taxi'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 1 • Definition', visual: '🌲🐿️', text: 'A large place with hundreds of tall trees and wild animals: a _____.', options: ['forest', 'supermarket', 'bathroom', 'car park'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 2 • Best Reply', visual: '💬🚜', text: 'Fred: "Did you enjoy the class trip to the farm?" — Lucy: "_____"', options: ['Yes! I loved feeding the puppies and sheep.', 'It is a hospital.', 'No, I have a helmet.', 'Opposite the square.'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 2 • Best Reply', visual: '💬🧺', text: 'Uncle Bill: "Would you like a bottle of cold apple juice?" — Fred: "_____"', options: ['Yes, please! I am very thirsty.', 'I went to bed.', 'It is snowy today.', 'My sister is clever.'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 3 • Story Gap-Fill', visual: '🥤🍎', text: 'Fred was thirsty after walking in the field, so he _____ a whole glass of juice.', options: ['drink', 'drank', 'drinking', 'drinks'], correct: 1 },
        { type: 'mcq', part: 'R&W Part 4 • Grammar', visual: '🐘🐇', text: 'An elephant is much _____ than a little rabbit.', options: ['strong', 'stronger', 'strongest', 'more strong'], correct: 1 },
        { type: 'mcq', part: 'R&W Part 4 • Preposition', visual: '🦅🌳', text: 'Two birds flew high _____ the green forest.', options: ['above', 'inside', 'before', 'because'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 5 • Story Check', visual: '🐕🦋', text: 'Story: The farmer\'s playful puppy loved to chase yellow butterflies in the grass. — What did the puppy chase?', options: ['Butterflies', 'Tractors', 'Rocks', 'Clouds'], correct: 0 },
        { type: 'scramble', part: 'R&W Part 6 • Spelling', visual: '🌾', hint: 'Open grassy land on a farm', answer: 'field' },
        { type: 'tf', part: 'R&W Part 6 • Reading Check', visual: '🦇🌙', text: 'Bats usually sleep during the day and fly at night.', correct: true }
      ],
      speaking: [
        { part: 'Speaking Part 1 • Differences', icon: '🚜☀️ vs 🚌🌧️', question: 'Spot two differences between these two pictures!', model: 'In Picture 1, a farmer is driving a tractor in a sunny field. In Picture 2, a bus is driving in the rain.' },
        { part: 'Speaking Part 2 • Picture Story', icon: '🎒🚜🐑🧺', question: 'Tell the story: A wonderful school trip to the farm.', model: 'Our class went on a trip to the farm! We saw a big tractor, counted twelve white sheep, and had a yummy picnic under a tree.' },
        { part: 'Speaking Part 3 • Odd One Out', icon: '🌲 🌾 🏞️ 🏥', question: 'Which one is different and why?', model: 'The hospital is different because it is a city building, while the forest, field, and river are in nature.' },
        { part: 'Speaking Part 4 • Personal', icon: '🌿', question: 'Would you like to live in a big city or in a quiet countryside village? Why?', model: 'I would like to live in a village because the air is fresh and I love nature and animals!' }
      ]
    }),

    makeTest({
      id: 'mv_test_9', number: 9, title: 'Test 9: Pirate & Circus Stories', icon: '🏴‍☠️', color: '#EC4899',
      listening: [
        { part: 'Listening Part 1', prompt: 'Who is dressed up as a funny clown?', audio: 'It is Book Character Day! Ben is a brave pirate, and Mia is dressed up as a funny clown with a red nose!', options: ['Ben', 'Mia', 'Sam'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'How many golden coins were in the treasure chest?', audio: 'In the story, the clever pirate opened the wooden box and counted twenty shiny coins!', options: ['5', '12', '20'], correct: 2 },
        { part: 'Listening Part 2', prompt: 'What day is the school costume party?', audio: 'Get your costumes ready! The school party is on Friday afternoon.', options: ['Monday', 'Wednesday', 'Friday'], correct: 2 },
        { part: 'Listening Part 3', prompt: 'Who sang a cheerful song on the stage?', audio: 'Everyone clapped when a famous pop star visited the town square and sang two songs!', options: ['🎤 A pop star', '🦷 A dentist', '🚌 A bus driver'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'How did the children feel when the clown juggled?', audio: 'The children were not afraid at all — they were so excited and laughed loudly!', options: ['🤩 Excited & laughing', '🥱 Tired', '😨 Afraid'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'What did the pirate use to find the secret island?', audio: 'The pirate looked carefully at his old paper map to find the golden treasure!', options: ['🗺️ An old map', '🪥 A toothbrush', '🥣 A soup bowl'], correct: 0 },
        { part: 'Listening Part 5', prompt: 'What color should you color the pirate\'s parrot?', audio: 'Look at the clever parrot on the pirate\'s shoulder. Color it red and yellow.', options: ['🔴🟡 Red & yellow', '⚫ Black', '⚪ White'], correct: 0 },
        { part: 'Listening Part 5', prompt: 'Where did Grandpa hide the birthday present?', audio: 'Surprise! Grandpa hid the birthday present inside the big cupboard.', options: ['Inside the cupboard', 'Above the waterfall', 'At the bus station'], correct: 0 }
      ],
      reading: [
        { type: 'mcq', part: 'R&W Part 1 • Definition', visual: '🤡🎉', text: 'A funny person at a circus or party who makes people laugh: a _____.', options: ['clown', 'nurse', 'dentist', 'farmer'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 1 • Definition', visual: '💎📦', text: 'Gold, jewels, and special things hidden in pirate stories: _____.', options: ['treasure', 'homework', 'weather', 'salad'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 2 • Best Reply', visual: '💬🎁', text: 'Grandpa: "Happy birthday! Here is a present for you." — Mia: "_____"', options: ['Thank you so much! I am so surprised!', 'It is opposite the lake.', 'I have a stomach-ache.', 'Yesterday was cloudy.'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 2 • Best Reply', visual: '💬💌', text: 'Ben: "Who did you invite to your party?" — Mia: "_____"', options: ['I invited all my classmates and cousins!', 'We climbed a mountain.', 'It is a famous film star.', 'At the car park.'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 3 • Story Gap-Fill', visual: '🎁😊', text: 'My uncle _____ me a brilliant new comic book for my birthday.', options: ['give', 'gave', 'giving', 'gives'], correct: 1 },
        { type: 'mcq', part: 'R&W Part 4 • Grammar', visual: '🦁🧒', text: 'The _____ boy helped the lost kitten climb down from the wall.', options: ['brave', 'rainy', 'thirsty', 'terrible'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 4 • Grammar', visual: '😂🤡', text: 'Everyone started to _____ when the clown dropped his funny hat.', options: ['laugh', 'laughed', 'laughing', 'laughs'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 5 • Story Check', visual: '🏴‍☠️🗺️', text: 'Story: The pirate followed the map past a waterfall and found a box of chocolate coins! — What was inside the box?', options: ['Chocolate coins', 'Old boots', 'Dictionaries', 'Vegetables'], correct: 0 },
        { type: 'scramble', part: 'R&W Part 6 • Spelling', visual: '🎁', hint: 'A gift you give on a birthday', answer: 'present' },
        { type: 'tf', part: 'R&W Part 6 • Reading Check', visual: '🌟🎬', text: 'A film star is a famous actor you see in movies at the cinema.', correct: true }
      ],
      speaking: [
        { part: 'Speaking Part 1 • Differences', icon: '🤡🎈 vs 🏴‍☠️🗺️', question: 'Describe the two different characters in these pictures!', model: 'In Picture 1, there is a funny clown holding balloons. In Picture 2, there is a pirate holding a treasure map.' },
        { part: 'Speaking Part 2 • Picture Story', icon: '🗺️⛵🏝️💎', question: 'Tell the story: The pirate\'s treasure adventure!', model: 'A pirate found an old map and sailed to a green island. He walked past a waterfall and found a box of shiny golden treasure!' },
        { part: 'Speaking Part 3 • Odd One Out', icon: '🤡 🏴‍☠️ 🎤 ⛈️', question: 'Which one is different and why?', model: 'The storm cloud is different because it is bad weather, while the clown, pirate, and pop star are people or characters.' },
        { part: 'Speaking Part 4 • Personal', icon: '🎉', question: 'What is the best birthday present you ever got?', model: 'The best present I ever got was my blue bicycle from my parents!' }
      ]
    }),

    makeTest({
      id: 'mv_test_10', number: 10, title: 'Test 10: A1 Movers Final Challenge', icon: '🏆', color: '#8B5CF6',
      listening: [
        { part: 'Listening Part 1', prompt: 'Who is carrying the big bowl of pasta to the table?', audio: 'What a celebration! The cook made delicious pasta, and Dad is carrying the big bowl to the family table.', options: ['Dad', 'Grandma', 'Sam'], correct: 0 },
        { part: 'Listening Part 2', prompt: 'How many months is the A1 Movers study plan?', audio: 'Well done! You practiced steadily across all six months of your A1 Movers adventure!', options: ['3 months', '6 months', '12 months'], correct: 1 },
        { part: 'Listening Part 2', prompt: 'How many shields is the highest score in each Cambridge paper?', audio: 'In Cambridge A1 Movers, the highest award for each paper is five gold shields!', options: ['3 shields', '5 shields', '10 shields'], correct: 1 },
        { part: 'Listening Part 3', prompt: 'What did the family do last weekend to celebrate?', audio: 'Last weekend, we went to the zoo, saw a giant panda, and ate sweet pancakes at the cafe!', options: ['🐼 Zoo & pancakes', '🏥 Hospital visit', '❄️ Shoveled snow'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'Why did everyone smile at the end of the story?', audio: 'Everyone smiled and cheered because the children worked hard and did a brilliant job!', options: ['✨ They did a brilliant job', '⛈️ There was a storm', '🤕 They had a headache'], correct: 0 },
        { part: 'Listening Part 4', prompt: 'Where did Mia put her shiny certificate?', audio: 'Mia is so proud! She put her Cambridge certificate on the wall above her desk.', options: ['Above her desk', 'In the car park', 'Below the boat'], correct: 0 },
        { part: 'Listening Part 5', prompt: 'What color should you color the champion\'s trophy?', audio: 'Look at the big trophy in the center. Please color it bright yellow and gold!', options: ['🟡 Yellow/Gold', '⚫ Black', '🟤 Brown'], correct: 0 },
        { part: 'Listening Part 5', prompt: 'Who helped the child practice English every week?', audio: 'Thank you to every grown-up, parent, and teacher who cheered along the way!', options: ['Grown-ups & teachers', 'A naughty monkey', 'A sleepy shark'], correct: 0 }
      ],
      reading: [
        { type: 'mcq', part: 'R&W Part 1 • Definition', visual: '🌍✈️', text: 'To visit different cities, beaches, or countries: to _____.', options: ['travel', 'cough', 'drop', 'hide'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 1 • Definition', visual: '🧠✨', text: 'Someone who learns fast and thinks of great ideas is _____.', options: ['clever', 'terrible', 'weak', 'cloudy'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 2 • Best Reply', visual: '💬🎓', text: 'Examiner: "What did you enjoy learning most in English?" — Child: "_____"', options: ['I loved learning animal words and telling stories!', 'It is opposite the market.', 'No, I have a blanket.', 'At seven o\'clock.'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 2 • Best Reply', visual: '💬🌍', text: 'Friend: "Where would you like to travel one day?" — Child: "_____"', options: ['I want to travel to a sunny island!', 'Yesterday was Monday.', 'He bought a toothbrush.', 'Yes, it is a basement.'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 3 • Story Gap-Fill', visual: '📸🐼', text: 'Yesterday we _____ to the wildlife park and saw a cute panda!', options: ['go', 'went', 'going', 'goes'], correct: 1 },
        { type: 'mcq', part: 'R&W Part 4 • Grammar', visual: '🚀⭐', text: 'With daily practice, your English gets _____ every single week!', options: ['good', 'better', 'best', 'more good'], correct: 1 },
        { type: 'mcq', part: 'R&W Part 4 • Connector', visual: '🎉🏆', text: 'I feel proud _____ I finished all ten A1 Movers mock tests!', options: ['because', 'before', 'below', 'opposite'], correct: 0 },
        { type: 'mcq', part: 'R&W Part 5 • Story Check', visual: '🎓🛡️', text: 'Story: Every child who takes Cambridge A1 Movers receives a certificate with up to 15 shields. — What does every child receive?', options: ['A certificate with shields', 'A tractor', 'A raincoat', 'A toothache'], correct: 0 },
        { type: 'scramble', part: 'R&W Part 6 • Spelling', visual: '✨', hint: 'Another word for wonderful or awesome!', answer: 'brilliant' },
        { type: 'tf', part: 'R&W Part 6 • Reading Check', visual: '🚀🎓', text: 'Practicing Listening, Reading, Writing, and Speaking makes you ready for A1 Movers!', correct: true }
      ],
      speaking: [
        { part: 'Speaking Part 1 • Differences', icon: '🌱⭐ vs 🏆🚀', question: 'Look how far you have come! What can you do in English now?', model: 'Before, I knew simple words. Now, I can read stories, use past tense verbs, and speak full sentences!' },
        { part: 'Speaking Part 2 • Picture Story', icon: '📚🎧🗣️🏆', question: 'Tell the story of your 6-month Movers journey!', model: 'Every day I learned ten new words, practiced listening and reading, and spoke aloud. At the end, I became an A1 Movers Champion!' },
        { part: 'Speaking Part 3 • Odd One Out', icon: '🐬 🐼 🦘 🚌', question: 'Which one is different and why?', model: 'The bus is different because it is transport that people ride in town, while the others are wild animals.' },
        { part: 'Speaking Part 4 • Personal', icon: '🎓', question: 'What advice would you give to a friend preparing for A1 Movers?', model: 'Learn ten new words every day, listen carefully, smile during speaking, and have fun!' }
      ]
    })
  ];
})();
