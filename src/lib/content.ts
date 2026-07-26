// Shared, non-translatable data (same in every language).
export const shared = {
  name: 'madebytwo',
  whatsapp: '15551234567', // E.164 digits only, no +
  coverImage: 'https://picsum.photos/seed/mbthero/1600/900',
  socials: [
    { label: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/madebytwo.id/' },
    { label: 'Pinterest', icon: 'pinterest', url: 'https://pinterest.com/madebytwo' },
    { label: 'Threads', icon: 'threads', url: 'https://www.threads.com/@madebytwo.id' }
  ]
};

// Per-language copy. Keys are identical across languages so components read content[lang].xxx.
export const copy = {
  id: {
    langLabel: 'ID',
    tagline: 'Studio fotografi untuk pernikahan, potret & brand.',
    hero: { ctaLabel: 'Pesan sesi foto' },
    about: {
      heading: 'Dua fotografer, satu visi',
      body: 'Kami studio berdua yang mengabadikan pernikahan, potret, dan cerita brand dengan gaya natural dan editorial. Setiap sesi kami foto dan edit sendiri — tanpa dioper, tanpa basa-basi.'
    },
    servicesHeading: 'Yang kami foto',
    services: [
      { title: 'Pernikahan', description: 'Liputan seharian penuh, dua fotografer, edit yang bercerita.' },
      { title: 'Potret', description: 'Individu, pasangan, dan keluarga — di lokasi atau di studio.' },
      { title: 'Brand & Produk', description: 'Foto komersial untuk menu, lookbook, dan kampanye.' }
    ],
    portfolioHeading: 'Portofolio',
    pricingHeading: 'Harga',
    pricing: [
      { name: 'Essentials', price: 'mulai $600', features: ['Sesi 2 jam', '1 lokasi', '40 foto teredit', 'Galeri online'] },
      { name: 'Signature', price: 'mulai $1.400', features: ['Liputan setengah hari', '2 lokasi', '120 foto teredit', 'Dua fotografer'] },
      { name: 'Full Story', price: 'mulai $2.800', features: ['Liputan seharian penuh', 'Lokasi tanpa batas', '400+ foto teredit', 'Album highlight'] }
    ],
    contactHeading: 'Ayo bekerja sama',
    whatsappLabel: 'Chat via WhatsApp',
    whatsappMessage: 'Halo madebytwo! Saya mau tanya soal pemesanan foto.'
  },
  en: {
    langLabel: 'EN',
    tagline: 'A photography studio for weddings, portraits & brands.',
    hero: { ctaLabel: 'Book a shoot' },
    about: {
      heading: 'Two photographers, one vision',
      body: 'We are a two-person studio capturing weddings, portraits, and brand stories with a natural, editorial style. Every shoot is shot and edited by us — no handoffs, no filler.'
    },
    servicesHeading: 'What we shoot',
    services: [
      { title: 'Weddings', description: 'Full-day coverage, two shooters, a story-driven edit.' },
      { title: 'Portraits', description: 'Individuals, couples, and families — on location or in studio.' },
      { title: 'Brand & Product', description: 'Commercial imagery for menus, lookbooks, and campaigns.' }
    ],
    portfolioHeading: 'Portfolio',
    pricingHeading: 'Pricing',
    pricing: [
      { name: 'Essentials', price: 'from $600', features: ['2-hour session', '1 location', '40 edited photos', 'Online gallery'] },
      { name: 'Signature', price: 'from $1,400', features: ['Half-day coverage', '2 locations', '120 edited photos', 'Two photographers'] },
      { name: 'Full Story', price: 'from $2,800', features: ['Full-day coverage', 'Unlimited locations', '400+ edited photos', 'Highlight album'] }
    ],
    contactHeading: "Let's work together",
    whatsappLabel: 'Chat on WhatsApp',
    whatsappMessage: "Hi madebytwo! I'd like to ask about a photography booking."
  }
};

export type Lang = keyof typeof copy;
export type Copy = (typeof copy)[Lang];

// wa.me link with a URL-encoded, language-specific prefilled message.
export function waHref(message: string): string {
  return `https://wa.me/${shared.whatsapp}?text=${encodeURIComponent(message)}`;
}
