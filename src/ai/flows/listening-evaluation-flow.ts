'use server';
/**
 * @fileOverview A Genkit flow for evaluating a student's listening transcription.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ListeningEvaluationInputSchema = z.object({
  originalText: z.string().describe('The original text the student listened to.'),
  studentTranscription: z.string().describe('The student\'s attempt at transcribing the audio.'),
});
export type ListeningEvaluationInput = z.infer<typeof ListeningEvaluationInputSchema>;

const ListeningEvaluationOutputSchema = z.object({
  score: z.number().int().min(0).max(100).describe('Accuracy score from 0 to 100.'),
  accuracyPercentage: z.number().describe('Calculated percentage of correct words.'),
  feedback: z.string().describe('Detailed feedback on spelling, punctuation, and missing words.'),
  recommendations: z.array(z.string()).describe('List of tips for improvement.'),
});
export type ListeningEvaluationOutput = z.infer<typeof ListeningEvaluationOutputSchema>;

export async function evaluateListening(input: ListeningEvaluationInput): Promise<ListeningEvaluationOutput> {
  return listeningEvaluationFlow(input);
}

const evaluationPrompt = ai.definePrompt({
  name: 'listeningEvaluationPrompt',
  input: {schema: ListeningEvaluationInputSchema},
  output: {schema: ListeningEvaluationOutputSchema},
  prompt: `You are an AI English Tutor. Evaluate the student's transcription against the original text.
Original Text: """{{{originalText}}}"""
Student Transcription: """{{{studentTranscription}}}"""

Compare them word-for-word. Check for:
1. Missing words
2. Spelling errors
3. Punctuation errors
4. Added words

Provide a score out of 100, a calculated accuracy percentage, and constructive feedback.`,
});

const listeningEvaluationFlow = ai.defineFlow(
  {
    name: 'listeningEvaluationFlow',
    inputSchema: ListeningEvaluationInputSchema,
    outputSchema: ListeningEvaluationOutputSchema,
  },
  async input => {
    const {output} = await evaluationPrompt(input);
    return output!;
  }
);
