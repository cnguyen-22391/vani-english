// Cambridge A1 Movers Complete Dataset
// - 18 Topics x 10 Words = 180 Core A1 Movers Words (10 new words/day)
// - 6-Month (24-Week / 180-Day) Structured Study Plan
// - A1 Movers Listening, Reading & Writing, and Speaking Practice

window.MoversData = {};

window.MoversData.VOCAB_TOPICS = [
  {
    id: 'm_animals',
    day: 1,
    month: 1,
    title: 'Wild Animals & Habitats',
    icon: '🐬',
    color: '#0EA5E9',
    description: 'Explore amazing creatures from jungles, oceans, and skies in A1 Movers.',
    words: [
      { id: 'm_dolphin', word: 'dolphin', phonetic: '/ˈdɒlfɪn/', icon: '🐬', sentence: 'A clever dolphin jumped out of the blue sea.' },
      { id: 'm_whale', word: 'whale', phonetic: '/weɪl/', icon: '🐋', sentence: 'The whale is the biggest animal in the ocean.' },
      { id: 'm_shark', word: 'shark', phonetic: '/ʃɑːk/', icon: '🦈', sentence: 'A shark swims very fast with its strong tail.' },
      { id: 'm_penguin', word: 'penguin', phonetic: '/ˈpeŋɡwɪn/', icon: '🐧', sentence: 'Penguins live in cold places and love swimming.' },
      { id: 'm_kangaroo', word: 'kangaroo', phonetic: '/ˌkæŋɡəˈruː/', icon: '🦘', sentence: 'The kangaroo carried its baby in a pouch.' },
      { id: 'm_panda', word: 'panda', phonetic: '/ˈpændə/', icon: '🐼', sentence: 'A black and white panda is eating bamboo.' },
      { id: 'm_parrot', word: 'parrot', phonetic: '/ˈpærət/', icon: '🦜', sentence: 'That colorful parrot can repeat funny words.' },
      { id: 'm_bat', word: 'bat', phonetic: '/bæt/', icon: '🦇', sentence: 'Bats wake up and fly in the dark night.' },
      { id: 'm_rabbit', word: 'rabbit', phonetic: '/ˈræbɪt/', icon: '🐇', sentence: 'The little rabbit hopped across the grass.' },
      { id: 'm_puppy', word: 'puppy', phonetic: '/ˈpʌpi/', icon: '🐕', sentence: 'We adopted a playful little puppy last week.' }
    ]
  },
  {
    id: 'm_weather',
    day: 2,
    month: 1,
    title: 'Weather & Seasons',
    icon: '🌦️',
    color: '#3B82F6',
    description: 'Talk about sunny skies, storms, snow, and changing weather.',
    words: [
      { id: 'm_cloudy', word: 'cloudy', phonetic: '/ˈklaʊdi/', icon: '☁️', sentence: 'It is cloudy today, so we cannot see the sun.' },
      { id: 'm_windy', word: 'windy', phonetic: '/ˈwɪndi/', icon: '💨', sentence: 'It is very windy! Hold onto your hat.' },
      { id: 'm_rainy', word: 'rainy', phonetic: '/ˈreɪni/', icon: '🌧️', sentence: 'Take an umbrella on a rainy afternoon.' },
      { id: 'm_snowy', word: 'snowy', phonetic: '/ˈsnəʊi/', icon: '❄️', sentence: 'The mountains look white on snowy days.' },
      { id: 'm_sunny', word: 'sunny', phonetic: '/ˈsʌni/', icon: '☀️', sentence: 'Let us have a picnic because it is sunny.' },
      { id: 'm_ice', word: 'ice', phonetic: '/aɪs/', icon: '🧊', sentence: 'Be careful! There is slippery ice on the road.' },
      { id: 'm_wind', word: 'wind', phonetic: '/wɪnd/', icon: '🌬️', sentence: 'The strong wind blew the leaves off the trees.' },
      { id: 'm_rain', word: 'rain', phonetic: '/reɪn/', icon: '☔', sentence: 'We stayed inside when the heavy rain started.' },
      { id: 'm_snow', word: 'snow', phonetic: '/snəʊ/', icon: '⛄', sentence: 'The children built a tall snowman in the snow.' },
      { id: 'm_weather', word: 'weather', phonetic: '/ˈweðə/', icon: '🌡️', sentence: 'What is the weather like in your city today?' }
    ]
  },
  {
    id: 'm_health',
    day: 3,
    month: 1,
    title: 'Health & Body',
    icon: '🩺',
    color: '#EF4444',
    description: 'Essential A1 Movers words for visiting the doctor and staying healthy.',
    words: [
      { id: 'm_headache', word: 'headache', phonetic: '/ˈhedeɪk/', icon: '🤕', sentence: 'Tom went to bed early because he had a headache.' },
      { id: 'm_earache', word: 'earache', phonetic: '/ˈɪəreɪk/', icon: '👂', sentence: 'She saw the doctor because of a bad earache.' },
      { id: 'm_stomachache', word: 'stomach-ache', phonetic: '/ˈstʌməkeɪk/', icon: '🤢', sentence: 'Do not eat too much cake or you will get a stomach-ache.' },
      { id: 'm_toothache', word: 'toothache', phonetic: '/ˈtuːθeɪk/', icon: '🦷', sentence: 'Brush your teeth well so you never get a toothache.' },
      { id: 'm_cough', word: 'cough', phonetic: '/kɒf/', icon: '😷', sentence: 'Drink warm water with honey for your cough.' },
      { id: 'm_temperature', word: 'temperature', phonetic: '/ˈtemprətʃə/', icon: '🌡️', sentence: 'The nurse checked my temperature.' },
      { id: 'm_hospital', word: 'hospital', phonetic: '/ˈhɒspɪtl/', icon: '🏥', sentence: 'Doctors and nurses help people at the hospital.' },
      { id: 'm_doctor', word: 'doctor', phonetic: '/ˈdɒktə/', icon: '👩‍⚕️', sentence: 'The kind doctor told me to rest for two days.' },
      { id: 'm_shoulder', word: 'shoulder', phonetic: '/ˈʃəʊldə/', icon: '💪', sentence: 'He carried his heavy backpack on his shoulder.' },
      { id: 'm_neck', word: 'neck', phonetic: '/nek/', icon: '🧣', sentence: 'Wrap a warm scarf around your neck in winter.' }
    ]
  },
  {
    id: 'm_town',
    day: 4,
    month: 1,
    title: 'Places in Town',
    icon: '🏙️',
    color: '#6366F1',
    description: 'Navigate city buildings and public places featured in Movers listening.',
    words: [
      { id: 'm_supermarket', word: 'supermarket', phonetic: '/ˈsuːpəmɑːkɪt/', icon: '🛒', sentence: 'Dad bought milk and fruit at the supermarket.' },
      { id: 'm_cinema', word: 'cinema', phonetic: '/ˈsɪnəmə/', icon: '🎬', sentence: 'We watched a funny cartoon at the cinema.' },
      { id: 'm_station', word: 'bus station', phonetic: '/ˈbʌs ˌsteɪʃn/', icon: '🚏', sentence: 'Wait for the number ten bus at the bus station.' },
      { id: 'm_square', word: 'square', phonetic: '/skweə/', icon: '🏛️', sentence: 'There is a big fountain in the town square.' },
      { id: 'm_market', word: 'market', phonetic: '/ˈmɑːkɪt/', icon: '🧺', sentence: 'Grandma buys fresh flowers at the street market.' },
      { id: 'm_center', word: 'sports centre', phonetic: '/ˈspɔːts ˌsentə/', icon: '🏟️', sentence: 'I play badminton at the sports centre on Fridays.' },
      { id: 'm_pool', word: 'swimming pool', phonetic: '/ˈswɪmɪŋ puːl/', icon: '🏊', sentence: 'The water in the swimming pool is clean and cool.' },
      { id: 'm_carpark', word: 'car park', phonetic: '/ˈkɑː pɑːk/', icon: '🅿️', sentence: 'Mum parked our blue car in the car park.' },
      { id: 'm_city', word: 'city', phonetic: '/ˈsɪti/', icon: '🌆', sentence: 'A big city has tall buildings and busy roads.' },
      { id: 'm_village', word: 'village', phonetic: '/ˈvɪlɪdʒ/', icon: '🏘️', sentence: 'My grandparents live in a quiet green village.' }
    ]
  },
  {
    id: 'm_home',
    day: 5,
    month: 2,
    title: 'Inside the Home',
    icon: '🛋️',
    color: '#10B981',
    description: 'Expanded home vocabulary: floors, stairs, balconies, and chores.',
    words: [
      { id: 'm_balcony', word: 'balcony', phonetic: '/ˈbælkəni/', icon: '🪴', sentence: 'We put green plants on our sunny balcony.' },
      { id: 'm_basement', word: 'basement', phonetic: '/ˈbeɪsmənt/', icon: '📦', sentence: 'Our old boxes are stored in the basement.' },
      { id: 'm_stairs', word: 'stairs', phonetic: '/steəz/', icon: '🪜', sentence: 'Walk carefully when you go down the stairs.' },
      { id: 'm_upstairs', word: 'upstairs', phonetic: '/ˌʌpˈsteəz/', icon: '⬆️', sentence: 'My bedroom is upstairs next to the bathroom.' },
      { id: 'm_downstairs', word: 'downstairs', phonetic: '/ˌdaʊnˈsteəz/', icon: '⬇️', sentence: 'Come downstairs! Dinner is ready on the table.' },
      { id: 'm_blanket', word: 'blanket', phonetic: '/ˈblæŋkɪt/', icon: '🛏️', sentence: 'I pulled a warm blanket over me at night.' },
      { id: 'm_towel', word: 'towel', phonetic: '/ˈtaʊəl/', icon: '🧺', sentence: 'Dry your wet hair with a clean towel.' },
      { id: 'm_shower', word: 'shower', phonetic: '/ˈʃaʊə/', icon: '🚿', sentence: 'He had a quick shower after football practice.' },
      { id: 'm_toothbrush', word: 'toothbrush', phonetic: '/ˈtuːθbrʌʃ/', icon: '🪥', sentence: 'Do not forget to pack your toothbrush for the trip.' },
      { id: 'm_roof', word: 'roof', phonetic: '/ruːf/', icon: '🏠', sentence: 'A little bird landed on the roof of our house.' }
    ]
  },
  {
    id: 'm_food',
    day: 6,
    month: 2,
    title: 'Food, Meals & Kitchen',
    icon: '🥗',
    color: '#F97316',
    description: 'Order meals, describe tastes, and talk about cooking and picnics.',
    words: [
      { id: 'm_pancake', word: 'pancake', phonetic: '/ˈpænkeɪk/', icon: '🥞', sentence: 'We made warm pancakes with honey on Sunday.' },
      { id: 'm_sandwich', word: 'sandwich', phonetic: '/ˈsænwɪtʃ/', icon: '🥪', sentence: 'She packed a cheese sandwich for the picnic.' },
      { id: 'm_soup', word: 'soup', phonetic: '/suːp/', icon: '🍲', sentence: 'Hot vegetable soup is delicious in winter.' },
      { id: 'm_salad', word: 'salad', phonetic: '/ˈsæləd/', icon: '🥗', sentence: 'I ate a fresh green salad with tomatoes.' },
      { id: 'm_pasta', word: 'pasta', phonetic: '/ˈpæstə/', icon: '🍝', sentence: 'Pasta with tomato sauce is my favorite meal.' },
      { id: 'm_cheese', word: 'cheese', phonetic: '/tʃiːz/', icon: '🧀', sentence: 'Mice love nibbling on yellow cheese.' },
      { id: 'm_coffee', word: 'coffee', phonetic: '/ˈkɒfi/', icon: '☕', sentence: 'Mum drinks a cup of coffee in the morning.' },
      { id: 'm_tea', word: 'tea', phonetic: '/tiː/', icon: '🫖', sentence: 'Grandpa enjoys a hot cup of tea at four o\'clock.' },
      { id: 'm_bowl', word: 'bowl', phonetic: '/bəʊl/', icon: '🥣', sentence: 'Put the fruit into the big ceramic bowl.' },
      { id: 'm_bottle', word: 'bottle', phonetic: '/ˈbɒtl/', icon: '🍼', sentence: 'The baby drinks warm milk from a bottle.' }
    ]
  },
  {
    id: 'm_jobs',
    day: 7,
    month: 2,
    title: 'Jobs & People',
    icon: '🧑‍🚒',
    color: '#8B5CF6',
    description: 'Meet community helpers, story characters, and exciting jobs.',
    words: [
      { id: 'm_nurse', word: 'nurse', phonetic: '/nɜːs/', icon: '🧑‍⚕️', sentence: 'The friendly nurse gave me a bandage.' },
      { id: 'm_driver', word: 'driver', phonetic: '/ˈdraɪvə/', icon: '🚌', sentence: 'Say thank you to the bus driver!' },
      { id: 'm_farmer', word: 'farmer', phonetic: '/ˈfɑːmə/', icon: '🧑‍🌾', sentence: 'The farmer feeds the cows early every morning.' },
      { id: 'm_clown', word: 'clown', phonetic: '/klaʊn/', icon: '🤡', sentence: 'The funny clown juggled five colorful balls.' },
      { id: 'm_pirate', word: 'pirate', phonetic: '/ˈpaɪrət/', icon: '🏴‍☠️', sentence: 'The pirate looked for treasure on the island.' },
      { id: 'm_filmstar', word: 'film star', phonetic: '/ˈfɪlm stɑː/', icon: '🌟', sentence: 'Everyone waved at the famous film star.' },
      { id: 'm_popstar', word: 'pop star', phonetic: '/ˈpɒp stɑː/', icon: '🎤', sentence: 'The pop star sang a cheerful song on stage.' },
      { id: 'm_cook', word: 'cook', phonetic: '/kʊk/', icon: '👨‍🍳', sentence: 'The cook prepared delicious noodles for lunch.' },
      { id: 'm_dentist', word: 'dentist', phonetic: '/ˈdentɪst/', icon: '🦷', sentence: 'Visit the dentist twice a year for healthy teeth.' },
      { id: 'm_grownup', word: 'grown-up', phonetic: '/ˈɡrəʊn ʌp/', icon: '🧑', sentence: 'Ask a grown-up before using sharp scissors.' }
    ]
  },
  {
    id: 'm_nature',
    day: 8,
    month: 3,
    title: 'Nature & Countryside',
    icon: '⛰️',
    color: '#22C55E',
    description: 'Explore mountains, forests, islands, rivers, and waterfalls.',
    words: [
      { id: 'm_mountain', word: 'mountain', phonetic: '/ˈmaʊntɪn/', icon: '⛰️', sentence: 'They climbed up the tall mountain together.' },
      { id: 'm_forest', word: 'forest', phonetic: '/ˈfɒrɪst/', icon: '🌲', sentence: 'Many birds and squirrels live in the forest.' },
      { id: 'm_island', word: 'island', phonetic: '/ˈaɪlənd/', icon: '🏝️', sentence: 'We sailed on a boat to a sunny island.' },
      { id: 'm_river', word: 'river', phonetic: '/ˈrɪvə/', icon: '🏞️', sentence: 'A wide river flows through the green valley.' },
      { id: 'm_lake', word: 'lake', phonetic: '/leɪk/', icon: '🦆', sentence: 'A duck is swimming across the quiet lake.' },
      { id: 'm_waterfall', word: 'waterfall', phonetic: '/ˈwɔːtəfɔːl/', icon: '💦', sentence: 'We took photos in front of the huge waterfall.' },
      { id: 'm_jungle', word: 'jungle', phonetic: '/ˈdʒʌŋɡl/', icon: '🌴', sentence: 'Monkeys swing from tree to tree in the jungle.' },
      { id: 'm_field', word: 'field', phonetic: '/fiːld/', icon: '🌾', sentence: 'The sheep are eating grass in the field.' },
      { id: 'm_leaf', word: 'leaf', phonetic: '/liːf/', icon: '🍂', sentence: 'An autumn leaf fell gently onto the path.' },
      { id: 'm_rock', word: 'rock', phonetic: '/rɒk/', icon: '🪨', sentence: 'A green lizard was sitting on a warm rock.' }
    ]
  },
  {
    id: 'm_clothes',
    day: 9,
    month: 3,
    title: 'Clothes & Accessories',
    icon: '🧣',
    color: '#EC4899',
    description: 'Dress for every season with coats, scarves, sweaters, and boots.',
    words: [
      { id: 'm_coat', word: 'coat', phonetic: '/kəʊt/', icon: '🧥', sentence: 'Put on your warm coat before going outside.' },
      { id: 'm_scarf', word: 'scarf', phonetic: '/skɑːf/', icon: '🧣', sentence: 'She wore a warm scarf in the snow.' },
      { id: 'm_sweater', word: 'sweater', phonetic: '/ˈswetə/', icon: '👚', sentence: 'My cozy sweater keeps me warm in winter.' },
      { id: 'm_swimsuit', word: 'swimsuit', phonetic: '/ˈswɪmsuːt/', icon: '🩱', sentence: 'Pack your swimsuit for the beach holiday!' },
      { id: 'm_helmet', word: 'helmet', phonetic: '/ˈhelmɪt/', icon: '⛑️', sentence: 'Always wear a helmet when riding your bike.' },
      { id: 'm_boots', word: 'boots', phonetic: '/buːts/', icon: '🥾', sentence: 'Wear strong boots when walking in the forest.' },
      { id: 'm_pajamas', word: 'pyjamas', phonetic: '/pəˈdʒɑːməz/', icon: '🛌', sentence: 'I put on my star pyjamas before bedtime.' },
      { id: 'm_coat_pocket', word: 'pocket', phonetic: '/ˈpɒkɪt/', icon: '👖', sentence: 'He kept a shiny coin in his jacket pocket.' },
      { id: 'm_button', word: 'button', phonetic: '/ˈbʌtn/', icon: '🔘', sentence: 'Press the round button to turn on the light.' },
      { id: 'm_umbrella', word: 'umbrella', phonetic: '/ʌmˈbrelə/', icon: '☂️', sentence: 'Open your umbrella because it is raining.' }
    ]
  },
  {
    id: 'm_school',
    day: 10,
    month: 3,
    title: 'School & Learning',
    icon: '📝',
    color: '#2563EB',
    description: 'Talk about homework, libraries, websites, and classroom tasks.',
    words: [
      { id: 'm_homework', word: 'homework', phonetic: '/ˈhəʊmwɜːk/', icon: '📝', sentence: 'I finished my English homework before dinner.' },
      { id: 'm_mistake', word: 'mistake', phonetic: '/mɪˈsteɪk/', icon: '✏️', sentence: 'Do not worry! We learn from every mistake.' },
      { id: 'm_website', word: 'website', phonetic: '/ˈwebsaɪt/', icon: '🌐', sentence: 'This fun website helps me practice English.' },
      { id: 'm_internet', word: 'internet', phonetic: '/ˈɪntənet/', icon: '💻', sentence: 'We found cool animal facts on the internet.' },
      { id: 'm_email', word: 'email', phonetic: '/ˈiːmeɪl/', icon: '📧', sentence: 'Dad sent an email to my teacher.' },
      { id: 'm_text', word: 'text', phonetic: '/tekst/', icon: '📄', sentence: 'Read the short text and answer the questions.' },
      { id: 'm_comic', word: 'comic', phonetic: '/ˈkɒmɪk/', icon: '🦸', sentence: 'Ben loves reading funny comics on the sofa.' },
      { id: 'm_dictionary', word: 'dictionary', phonetic: '/ˈdɪkʃənri/', icon: '📘', sentence: 'Look up the new word in your picture dictionary.' },
      { id: 'm_practice', word: 'practice', phonetic: '/ˈpræktɪs/', icon: '🎯', sentence: 'Daily practice makes your English stronger!' },
      { id: 'm_classmate', word: 'classmate', phonetic: '/ˈklɑːsmeɪt/', icon: '🧑‍🤝‍🧑', sentence: 'My classmate shared her colored pencils with me.' }
    ]
  },
  {
    id: 'm_hobbies',
    day: 11,
    month: 4,
    title: 'Sports & Free Time',
    icon: '⛸️',
    color: '#14B8A6',
    description: 'Active weekend hobbies and sports from the Movers syllabus.',
    words: [
      { id: 'm_skate', word: 'ice skating', phonetic: '/ˈaɪs ˌskeɪtɪŋ/', icon: '⛸️', sentence: 'We went ice skating on Saturday afternoon.' },
      { id: 'm_roller', word: 'roller skates', phonetic: '/ˈrəʊlə skeɪts/', icon: '🛼', sentence: 'Lily got new roller skates for her birthday.' },
      { id: 'm_sail', word: 'sailing', phonetic: '/ˈseɪlɪŋ/', icon: '⛵', sentence: 'Sailing on a sunny lake is so relaxing.' },
      { id: 'm_climb', word: 'climbing', phonetic: '/ˈklaɪmɪŋ/', icon: '🧗', sentence: 'He enjoys climbing at the adventure park.' },
      { id: 'm_skip', word: 'skipping', phonetic: '/ˈskɪpɪŋ/', icon: '🪢', sentence: 'The girls are skipping in the school playground.' },
      { id: 'm_hop', word: 'hopping', phonetic: '/ˈhɒpɪŋ/', icon: '🐇', sentence: 'Try hopping on one foot to the finish line!' },
      { id: 'm_band', word: 'band', phonetic: '/bænd/', icon: '🥁', sentence: 'Our school band played lively music.' },
      { id: 'm_cd', word: 'music', phonetic: '/ˈmjuːzɪk/', icon: '🎵', sentence: 'I listen to happy music while drawing.' },
      { id: 'm_score', word: 'goal', phonetic: '/ɡəʊl/', icon: '🥅', sentence: 'Hooray! Sam kicked the ball and scored a goal!' },
      { id: 'm_ticket', word: 'ticket', phonetic: '/ˈtɪkɪt/', icon: '🎟️', sentence: 'Show your ticket at the cinema entrance.' }
    ]
  },
  {
    id: 'm_travel',
    day: 12,
    month: 4,
    title: 'Travel & Holidays',
    icon: '🧳',
    color: '#F59E0B',
    description: 'Talk about exciting trips, maps, suitcases, and adventures.',
    words: [
      { id: 'm_holiday', word: 'holiday', phonetic: '/ˈhɒlədeɪ/', icon: '🏖️', sentence: 'We went to the beach on our summer holiday.' },
      { id: 'm_map', word: 'map', phonetic: '/mæp/', icon: '🗺️', sentence: 'Look at the map to find the zoo entrance.' },
      { id: 'm_trip', word: 'trip', phonetic: '/trɪp/', icon: '🎒', sentence: 'Our class went on a fun trip to the farm.' },
      { id: 'm_travel', word: 'travel', phonetic: '/ˈtrævl/', icon: '✈️', sentence: 'I want to travel around the world one day.' },
      { id: 'm_driver_seat', word: 'tractor', phonetic: '/ˈtræktə/', icon: '🚜', sentence: 'The farmer drove a big farm tractor.' },
      { id: 'm_picnic', word: 'picnic', phonetic: '/ˈpɪknɪk/', icon: '🧺', sentence: 'We had a lovely picnic under the big tree.' },
      { id: 'm_present', word: 'present', phonetic: '/ˈpreznt/', icon: '🎁', sentence: 'Thank you for this wonderful birthday present!' },
      { id: 'm_party', word: 'party', phonetic: '/ˈpɑːti/', icon: '🎉', sentence: 'All my friends came to my birthday party.' },
      { id: 'm_treasure', word: 'treasure', phonetic: '/ˈtreʒə/', icon: '💎', sentence: 'They found a box of golden treasure in the story.' },
      { id: 'm_world', word: 'world', phonetic: '/wɜːld/', icon: '🌍', sentence: 'There are so many interesting places in the world.' }
    ]
  },
  {
    id: 'm_time',
    day: 13,
    month: 4,
    title: 'Days & Time',
    icon: '📅',
    color: '#7C3AED',
    description: 'Master days of the week and time phrases tested in Movers Listening.',
    words: [
      { id: 'm_monday', word: 'Monday', phonetic: '/ˈmʌndeɪ/', icon: '1️⃣', sentence: 'We have art class on Monday morning.' },
      { id: 'm_tuesday', word: 'Tuesday', phonetic: '/ˈtjuːzdeɪ/', icon: '2️⃣', sentence: 'On Tuesday, I went swimming with my cousin.' },
      { id: 'm_wednesday', word: 'Wednesday', phonetic: '/ˈwenzdeɪ/', icon: '3️⃣', sentence: 'Wednesday is right in the middle of the week.' },
      { id: 'm_thursday', word: 'Thursday', phonetic: '/ˈθɜːzdeɪ/', icon: '4️⃣', sentence: 'We borrow library books every Thursday.' },
      { id: 'm_friday', word: 'Friday', phonetic: '/ˈfraɪdeɪ/', icon: '5️⃣', sentence: 'Friday is my favorite school day!' },
      { id: 'm_saturday', word: 'Saturday', phonetic: '/ˈsætədeɪ/', icon: '6️⃣', sentence: 'On Saturday, we visit Grandma and Grandpa.' },
      { id: 'm_sunday', word: 'Sunday', phonetic: '/ˈsʌndeɪ/', icon: '7️⃣', sentence: 'We relax and ride bikes in the park on Sunday.' },
      { id: 'm_yesterday', word: 'yesterday', phonetic: '/ˈjestədeɪ/', icon: '⏪', sentence: 'Yesterday we watched a dolphin show.' },
      { id: 'm_weekend', word: 'weekend', phonetic: '/ˌwiːkˈend/', icon: '🎈', sentence: 'What did you do last weekend?' },
      { id: 'm_o_clock', word: 'o\'clock', phonetic: '/əˈklɒk/', icon: '🕒', sentence: 'School finishes at three o\'clock.' }
    ]
  },
  {
    id: 'm_adjectives1',
    day: 14,
    month: 5,
    title: 'Feelings & Personality',
    icon: '🤩',
    color: '#EC4899',
    description: 'Describe how characters feel in Movers stories and speaking cards.',
    words: [
      { id: 'm_afraid', word: 'afraid', phonetic: '/əˈfreɪd/', icon: '😨', sentence: 'The little puppy was afraid of the loud thunder.' },
      { id: 'm_excited', word: 'excited', phonetic: '/ɪkˈsaɪtɪd/', icon: '🤩', sentence: 'We are so excited about our school trip!' },
      { id: 'm_surprised', word: 'surprised', phonetic: '/səˈpraɪzd/', icon: '😲', sentence: 'Anna was surprised to see a rainbow.' },
      { id: 'm_tired', word: 'tired', phonetic: '/ˈtaɪəd/', icon: '🥱', sentence: 'After running all afternoon, he felt tired.' },
      { id: 'm_hungry', word: 'hungry', phonetic: '/ˈhʌŋɡri/', icon: '😋', sentence: 'I am hungry! What is for lunch?' },
      { id: 'm_thirsty', word: 'thirsty', phonetic: '/ˈθɜːsti/', icon: '🥤', sentence: 'Drink some cold water if you are thirsty.' },
      { id: 'm_clever', word: 'clever', phonetic: '/ˈklevə/', icon: '🧠', sentence: 'That clever dog can open the garden gate.' },
      { id: 'm_brave', word: 'brave', phonetic: '/breɪv/', icon: '🦁', sentence: 'The brave boy helped the lost kitten.' },
      { id: 'm_naughty', word: 'naughty', phonetic: '/ˈnɔːti/', icon: '🙈', sentence: 'The naughty monkey hid my hat in the tree!' },
      { id: 'm_famous', word: 'famous', phonetic: '/ˈfeɪməs/', icon: '🏆', sentence: 'This museum has a famous dinosaur skeleton.' }
    ]
  },
  {
    id: 'm_adjectives2',
    day: 15,
    month: 5,
    title: 'Describing & Opposites',
    icon: '⚖️',
    color: '#06B6D4',
    description: 'Compare things using A1 Movers adjectives (loud/quiet, quick/slow).',
    words: [
      { id: 'm_loud', word: 'loud', phonetic: '/laʊd/', icon: '📢', sentence: 'The drums made a very loud sound.' },
      { id: 'm_quiet', word: 'quiet', phonetic: '/ˈkwaɪət/', icon: '🤫', sentence: 'Please be quiet inside the library.' },
      { id: 'm_quick', word: 'quick', phonetic: '/kwɪk/', icon: '⚡', sentence: 'The quick rabbit won the race.' },
      { id: 'm_slow', word: 'slow', phonetic: '/sləʊ/', icon: '🐢', sentence: 'A turtle is slow on land but fast in water.' },
      { id: 'm_strong', word: 'strong', phonetic: '/strɒŋ/', icon: '💪', sentence: 'An elephant is strong enough to lift a log.' },
      { id: 'm_weak', word: 'weak', phonetic: '/wiːk/', icon: '🪶', sentence: 'He felt weak when he had a cold.' },
      { id: 'm_different', word: 'different', phonetic: '/ˈdɪfrənt/', icon: '🔀', sentence: 'Look! Picture A and Picture B are different.' },
      { id: 'm_careful', word: 'careful', phonetic: '/ˈkeəfl/', icon: '⚠️', sentence: 'Be careful when carrying the glass of juice.' },
      { id: 'm_terrible', word: 'terrible', phonetic: '/ˈterəbl/', icon: '⛈️', sentence: 'The weather was terrible during the storm.' },
      { id: 'm_brilliant', word: 'brilliant', phonetic: '/ˈbrɪliənt/', icon: '✨', sentence: 'You did a brilliant job on your painting!' }
    ]
  },
  {
    id: 'm_verbs1',
    day: 16,
    month: 5,
    title: 'Everyday Action Verbs',
    icon: '🏃',
    color: '#D97706',
    description: 'Key Movers verbs for telling stories and describing scenes.',
    words: [
      { id: 'm_carry', word: 'carry', phonetic: '/ˈkæri/', icon: '📦', sentence: 'Can you help me carry these heavy books?' },
      { id: 'm_climb_v', word: 'climb', phonetic: '/klaɪm/', icon: '🌳', sentence: 'Cats can climb tall trees easily.' },
      { id: 'm_drop', word: 'drop', phonetic: '/drɒp/', icon: '⬇️', sentence: 'Be careful not to drop your ice cream!' },
      { id: 'm_hide', word: 'hide', phonetic: '/haɪd/', icon: '🫣', sentence: 'The cat likes to hide under the bed.' },
      { id: 'm_laugh', word: 'laugh', phonetic: '/lɑːf/', icon: '😂', sentence: 'Everyone started to laugh at the funny joke.' },
      { id: 'm_shout', word: 'shout', phonetic: '/ʃaʊt/', icon: '🗣️', sentence: 'Do not shout indoors; use a soft voice.' },
      { id: 'm_chase', word: 'chase', phonetic: '/tʃeɪs/', icon: '🐕', sentence: 'The puppy loves to chase butterflies.' },
      { id: 'm_invite', word: 'invite', phonetic: '/ɪnˈvaɪt/', icon: '💌', sentence: 'I will invite all my friends to my party.' },
      { id: 'm_travel_v', word: 'explore', phonetic: '/ɪkˈsplɔː/', icon: '🧭', sentence: 'Let us explore the secret garden path.' },
      { id: 'm_wake', word: 'wake up', phonetic: '/ˌweɪk ˈʌp/', icon: '⏰', sentence: 'I wake up at seven o\'clock every morning.' }
    ]
  },
  {
    id: 'm_verbs2',
    day: 17,
    month: 6,
    title: 'Past Simple Story Verbs',
    icon: '📖',
    color: '#8B5CF6',
    description: 'Irregular past tense verbs essential for Movers stories & reading!',
    words: [
      { id: 'm_went', word: 'went', phonetic: '/went/', icon: '🚶', sentence: 'Last Sunday, we went to the zoo together.' },
      { id: 'm_saw', word: 'saw', phonetic: '/sɔː/', icon: '👀', sentence: 'I saw a giant panda eating bamboo.' },
      { id: 'm_ate', word: 'ate', phonetic: '/eɪt/', icon: '🍽️', sentence: 'We ate delicious sandwiches in the park.' },
      { id: 'm_drank', word: 'drank', phonetic: '/dræŋk/', icon: '🥤', sentence: 'She drank a cold glass of apple juice.' },
      { id: 'm_bought', word: 'bought', phonetic: '/bɔːt/', icon: '🛍️', sentence: 'Mum bought a new comic book for me.' },
      { id: 'm_caught', word: 'caught', phonetic: '/kɔːt/', icon: '⚾', sentence: 'He jumped high and caught the ball!' },
      { id: 'm_found', word: 'found', phonetic: '/faʊnd/', icon: '🔍', sentence: 'I found my lost pencil under the desk.' },
      { id: 'm_gave', word: 'gave', phonetic: '/ɡeɪv/', icon: '🎁', sentence: 'Grandpa gave me a wonderful birthday gift.' },
      { id: 'm_made', word: 'made', phonetic: '/meɪd/', icon: '🎂', sentence: 'We made a chocolate cake for Dad\'s birthday.' },
      { id: 'm_took', word: 'took', phonetic: '/tʊk/', icon: '📸', sentence: 'She took lots of photos at the waterfall.' }
    ]
  },
  {
    id: 'm_connectors',
    day: 18,
    month: 6,
    title: 'Story Words & Positions',
    icon: '🧭',
    color: '#10B981',
    description: 'Link your sentences smoothly like an A1 Movers champion!',
    words: [
      { id: 'm_above', word: 'above', phonetic: '/əˈbʌv/', icon: '⬆️', sentence: 'A colorful kite flew high above the trees.' },
      { id: 'm_below', word: 'below', phonetic: '/bɪˈləʊ/', icon: '⬇️', sentence: 'Fish swam below our little wooden boat.' },
      { id: 'm_inside', word: 'inside', phonetic: '/ˌɪnˈsaɪd/', icon: '📦', sentence: 'What surprise is hidden inside the box?' },
      { id: 'm_outside', word: 'outside', phonetic: '/ˌaʊtˈsaɪd/', icon: '🌤️', sentence: 'The children are playing outside in the yard.' },
      { id: 'm_opposite', word: 'opposite', phonetic: '/ˈɒpəzɪt/', icon: '↔️', sentence: 'The library is opposite the supermarket.' },
      { id: 'm_near', word: 'near', phonetic: '/nɪə/', icon: '📍', sentence: 'Our school is very near the bus station.' },
      { id: 'm_because', word: 'because', phonetic: '/bɪˈkɒz/', icon: '💡', sentence: 'I smiled because I passed my quiz!' },
      { id: 'm_before', word: 'before', phonetic: '/bɪˈfɔː/', icon: '⏮️', sentence: 'Always wash your hands before eating.' },
      { id: 'm_after', word: 'after', phonetic: '/ˈɑːftə/', icon: '⏭️', sentence: 'We played football after school.' },
      { id: 'm_always', word: 'always', phonetic: '/ˈɔːlweɪz/', icon: '♾️', sentence: 'She always brushes her teeth at night.' }
    ]
  }
];

// 6-Month (24-Week / 180-Day) A1 Movers Study Roadmap
window.MoversData.ROADMAP = [
  {
    month: 1,
    title: 'Month 1: Everyday World & Core Vocabulary',
    subtitle: 'Weeks 1–4 • Build A1 Movers foundation (Animals, Weather, Health, Town)',
    color: '#3B82F6',
    badge: '🌱',
    dailyRoutine: '10 min New Words (10/day) • 10 min Listening • 5 min Speak Aloud',
    weeks: [
      {
        id: 'mw1',
        week: 1,
        title: 'Wild Animals & Habitats',
        focus: 'Learn Movers wild animals and describe where they live and what they do.',
        tasks: [
          { id: 'mw1_t1', text: 'Learn 10 words: Wild Animals & Habitats', action: { view: 'vocabulary', topicId: 'm_animals' } },
          { id: 'mw1_t2', text: 'Practice Speaking: Describe animals & habitats', action: { view: 'skills', tab: 'speaking' } },
          { id: 'mw1_t3', text: 'Complete Movers Listening Questions 1–3', action: { view: 'skills', tab: 'listening' } }
        ]
      },
      {
        id: 'mw2',
        week: 2,
        title: 'Weather & Seasons',
        focus: 'Ask and answer "What\'s the weather like?" in present & past simple.',
        tasks: [
          { id: 'mw2_t1', text: 'Learn 10 words: Weather & Seasons', action: { view: 'vocabulary', topicId: 'm_weather' } },
          { id: 'mw2_t2', text: 'Practice Reading & Writing: Definitions (Part 1)', action: { view: 'skills', tab: 'reading' } },
          { id: 'mw2_t3', text: 'Review Week 1 Wild Animals flashcards', action: { view: 'vocabulary', topicId: 'm_animals' } }
        ]
      },
      {
        id: 'mw3',
        week: 3,
        title: 'Health & Visiting the Doctor',
        focus: 'Use "I\'ve got a headache/cough" and give advice with "should / must".',
        tasks: [
          { id: 'mw3_t1', text: 'Learn 10 words: Health & Body', action: { view: 'vocabulary', topicId: 'm_health' } },
          { id: 'mw3_t2', text: 'Practice Movers Listening: Health & Doctor', action: { view: 'skills', tab: 'listening' } },
          { id: 'mw3_t3', text: 'Role-play Doctor & Patient speaking prompt', action: { view: 'skills', tab: 'speaking' } }
        ]
      },
      {
        id: 'mw4',
        week: 4,
        title: 'Places in Town & Month 1 Review',
        focus: 'Talk about town places and review all 40 Month 1 Movers words.',
        tasks: [
          { id: 'mw4_t1', text: 'Learn 10 words: Places in Town', action: { view: 'vocabulary', topicId: 'm_town' } },
          { id: 'mw4_t2', text: 'Review all 4 Month 1 vocabulary topics', action: { view: 'vocabulary' } },
          { id: 'mw4_t3', text: 'Milestone: 40+ Movers words mastered! 🎉', action: { view: 'dashboard' } }
        ]
      }
    ]
  },
  {
    month: 2,
    title: 'Month 2: Daily Life, Food & People',
    subtitle: 'Weeks 5–8 • Expand home, food, and jobs vocabulary + simple dialogues',
    color: '#10B981',
    badge: '🏡',
    dailyRoutine: '10 min New Words (10/day) • 15 min Reading Dialogues • 5 min Speaking',
    weeks: [
      {
        id: 'mw5',
        week: 5,
        title: 'Inside the Home',
        focus: 'Describe rooms upstairs/downstairs and daily routines at home.',
        tasks: [
          { id: 'mw5_t1', text: 'Learn 10 words: Inside the Home', action: { view: 'vocabulary', topicId: 'm_home' } },
          { id: 'mw5_t2', text: 'Practice Speaking: Describe your home', action: { view: 'skills', tab: 'speaking' } },
          { id: 'mw5_t3', text: 'Practice Reading & Writing Part 2 Dialogues', action: { view: 'skills', tab: 'reading' } }
        ]
      },
      {
        id: 'mw6',
        week: 6,
        title: 'Food, Meals & Kitchen',
        focus: 'Use "Would you like...?" and countable/uncountable containers (a bowl of, a bottle of).',
        tasks: [
          { id: 'mw6_t1', text: 'Learn 10 words: Food, Meals & Kitchen', action: { view: 'vocabulary', topicId: 'm_food' } },
          { id: 'mw6_t2', text: 'Practice Listening: Ordering food & picnics', action: { view: 'skills', tab: 'listening' } },
          { id: 'mw6_t3', text: 'Review Month 1 weak words', action: { view: 'vocabulary' } }
        ]
      },
      {
        id: 'mw7',
        week: 7,
        title: 'Jobs & Story Characters',
        focus: 'Describe what people do ("A dentist looks after your teeth").',
        tasks: [
          { id: 'mw7_t1', text: 'Learn 10 words: Jobs & People', action: { view: 'vocabulary', topicId: 'm_jobs' } },
          { id: 'mw7_t2', text: 'Complete Reading Definitions challenge', action: { view: 'skills', tab: 'reading' } },
          { id: 'mw7_t3', text: 'Speaking: Talk about a job you like', action: { view: 'skills', tab: 'speaking' } }
        ]
      },
      {
        id: 'mw8',
        week: 8,
        title: 'Month 2 Checkpoint & Fluency',
        focus: 'Consolidate 70 Movers words and build dialogue confidence.',
        tasks: [
          { id: 'mw8_t1', text: 'Score 80%+ on Movers Listening Practice', action: { view: 'skills', tab: 'listening' } },
          { id: 'mw8_t2', text: 'Score 80%+ on Movers Reading & Writing', action: { view: 'skills', tab: 'reading' } },
          { id: 'mw8_t3', text: 'Export local progress backup 💾', action: { view: 'history' } }
        ]
      }
    ]
  },
  {
    month: 3,
    title: 'Month 3: Nature, Clothes & School',
    subtitle: 'Weeks 9–12 • Reach 100+ Movers words and master Listening Parts 1–5',
    color: '#0EA5E9',
    badge: '⛰️',
    dailyRoutine: '10 min New Words (10/day) • 15 min Listening & Spelling • 5 min Speaking',
    weeks: [
      {
        id: 'mw9',
        week: 9,
        title: 'Nature & Countryside',
        focus: 'Describe outdoor scenes with mountains, forests, islands, and waterfalls.',
        tasks: [
          { id: 'mw9_t1', text: 'Learn 10 words: Nature & Countryside', action: { view: 'vocabulary', topicId: 'm_nature' } },
          { id: 'mw9_t2', text: 'Speaking: Describe an outdoor holiday scene', action: { view: 'skills', tab: 'speaking' } },
          { id: 'mw9_t3', text: 'Review Jobs & Home vocabulary', action: { view: 'vocabulary', topicId: 'm_home' } }
        ]
      },
      {
        id: 'mw10',
        week: 10,
        title: 'Clothes & Accessories',
        focus: 'Compare what people are wearing (Spot the Difference skill!).',
        tasks: [
          { id: 'mw10_t1', text: 'Learn 10 words: Clothes & Accessories', action: { view: 'vocabulary', topicId: 'm_clothes' } },
          { id: 'mw10_t2', text: 'Practice Speaking Part 1: Find the Differences', action: { view: 'skills', tab: 'speaking' } },
          { id: 'mw10_t3', text: 'Practice Listening for clothes & colors', action: { view: 'skills', tab: 'listening' } }
        ]
      },
      {
        id: 'mw11',
        week: 11,
        title: 'School & Digital World',
        focus: 'Use Movers school words: homework, website, email, comic, practice.',
        tasks: [
          { id: 'mw11_t1', text: 'Learn 10 words: School & Learning', action: { view: 'vocabulary', topicId: 'm_school' } },
          { id: 'mw11_t2', text: 'Practice Reading & Writing Story Gap-Fill', action: { view: 'skills', tab: 'reading' } },
          { id: 'mw11_t3', text: 'Speaking: Talk about your favorite school subject', action: { view: 'skills', tab: 'speaking' } }
        ]
      },
      {
        id: 'mw12',
        week: 12,
        title: 'Halfway Celebration! (Month 3 Review)',
        focus: 'Halfway through the 6-month journey! Celebrate 100 mastered Movers words.',
        tasks: [
          { id: 'mw12_t1', text: 'Review 3 favorite topics from Months 1–3', action: { view: 'vocabulary' } },
          { id: 'mw12_t2', text: 'Complete a full Listening + Reading session', action: { view: 'skills', tab: 'listening' } },
          { id: 'mw12_t3', text: 'Milestone: 100+ Movers words mastered! 🌟', action: { view: 'dashboard' } }
        ]
      }
    ]
  },
  {
    month: 4,
    title: 'Month 4: Hobbies, Travel & Days of the Week',
    subtitle: 'Weeks 13–16 • Master Movers Listening Part 3 (Days & Activities)',
    color: '#F59E0B',
    badge: '🧳',
    dailyRoutine: '10 min New Words (10/day) • 15 min Reading & Grammar • 10 min Listening',
    weeks: [
      {
        id: 'mw13',
        week: 13,
        title: 'Sports & Free Time',
        focus: 'Talk about hobbies using "good at + -ing" and "like + -ing".',
        tasks: [
          { id: 'mw13_t1', text: 'Learn 10 words: Sports & Free Time', action: { view: 'vocabulary', topicId: 'm_hobbies' } },
          { id: 'mw13_t2', text: 'Practice Speaking: What are you good at?', action: { view: 'skills', tab: 'speaking' } },
          { id: 'mw13_t3', text: 'Listening check: Weekend hobbies', action: { view: 'skills', tab: 'listening' } }
        ]
      },
      {
        id: 'mw14',
        week: 14,
        title: 'Travel & Holidays',
        focus: 'Describe holidays, picnics, and adventures clearly.',
        tasks: [
          { id: 'mw14_t1', text: 'Learn 10 words: Travel & Holidays', action: { view: 'vocabulary', topicId: 'm_travel' } },
          { id: 'mw14_t2', text: 'Practice Reading & Writing: Travel stories', action: { view: 'skills', tab: 'reading' } },
          { id: 'mw14_t3', text: 'Review Nature & Town vocabulary', action: { view: 'vocabulary', topicId: 'm_nature' } }
        ]
      },
      {
        id: 'mw15',
        week: 15,
        title: 'Days of the Week & Time',
        focus: 'Spell Monday–Sunday accurately and match activities to days.',
        tasks: [
          { id: 'mw15_t1', text: 'Learn 10 words: Days & Time', action: { view: 'vocabulary', topicId: 'm_time' } },
          { id: 'mw15_t2', text: 'Listening Practice: Match the day of the week', action: { view: 'skills', tab: 'listening' } },
          { id: 'mw15_t3', text: 'Speaking: What did you do last weekend?', action: { view: 'skills', tab: 'speaking' } }
        ]
      },
      {
        id: 'mw16',
        week: 16,
        title: 'Month 4 Grammar & Review',
        focus: 'Review comparatives (bigger/smaller) and days of the week.',
        tasks: [
          { id: 'mw16_t1', text: 'Score 90%+ on Movers Reading & Writing', action: { view: 'skills', tab: 'reading' } },
          { id: 'mw16_t2', text: 'Review all Month 4 topics (30 words)', action: { view: 'vocabulary' } },
          { id: 'mw16_t3', text: 'Check 7-day learning streak on Dashboard', action: { view: 'dashboard' } }
        ]
      }
    ]
  },
  {
    month: 5,
    title: 'Month 5: Describing, Feelings & Action Stories',
    subtitle: 'Weeks 17–20 • Master Speaking Part 2 (Picture Story) & Part 3 (Odd One Out)',
    color: '#EC4899',
    badge: '🗣️',
    dailyRoutine: '10 min New Words (10/day) • 15 min Speaking Stories • 10 min Reading',
    weeks: [
      {
        id: 'mw17',
        week: 17,
        title: 'Feelings & Personality',
        focus: 'Explain why characters feel excited, surprised, afraid, or tired.',
        tasks: [
          { id: 'mw17_t1', text: 'Learn 10 words: Feelings & Personality', action: { view: 'vocabulary', topicId: 'm_adjectives1' } },
          { id: 'mw17_t2', text: 'Speaking: Tell a 4-picture story with feelings', action: { view: 'skills', tab: 'speaking' } },
          { id: 'mw17_t3', text: 'Practice Listening for emotions & reasons', action: { view: 'skills', tab: 'listening' } }
        ]
      },
      {
        id: 'mw18',
        week: 18,
        title: 'Describing & Opposites',
        focus: 'Use comparatives & superlatives (louder, quicker, the strongest).',
        tasks: [
          { id: 'mw18_t1', text: 'Learn 10 words: Describing & Opposites', action: { view: 'vocabulary', topicId: 'm_adjectives2' } },
          { id: 'mw18_t2', text: 'Speaking Part 3: Odd One Out practice', action: { view: 'skills', tab: 'speaking' } },
          { id: 'mw18_t3', text: 'Reading & Writing: Grammar & Comparisons', action: { view: 'skills', tab: 'reading' } }
        ]
      },
      {
        id: 'mw19',
        week: 19,
        title: 'Everyday Action Verbs',
        focus: 'Narrate dynamic stories with carry, climb, hide, laugh, chase.',
        tasks: [
          { id: 'mw19_t1', text: 'Learn 10 words: Everyday Action Verbs', action: { view: 'vocabulary', topicId: 'm_verbs1' } },
          { id: 'mw19_t2', text: 'Complete all Movers Speaking Prompt Cards', action: { view: 'skills', tab: 'speaking' } },
          { id: 'mw19_t3', text: 'Review Feelings & Opposites flashcards', action: { view: 'vocabulary', topicId: 'm_adjectives1' } }
        ]
      },
      {
        id: 'mw20',
        week: 20,
        title: 'Month 5 Storytelling Week',
        focus: 'Combine adjectives + verbs to speak confidently for 2–3 minutes.',
        tasks: [
          { id: 'mw20_t1', text: 'Practice Speaking with Mic or Parent Q&A', action: { view: 'skills', tab: 'speaking' } },
          { id: 'mw20_t2', text: 'Score 90%+ on Movers Listening Practice', action: { view: 'skills', tab: 'listening' } },
          { id: 'mw20_t3', text: 'Milestone: 160+ Movers words mastered! 🚀', action: { view: 'dashboard' } }
        ]
      }
    ]
  },
  {
    month: 6,
    title: 'Month 6: Past Tense, Mock Tests & Exam Mastery',
    subtitle: 'Weeks 21–24 • Finish all 180 words, master past tense & exam confidence',
    color: '#8B5CF6',
    badge: '🏆',
    dailyRoutine: '10 min Word Review • 15 min Mixed Exam Skills • 10 min Mock Speaking',
    weeks: [
      {
        id: 'mw21',
        week: 21,
        title: 'Past Simple Story Verbs',
        focus: 'Master irregular past verbs (went, saw, ate, bought, caught, found).',
        tasks: [
          { id: 'mw21_t1', text: 'Learn 10 words: Past Simple Story Verbs', action: { view: 'vocabulary', topicId: 'm_verbs2' } },
          { id: 'mw21_t2', text: 'Practice Reading & Writing: Past Tense Stories', action: { view: 'skills', tab: 'reading' } },
          { id: 'mw21_t3', text: 'Speaking: Tell what you did yesterday', action: { view: 'skills', tab: 'speaking' } }
        ]
      },
      {
        id: 'mw22',
        week: 22,
        title: 'Story Connectors & Positions',
        focus: 'Finish all 180 words using because, before, after, above, opposite.',
        tasks: [
          { id: 'mw22_t1', text: 'Learn 10 words: Story Words & Positions', action: { view: 'vocabulary', topicId: 'm_connectors' } },
          { id: 'mw22_t2', text: 'All 18 Movers Vocabulary Topics Completed!', action: { view: 'vocabulary' } },
          { id: 'mw22_t3', text: 'Practice Reading & Writing at full speed', action: { view: 'skills', tab: 'reading' } }
        ]
      },
      {
        id: 'mw23',
        week: 23,
        title: 'Full Skills Mock Week',
        focus: 'Simulate real A1 Movers exam rhythm across Listening, Reading & Speaking.',
        tasks: [
          { id: 'mw23_t1', text: 'Score 100% on Movers Listening (normal speed)', action: { view: 'skills', tab: 'listening' } },
          { id: 'mw23_t2', text: 'Score 100% on Movers Reading & Writing', action: { view: 'skills', tab: 'reading' } },
          { id: 'mw23_t3', text: 'Complete all Speaking Cards without hints', action: { view: 'skills', tab: 'speaking' } }
        ]
      },
      {
        id: 'mw24',
        week: 24,
        title: 'Final A1 Movers Countdown! 🏆',
        focus: 'Light review, big smiles, and total confidence for exam day!',
        tasks: [
          { id: 'mw24_t1', text: 'Review any tricky words in Vocabulary Hub', action: { view: 'vocabulary' } },
          { id: 'mw24_t2', text: 'Export & save your 6-month achievement backup', action: { view: 'history' } },
          { id: 'mw24_t3', text: 'Ready for Cambridge A1 Movers! 🎓🌟', action: { view: 'dashboard' } }
        ]
      }
    ]
  }
];

// A1 Movers Skills Practice
window.MoversData.SKILLS = {
  listening: [
    {
      id: 'ml1',
      part: 'Movers Part 1 • Listen & Identify',
      prompt: 'Which animal did Mia see jumping out of the sea on her boat trip?',
      audioText: 'Last Saturday, Mia went on a boat trip with her uncle. She hoped to see a whale, but instead, three friendly dolphins jumped right next to their boat!',
      options: [
        { label: 'Whale', icon: '🐋' },
        { label: 'Dolphins', icon: '🐬' },
        { label: 'Shark', icon: '🦈' },
        { label: 'Penguin', icon: '🐧' }
      ],
      correctIndex: 1
    },
    {
      id: 'ml2',
      part: 'Movers Part 2 • Listen for Health Details',
      prompt: 'Why did Jack stay home from school yesterday?',
      audioText: 'Hello Jack! Did you have a toothache yesterday? No, my teeth are fine. I played in the cold rain without a coat, so I got a bad cough and a high temperature.',
      options: [
        { label: 'Toothache', icon: '🦷' },
        { label: 'Stomach-ache', icon: '🤢' },
        { label: 'Cough & Temperature', icon: '😷🌡️' },
        { label: 'Earache', icon: '👂' }
      ],
      correctIndex: 2
    },
    {
      id: 'ml3',
      part: 'Movers Part 3 • Days & Activities',
      prompt: 'What did Lily do on Wednesday afternoon?',
      audioText: 'Lily had a busy week! On Monday she went to the library. On Tuesday she visited the cinema. Then on Wednesday afternoon, she went ice skating with her cousin.',
      options: [
        { label: 'Library', icon: '📚' },
        { label: 'Cinema', icon: '🎬' },
        { label: 'Ice Skating', icon: '⛸️' },
        { label: 'Supermarket', icon: '🛒' }
      ],
      correctIndex: 2
    },
    {
      id: 'ml4',
      part: 'Movers Part 4 • Listen & Locate',
      prompt: 'Where is the town library located?',
      audioText: 'Excuse me, can you tell me where the library is? Yes! Walk past the bus station and look across the road. The library is right opposite the supermarket.',
      options: [
        { label: 'Inside the car park', icon: '🅿️' },
        { label: 'Opposite the supermarket', icon: '🛒📚' },
        { label: 'Behind the waterfall', icon: '💦' },
        { label: 'Next to the hospital', icon: '🏥' }
      ],
      correctIndex: 1
    },
    {
      id: 'ml5',
      part: 'Movers Part 4 • Weather & Clothes',
      prompt: 'What did Ben forget to take on his mountain hike?',
      audioText: 'Ben packed his boots, his warm sweater, and a bottle of water for the mountain trip. When it started raining, he realized he forgot his umbrella at home!',
      options: [
        { label: 'Boots', icon: '🥾' },
        { label: 'Sweater', icon: '🧶' },
        { label: 'Water bottle', icon: '🍼' },
        { label: 'Umbrella', icon: '☂️' }
      ],
      correctIndex: 3
    },
    {
      id: 'ml6',
      part: 'Movers Part 3 • Past Simple Story',
      prompt: 'What did Sam eat at the Sunday picnic?',
      audioText: 'On Sunday, Sam and his family had a picnic by the lake. His sister ate pasta, and his parents drank coffee, while Sam ate two cheese sandwiches and fresh salad.',
      options: [
        { label: 'Pasta & Soup', icon: '🍝🍲' },
        { label: 'Cheese Sandwiches & Salad', icon: '🥪🥗' },
        { label: 'Pancakes & Tea', icon: '🥞🫖' },
        { label: 'Ice Cream & Cake', icon: '🍦🎂' }
      ],
      correctIndex: 1
    },
    {
      id: 'ml7',
      part: 'Movers Part 2 • Jobs & People',
      prompt: 'Who helped Anna when her kitten climbed up a high roof?',
      audioText: 'Anna was very worried when her little kitten climbed onto the roof. Luckily, their neighbor, who is a brave farmer, brought a tall ladder and carried the kitten safely down.',
      options: [
        { label: 'A clown', icon: '🤡' },
        { label: 'A dentist', icon: '🦷' },
        { label: 'A farmer', icon: '🧑‍🌾' },
        { label: 'A pop star', icon: '🎤' }
      ],
      correctIndex: 2
    },
    {
      id: 'ml8',
      part: 'Movers Part 4 • Comparisons',
      prompt: 'Which animal is faster in water than on land?',
      audioText: 'At the science museum, our teacher told us a fun fact. A turtle is very slow when it walks on land, but it becomes much quicker when it swims in the ocean!',
      options: [
        { label: 'Kangaroo', icon: '🦘' },
        { label: 'Turtle', icon: '🐢' },
        { label: 'Parrot', icon: '🦜' },
        { label: 'Panda', icon: '🐼' }
      ],
      correctIndex: 1
    }
  ],

  reading: [
    {
      id: 'mr1',
      type: 'gapfill',
      part: 'Movers Part 1 • Match the Definition',
      visual: '🏥👩‍⚕️',
      sentence: 'You go to this big building when you are ill and need to see a doctor: a _____.',
      options: ['hospital', 'cinema', 'supermarket', 'balcony'],
      correctIndex: 0
    },
    {
      id: 'mr2',
      type: 'gapfill',
      part: 'Movers Part 1 • Match the Definition',
      visual: '🏝️🌊',
      sentence: 'This is a piece of land that has water all around it: an _____.',
      options: ['waterfall', 'island', 'basement', 'village'],
      correctIndex: 1
    },
    {
      id: 'mr3',
      type: 'gapfill',
      part: 'Movers Part 2 • Choose the Best Reply',
      visual: '💬🎬',
      sentence: 'Tom: "Did you enjoy the film at the cinema yesterday?"  —  Mia: "_____"',
      options: [
        'Yes, it was brilliant!',
        'I am going tomorrow.',
        'It is opposite the park.',
        'No, I have got a bike.'
      ],
      correctIndex: 0
    },
    {
      id: 'mr4',
      type: 'gapfill',
      part: 'Movers Part 2 • Choose the Best Reply',
      visual: '💬🤕',
      sentence: 'Doctor: "What is the matter with you today?"  —  Ben: "_____"',
      options: [
        'I like pancakes.',
        'I have got a bad headache.',
        'It is sunny outside.',
        'My school is very big.'
      ],
      correctIndex: 1
    },
    {
      id: 'mr5',
      type: 'gapfill',
      part: 'Movers Part 3 • Past Simple Story',
      visual: '📸💦',
      sentence: 'Last weekend, we climbed the mountain and _____ lots of photos by the waterfall.',
      options: ['take', 'taking', 'took', 'takes'],
      correctIndex: 2
    },
    {
      id: 'mr6',
      type: 'gapfill',
      part: 'Movers Part 4 • Grammar & Comparatives',
      visual: '🐋🐬',
      sentence: 'A blue whale is much _____ than a dolphin.',
      options: ['big', 'bigger', 'biggest', 'more big'],
      correctIndex: 1
    },
    {
      id: 'mr7',
      type: 'gapfill',
      part: 'Movers Part 4 • Connectors',
      visual: '☔🧥',
      sentence: 'She put on her warm coat _____ it was cold and windy outside.',
      options: ['because', 'before', 'above', 'opposite'],
      correctIndex: 0
    },
    {
      id: 'mr8',
      type: 'scramble',
      part: 'Movers Spelling • Unscramble',
      visual: '🐬',
      hint: 'A clever sea animal that loves jumping',
      answer: 'dolphin'
    },
    {
      id: 'mr9',
      type: 'scramble',
      part: 'Movers Spelling • Unscramble',
      visual: '⛰️',
      hint: 'Very high land that people climb',
      answer: 'mountain'
    },
    {
      id: 'mr10',
      type: 'truefalse',
      part: 'Movers Reading Check • True or False',
      visual: '🐼🎋',
      statement: 'A panda is a black and white animal that lives in the ocean.',
      correct: false,
      explanation: 'False (✘)! Pandas live in forests and eat bamboo — whales and dolphins live in the ocean.'
    }
  ],

  speaking: [
    {
      id: 'ms1',
      part: 'Movers Part 1 • Find the Differences',
      icon: '☀️⛵ vs 🌧️🚢',
      question: 'Look at the two scenes! How is Picture 1 different from Picture 2?',
      modelAnswer: 'In Picture 1, it is sunny and there is a small boat. In Picture 2, it is rainy and there is a big ship.',
      tip: 'Use "In Picture 1... but in Picture 2..." to compare clearly!'
    },
    {
      id: 'ms2',
      part: 'Movers Part 2 • Tell the Story',
      icon: '🧺🌳🐒🍌',
      question: 'Tell a short story about these 4 pictures: A family picnic in the park!',
      modelAnswer: 'Yesterday, a family had a picnic under a tree. Suddenly, a naughty monkey climbed down and took a banana. Everyone laughed!',
      tip: 'Use past tense verbs (went, had, saw, took, laughed) and "Suddenly..."!'
    },
    {
      id: 'ms3',
      part: 'Movers Part 3 • Odd One Out',
      icon: '🍎 🍌 🥪 📖',
      question: 'Which one is different: an apple, a banana, a sandwich, or a book? Why?',
      modelAnswer: 'The book is different because you read a book, but you eat an apple, a banana, and a sandwich.',
      tip: 'Always say WHICH one is different and WHY using "because"!'
    },
    {
      id: 'ms4',
      part: 'Movers Part 3 • Odd One Out (Animals)',
      icon: '🐬 🐋 🦈 🦘',
      question: 'Which animal is different: a dolphin, a whale, a shark, or a kangaroo? Why?',
      modelAnswer: 'The kangaroo is different because it lives on land and jumps, while the other animals swim in the sea.',
      tip: 'Compare where they live or what they can do!'
    },
    {
      id: 'ms5',
      part: 'Movers Part 4 • Personal Questions',
      icon: '🗓️⚽🎬',
      question: 'What did you do last weekend? Who did you go with?',
      modelAnswer: 'Last weekend, I went to the cinema with my parents. After the film, we ate yummy pasta together.',
      tip: 'Remember to use Past Simple verbs (went, played, visited, ate)!'
    },
    {
      id: 'ms6',
      part: 'Movers Part 4 • Weather & Holidays',
      icon: '🏖️⛰️❄️',
      question: 'Do you prefer going to the beach or the mountains on holiday? Why?',
      modelAnswer: 'I prefer going to the beach because I love swimming in the sea and building sandcastles when it is sunny.',
      tip: 'Give a clear reason using "because I love..."!'
    }
  ]
};
