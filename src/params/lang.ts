import type { ParamMatcher } from '@sveltejs/kit';

// Only `id` is a language prefix; English lives at the root.
export const match: ParamMatcher = (param) => param === 'id';
