'use server';
/**
 * @fileOverview An AI agent that detects the type of waste from an image and allocates EcoTokens accordingly.
 *
 * - wasteDetectionAndTokenAllocation - A function that handles the waste detection and token allocation process.
 * - WasteDetectionAndTokenAllocationInput - The input type for the wasteDetectionAndTokenAllocation function.
 * - WasteDetectionAndTokenAllocationOutput - The return type for the wasteDetectionAndTokenAllocation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WasteDetectionAndTokenAllocationInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the waste being disposed of, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type WasteDetectionAndTokenAllocationInput = z.infer<typeof WasteDetectionAndTokenAllocationInputSchema>;

const WasteDetectionAndTokenAllocationOutputSchema = z.object({
  wasteType: z.string().describe('The type of waste detected in the image.'),
  ecoTokensAllocated: z.number().describe('The number of EcoTokens allocated for this disposal.'),
});
export type WasteDetectionAndTokenAllocationOutput = z.infer<typeof WasteDetectionAndTokenAllocationOutputSchema>;

export async function wasteDetectionAndTokenAllocation(
  input: WasteDetectionAndTokenAllocationInput
): Promise<WasteDetectionAndTokenAllocationOutput> {
  return wasteDetectionAndTokenAllocationFlow(input);
}

const wasteDetectionPrompt = ai.definePrompt({
  name: 'wasteDetectionPrompt',
  input: {schema: WasteDetectionAndTokenAllocationInputSchema},
  output: {schema: WasteDetectionAndTokenAllocationOutputSchema},
  prompt: `You are an AI assistant designed to detect the type of waste in an image and allocate EcoTokens accordingly.\n\nAnalyze the following image of waste and determine the type of waste it is.  Based on the type of waste, allocate the appropriate number of EcoTokens.\n\nWaste Photo: {{media url=photoDataUri}}\n\nEnsure that the output is valid and can be parsed as JSON.`, // Ensure valid JSON output
});

const wasteDetectionAndTokenAllocationFlow = ai.defineFlow(
  {
    name: 'wasteDetectionAndTokenAllocationFlow',
    inputSchema: WasteDetectionAndTokenAllocationInputSchema,
    outputSchema: WasteDetectionAndTokenAllocationOutputSchema,
  },
  async input => {
    const {output} = await wasteDetectionPrompt(input);
    return output!;
  }
);
