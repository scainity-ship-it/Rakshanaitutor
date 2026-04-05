'use server';
/**
 * @fileOverview A Genkit flow for analyzing text and generating comprehension questions.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReadingInputSchema = z.object({
  passage: z.string().describe('The text passage to analyze.'),
});
export type ReadingInput = z.infer<typeof ReadingInputSchema>;

const ReadingOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the passage.'),
  questions: z.array(z.object({
    question: z.string(),
    hint: z.string(),
  })).describe('Comprehension questions based on the text.'),
  keyTerms: z.array(z.object({
    term: z.string(),
    meaning: z.string(),
  })).describe('Key vocabulary terms found in the passage.'),
});
export type ReadingOutput = z.infer<typeof ReadingOutputSchema>;

export async function analyzeReading(input: ReadingInput): Promise<ReadingOutput> {
  return readingFlow(input);
}

const readingPrompt = ai.definePrompt({
  name: 'readingPrompt',
  input: {schema: ReadingInputSchema},
  output: {schema: ReadingOutputSchema},
  prompt: `Analyze the following English passage for a student.
Passage: """{{{passage}}}"""

Provide a summary, three comprehension questions with hints, and define at least three key terms from the text.`,
});

const readingFlow = ai.defineFlow(
  {
    name: 'readingFlow',
    inputSchema: ReadingInputSchema,
    outputSchema: ReadingOutputSchema,
  },
  async input => {
    const {output} = await readingPrompt(input);
    return output!;
  }
);
