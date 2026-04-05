'use server';
/**
 * @fileOverview A Genkit flow for generating English audio for listening practice.
 * Includes a flow for generating random English passages for dictation.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const ListeningInputSchema = z.object({
  text: z.string().min(1).describe('The text to convert to speech.'),
  voice: z.enum(['Algenib', 'Achernar', 'Orion']).default('Algenib'),
});
export type ListeningInput = z.infer<typeof ListeningInputSchema>;

const ListeningOutputSchema = z.object({
  audioDataUri: z.string().describe('The generated audio as a WAV data URI.'),
});
export type ListeningOutput = z.infer<typeof ListeningOutputSchema>;

const RandomPassageInputSchema = z.object({
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']).default('intermediate'),
});
export type RandomPassageInput = z.infer<typeof RandomPassageInputSchema>;

const RandomPassageOutputSchema = z.object({
  text: z.string().describe('A random English passage for listening practice.'),
  topic: z.string().describe('The topic of the passage.'),
});
export type RandomPassageOutput = z.infer<typeof RandomPassageOutputSchema>;

export async function generateListeningAudio(input: ListeningInput): Promise<ListeningOutput> {
  return listeningFlow(input);
}

export async function generateRandomPassage(input: RandomPassageInput): Promise<RandomPassageOutput> {
  return randomPassageFlow(input);
}

/**
 * Converts raw PCM audio data to WAV format.
 */
async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs: any[] = [];
    writer.on('error', (err) => {
      reject(err);
    });
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

const randomPassagePrompt = ai.definePrompt({
  name: 'randomPassagePrompt',
  input: {schema: RandomPassageInputSchema},
  output: {schema: RandomPassageOutputSchema},
  prompt: `Generate a random, interesting English passage for a listening dictation exercise.
Difficulty: {{{difficulty}}}
The passage should be approximately 100-150 words long (about 1 minute of speech).
Topics could include science, history, technology, daily life, or travel.
Ensure the language matches the requested difficulty level.`,
});

const randomPassageFlow = ai.defineFlow(
  {
    name: 'randomPassageFlow',
    inputSchema: RandomPassageInputSchema,
    outputSchema: RandomPassageOutputSchema,
  },
  async input => {
    const {output} = await randomPassagePrompt(input);
    return output!;
  }
);

const listeningFlow = ai.defineFlow(
  {
    name: 'listeningFlow',
    inputSchema: ListeningInputSchema,
    outputSchema: ListeningOutputSchema,
  },
  async input => {
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      prompt: input.text,
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: input.voice },
          },
        },
        safetySettings: [
          { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
          { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
          { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
          { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
          { category: 'HARM_CATEGORY_CIVIC_INTEGRITY', threshold: 'BLOCK_NONE' },
        ],
      },
    });

    if (!media || !media.url) {
      throw new Error('Audio generation failed.');
    }

    const base64Data = media.url.includes(',') ? media.url.split(',')[1] : media.url;
    const audioBuffer = Buffer.from(base64Data, 'base64');
    const wavBase64 = await toWav(audioBuffer);

    return {
      audioDataUri: 'data:audio/wav;base64,' + wavBase64,
    };
  }
);
