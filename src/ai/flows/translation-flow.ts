
'use server';
/**
 * @fileOverview A Genkit flow for translating text between English and other languages.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslationInputSchema = z.object({
  text: z.string().describe('The text to translate.'),
  targetLanguage: z.string().describe('The language to translate the text into.'),
});
export type TranslationInput = z.infer<typeof TranslationInputSchema>;

const TranslationOutputSchema = z.object({
  translatedText: z.string().describe('The translated text.'),
  explanation: z.string().optional().describe('Brief explanation of cultural context or idioms used.'),
});
export type TranslationOutput = z.infer<typeof TranslationOutputSchema>;

export async function translateText(input: TranslationInput): Promise<TranslationOutput> {
  return translationFlow(input);
}

const translationPrompt = ai.definePrompt({
  name: 'translationPrompt',
  input: {schema: TranslationInputSchema},
  output: {schema: TranslationOutputSchema},
  prompt: `You are an expert translator. Translate the following text into {{{targetLanguage}}}. 
If there are nuances or idiomatic expressions, provide a brief explanation.

Text: "{{{text}}}"`,
});

const translationFlow = ai.defineFlow(
  {
    name: 'translationFlow',
    inputSchema: TranslationInputSchema,
    outputSchema: TranslationOutputSchema,
  },
  async input => {
    const {output} = await translationPrompt(input);
    return output!;
  }
);
