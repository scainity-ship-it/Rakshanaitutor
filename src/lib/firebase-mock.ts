
/**
 * Mocking Firebase logic for the UI demonstration.
 * In a real app, this would use 'firebase/auth' and 'firebase/firestore'.
 */

export interface User {
  uid: string;
  email: string;
  displayName: string;
}

export interface VocabularyWord {
  id: string;
  word: string;
  definition: string;
  example: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

export const MOCK_USER: User = {
  uid: '12345',
  email: 'student@stjosephs.edu',
  displayName: 'Rakshan B.',
};

export const MOCK_VOCABULARY: VocabularyWord[] = [
  {
    id: '1',
    word: 'Eloquent',
    definition: 'Fluent or persuasive in speaking or writing.',
    example: 'She made an eloquent speech about human rights.',
    difficulty: 'Intermediate',
  },
  {
    id: '2',
    word: 'Tenacious',
    definition: 'Tending to keep a firm hold of something; clinging or adhering closely.',
    example: 'A tenacious grip on the truth is essential for any journalist.',
    difficulty: 'Advanced',
  },
  {
    id: '3',
    word: 'Amicable',
    definition: 'Having a spirit of friendliness; without serious disagreement or rancor.',
    example: 'They reached an amicable settlement after long negotiations.',
    difficulty: 'Intermediate',
  },
];

export const MOCK_QUIZZES = [
  {
    id: 'q1',
    title: 'Basic Verb Tenses',
    description: 'Test your knowledge of Present, Past, and Future tenses.',
    questionsCount: 10,
    category: 'Grammar',
  },
  {
    id: 'q2',
    title: 'Academic Vocabulary',
    description: 'Essential words for school and university assignments.',
    questionsCount: 15,
    category: 'Vocabulary',
  },
];
