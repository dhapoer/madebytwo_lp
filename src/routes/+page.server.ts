import type { PageServerLoad } from './$types';
import { loadPins } from '$lib/server/load-pins';

export const prerender = true;

export const load: PageServerLoad = async () => {
  const pins = await loadPins();
  return { pins };
};
