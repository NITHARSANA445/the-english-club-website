import type { ReadingPassage } from '../types';

export const READING_PASSAGES: ReadingPassage[] = [
  {
    id: 'read-cafe-notebook',
    title: 'The Pink Notebook by the Window',
    category: 'Daily life',
    difficulty: 'Beginner',
    readTime: '2 min read',
    xpReward: 40,
    estimatedMinutes: 5,
    passage:
      'Every Saturday morning, Mei brings a small pink notebook to the corner café. She orders a warm oat latte and sits beside the sunny window. Inside the notebook, she writes three English words she noticed during the week. She also writes one happy memory from Friday. After twenty minutes, she closes her pen and smiles. Learning a language feels much gentler when it becomes part of a peaceful weekend ritual.',
    vocabulary: [
      { word: 'noticed', meaning: 'saw or paid attention to something', example: 'She noticed a new bakery on her street.' },
      { word: 'memory', meaning: 'something you remember from the past', example: 'That picnic is a wonderful memory.' },
      { word: 'ritual', meaning: 'a calming habit repeated regularly', example: 'Drinking tea before reading is her evening ritual.' },
    ],
    questions: [
      {
        id: 'r1',
        question: 'When does Mei visit the corner café?',
        options: ['Friday nights', 'Saturday mornings', 'Sunday afternoons', 'Monday mornings'],
        correctIndex: 1,
        explanation: 'The first sentence states Mei brings her notebook every Saturday morning.',
      },
      {
        id: 'r2',
        question: 'How many English words does she write in her notebook?',
        options: ['One', 'Two', 'Three', 'Ten'],
        correctIndex: 2,
        explanation: 'She writes three English words she noticed during the week.',
      },
    ],
  },
  {
    id: 'read-study-partners',
    title: 'Tea and Flashcards After Class',
    category: 'Education',
    difficulty: 'Beginner',
    readTime: '2 min read',
    xpReward: 45,
    estimatedMinutes: 5,
    passage:
      'Kenji used to feel nervous when speaking English alone. Then he joined the school study club on Thursday evenings. His partner, Priya, brought handmade flashcards with simple pictures on the front and short questions on the back. They laughed whenever they made a silly mistake and tried the sentence again. Within one month, Kenji raised his hand during class for the very first time.',
    vocabulary: [
      { word: 'nervous', meaning: 'a little worried or shy', example: 'I felt nervous before my first speech.' },
      { word: 'partner', meaning: 'a friend or teammate you work with', example: 'My study partner helps me practise dialogue.' },
      { word: 'mistake', meaning: 'something done incorrectly that helps you learn', example: 'Every mistake teaches us something new.' },
    ],
    questions: [
      {
        id: 'r1',
        question: 'What did Priya bring to the study club?',
        options: ['A grammar dictionary', 'Handmade flashcards', 'A voice recorder', 'Board games'],
        correctIndex: 1,
        explanation: 'Priya brought handmade flashcards with pictures and short questions.',
      },
      {
        id: 'r2',
        question: 'What happened to Kenji after one month?',
        options: [
          'He stopped coming to school.',
          'He raised his hand during class for the first time.',
          'He moved to another club.',
          'He finished writing a novel.',
        ],
        correctIndex: 1,
        explanation: 'His confidence grew enough that he raised his hand in class for the first time.',
      },
    ],
  },
  {
    id: 'read-translation-apps',
    title: 'Using Technology as a Study Bridge',
    category: 'Technology',
    difficulty: 'Intermediate',
    readTime: '3 min read',
    xpReward: 55,
    estimatedMinutes: 7,
    passage:
      'Modern language learners have tools that previous generations could hardly imagine. Audio apps let you slow down a natural conversation, while instant dictionaries clarify an idiom in seconds. However, technology works best as a bridge rather than a crutch. If you translate every single sentence immediately, your brain skips the valuable moment of guessing meaning from context. Try reading a short paragraph all the way through before looking up your chosen key words.',
    vocabulary: [
      { word: 'clarify', meaning: 'to make something easier to understand', example: 'Her example helped clarify the new phrase.' },
      { word: 'crutch', meaning: 'something you depend on too much', example: 'Try not to use instant translation as a crutch.' },
      { word: 'context', meaning: 'the surrounding words that help explain meaning', example: 'You can often guess a word from its context.' },
    ],
    questions: [
      {
        id: 'r1',
        question: 'According to the passage, what happens if you translate every sentence immediately?',
        options: [
          'Your reading speed doubles.',
          'You miss the chance to guess meaning from context.',
          'You remember every idiom automatically.',
          'Your pronunciation becomes flawless.',
        ],
        correctIndex: 1,
        explanation: 'Translating immediately skips the helpful mental step of inferring meaning from context.',
      },
      {
        id: 'r2',
        question: 'What reading strategy does the writer recommend?',
        options: [
          'Look up every word before reading.',
          'Read only headlines.',
          'Read a short paragraph all the way through first.',
          'Avoid digital dictionaries completely.',
        ],
        correctIndex: 2,
        explanation: 'The writer suggests finishing a short paragraph before checking key words.',
      },
    ],
  },
  {
    id: 'read-kyoto-postcard',
    title: 'A Postcard from a Coastal Town',
    category: 'Travel',
    difficulty: 'Intermediate',
    readTime: '3 min read',
    xpReward: 55,
    estimatedMinutes: 7,
    passage:
      'Dear Club Friends, I finally took the morning ferry across the bay. The breeze smelled faintly of sea salt and toasted bread from a tiny harbour stall. On the hill overlooking the boats, I met a retired teacher who kindly recommended a shaded walking path lined with blue hydrangeas. Even though I forgot one English word while asking for directions, pointing at my sketched map turned a brief moment into a friendly conversation.',
    vocabulary: [
      { word: 'ferry', meaning: 'a boat that carries people across water', example: 'We rode the ferry to reach the island.' },
      { word: 'recommended', meaning: 'suggested something as a good choice', example: 'He recommended a quiet bookshop downtown.' },
      { word: 'brief', meaning: 'lasting only a short time', example: 'We had a brief chat at the train platform.' },
    ],
    questions: [
      {
        id: 'r1',
        question: 'What did the retired teacher recommend?',
        options: [
          'A seafood restaurant',
          'A shaded walking path lined with blue hydrangeas',
          'A souvenir shop',
          'An afternoon boat tour',
        ],
        correctIndex: 1,
        explanation: 'The teacher recommended a shaded walking path lined with blue hydrangeas.',
      },
      {
        id: 'r2',
        question: 'How did the writer solve forgetting a word?',
        options: [
          'By walking back to the hotel',
          'By pointing at a sketched map',
          'By calling a friend',
          'By writing a long letter',
        ],
        correctIndex: 1,
        explanation: 'Pointing at a sketched map helped turn the moment into a friendly conversation.',
      },
    ],
  },
  {
    id: 'read-listening-friendship',
    title: 'The Quiet Art of Listening to Friends',
    category: 'Friendship',
    difficulty: 'Advanced',
    readTime: '4 min read',
    xpReward: 70,
    estimatedMinutes: 8,
    passage:
      'Fluency is frequently mistaken for speaking quickly, yet the most memorable communicators are often deeply attentive listeners. In genuine friendship, pausing for a beat before answering shows that you absorbed the speaker’s feelings instead of merely waiting for your turn to talk. When you mirror a detail back—asking how a stressful presentation turned out or noticing a subtle change in mood—conversation transforms from a polite exchange into lasting trust.',
    vocabulary: [
      { word: 'attentive', meaning: 'paying close, caring attention', example: 'An attentive listener makes friends feel valued.' },
      { word: 'absorbed', meaning: 'took in and understood fully', example: 'She absorbed every detail of the story.' },
      { word: 'subtle', meaning: 'delicate or not immediately obvious', example: 'He noticed a subtle smile on her face.' },
    ],
    questions: [
      {
        id: 'r1',
        question: 'What misconception about fluency does the writer highlight?',
        options: [
          'That fluency means speaking quickly',
          'That fluency requires memorizing novels',
          'That fluency only happens in classrooms',
          'That fluency is impossible for adults',
        ],
        correctIndex: 0,
        explanation: 'The passage notes fluency is often mistaken for speaking quickly.',
      },
      {
        id: 'r2',
        question: 'Why is pausing before answering meaningful?',
        options: [
          'It fills up extra time.',
          'It shows you genuinely listened rather than waiting for your turn.',
          'It avoids difficult vocabulary.',
          'It makes the conversation quieter.',
        ],
        correctIndex: 1,
        explanation: 'A brief pause shows that you absorbed the speaker’s feelings instead of just waiting to speak.',
      },
    ],
  },
];
