'use server';
/**
 * @fileOverview A Genkit flow for generating English audio for listening practice.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const ListeningInputSchema = z.object({
  text: z.string().describe('The text to convert to speech.'),
  voice: z.enum(['Algenib', 'Achernar', 'Orion']).default('Algenib'),
});
export type ListeningInput = z.infer<typeof ListeningInputSchema>;

const ListeningOutputSchema = z.object({
  audioDataUri: z.string().describe('The generated audio as a WAV data URI.'),
});
export type ListeningOutput = z.infer<typeof ListeningOutputSchema>;

export async function generateListeningAudio(input: ListeningInput): Promise<ListeningOutput> {
  return listeningFlow(input);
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
    writer.on('error', reject);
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

const listeningFlow = ai.defineFlow(
  {
    name: 'listeningFlow',
    inputSchema: ListeningInputSchema,
    outputSchema: ListeningOutputSchema,
  },
  async input => {
    // Generate audio using the Gemini TTS model
    // We add a strict system instruction to ensure the model only processes the text-to-speech task
    // and doesn't attempt to generate a text response, which triggers API errors.
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      system: 'You are a specialized text-to-speech engine. Your only task is to convert the provided text into audio. Do not generate any text, explanations, or transcriptions in your response. Only provide the audio output.',
      prompt: input.text,
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: input.voice },
          },
        },
      },
    });

    if (!media || !media.url) {
      throw new Error('No audio media returned from the model.');
    }

    // Extract base64 data from the data URI (data:audio/pcm;base64,...)
    // The model returns raw PCM data, which we need to convert to WAV
    const base64Data = media.url.split(',')[1] || media.url;
    const audioBuffer = Buffer.from(base64Data, 'base64');

    // Convert raw PCM to WAV format for browser compatibility
    const wavBase64 = await toWav(audioBuffer);

    return {
      audioDataUri: 'data:audio/wav;base64,' + wavBase64,
    };
  }
);
