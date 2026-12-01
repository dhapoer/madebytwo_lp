// Shared, non-translatable data (same in every language).
export const shared = {
  name: 'Made by two',
  whatsapp: '15551234567', // TODO real number — E.164 digits only, no +
  instagram: 'https://www.instagram.com/madebytwo.id/',
  siteUrl: 'https://madebytwo.id', // production origin, no trailing slash
  ogImage: '/og.jpg', // 1200×630, cropped from shoot-1
  ogImageAlt: 'Couple laughing on a grass field with daisy balloons',
  // Profiles that identify the studio (schema.org sameAs)
  sameAs: [
    'https://www.instagram.com/madebytwo.id/',
    'https://pinterest.com/madebytwo',
    'https://www.threads.com/@madebytwo.id'
  ],
  // Each person's own profiles (schema.org Person.sameAs)
  team: [
    { name: 'Christo Christian', jobTitle: 'Photographer', sameAs: ['https://www.instagram.com/by.christochristian/'] },
    { name: 'Gabby Arenda', jobTitle: 'Makeup artist', sameAs: ['https://www.instagram.com/bygabbyarenda/'] }
  ]
};

type Pkg = { name: string; body: string; price: string; before?: string; after?: string };

// Page copy. English only for now (foreign couples first); the Indonesian draft is in git history (70f2d6f).
export const t = {
  title: 'Made by two · Bali prewedding & wedding photo',
  description: 'Photo, video and makeup for your Bali prewedding, couple and wedding shoots. Shot by Christo, styled by Gabby.',
  nav: { work: 'Work', packages: 'Packages', how: 'How' },
  talk: 'Let’s talk',
  heroCta: 'Book a shoot',
  sub: 'Your sweetest moment is handled by',
  workHeading: 'Recent shoots',
  packagesHeading: 'Packages',
  packagesNote: 'Prices in USD, rupiah available for local clients. For prewedding, maternity, family and personal shoots.',
  packages: [
    { name: 'Couple Session', body: '2-hour photo session #bychrist, makeup and hairdo #bygabbyarenda, 75 edited photos, files in Drive for 14 days.', price: '$300' },
    { name: 'Extra theme', body: 'New hairdo, makeup retouch and 50 more edited photos.', price: '$150', after: 'per theme' },
    { name: 'Videographer', body: 'A glimpse under 1 minute, plus a 2 to 3 minute cinematic film.', price: '$210' },
    { name: 'Wedding', body: 'Photo, video and makeup. Choose intimate, half day or full day. Dates held with a 50% deposit.', price: '$1,000', before: 'starting from' }
  ] as Pkg[],
  howHeading: 'How to book',
  steps: [
    'Message us your date, place in Bali and the mood you want.',
    'Lock the date with a 50% deposit. We plan the theme and time of day together.',
    'Show up. We handle makeup, shooting and posing. Files arrive by Drive.'
  ],
  endHeading: 'Let’s make it.',
  whatsappLabel: 'Book via WhatsApp',
  whatsappMessage: 'Hi Made by Two! I would like to book a shoot in Bali. Date: '
};

// wa.me link with a URL-encoded prefilled message.
export function waHref(message: string): string {
  return `https://wa.me/${shared.whatsapp}?text=${encodeURIComponent(message)}`;
}
