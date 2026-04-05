'use server';
/**
 * @fileOverview A Genkit flow for generating English audio for listening practice.
 */

import {ai, googleAIPlugin} from '@/ai/genkit';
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

export async function generateListeningAudio(input: ListeningInput): Promise<ListeningOutput> {
  return listeningFlow(input);
}

/**
 * Converts raw PCM audio data to WAV format.
 * Gemini TTS returns 24kHz, 16-bit (2 bytes), mono (1 channel) PCM.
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

const listeningFlow = ai.defineFlow(
  {
    name: 'listeningFlow',
    inputSchema: ListeningInputSchema,
    outputSchema: ListeningOutputSchema,
  },
  async input => {
    // Generate audio using the Gemini TTS model.
    // We use the most direct configuration to minimize Internal Server Errors (500)
    // which can be triggered by complex system instructions or strict safety settings in the preview model.
    const { media } = await ai.generate({
      model: googleAIPlugin.model('gemini-2.5-flash-preview-tts'),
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
      throw new Error('Audio generation failed. The service might be temporarily busy. Please try again with a shorter sentence.');
    }

    // Extract base64 data from the data URI (format: data:audio/pcm;base64,...)
    const base64Data = media.url.includes(',') ? media.url.split(',')[1] : media.url;
    const audioBuffer = Buffer.from(base64Data, 'base64');

    // Convert raw PCM to WAV format for browser compatibility
    const wavBase64 = await toWav(audioBuffer);

    return {
      audioDataUri: 'data:audio/wav;base64,' + wavBase64,
    };
  }
);
