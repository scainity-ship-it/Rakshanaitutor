
export interface Question {
  id: string;
  questionText: string;
  options: string[];
  correctAnswer: string;
  order: number;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  questions: Question[];
}

export const SYSTEM_QUIZZES: Quiz[] = [
  // Beginner
  {
    id: 'beg_1',
    title: 'Present Simple Mastery',
    description: 'Test your understanding of basic daily routines and facts.',
    difficulty: 'beginner',
    questions: [
      { id: 'q1', questionText: 'She ___ to school every morning.', options: ['go', 'goes', 'going', 'went'], correctAnswer: 'goes', order: 1 },
      { id: 'q2', questionText: 'They ___ not like spicy food.', options: ['do', 'does', 'are', 'is'], correctAnswer: 'do', order: 2 },
      { id: 'q3', questionText: '___ you live in London?', options: ['Do', 'Does', 'Are', 'Is'], correctAnswer: 'Do', order: 3 },
      { id: 'q4', questionText: 'He ___ a teacher.', options: ['be', 'is', 'are', 'am'], correctAnswer: 'is', order: 4 },
      { id: 'q5', questionText: 'The sun ___ in the east.', options: ['rise', 'rises', 'rising', 'rose'], correctAnswer: 'rises', order: 5 }
    ]
  },
  {
    id: 'beg_2',
    title: 'Basic Pronouns',
    description: 'Identify the correct subject and object pronouns.',
    difficulty: 'beginner',
    questions: [
      { id: 'q1', questionText: '___ is my best friend.', options: ['He', 'Him', 'His', 'Its'], correctAnswer: 'He', order: 1 },
      { id: 'q2', questionText: 'Can you help ___?', options: ['I', 'me', 'my', 'mine'], correctAnswer: 'me', order: 2 },
      { id: 'q3', questionText: 'This book belongs to ___.', options: ['she', 'her', 'hers', 'him'], correctAnswer: 'her', order: 3 },
      { id: 'q4', questionText: '___ are going to the park.', options: ['We', 'Us', 'Our', 'Them'], correctAnswer: 'We', order: 4 },
      { id: 'q5', questionText: 'I saw ___ at the mall.', options: ['they', 'them', 'their', 'theirs'], correctAnswer: 'them', order: 5 }
    ]
  },
  {
    id: 'beg_3',
    title: 'Daily Vocabulary',
    description: 'Common words used in everyday life.',
    difficulty: 'beginner',
    questions: [
      { id: 'q1', questionText: 'Where do you sleep?', options: ['Kitchen', 'Bedroom', 'Bathroom', 'Garden'], correctAnswer: 'Bedroom', order: 1 },
      { id: 'q2', questionText: 'What do you use to eat soup?', options: ['Fork', 'Knife', 'Spoon', 'Plate'], correctAnswer: 'Spoon', order: 2 },
      { id: 'q3', questionText: 'What is the opposite of "Hot"?', options: ['Warm', 'Cold', 'Bright', 'Fast'], correctAnswer: 'Cold', order: 3 },
      { id: 'q4', questionText: 'Which animal barks?', options: ['Cat', 'Dog', 'Bird', 'Fish'], correctAnswer: 'Dog', order: 4 },
      { id: 'q5', questionText: 'What do you wear on your feet?', options: ['Gloves', 'Socks', 'Hats', 'Shirts'], correctAnswer: 'Socks', order: 5 }
    ]
  },
  {
    id: 'beg_4',
    title: 'Articles: A, An, The',
    description: 'Master the usage of definite and indefinite articles.',
    difficulty: 'beginner',
    questions: [
      { id: 'q1', questionText: 'I saw ___ elephant at the zoo.', options: ['a', 'an', 'the', 'none'], correctAnswer: 'an', order: 1 },
      { id: 'q2', questionText: 'Can you pass me ___ salt?', options: ['a', 'an', 'the', 'none'], correctAnswer: 'the', order: 2 },
      { id: 'q3', questionText: 'She is ___ university student.', options: ['a', 'an', 'the', 'none'], correctAnswer: 'a', order: 3 },
      { id: 'q4', questionText: 'He bought ___ new car.', options: ['a', 'an', 'the', 'none'], correctAnswer: 'a', order: 4 },
      { id: 'q5', questionText: '___ moon is bright tonight.', options: ['A', 'An', 'The', 'none'], correctAnswer: 'The', order: 5 }
    ]
  },
  {
    id: 'beg_5',
    title: 'Numbers & Time',
    description: 'Telling time and using cardinal numbers.',
    difficulty: 'beginner',
    questions: [
      { id: 'q1', questionText: 'It is 3:15. It is a quarter ___ three.', options: ['past', 'to', 'at', 'on'], correctAnswer: 'past', order: 1 },
      { id: 'q2', questionText: 'How many days are in a week?', options: ['Five', 'Six', 'Seven', 'Eight'], correctAnswer: 'Seven', order: 2 },
      { id: 'q3', questionText: 'What comes after "Twelve"?', options: ['Eleven', 'Thirteen', 'Fourteen', 'Twenty'], correctAnswer: 'Thirteen', order: 3 },
      { id: 'q4', questionText: 'It is 6:45. It is a quarter ___ seven.', options: ['past', 'to', 'at', 'on'], correctAnswer: 'to', order: 4 },
      { id: 'q5', questionText: 'Which day comes before Wednesday?', options: ['Monday', 'Tuesday', 'Thursday', 'Friday'], correctAnswer: 'Tuesday', order: 5 }
    ]
  },

  // Intermediate
  {
    id: 'int_1',
    title: 'Conditional Sentences',
    description: 'Test your knowledge of Zero, First, and Second conditionals.',
    difficulty: 'intermediate',
    questions: [
      { id: 'q1', questionText: 'If it rains, we ___ at home.', options: ['stay', 'will stay', 'would stay', 'stayed'], correctAnswer: 'will stay', order: 1 },
      { id: 'q2', questionText: 'If I ___ you, I would take that job.', options: ['am', 'was', 'were', 'been'], correctAnswer: 'were', order: 2 },
      { id: 'q3', questionText: 'If you heat ice, it ___.', options: ['melts', 'will melt', 'would melt', 'melted'], correctAnswer: 'melts', order: 3 },
      { id: 'q4', questionText: 'I would travel more if I ___ more money.', options: ['have', 'has', 'had', 'will have'], correctAnswer: 'had', order: 4 },
      { id: 'q5', questionText: 'If she ___ hard, she will pass the exam.', options: ['study', 'studies', 'studied', 'will study'], correctAnswer: 'studies', order: 5 }
    ]
  },
  {
    id: 'int_2',
    title: 'Passive Voice Essentials',
    description: 'Change sentences from active to passive voice.',
    difficulty: 'intermediate',
    questions: [
      { id: 'q1', questionText: 'The cake ___ by my mother.', options: ['was baked', 'baked', 'is baking', 'was bake'], correctAnswer: 'was baked', order: 1 },
      { id: 'q2', questionText: 'The windows ___ every week.', options: ['are cleaned', 'clean', 'is cleaned', 'are cleaning'], correctAnswer: 'are cleaned', order: 2 },
      { id: 'q3', questionText: 'The book ___ in 1990.', options: ['was written', 'wrote', 'is written', 'writes'], correctAnswer: 'was written', order: 3 },
      { id: 'q4', questionText: 'Spanish ___ in many countries.', options: ['is spoken', 'speaks', 'are spoken', 'speaking'], correctAnswer: 'is spoken', order: 4 },
      { id: 'q5', questionText: 'The house ___ next year.', options: ['will be built', 'will built', 'is built', 'built'], correctAnswer: 'will be built', order: 5 }
    ]
  },
  {
    id: 'int_3',
    title: 'Phrasal Verbs: Socializing',
    description: 'Common phrasal verbs used in social situations.',
    difficulty: 'intermediate',
    questions: [
      { id: 'q1', questionText: 'I need to ___ my friends this weekend.', options: ['catch up with', 'catch down on', 'catch in with', 'catch at'], correctAnswer: 'catch up with', order: 1 },
      { id: 'q2', questionText: 'She really ___ her father.', options: ['takes after', 'takes for', 'takes on', 'takes with'], correctAnswer: 'takes after', order: 2 },
      { id: 'q3', questionText: 'We should ___ tonight.', options: ['go out', 'go in', 'go up', 'go over'], correctAnswer: 'go out', order: 3 },
      { id: 'q4', questionText: 'Don\'t ___ on me now!', options: ['give up', 'give in', 'give out', 'give back'], correctAnswer: 'give up', order: 4 },
      { id: 'q5', questionText: 'Can you ___ for a second?', options: ['hang on', 'hang out', 'hang up', 'hang in'], correctAnswer: 'hang on', order: 5 }
    ]
  },
  {
    id: 'int_4',
    title: 'Reported Speech',
    description: 'Transforming direct speech into indirect speech.',
    difficulty: 'intermediate',
    questions: [
      { id: 'q1', questionText: 'He said, "I am happy." -> He said that he ___ happy.', options: ['is', 'was', 'been', 'were'], correctAnswer: 'was', order: 1 },
      { id: 'q2', questionText: 'She said, "I have finished." -> She said that she ___ finished.', options: ['has', 'had', 'have', 'was'], correctAnswer: 'had', order: 2 },
      { id: 'q3', questionText: '"Where do you live?" -> He asked me where I ___.', options: ['live', 'lived', 'was living', 'lives'], correctAnswer: 'lived', order: 3 },
      { id: 'q4', questionText: '"Don\'t talk!" -> The teacher told us ___ talk.', options: ['to not', 'not to', 'don\'t', 'never'], correctAnswer: 'not to', order: 4 },
      { id: 'q5', questionText: 'They said, "We will come." -> They said that they ___ come.', options: ['will', 'would', 'shall', 'can'], correctAnswer: 'would', order: 5 }
    ]
  },
  {
    id: 'int_5',
    title: 'Modals of Deduction',
    description: 'Using must, might, could, and can\'t to make guesses.',
    difficulty: 'intermediate',
    questions: [
      { id: 'q1', questionText: 'He has a luxury car. He ___ be rich.', options: ['must', 'can\'t', 'might', 'should'], correctAnswer: 'must', order: 1 },
      { id: 'q2', questionText: 'It\'s 3 AM. She ___ be sleeping.', options: ['must', 'might', 'can\'t', 'ought to'], correctAnswer: 'must', order: 2 },
      { id: 'q3', questionText: 'I\'m not sure, but it ___ rain later.', options: ['might', 'must', 'can\'t', 'will'], correctAnswer: 'might', order: 3 },
      { id: 'q4', questionText: 'He hasn\'t eaten all day. He ___ be hungry.', options: ['must', 'could', 'might', 'can'], correctAnswer: 'must', order: 4 },
      { id: 'q5', questionText: 'That ___ be John. He is in Paris right now.', options: ['can\'t', 'mustn\'t', 'couldn\'t', 'might not'], correctAnswer: 'can\'t', order: 5 }
    ]
  },

  // Advanced
  {
    id: 'adv_1',
    title: 'Inversion for Emphasis',
    description: 'Advanced sentence structures using negative inversions.',
    difficulty: 'advanced',
    questions: [
      { id: 'q1', questionText: 'Never ___ such a beautiful sunset.', options: ['I have seen', 'have I seen', 'I saw', 'did I saw'], correctAnswer: 'have I seen', order: 1 },
      { id: 'q2', questionText: 'Seldom ___ to the cinema these days.', options: ['we go', 'do we go', 'went we', 'are we going'], correctAnswer: 'do we go', order: 2 },
      { id: 'q3', questionText: 'Only after the meeting ___ the truth.', options: ['did I know', 'I knew', 'had I known', 'I had known'], correctAnswer: 'did I know', order: 3 },
      { id: 'q4', questionText: 'Hardly ___ when the phone rang.', options: ['had I arrived', 'I had arrived', 'did I arrive', 'I arrived'], correctAnswer: 'had I arrived', order: 4 },
      { id: 'q5', questionText: 'Not only ___ the house, but she also painted it.', options: ['did she clean', 'she cleaned', 'has she cleaned', 'she cleans'], correctAnswer: 'did she clean', order: 5 }
    ]
  },
  {
    id: 'adv_2',
    title: 'Cleft Sentences',
    description: 'Focusing information using "It is..." and "What..." structures.',
    difficulty: 'advanced',
    questions: [
      { id: 'q1', questionText: '___ I need is a long vacation.', options: ['That', 'Which', 'What', 'It'], correctAnswer: 'What', order: 1 },
      { id: 'q2', questionText: 'It was my brother ___ told me the news.', options: ['which', 'whom', 'who', 'what'], correctAnswer: 'who', order: 2 },
      { id: 'q3', questionText: 'What happened ___ that the car broke down.', options: ['is', 'was', 'being', 'been'], correctAnswer: 'was', order: 3 },
      { id: 'q4', questionText: '___ was the rain that caused the delay.', options: ['Which', 'That', 'It', 'What'], correctAnswer: 'It', order: 4 },
      { id: 'q5', questionText: 'All ___ wanted was a little peace and quiet.', options: ['that she', 'she', 'what she', 'it she'], correctAnswer: 'she', order: 5 }
    ]
  },
  {
    id: 'adv_3',
    title: 'Advanced Subjunctive',
    description: 'Using the subjunctive mood in formal English.',
    difficulty: 'advanced',
    questions: [
      { id: 'q1', questionText: 'It is essential that he ___ there on time.', options: ['be', 'is', 'was', 'were'], correctAnswer: 'be', order: 1 },
      { id: 'q2', questionText: 'I suggest that she ___ the offer.', options: ['accept', 'accepts', 'accepted', 'accepting'], correctAnswer: 'accept', order: 2 },
      { id: 'q3', questionText: 'The doctor recommended that he ___ smoking.', options: ['stop', 'stops', 'stopped', 'stopping'], correctAnswer: 'stop', order: 3 },
      { id: 'q4', questionText: 'Long ___ the King!', options: ['live', 'lives', 'lived', 'living'], correctAnswer: 'live', order: 4 },
      { id: 'q5', questionText: 'If I ___ you, I wouldn\'t do that.', options: ['was', 'were', 'am', 'be'], correctAnswer: 'were', order: 5 }
    ]
  },
  {
    id: 'adv_4',
    title: 'Complex Prepositions',
    description: 'Usage of multi-word prepositional phrases.',
    difficulty: 'advanced',
    questions: [
      { id: 'q1', questionText: 'We succeeded ___ all the difficulties.', options: ['in spite of', 'despite of', 'regardless', 'instead of'], correctAnswer: 'in spite of', order: 1 },
      { id: 'q2', questionText: '___ my warning, he went ahead.', options: ['Notwithstanding', 'Even so', 'Albeit', 'Provided'], correctAnswer: 'Notwithstanding', order: 2 },
      { id: 'q3', questionText: 'The decision was made ___ the latest findings.', options: ['in light of', 'on behalf of', 'with respect to', 'for the sake of'], correctAnswer: 'in light of', order: 3 },
      { id: 'q4', questionText: 'He resigned ___ health problems.', options: ['owing to', 'due to of', 'because', 'thanks'], correctAnswer: 'owing to', order: 4 },
      { id: 'q5', questionText: 'She acted ___ the committee.', options: ['on behalf of', 'instead of', 'in favor', 'in front of'], correctAnswer: 'on behalf of', order: 5 }
    ]
  },
  {
    id: 'adv_5',
    title: 'Idiomatic Nuances',
    description: 'Subtle differences in advanced English expressions.',
    difficulty: 'advanced',
    questions: [
      { id: 'q1', questionText: 'To "read between the lines" means to ___ meaning.', options: ['ignore', 'infer', 'predict', 'translate'], correctAnswer: 'infer', order: 1 },
      { id: 'q2', questionText: 'He is a "dark horse." This means he is ___.', options: ['fast', 'mysterious', 'angry', 'scary'], correctAnswer: 'mysterious', order: 2 },
      { id: 'q3', questionText: 'The project is "back to the drawing board." It is ___.', options: ['finished', 'failing', 'starting over', 'successful'], correctAnswer: 'starting over', order: 3 },
      { id: 'q4', questionText: 'She is "on the fence." She is ___.', options: ['decided', 'undecided', 'angry', 'happy'], correctAnswer: 'undecided', order: 4 },
      { id: 'q5', questionText: 'To "let the cat out of the bag" means to ___ a secret.', options: ['keep', 'reveal', 'steal', 'hide'], correctAnswer: 'reveal', order: 5 }
    ]
  }
];
