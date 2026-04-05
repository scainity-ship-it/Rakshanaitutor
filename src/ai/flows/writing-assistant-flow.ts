'use server';
/**
 * @fileOverview A Genkit flow for providing writing assistance, structure, and style improvements.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WritingAssistantInputSchema = z.object({
  topic: z.string().describe('The topic or draft text the student is working on.'),
  format: z.enum(['essay', 'email', 'formal_letter', 'creative']).describe('The desired writing format.'),
});
export type WritingAssistantInput = z.infer<typeof WritingAssistantInputSchema>;

const WritingAssistantOutputSchema = z.object({
  suggestedDraft: z.string().describe('An improved or starting draft based on the topic and format.'),
  structureTips: z.array(z.string()).describe('Specific tips on how to structure this type of writing.'),
  vocabularySuggestions: z.array(z.string()).describe('Higher-level vocabulary words relevant to the topic.'),
});
export type WritingAssistantOutput = z.infer<typeof WritingAssistantOutputSchema>;

export async function writingAssistant(input: WritingAssistantInput): Promise<WritingAssistantOutput> {
  return writingAssistantFlow(input);
}

const writingAssistantPrompt = ai.definePrompt({
  name: 'writingAssistantPrompt',
  input: {schema: WritingAssistantInputSchema},
  output: {schema: WritingAssistantOutputSchema},
  prompt: `You are an expert English writing coach. Help the student with their writing task.
Format: {{{format}}}
Topic/Draft: """{{{topic}}}"""

Provide a high-quality suggested draft, structural advice, and advanced vocabulary suggestions to help them improve.`,
});

const writingAssistantFlow = ai.defineFlow(
  {
    name: 'writingAssistantFlow',
    inputSchema: WritingAssistantInputSchema,
    outputSchema: WritingAssistantOutputSchema,
  },
  async input => {
    const {output} = await writingAssistantPrompt(input);
    return output!;
  }
);
