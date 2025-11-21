'use server';

import { wasteDetectionAndTokenAllocation } from '@/ai/flows/waste-detection-and-token-allocation';

export async function detectWaste(photoDataUri: string) {
  try {
    const result = await wasteDetectionAndTokenAllocation({ photoDataUri });
    return { data: result };
  } catch (e: any) {
    console.error(e);
    return { error: e.message || 'Failed to detect waste type.' };
  }
}
