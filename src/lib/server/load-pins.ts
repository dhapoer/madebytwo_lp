import type { Pin } from './pinterest';
import { hasCredentials, fetchPins } from './pinterest';
import samplePins from './sample-pins.json';

export async function loadPins(): Promise<Pin[]> {
  if (hasCredentials()) return fetchPins(); // throws loudly on API failure — no silent empty grid
  return samplePins as Pin[];
}
