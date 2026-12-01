import type { Handle } from '@sveltejs/kit';

// Prerendered pages get the right <html lang> baked in (see %lang% in app.html).
export const handle: Handle = ({ event, resolve }) =>
  resolve(event, {
    transformPageChunk: ({ html }) => html.replace('%lang%', event.params.lang === 'id' ? 'id' : 'en')
  });
