
export interface VocabularyWord {
  id: string;
  word: string;
  definition: string;
  exampleSentence: string;
  difficultyLevel: 'beginner' | 'intermediate' | 'advanced';
}

export const COMMON_VOCABULARY: VocabularyWord[] = [
  // Beginner
  { id: 'b1', word: 'Achieve', definition: 'To successfully finish something or reach a goal.', exampleSentence: 'She worked hard to achieve her dreams.', difficultyLevel: 'beginner' },
  { id: 'b2', word: 'Believe', definition: 'To think that something is true or right.', exampleSentence: 'I believe you can do it!', difficultyLevel: 'beginner' },
  { id: 'b3', word: 'Common', definition: 'Happening often or existing in large numbers.', exampleSentence: 'It is a common mistake to forget your keys.', difficultyLevel: 'beginner' },
  { id: 'b4', word: 'Develop', definition: 'To grow or change into something more advanced.', exampleSentence: 'The city began to develop rapidly.', difficultyLevel: 'beginner' },
  { id: 'b5', word: 'Explain', definition: 'To make something clear or easy to understand.', exampleSentence: 'Can you explain how this machine works?', difficultyLevel: 'beginner' },
  { id: 'b6', word: 'Future', definition: 'The time that will come after the present.', exampleSentence: 'We must plan for the future.', difficultyLevel: 'beginner' },
  { id: 'b7', word: 'Happen', definition: 'To take place or occur.', exampleSentence: 'What will happen if we are late?', difficultyLevel: 'beginner' },
  { id: 'b8', word: 'Improve', definition: 'To make something better than it was before.', exampleSentence: 'I want to improve my English skills.', difficultyLevel: 'beginner' },
  { id: 'b9', word: 'Journey', definition: 'The act of traveling from one place to another.', exampleSentence: 'It was a long journey across the mountains.', difficultyLevel: 'beginner' },
  { id: 'b10', word: 'Knowledge', definition: 'Information and understanding that you have in your mind.', exampleSentence: 'He has a great knowledge of history.', difficultyLevel: 'beginner' },

  // Intermediate
  { id: 'i1', word: 'Advocate', definition: 'To publicly support or suggest a particular way of doing something.', exampleSentence: 'The organization advocates for human rights.', difficultyLevel: 'intermediate' },
  { id: 'i2', word: 'Benevolent', definition: 'Kind and helpful.', exampleSentence: 'The billionaire was known for his benevolent acts.', difficultyLevel: 'intermediate' },
  { id: 'i3', word: 'Consequence', definition: 'A result or effect of an action or condition.', exampleSentence: 'Success is often a consequence of hard work.', difficultyLevel: 'intermediate' },
  { id: 'i4', word: 'Diligence', definition: 'Careful and persistent work or effort.', exampleSentence: 'Few party-goers possessed her diligence.', difficultyLevel: 'intermediate' },
  { id: 'i5', word: 'Eloquent', definition: 'Fluent or persuasive in speaking or writing.', exampleSentence: 'He made an eloquent speech at the wedding.', difficultyLevel: 'intermediate' },
  { id: 'i6', word: 'Frugal', definition: 'Simple and costing little money.', exampleSentence: 'They lived a frugal life in a small cottage.', difficultyLevel: 'intermediate' },
  { id: 'i7', word: 'Gratitude', definition: 'The feeling of being grateful and wanting to express thanks.', exampleSentence: 'She sent a gift to show her gratitude.', difficultyLevel: 'intermediate' },
  { id: 'i8', word: 'Hypothesis', definition: 'An idea or explanation that you then test through study and experimentation.', exampleSentence: 'The scientists are testing their hypothesis.', difficultyLevel: 'intermediate' },
  { id: 'i9', word: 'Inevitable', definition: 'Certain to happen; unavoidable.', exampleSentence: 'Death is an inevitable part of life.', difficultyLevel: 'intermediate' },
  { id: 'i10', word: 'Juxtapose', definition: 'To put things that are not similar next to each other.', exampleSentence: 'The exhibition juxtaposes modern art with classical sculpture.', difficultyLevel: 'intermediate' },

  // Advanced
  { id: 'a1', word: 'Anachronism', definition: 'Something that is out of place in terms of time.', exampleSentence: 'The digital watch in the period drama was an anachronism.', difficultyLevel: 'advanced' },
  { id: 'a2', word: 'Belligerent', definition: 'Hostile and aggressive.', exampleSentence: 'The coach was fired for his belligerent behavior.', difficultyLevel: 'advanced' },
  { id: 'a3', word: 'Capricious', definition: 'Given to sudden and unaccountable changes of mood or behavior.', exampleSentence: 'The court ruled that the decision was arbitrary and capricious.', difficultyLevel: 'advanced' },
  { id: 'a4', word: 'Dichotomy', definition: 'A division or contrast between two things that are or are represented as being opposed or entirely different.', exampleSentence: 'There is a rigid dichotomy between science and religion.', difficultyLevel: 'advanced' },
  { id: 'a5', word: 'Ephemeral', definition: 'Lasting for a very short time.', exampleSentence: 'The glory of the sunset is ephemeral.', difficultyLevel: 'advanced' },
  { id: 'a6', word: 'Fastidious', definition: 'Very attentive to and concerned about accuracy and detail.', exampleSentence: 'He is fastidious about his appearance.', difficultyLevel: 'advanced' },
  { id: 'a7', word: 'Garrulous', definition: 'Excessively talkative, especially on trivial matters.', exampleSentence: 'The garrulous neighbor kept me at the door for an hour.', difficultyLevel: 'advanced' },
  { id: 'a8', word: 'Hedonism', definition: 'The pursuit of pleasure; sensual self-indulgence.', exampleSentence: 'Their lifestyle was one of pure hedonism.', difficultyLevel: 'advanced' },
  { id: 'a9', word: 'Impecunious', definition: 'Having little or no money.', exampleSentence: 'He grew up in an impecunious family.', difficultyLevel: 'advanced' },
  { id: 'a10', word: 'Loquacious', definition: 'Tending to talk a great deal; talkative.', exampleSentence: 'The loquacious student was always participating in class.', difficultyLevel: 'advanced' },
];
