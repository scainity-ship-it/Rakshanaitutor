'use server';
/**
 * @fileOverview A Genkit flow for providing grammar corrections and suggestions for English text.
 *
 * - grammarCorrection - A function that handles the grammar correction process.
 * - GrammarCorrectionInput - The input type for the grammarCorrection function.
 * - GrammarCorrectionOutput - The return type for the grammarCorrection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GrammarCorrectionInputSchema = z.object({
  text: z.string().describe('The English text to be corrected.'),
});
export type GrammarCorrectionInput = z.infer<typeof GrammarCorrectionInputSchema>;

const GrammarCorrectionOutputSchema = z.object({
  correctedText: z.string().describe('The grammatically corrected version of the input text.'),
  suggestions: z
    .array(z.string())
    .describe('A list of suggestions for improving the original text, explaining the corrections made.'),
});
export type GrammarCorrectionOutput = z.infer<typeof GrammarCorrectionOutputSchema>;

export async function grammarCorrection(input: GrammarCorrectionInput): Promise<GrammarCorrectionOutput> {
  return grammarCorrectionFlow(input);
}

const grammarCorrectionPrompt = ai.definePrompt({
  name: 'grammarCorrectionPrompt',
  input: {schema: GrammarCorrectionInputSchema},
  output: {schema: GrammarCorrectionOutputSchema},
  prompt: `You are an AI English assistant specialized in grammar correction.
Your task is to correct any grammatical errors in the provided English text and offer clear, concise suggestions for improvement. The output should be a JSON object conforming to the GrammarCorrectionOutputSchema.

Input text:
"""{{{text}}}"""`,
});

const grammarCorrectionFlow = ai.defineFlow(
  {
    name: 'grammarCorrectionFlow',
    inputSchema: GrammarCorrectionInputSchema,
    outputSchema: GrammarCorrectionOutputSchema,
  },
  async input => {
    const {output} = await grammarCorrectionPrompt(input);
    return output!;
  }
);
