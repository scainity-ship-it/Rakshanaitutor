'use server';
/**
 * @fileOverview A Genkit flow for explaining English idioms and phrases.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdiomsInputSchema = z.object({
  topic: z.string().optional().describe('An optional topic to get relevant idioms for.'),
});
export type IdiomsInput = z.infer<typeof IdiomsInputSchema>;

const IdiomsOutputSchema = z.object({
  idioms: z.array(z.object({
    phrase: z.string(),
    meaning: z.string(),
    example: z.string(),
    origin: z.string().optional(),
  })).describe('A list of common English idioms with explanations.'),
});
export type IdiomsOutput = z.infer<typeof IdiomsOutputSchema>;

export async function getIdioms(input: IdiomsInput): Promise<IdiomsOutput> {
  return idiomsFlow(input);
}

const idiomsPrompt = ai.definePrompt({
  name: 'idiomsPrompt',
  input: {schema: IdiomsInputSchema},
  output: {schema: IdiomsOutputSchema},
  prompt: `Provide 3-5 common English idioms. 
{{#if topic}}Topic: {{{topic}}}{{/if}}

For each idiom, include the phrase, its literal meaning, its idiomatic meaning, and a natural usage example.`,
});

const idiomsFlow = ai.defineFlow(
  {
    name: 'idiomsFlow',
    inputSchema: IdiomsInputSchema,
    outputSchema: IdiomsOutputSchema,
  },
  async input => {
    const {output} = await idiomsPrompt(input);
    return output!;
  }
);
