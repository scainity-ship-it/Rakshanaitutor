'use server';
/**
 * @fileOverview A Genkit flow for helping students build correct sentences from a set of words.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SentenceBuilderInputSchema = z.object({
  words: z.string().describe('A comma-separated list of words to use in a sentence.'),
});
export type SentenceBuilderInput = z.infer<typeof SentenceBuilderInputSchema>;

const SentenceBuilderOutputSchema = z.object({
  suggestedSentence: z.string().describe('A grammatically correct sentence using the provided words.'),
  explanation: z.string().describe('An explanation of why this sentence structure was used.'),
  alternative: z.string().optional().describe('An alternative way to structure the sentence.'),
});
export type SentenceBuilderOutput = z.infer<typeof SentenceBuilderOutputSchema>;

export async function buildSentence(input: SentenceBuilderInput): Promise<SentenceBuilderOutput> {
  return sentenceBuilderFlow(input);
}

const sentenceBuilderPrompt = ai.definePrompt({
  name: 'sentenceBuilderPrompt',
  input: {schema: SentenceBuilderInputSchema},
  output: {schema: SentenceBuilderOutputSchema},
  prompt: `You are an AI English tutor. The student has provided a list of words: "{{{words}}}".
Your task is to construct a clear, grammatically correct sentence using those words (and adding necessary prepositions, articles, etc.).
Provide the suggested sentence, a brief explanation of the grammar used, and an alternative version if possible.`,
});

const sentenceBuilderFlow = ai.defineFlow(
  {
    name: 'sentenceBuilderFlow',
    inputSchema: SentenceBuilderInputSchema,
    outputSchema: SentenceBuilderOutputSchema,
  },
  async input => {
    const {output} = await sentenceBuilderPrompt(input);
    return output!;
  }
);
