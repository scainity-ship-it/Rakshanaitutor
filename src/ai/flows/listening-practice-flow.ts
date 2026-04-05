'use server';
/**
 * @fileOverview A Genkit flow for generating English audio for listening practice.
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
    // Generate audio using the specialized Gemini TTS model.
    // We avoid ai.definePrompt here because TTS models are not conversational
    // and meta-instructions (like "Speak this:") cause text generation errors.
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      // Pass ONLY the raw text to be spoken as the prompt.
      prompt: input.text,
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: input.voice },
          },
        },
        // Safety settings are set to BLOCK_NONE to prevent the model from 
        // generating a text refusal (e.g., "I can't say that") which triggers 
        // an INVALID_ARGUMENT error in TTS-only mode.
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
      throw new Error('Audio generation failed. Please try again with a different sentence.');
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
