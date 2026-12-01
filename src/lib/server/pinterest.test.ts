import { describe, it, expect } from 'vitest';
import { normalizePins, type Pin } from './pinterest';

const raw = [
  {
    id: '1',
    title: 'Sunset shoot',
    description: '',
    link: 'https://pinterest.com/pin/1',
    media: { images: { '600x': { url: 'https://i.pinimg.com/600/a.jpg' }, '1200x': { url: 'https://i.pinimg.com/1200/a.jpg', width: 1200, height: 1500 } } }
  },
  {
    id: '2',
    title: '',
    description: 'Wedding',
    link: 'https://pinterest.com/pin/2',
    media: { images: { '600x': { url: 'https://i.pinimg.com/600/b.jpg' } } }
  },
  { id: '3', title: 'no image', description: '', link: 'https://pinterest.com/pin/3', media: { images: {} } }
];

describe('normalizePins', () => {
  it('maps pins to the normalized shape, largest image, title/description/fallback alt', () => {
    const pins = normalizePins(raw, 'madebytwo');
    expect(pins).toEqual<Pin[]>([
      { id: '1', imageUrl: 'https://i.pinimg.com/1200/a.jpg', link: 'https://pinterest.com/pin/1', alt: 'Sunset shoot', width: 1200, height: 1500 },
      { id: '2', imageUrl: 'https://i.pinimg.com/600/b.jpg', link: 'https://pinterest.com/pin/2', alt: 'Wedding' }
    ]);
  });

  it('drops pins with no usable image', () => {
    const pins = normalizePins(raw, 'madebytwo');
    expect(pins.find((p) => p.id === '3')).toBeUndefined();
  });
});
