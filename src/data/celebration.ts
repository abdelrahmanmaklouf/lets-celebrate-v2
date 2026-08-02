export interface CelebrationData {
  personName: string;
  eventType: string;
  eventDate: string;
  message: string;
  music: string;
  photos: string[];
  videos?: string[];
}

let cachedData: CelebrationData | null = null;

/**
 * Loads the celebration data from the local static JSON file.
 * No backend involved — this is fetched once and cached in memory.
 */
export async function loadCelebrationData(): Promise<CelebrationData> {
  if (cachedData) return cachedData;

  const response = await fetch("/celebration.json", { cache: "force-cache" });
  if (!response.ok) {
    throw new Error(`Failed to load celebration.json: ${response.status}`);
  }
  const json = (await response.json()) as CelebrationData;
  cachedData = json;
  return json;
}
