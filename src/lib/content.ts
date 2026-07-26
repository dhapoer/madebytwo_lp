export const content = {
  agency: {
    name: 'madebytwo',
    tagline: 'A photography studio for weddings, portraits & brands.',
    whatsapp: '15551234567', // E.164 digits only, no +
    socials: [
      { label: 'Instagram', url: 'https://instagram.com/madebytwo' },
      { label: 'Pinterest', url: 'https://pinterest.com/madebytwo' }
    ]
  },
  hero: {
    coverImage: 'https://picsum.photos/seed/mbthero/1600/900',
    ctaLabel: 'Book a shoot'
  },
  about: {
    heading: 'Two photographers, one vision',
    body: 'We are a two-person studio capturing weddings, portraits, and brand stories with a natural, editorial style. Every shoot is shot and edited by us — no handoffs, no filler.'
  },
  services: [
    { title: 'Weddings', description: 'Full-day coverage, two shooters, a story-driven edit.' },
    { title: 'Portraits', description: 'Individuals, couples, and families — on location or in studio.' },
    { title: 'Brand & Product', description: 'Commercial imagery for menus, lookbooks, and campaigns.' }
  ],
  pricing: [
    { name: 'Essentials', price: 'from $600', features: ['2-hour session', '1 location', '40 edited photos', 'Online gallery'] },
    { name: 'Signature', price: 'from $1,400', features: ['Half-day coverage', '2 locations', '120 edited photos', 'Two photographers'] },
    { name: 'Full Story', price: 'from $2,800', features: ['Full-day coverage', 'Unlimited locations', '400+ edited photos', 'Highlight album'] }
  ],
  whatsappMessage: "Hi madebytwo! I'd like to ask about a photography booking."
};

export type Content = typeof content;
