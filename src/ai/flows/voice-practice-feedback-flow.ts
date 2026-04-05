'use server';
/**
 * @fileOverview A Genkit flow for providing AI-powered feedback on student pronunciation and fluency.
 *
 * - voicePracticeFeedback - A function that handles the voice practice feedback process.
 * - VoicePracticeFeedbackInput - The input type for the voicePracticeFeedback function.
 * - VoicePracticeFeedbackOutput - The return type for the voicePracticeFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VoicePracticeFeedbackInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "The student's recorded speech as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  referenceText: z.string().describe('The reference sentence the student was asked to speak.'),
});
export type VoicePracticeFeedbackInput = z.infer<
  typeof VoicePracticeFeedbackInputSchema
>;

const VoicePracticeFeedbackOutputSchema = z.object({
  pronunciationFeedback: z
    .string()
    .describe(
      "Detailed feedback on the student's pronunciation, highlighting strengths and areas for improvement."
    ),
  fluencyFeedback: z
    .string()
    .describe(
      "Detailed feedback on the student's fluency, including pacing, rhythm, and naturalness of speech."
    ),
  overallScore: z
    .number()
    .int()
    .min(0)
    .max(100)
    .describe('An overall score from 0 to 100 for pronunciation and fluency.'),
  transcribedText: z
    .string()
    .describe("The AI's transcription of what the student spoke."),
  suggestions: z
    .string()
    .optional()
    .describe(
      'Suggestions for improving the spoken text if it deviated significantly from the reference text.'
    ),
});
export type VoicePracticeFeedbackOutput = z.infer<
  typeof VoicePracticeFeedbackOutputSchema
>;

export async function voicePracticeFeedback(
  input: VoicePracticeFeedbackInput
): Promise<VoicePracticeFeedbackOutput> {
  return voicePracticeFeedbackFlow(input);
}

const voicePracticeFeedbackPrompt = ai.definePrompt({
  name: 'voicePracticeFeedbackPrompt',
  input: {schema: VoicePracticeFeedbackInputSchema},
  output: {schema: VoicePracticeFeedbackOutputSchema},
  prompt: `You are an expert English tutor specializing in pronunciation and fluency. Your task is to analyze a student's spoken English sentence against a given reference sentence and provide constructive feedback.

Here is the reference sentence the student was supposed to say:
Reference: "{{{referenceText}}}"

Here is the student's recorded audio:
{{media url=audioDataUri}}

First, transcribe the student's audio. Then, compare the transcription to the reference sentence.
Provide detailed feedback on pronunciation and fluency, a score, and any suggested corrections if the spoken text deviates from the reference.

Your response must be a JSON object matching the following schema:
{{jsonSchema output}}`,
});

const voicePracticeFeedbackFlow = ai.defineFlow(
  {
    name: 'voicePracticeFeedbackFlow',
    inputSchema: VoicePracticeFeedbackInputSchema,
    outputSchema: VoicePracticeFeedbackOutputSchema,
  },
  async input => {
    const {output} = await voicePracticeFeedbackPrompt(input);
    return output!;
  }
);
