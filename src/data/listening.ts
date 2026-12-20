import type { ListeningLesson } from '../types';

export const LISTENING_LESSONS: ListeningLesson[] = [
  {
    id: 'listen-day-at-school',
    title: 'A Day at School',
    difficulty: 'Beginner',
    durationLabel: '1 min listen',
    topic: 'Daily Routine',
    xpReward: 40,
    estimatedMinutes: 4,
    passage:
      'Every morning, Sarah wakes up at seven o’clock. She gets ready for school and has breakfast with her family. At eight fifteen, she walks to the bus stop with her younger brother. Her favourite lesson is English because she enjoys reading short stories with her classmates.',
    questions: [
      {
        id: 'q1',
        question: 'What time does Sarah wake up every morning?',
        options: ['Six thirty', 'Seven o’clock', 'Eight fifteen', 'Nine o’clock'],
        correctIndex: 1,
        explanation: 'The passage says Sarah wakes up at seven o’clock every morning.',
      },
      {
        id: 'q2',
        question: 'Who does Sarah walk to the bus stop with?',
        options: ['Her mother', 'Her teacher', 'Her younger brother', 'Her neighbour'],
        correctIndex: 2,
        explanation: 'She walks to the bus stop with her younger brother at eight fifteen.',
      },
      {
        id: 'q3',
        question: 'Why does Sarah enjoy English class?',
        options: [
          'She likes reading short stories with her classmates.',
          'The classroom has no homework.',
          'It is her last class of the week.',
          'She sits beside the window.',
        ],
        correctIndex: 0,
        explanation: 'Sarah says English is her favourite lesson because she enjoys reading short stories with her classmates.',
      },
    ],
  },
  {
    id: 'listen-bakery-order',
    title: 'Morning at the Bakery',
    difficulty: 'Beginner',
    durationLabel: '1 min listen',
    topic: 'Everyday Conversation',
    xpReward: 40,
    estimatedMinutes: 4,
    passage:
      'Good morning! Welcome to Honeybee Bakery. Today our strawberry muffins and warm cinnamon rolls are freshly baked. A customer asks for two muffins, one cup of green tea, and a small paper bag so she can carry them to the park for a picnic with her friend.',
    questions: [
      {
        id: 'q1',
        question: 'What is freshly baked at the bakery today?',
        options: [
          'Chocolate cake and bagels',
          'Strawberry muffins and cinnamon rolls',
          'Apple pie and croissants',
          'Banana bread and cookies',
        ],
        correctIndex: 1,
        explanation: 'The speaker introduces freshly baked strawberry muffins and warm cinnamon rolls.',
      },
      {
        id: 'q2',
        question: 'Which drink does the customer order?',
        options: ['Iced coffee', 'Orange juice', 'Green tea', 'Hot chocolate'],
        correctIndex: 2,
        explanation: 'She asks for one cup of green tea along with two muffins.',
      },
      {
        id: 'q3',
        question: 'Where is the customer going after leaving the bakery?',
        options: ['To the library', 'To the park for a picnic', 'To the train station', 'To her office'],
        correctIndex: 1,
        explanation: 'She asks for a paper bag so she can carry the food to the park for a picnic.',
      },
    ],
  },
  {
    id: 'listen-library-study-club',
    title: 'The Quiet Study Club',
    difficulty: 'Intermediate',
    durationLabel: '2 min listen',
    topic: 'Education',
    xpReward: 55,
    estimatedMinutes: 6,
    passage:
      'On Wednesday afternoons, a small group of students meets on the second floor of the town library. Instead of memorizing long lists of grammar rules, they pick one magazine article and take turns summarizing each paragraph aloud. When someone meets an unfamiliar phrase, they write it inside a pocket notebook and create an original example sentence together before heading home.',
    questions: [
      {
        id: 'q1',
        question: 'When and where does the study club meet?',
        options: [
          'Monday mornings at a café',
          'Wednesday afternoons on the library’s second floor',
          'Friday evenings in the school gym',
          'Saturday mornings online',
        ],
        correctIndex: 1,
        explanation: 'They meet on Wednesday afternoons on the second floor of the town library.',
      },
      {
        id: 'q2',
        question: 'How do the students practise with the magazine article?',
        options: [
          'They copy the article word for word.',
          'They translate it into two languages.',
          'They take turns summarizing each paragraph aloud.',
          'They memorize the first ten lines.',
        ],
        correctIndex: 2,
        explanation: 'The group takes turns summarizing each paragraph aloud instead of memorizing grammar lists.',
      },
      {
        id: 'q3',
        question: 'What do they do when they discover a new phrase?',
        options: [
          'Skip it and move on',
          'Record it in a pocket notebook and write an example sentence',
          'Ask the librarian to spell it',
          'Highlight the whole page',
        ],
        correctIndex: 1,
        explanation: 'They write unfamiliar phrases in a pocket notebook and invent an original example sentence together.',
      },
    ],
  },
  {
    id: 'listen-rainy-station',
    title: 'Announcement at the Station',
    difficulty: 'Intermediate',
    durationLabel: '2 min listen',
    topic: 'Travel',
    xpReward: 55,
    estimatedMinutes: 6,
    passage:
      'May I have your attention, please? Due to heavy afternoon rain along the coast, the four thirty express train to Harborview will be delayed by twenty minutes. It will now depart from Platform Four instead of Platform Two. Passengers who need hot water or seating may wait inside the east waiting room near the flower kiosk.',
    questions: [
      {
        id: 'q1',
        question: 'Why is the train to Harborview delayed?',
        options: [
          'A music festival is taking place.',
          'Heavy afternoon rain is along the coast.',
          'The station clock stopped working.',
          'Platform Four is closed for painting.',
        ],
        correctIndex: 1,
        explanation: 'The announcement states the delay is due to heavy afternoon rain along the coast.',
      },
      {
        id: 'q2',
        question: 'Which platform will the train now depart from?',
        options: ['Platform One', 'Platform Two', 'Platform Three', 'Platform Four'],
        correctIndex: 3,
        explanation: 'The departure moved from Platform Two to Platform Four.',
      },
      {
        id: 'q3',
        question: 'How long is the delay?',
        options: ['Ten minutes', 'Fifteen minutes', 'Twenty minutes', 'Forty-five minutes'],
        correctIndex: 2,
        explanation: 'The four thirty express train is delayed by twenty minutes.',
      },
    ],
  },
  {
    id: 'listen-designing-habits',
    title: 'Small Habits, Lasting Fluency',
    difficulty: 'Advanced',
    durationLabel: '2 min listen',
    topic: 'Personal Growth',
    xpReward: 70,
    estimatedMinutes: 8,
    passage:
      'Language researchers often point out that consistency outweighs intensity when building speaking confidence. Studying for three intense hours once a month rarely produces the same natural recall as fifteen calm minutes every single day. By attaching a tiny English ritual to an existing routine—such as narrating your morning tea or reviewing three phrases right before dinner—learners lower the mental friction required to begin.',
    questions: [
      {
        id: 'q1',
        question: 'What is the main argument of the passage?',
        options: [
          'Intense monthly study sessions work best for beginners.',
          'Consistent short daily practice beats rare long sessions.',
          'Reading silently is the only way to improve recall.',
          'Learners should avoid studying in the morning.',
        ],
        correctIndex: 1,
        explanation: 'The passage explains that consistency outweighs intensity for building speaking confidence and natural recall.',
      },
      {
        id: 'q2',
        question: 'What does “attaching a tiny English ritual to an existing routine” help achieve?',
        options: [
          'It eliminates the need to speak.',
          'It reduces the mental friction required to start studying.',
          'It replaces all grammar textbooks.',
          'It guarantees instant perfection.',
        ],
        correctIndex: 1,
        explanation: 'Pairing English with a daily habit lowers the mental effort needed to begin.',
      },
      {
        id: 'q3',
        question: 'Which example ritual is mentioned in the talk?',
        options: [
          'Watching a three-hour documentary',
          'Taking a weekly timed test',
          'Narrating your morning tea or reviewing three phrases before dinner',
          'Writing ten pages every Sunday night',
        ],
        correctIndex: 2,
        explanation: 'Both narrating morning tea and reviewing three phrases before dinner are given as examples.',
      },
    ],
  },
];
