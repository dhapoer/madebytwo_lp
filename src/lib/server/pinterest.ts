// Dynamic (not static) private env: missing keys are `undefined` instead of a
// build-time missing-export error, so a clean build with no .env still works
// (falls back to sample pins).
import { env } from '$env/dynamic/private';

// width/height are optional: they let the browser reserve space before the image loads.
export type Pin = { id: string; imageUrl: string; link: string; alt: string; width?: number; height?: number };

const API_BASE = 'https://api.pinterest.com/v5';

export function hasCredentials(): boolean {
  return Boolean(
    env.PINTEREST_APP_ID &&
      env.PINTEREST_APP_SECRET &&
      env.PINTEREST_ACCESS_TOKEN &&
      env.PINTEREST_BOARD_ID
  );
}

type PinImage = { url?: string; width?: number; height?: number };

// Pick the largest image by pixel width from a v5 pin's media.images map.
function largestImage(images: Record<string, PinImage> | undefined): PinImage | undefined {
  if (!images) return undefined;
  let best: { key: number; img: PinImage } | undefined;
  for (const [key, val] of Object.entries(images)) {
    const width = parseInt(key, 10); // keys look like "600x", "1200x"
    if (!val?.url || Number.isNaN(width)) continue;
    if (!best || width > best.key) best = { key: width, img: val };
  }
  return best?.img;
}

export function normalizePins(rawItems: unknown[], fallbackAlt: string): Pin[] {
  const pins: Pin[] = [];
  for (const item of rawItems) {
    const p = item as {
      id?: string;
      title?: string;
      description?: string;
      link?: string;
      media?: { images?: Record<string, PinImage> };
    };
    const img = largestImage(p.media?.images);
    if (!p.id || !img?.url) continue; // skip unusable pins
    pins.push({
      id: p.id,
      imageUrl: img.url,
      width: img.width,
      height: img.height,
      link: p.link ?? `https://pinterest.com/pin/${p.id}`,
      alt: p.title?.trim() || p.description?.trim() || fallbackAlt
    });
  }
  return pins;
}

export async function fetchPins(): Promise<Pin[]> {
  const res = await fetch(`${API_BASE}/boards/${env.PINTEREST_BOARD_ID}/pins`, {
    headers: { Authorization: `Bearer ${env.PINTEREST_ACCESS_TOKEN}` }
  });
  if (!res.ok) {
    throw new Error(`Pinterest ${res.status}: ${await res.text()}`);
  }
  const { items } = (await res.json()) as { items: unknown[] };
  return normalizePins(items ?? [], 'madebytwo');
}
