import type { Lang } from './content';

// Global reactive language state. Default English.
export const langState = $state<{ current: Lang }>({ current: 'en' });

export function toggleLang() {
  langState.current = langState.current === 'id' ? 'en' : 'id';
}
