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

// Per-language copy. Keys are identical across languages so components read copy[lang].xxx.
export const copy = {
  en: {
    langLabel: 'EN',
    langName: 'English',
    ogLocale: 'en_US',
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
  },
  id: {
    langLabel: 'ID',
    langName: 'Bahasa Indonesia',
    ogLocale: 'id_ID',
    title: 'Made by two · Foto prewedding & pernikahan di Bali',
    description: 'Foto, video, dan makeup untuk prewedding, sesi pasangan, dan pernikahan di Bali. Difoto oleh Christo, ditata oleh Gabby.',
    nav: { work: 'Karya', packages: 'Paket', how: 'Cara' },
    talk: 'Ngobrol yuk',
    heroCta: 'Booking sesi',
    sub: 'Momen termanismu ditangani oleh',
    workHeading: 'Sesi terbaru',
    packagesHeading: 'Paket',
    packagesNote: 'Harga dalam USD, rupiah tersedia untuk klien lokal. Untuk prewedding, maternity, keluarga, dan sesi personal.',
    packages: [
      { name: 'Sesi Pasangan', body: 'Sesi foto 2 jam #bychrist, makeup dan hairdo #bygabbyarenda, 75 foto teredit, file di Drive selama 14 hari.', price: '$300' },
      { name: 'Tema tambahan', body: 'Hairdo baru, retouch makeup, dan 50 foto teredit tambahan.', price: '$150', after: 'per tema' },
      { name: 'Videografer', body: 'Cuplikan di bawah 1 menit, plus film sinematik 2 sampai 3 menit.', price: '$210' },
      { name: 'Pernikahan', body: 'Foto, video, dan makeup. Pilih intimate, setengah hari, atau seharian. Tanggal dikunci dengan DP 50%.', price: '$1,000', before: 'mulai dari' }
    ] as Pkg[],
    howHeading: 'Cara booking',
    steps: [
      'Kirim tanggal, lokasi di Bali, dan suasana yang kamu mau.',
      'Kunci tanggal dengan DP 50%. Kita rencanakan tema dan waktunya bersama.',
      'Tinggal datang. Makeup, foto, dan arahan gaya kami yang urus. File dikirim lewat Drive.'
    ],
    endHeading: 'Yuk wujudkan.',
    whatsappLabel: 'Booking via WhatsApp',
    whatsappMessage: 'Halo Made by Two! Saya mau booking sesi foto di Bali. Tanggal: '
  }
};

export type Lang = keyof typeof copy;
export type Copy = (typeof copy)[Lang];

// wa.me link with a URL-encoded, language-specific prefilled message.
export function waHref(message: string): string {
  return `https://wa.me/${shared.whatsapp}?text=${encodeURIComponent(message)}`;
}
