// Cambridge Pre-A1 Starters Vocabulary Dataset
// 15 Topics x 10 Words = 150 Core Starters Words (10 new words per day workflow)

window.StartersData = window.StartersData || {};

window.StartersData.VOCAB_TOPICS = [
  {
    id: 'animals',
    day: 1,
    month: 1,
    title: 'Animals',
    icon: '🦁',
    color: '#F59E0B',
    description: 'Meet friendly pets and wild animals from the Starters wordlist.',
    words: [
      { id: 'cat', word: 'cat', phonetic: '/kæt/', icon: '🐱', sentence: 'The cat is sleeping on the sofa.' },
      { id: 'dog', word: 'dog', phonetic: '/dɒɡ/', icon: '🐶', sentence: 'My dog loves playing with a ball.' },
      { id: 'bird', word: 'bird', phonetic: '/bɜːd/', icon: '🐦', sentence: 'A little bird is singing in the tree.' },
      { id: 'fish', word: 'fish', phonetic: '/fɪʃ/', icon: '🐟', sentence: 'The fish is swimming in the water.' },
      { id: 'frog', word: 'frog', phonetic: '/frɒɡ/', icon: '🐸', sentence: 'A green frog can jump very high.' },
      { id: 'duck', word: 'duck', phonetic: '/dʌk/', icon: '🦆', sentence: 'Look at the duck swimming on the lake.' },
      { id: 'horse', word: 'horse', phonetic: '/hɔːs/', icon: '🐴', sentence: 'The brown horse is running fast.' },
      { id: 'elephant', word: 'elephant', phonetic: '/ˈelɪfənt/', icon: '🐘', sentence: 'An elephant is big and grey.' },
      { id: 'monkey', word: 'monkey', phonetic: '/ˈmʌŋki/', icon: '🐵', sentence: 'The funny monkey is eating a banana.' },
      { id: 'crocodile', word: 'crocodile', phonetic: '/ˈkrɒkədaɪl/', icon: '🐊', sentence: 'The crocodile has got a long tail.' }
    ]
  },
  {
    id: 'colors',
    day: 2,
    month: 1,
    title: 'Colors',
    icon: '🎨',
    color: '#EC4899',
    description: 'Learn all the bright colors you need for Starters listening and coloring.',
    words: [
      { id: 'red', word: 'red', phonetic: '/red/', icon: '🔴', sentence: 'I have got a red apple.' },
      { id: 'blue', word: 'blue', phonetic: '/bluː/', icon: '🔵', sentence: 'The sky is blue today.' },
      { id: 'yellow', word: 'yellow', phonetic: '/ˈjeləʊ/', icon: '🟡', sentence: 'The sun is bright yellow.' },
      { id: 'green', word: 'green', phonetic: '/ɡriːn/', icon: '🟢', sentence: 'The grass in the park is green.' },
      { id: 'orange', word: 'orange', phonetic: '/ˈɒrɪndʒ/', icon: '🟠', sentence: 'She is wearing an orange hat.' },
      { id: 'purple', word: 'purple', phonetic: '/ˈpɜːpl/', icon: '🟣', sentence: 'My favorite crayon is purple.' },
      { id: 'pink', word: 'pink', phonetic: '/pɪŋk/', icon: '🩷', sentence: 'There is a pink flower in the garden.' },
      { id: 'brown', word: 'brown', phonetic: '/braʊn/', icon: '🟤', sentence: 'The teddy bear is soft and brown.' },
      { id: 'black', word: 'black', phonetic: '/blæk/', icon: '⚫', sentence: 'He has got black shoes.' },
      { id: 'white', word: 'white', phonetic: '/waɪt/', icon: '⚪', sentence: 'The clouds are big and white.' }
    ]
  },
  {
    id: 'family',
    day: 3,
    month: 1,
    title: 'Family & Friends',
    icon: '👨‍👩‍👧‍👦',
    color: '#8B5CF6',
    description: 'Talk about the people you love at home and at school.',
    words: [
      { id: 'mother', word: 'mother', phonetic: '/ˈmʌðə/', icon: '👩', sentence: 'My mother is reading a book.' },
      { id: 'father', word: 'father', phonetic: '/ˈfɑːðə/', icon: '👨', sentence: 'My father cooks yummy dinner.' },
      { id: 'sister', word: 'sister', phonetic: '/ˈsɪstə/', icon: '👧', sentence: 'My little sister likes drawing.' },
      { id: 'brother', word: 'brother', phonetic: '/ˈbrʌðə/', icon: '👦', sentence: 'My brother plays football every day.' },
      { id: 'baby', word: 'baby', phonetic: '/ˈbeɪbi/', icon: '👶', sentence: 'The baby is smiling at me.' },
      { id: 'grandma', word: 'grandma', phonetic: '/ˈɡrænmɑː/', icon: '👵', sentence: 'Grandma makes the best cake.' },
      { id: 'grandpa', word: 'grandpa', phonetic: '/ˈɡrænpɑː/', icon: '👴', sentence: 'Grandpa tells funny stories.' },
      { id: 'friend', word: 'friend', phonetic: '/frend/', icon: '🤝', sentence: 'Sam is my best friend.' },
      { id: 'cousin', word: 'cousin', phonetic: '/ˈkʌzn/', icon: '🧒', sentence: 'My cousin lives near the beach.' },
      { id: 'family', word: 'family', phonetic: '/ˈfæməli/', icon: '👨‍👩‍👧‍👦', sentence: 'I love spending time with my family.' }
    ]
  },
  {
    id: 'food',
    day: 4,
    month: 1,
    title: 'Food & Drink',
    icon: '🍎',
    color: '#EF4444',
    description: 'Delicious fruits, meals, and drinks for everyday conversations.',
    words: [
      { id: 'apple', word: 'apple', phonetic: '/ˈæpl/', icon: '🍎', sentence: 'Would you like a red apple?' },
      { id: 'banana', word: 'banana', phonetic: '/bəˈnɑːnə/', icon: '🍌', sentence: 'I eat a banana for breakfast.' },
      { id: 'bread', word: 'bread', phonetic: '/bred/', icon: '🍞', sentence: 'There is fresh bread on the table.' },
      { id: 'cake', word: 'cake', phonetic: '/keɪk/', icon: '🎂', sentence: 'Happy birthday! Let us eat cake.' },
      { id: 'chicken', word: 'chicken', phonetic: '/ˈtʃɪkɪn/', icon: '🍗', sentence: 'We have chicken and rice for lunch.' },
      { id: 'egg', word: 'egg', phonetic: '/eɡ/', icon: '🥚', sentence: 'I like a boiled egg in the morning.' },
      { id: 'milk', word: 'milk', phonetic: '/mɪlk/', icon: '🥛', sentence: 'Drink your glass of milk, please.' },
      { id: 'juice', word: 'juice', phonetic: '/dʒuːs/', icon: '🧃', sentence: 'Orange juice is sweet and cold.' },
      { id: 'water', word: 'water', phonetic: '/ˈwɔːtə/', icon: '💧', sentence: 'Can I have some water, please?' },
      { id: 'ice_cream', word: 'ice cream', phonetic: '/ˌaɪs ˈkriːm/', icon: '🍦', sentence: 'Ice cream is great on a hot day.' }
    ]
  },
  {
    id: 'body',
    day: 5,
    month: 1,
    title: 'My Body',
    icon: '🖐️',
    color: '#F97316',
    description: 'Name parts of the body to describe people, monsters, and animals.',
    words: [
      { id: 'head', word: 'head', phonetic: '/hed/', icon: '🧑', sentence: 'Put your hat on your head.' },
      { id: 'eye', word: 'eye', phonetic: '/aɪ/', icon: '👁️', sentence: 'The monster has got three eyes!' },
      { id: 'ear', word: 'ear', phonetic: '/ɪə/', icon: '👂', sentence: 'A rabbit has got two long ears.' },
      { id: 'nose', word: 'nose', phonetic: '/nəʊz/', icon: '👃', sentence: 'Touch your nose and smile.' },
      { id: 'mouth', word: 'mouth', phonetic: '/maʊθ/', icon: '👄', sentence: 'Open your mouth and say hello.' },
      { id: 'hand', word: 'hand', phonetic: '/hænd/', icon: '✋', sentence: 'Wash your hands before dinner.' },
      { id: 'arm', word: 'arm', phonetic: '/ɑːm/', icon: '💪', sentence: 'Wave your arms in the air.' },
      { id: 'leg', word: 'leg', phonetic: '/leɡ/', icon: '🦵', sentence: 'A spider has got eight legs.' },
      { id: 'foot', word: 'foot', phonetic: '/fʊt/', icon: '🦶', sentence: 'Put your socks on your feet.' },
      { id: 'hair', word: 'hair', phonetic: '/heə/', icon: '💇', sentence: 'Lucy has got long brown hair.' }
    ]
  },
  {
    id: 'clothes',
    day: 6,
    month: 1,
    title: 'Clothes',
    icon: '👕',
    color: '#06B6D4',
    description: 'Learn what people wear in different seasons and stories.',
    words: [
      { id: 'shirt', word: 'shirt', phonetic: '/ʃɜːt/', icon: '👕', sentence: 'He is wearing a clean shirt.' },
      { id: 'dress', word: 'dress', phonetic: '/dres/', icon: '👗', sentence: 'Anna has got a pretty dress.' },
      { id: 'skirt', word: 'skirt', phonetic: '/skɜːt/', icon: '💃', sentence: 'Her pretty skirt spins when she dances.' },
      { id: 'trousers', word: 'trousers', phonetic: '/ˈtraʊzəz/', icon: '👖', sentence: 'I wear warm trousers to school.' },
      { id: 'shoes', word: 'shoes', phonetic: '/ʃuːz/', icon: '👟', sentence: 'Put on your shoes to go outside.' },
      { id: 'socks', word: 'socks', phonetic: '/sɒks/', icon: '🧦', sentence: 'I am wearing funny striped socks.' },
      { id: 'hat', word: 'hat', phonetic: '/hæt/', icon: '👒', sentence: 'Wear a hat when it is sunny.' },
      { id: 'jacket', word: 'jacket', phonetic: '/ˈdʒækɪt/', icon: '🧥', sentence: 'Take your jacket because it is cool.' },
      { id: 'glasses', word: 'glasses', phonetic: '/ˈɡlɑːsɪz/', icon: '👓', sentence: 'Grandpa wears glasses to read.' },
      { id: 'handbag', word: 'handbag', phonetic: '/ˈhændbæɡ/', icon: '👜', sentence: 'Mum puts her keys in her handbag.' }
    ]
  },
  {
    id: 'home',
    day: 7,
    month: 1,
    title: 'At Home',
    icon: '🏡',
    color: '#10B981',
    description: 'Explore rooms and furniture around the house.',
    words: [
      { id: 'house', word: 'house', phonetic: '/haʊs/', icon: '🏠', sentence: 'We live in a small house with a garden.' },
      { id: 'bedroom', word: 'bedroom', phonetic: '/ˈbedruːm/', icon: '🛏️', sentence: 'My toys are in my bedroom.' },
      { id: 'kitchen', word: 'kitchen', phonetic: '/ˈkɪtʃɪn/', icon: '🍳', sentence: 'Dad is making breakfast in the kitchen.' },
      { id: 'bathroom', word: 'bathroom', phonetic: '/ˈbɑːθruːm/', icon: '🛁', sentence: 'I brush my teeth in the bathroom.' },
      { id: 'bed', word: 'bed', phonetic: '/bed/', icon: '🛌', sentence: 'Time to go to bed! Good night.' },
      { id: 'chair', word: 'chair', phonetic: '/tʃeə/', icon: '🪑', sentence: 'Please sit down on the chair.' },
      { id: 'table', word: 'table', phonetic: '/ˈteɪbl/', icon: '🍽️', sentence: 'The plates are on the table.' },
      { id: 'sofa', word: 'sofa', phonetic: '/ˈsəʊfə/', icon: '🛋️', sentence: 'We watch TV together on the sofa.' },
      { id: 'clock', word: 'clock', phonetic: '/klɒk/', icon: '🕰️', sentence: 'There is a big clock on the wall.' },
      { id: 'mirror', word: 'mirror', phonetic: '/ˈmɪrə/', icon: '🪞', sentence: 'I can see my smile in the mirror.' }
    ]
  },
  {
    id: 'school',
    day: 8,
    month: 1,
    title: 'At School',
    icon: '🎒',
    color: '#3B82F6',
    description: 'Essential classroom objects and school words for Starters.',
    words: [
      { id: 'book', word: 'book', phonetic: '/bʊk/', icon: '📖', sentence: 'Open your English book, please.' },
      { id: 'pen', word: 'pen', phonetic: '/pen/', icon: '🖊️', sentence: 'I write my name with a pen.' },
      { id: 'pencil', word: 'pencil', phonetic: '/ˈpensl/', icon: '✏️', sentence: 'Draw a star with your pencil.' },
      { id: 'ruler', word: 'ruler', phonetic: '/ˈruːlə/', icon: '📏', sentence: 'Use a ruler to draw a straight line.' },
      { id: 'rubber', word: 'rubber', phonetic: '/ˈrʌbə/', icon: '🧽', sentence: 'Can I borrow your rubber, please?' },
      { id: 'desk', word: 'desk', phonetic: '/desk/', icon: '🖥️', sentence: 'My computer is on my desk.' },
      { id: 'teacher', word: 'teacher', phonetic: '/ˈtiːtʃə/', icon: '👩‍🏫', sentence: 'Our teacher is very kind and helpful.' },
      { id: 'classroom', word: 'classroom', phonetic: '/ˈklɑːsruːm/', icon: '🏫', sentence: 'There are twenty children in my classroom.' },
      { id: 'board', word: 'board', phonetic: '/bɔːd/', icon: '📋', sentence: 'Look at the new words on the board.' },
      { id: 'bag', word: 'bag', phonetic: '/bæɡ/', icon: '🎒', sentence: 'Put your books in your school bag.' }
    ]
  },
  {
    id: 'toys',
    day: 9,
    month: 2,
    title: 'Toys & Games',
    icon: '🧸',
    color: '#F43F5E',
    description: 'Fun toys and musical instruments kids love to talk about.',
    words: [
      { id: 'ball', word: 'ball', phonetic: '/bɔːl/', icon: '⚽', sentence: 'Kick the ball to your friend!' },
      { id: 'doll', word: 'doll', phonetic: '/dɒl/', icon: '🪆', sentence: 'The cute doll has got a pretty dress.' },
      { id: 'kite', word: 'kite', phonetic: '/kaɪt/', icon: '🪁', sentence: 'Let us fly a kite in the park.' },
      { id: 'robot', word: 'robot', phonetic: '/ˈrəʊbɒt/', icon: '🤖', sentence: 'My toy robot can walk and talk.' },
      { id: 'train', word: 'train', phonetic: '/treɪn/', icon: '🚂', sentence: 'The toy train goes round the track.' },
      { id: 'bike', word: 'bike', phonetic: '/baɪk/', icon: '🚲', sentence: 'I can ride my bike very well.' },
      { id: 'balloon', word: 'balloon', phonetic: '/bəˈluːn/', icon: '🎈', sentence: 'There are five colorful balloons.' },
      { id: 'game', word: 'board game', phonetic: '/ˈbɔːd ɡeɪm/', icon: '🎲', sentence: 'We play a board game on Sunday.' },
      { id: 'teddy', word: 'teddy bear', phonetic: '/ˈtedi beə/', icon: '🧸', sentence: 'My teddy bear sits on my bed.' },
      { id: 'guitar', word: 'guitar', phonetic: '/ɡɪˈtɑː/', icon: '🎸', sentence: 'Ben can play the guitar.' }
    ]
  },
  {
    id: 'sports',
    day: 10,
    month: 2,
    title: 'Sports & Hobbies',
    icon: '🏅',
    color: '#14B8A6',
    description: 'Talk about favorite sports, hobbies, and weekend fun.',
    words: [
      { id: 'football', word: 'football', phonetic: '/ˈfʊtbɔːl/', icon: '⚽', sentence: 'They play football in the playground.' },
      { id: 'basketball', word: 'basketball', phonetic: '/ˈbɑːskɪtbɔːl/', icon: '🏀', sentence: 'Basketball is an exciting sport.' },
      { id: 'tennis', word: 'tennis', phonetic: '/ˈtenɪs/', icon: '🎾', sentence: 'She plays tennis with her dad.' },
      { id: 'swimming', word: 'swimming', phonetic: '/ˈswɪmɪŋ/', icon: '🏊', sentence: 'I love swimming in the pool.' },
      { id: 'running', word: 'running', phonetic: '/ˈrʌnɪŋ/', icon: '🏃', sentence: 'The children are running in the race.' },
      { id: 'drawing', word: 'drawing', phonetic: '/ˈdrɔːɪŋ/', icon: '🖍️', sentence: 'He is drawing a big dinosaur.' },
      { id: 'painting', word: 'painting', phonetic: '/ˈpeɪntɪŋ/', icon: '🎨', sentence: 'Painting pictures makes me happy.' },
      { id: 'singing', word: 'singing', phonetic: '/ˈsɪŋɪŋ/', icon: '🎤', sentence: 'We are singing an English song.' },
      { id: 'dancing', word: 'dancing', phonetic: '/ˈdɑːnsɪŋ/', icon: '💃', sentence: 'She likes dancing to music.' },
      { id: 'fishing', word: 'fishing', phonetic: '/ˈfɪʃɪŋ/', icon: '🎣', sentence: 'Grandpa goes fishing by the river.' }
    ]
  },
  {
    id: 'transport',
    day: 11,
    month: 2,
    title: 'Transport',
    icon: '🚌',
    color: '#6366F1',
    description: 'Vehicles that travel on roads, in the sky, and on the water.',
    words: [
      { id: 'car', word: 'car', phonetic: '/kɑː/', icon: '🚗', sentence: 'Our family car is very fast.' },
      { id: 'bus', word: 'bus', phonetic: '/bʌs/', icon: '🚌', sentence: 'I go to school on the bus.' },
      { id: 'plane', word: 'plane', phonetic: '/pleɪn/', icon: '✈️', sentence: 'The plane is flying above the clouds.' },
      { id: 'boat', word: 'boat', phonetic: '/bəʊt/', icon: '⛵', sentence: 'There is a small boat on the sea.' },
      { id: 'ship', word: 'ship', phonetic: '/ʃɪp/', icon: '🚢', sentence: 'A huge ship sails across the ocean.' },
      { id: 'truck', word: 'truck', phonetic: '/trʌk/', icon: '🚚', sentence: 'The big truck carries heavy boxes.' },
      { id: 'motorbike', word: 'motorbike', phonetic: '/ˈməʊtəbaɪk/', icon: '🏍️', sentence: 'My uncle rides a fast motorbike.' },
      { id: 'helicopter', word: 'helicopter', phonetic: '/ˈhelɪkɒptə/', icon: '🚁', sentence: 'Look up! A helicopter is in the sky.' },
      { id: 'taxi', word: 'taxi', phonetic: '/ˈtæksi/', icon: '🚕', sentence: 'We take a taxi to the airport.' },
      { id: 'skateboard', word: 'skateboard', phonetic: '/ˈskeɪtbɔːd/', icon: '🛹', sentence: 'Tom has got a cool skateboard.' }
    ]
  },
  {
    id: 'nature',
    day: 12,
    month: 2,
    title: 'Nature & Sky',
    icon: '🌈',
    color: '#22C55E',
    description: 'Discover the sun, trees, beach, and natural world.',
    words: [
      { id: 'sun', word: 'sun', phonetic: '/sʌn/', icon: '☀️', sentence: 'The sun is shining brightly.' },
      { id: 'moon', word: 'moon', phonetic: '/muːn/', icon: '🌙', sentence: 'We can see the moon at night.' },
      { id: 'star', word: 'star', phonetic: '/stɑː/', icon: '⭐', sentence: 'Count the little stars in the sky.' },
      { id: 'tree', word: 'tree', phonetic: '/triː/', icon: '🌳', sentence: 'There is a tall tree in our yard.' },
      { id: 'flower', word: 'flower', phonetic: '/ˈflaʊə/', icon: '🌸', sentence: 'This pink flower smells lovely.' },
      { id: 'sea', word: 'sea', phonetic: '/siː/', icon: '🌊', sentence: 'Fish and dolphins live in the sea.' },
      { id: 'beach', word: 'beach', phonetic: '/biːtʃ/', icon: '🏖️', sentence: 'Let us go to the beach in summer.' },
      { id: 'sand', word: 'sand', phonetic: '/sænd/', icon: '🏜️', sentence: 'The children build castles in the sand.' },
      { id: 'cloud', word: 'cloud', phonetic: '/klaʊd/', icon: '☁️', sentence: 'That cloud looks like a fluffy sheep.' },
      { id: 'rainbow', word: 'rainbow', phonetic: '/ˈreɪnbəʊ/', icon: '🌈', sentence: 'A rainbow has seven pretty colors.' }
    ]
  },
  {
    id: 'places',
    day: 13,
    month: 2,
    title: 'Places Around Us',
    icon: '🏞️',
    color: '#0EA5E9',
    description: 'Common places in town and countryside featured in Starters.',
    words: [
      { id: 'park', word: 'park', phonetic: '/pɑːk/', icon: '🏞️', sentence: 'We walk our dog in the park.' },
      { id: 'zoo', word: 'zoo', phonetic: '/zuː/', icon: '🦒', sentence: 'You can see giraffes at the zoo.' },
      { id: 'shop', word: 'shop', phonetic: '/ʃɒp/', icon: '🏪', sentence: 'Mum buys fruit at the shop.' },
      { id: 'street', word: 'street', phonetic: '/striːt/', icon: '🛣️', sentence: 'Look left and right before crossing the street.' },
      { id: 'playground', word: 'playground', phonetic: '/ˈpleɪɡraʊnd/', icon: '🛝', sentence: 'My friends play on the swings in the playground.' },
      { id: 'garden', word: 'garden', phonetic: '/ˈɡɑːdn/', icon: '🌻', sentence: 'There are bright sunflowers in our garden.' },
      { id: 'flat', word: 'flat', phonetic: '/flæt/', icon: '🏢', sentence: 'They live in a nice flat in the city.' },
      { id: 'farm', word: 'farm', phonetic: '/fɑːm/', icon: '🚜', sentence: 'Cows and sheep live on the farm.' },
      { id: 'library', word: 'library', phonetic: '/ˈlaɪbrəri/', icon: '📚', sentence: 'We read quiet stories in the library.' },
      { id: 'cafe', word: 'cafe', phonetic: '/ˈkæfeɪ/', icon: '☕', sentence: 'Let us have juice and cake at the cafe.' }
    ]
  },
  {
    id: 'verbs',
    day: 14,
    month: 2,
    title: 'Action Verbs',
    icon: '⚡',
    color: '#D97706',
    description: 'Power words to describe what people and animals are doing!',
    words: [
      { id: 'jump', word: 'jump', phonetic: '/dʒʌmp/', icon: '🦘', sentence: 'Can you jump like a kangaroo?' },
      { id: 'swim', word: 'swim', phonetic: '/swɪm/', icon: '🏊', sentence: 'Ducks can swim very well.' },
      { id: 'fly', word: 'fly', phonetic: '/flaɪ/', icon: '🦅', sentence: 'Birds fly high in the sky.' },
      { id: 'read', word: 'read', phonetic: '/riːd/', icon: '📖', sentence: 'I read a story before bed.' },
      { id: 'write', word: 'write', phonetic: '/raɪt/', icon: '✍️', sentence: 'Write your name on the paper.' },
      { id: 'eat', word: 'eat', phonetic: '/iːt/', icon: '🍽️', sentence: 'Monkeys love to eat bananas.' },
      { id: 'drink', word: 'drink', phonetic: '/drɪŋk/', icon: '🥤', sentence: 'Drink lots of water after sports.' },
      { id: 'sleep', word: 'sleep', phonetic: '/sliːp/', icon: '😴', sentence: 'Cats sleep for many hours.' },
      { id: 'play', word: 'play', phonetic: '/pleɪ/', icon: '🎮', sentence: 'Let us play together after school.' },
      { id: 'smile', word: 'smile', phonetic: '/smaɪl/', icon: '😊', sentence: 'Smile for the camera!' }
    ]
  },
  {
    id: 'adjectives',
    day: 15,
    month: 2,
    title: 'Describing Words',
    icon: '✨',
    color: '#A855F7',
    description: 'Express feelings and describe size, shape, and appearance.',
    words: [
      { id: 'happy', word: 'happy', phonetic: '/ˈhæpi/', icon: '😄', sentence: 'I am very happy today!' },
      { id: 'sad', word: 'sad', phonetic: '/sæd/', icon: '😢', sentence: 'The boy is sad because he lost his ball.' },
      { id: 'big', word: 'big', phonetic: '/bɪɡ/', icon: '🐘', sentence: 'An elephant is very big.' },
      { id: 'small', word: 'small', phonetic: '/smɔːl/', icon: '🐁', sentence: 'A mouse is very small.' },
      { id: 'tall', word: 'tall', phonetic: '/tɔːl/', icon: '🦒', sentence: 'The giraffe has got a tall neck.' },
      { id: 'short', word: 'short', phonetic: '/ʃɔːt/', icon: '📏', sentence: 'My little brother is short.' },
      { id: 'funny', word: 'funny', phonetic: '/ˈfʌni/', icon: '🤡', sentence: 'That clown is so funny!' },
      { id: 'clean', word: 'clean', phonetic: '/kliːn/', icon: '🧼', sentence: 'My hands are clean now.' },
      { id: 'dirty', word: 'dirty', phonetic: '/ˈdɜːti/', icon: '🐾', sentence: 'The dog has got dirty paws.' },
      { id: 'young', word: 'young', phonetic: '/jʌŋ/', icon: '🐣', sentence: 'The young chick is yellow and soft.' }
    ]
  }
];
