// Curated photography grid powering the true masonry layout and lightbox modal on `/misc/`.
// All metadata fields (`orientation`, `location`, `caption`, `camera`, `settings`) are optional.

export interface PhotoItem {
  src: string;
  alt: string;
  orientation?: 'portrait' | 'landscape';
  location?: string;
  caption?: string;
  camera?: string;
  settings?: string;
}

export const PHOTOS: PhotoItem[] = [
  {
    src: '/images/photos/photo-01.jpg',
    alt: 'Two distant figures standing on a thin horizon line between blue sky and mirror-like water',
    orientation: 'portrait',
    location: '[Location]',
    caption: 'Endless blue where the horizon barely separates sky from reflection.',
    camera: 'Canon EOS 80D · EF-S 55-250mm f/4-5.6 IS STM',
    settings: '1/500s · f/8 · ISO 100',
  },
  {
    src: '/images/photos/photo-02.jpg',
    alt: 'White Acura Integra captured in a rolling panning shot with motion-blurred background',
    orientation: 'landscape',
    location: '[Location]',
    caption: 'Clean JDM-front Integra tracked at 1/50s for subtle rolling motion.',
    camera: 'Canon EOS 80D · EF 24-105mm f/4L IS USM',
    settings: '1/50s · f/22 · ISO 400',
  },
  {
    src: '/images/photos/photo-03.png',
    alt: 'Sunlit stone gothic archway corridor receding into deep shadow',
    orientation: 'portrait',
    location: '[Location]',
    caption: 'Quiet symmetry and hard afternoon light cutting across stone arches.',
  },
  {
    src: '/images/photos/photo-04.jpg',
    alt: 'Gold Porsche 911 rolling shot from rear three-quarter angle on a palm-lined highway',
    orientation: 'portrait',
    location: '[Location]',
    caption: 'Slow-shutter rolling shot chasing a gold 911 down the highway.',
    camera: 'Canon EOS 80D · EF-S 18-55mm f/3.5-5.6 IS STM',
    settings: '1/20s · f/22 · ISO 100',
  },
  {
    src: '/images/photos/photo-05.JPG',
    alt: 'Owl perched and peering through dense evergreen branches',
    orientation: 'landscape',
    location: '[Location]',
    caption: 'Spotted an owl tucked deep behind the canopy, locked right onto the lens.',
    camera: 'Canon EOS 80D · EF-S 55-250mm f/4-5.6 IS STM',
    settings: '1/320s · f/5.6 · ISO 2000',
  },
  {
    src: '/images/photos/photo-06.JPG',
    alt: 'Deep crimson sunset clouds silhouetted against palm trees and streetlights',
    orientation: 'landscape',
    location: '[Location]',
    caption: 'Deep crimson afterglow framing silhouettes at dusk.',
    camera: 'Canon EOS 80D · 105mm',
    settings: '1/640s · f/4 · ISO 1600',
  },
  {
    src: '/images/photos/photo-07.jpg',
    alt: 'Golden hour sun setting over a curving beach and coastal sea stacks',
    orientation: 'landscape',
    location: '[Location]',
    caption: 'Golden hour light spilling across the shoreline and tide.',
    camera: 'Sony HDR-SR11 · 5mm',
    settings: '1/500s · f/3.4',
  },
  {
    src: '/images/photos/photo-08.JPEG',
    alt: 'Ocean wave cresting and crashing with white sea spray under an overcast sky',
    orientation: 'portrait',
    location: '[Location]',
    caption: 'Frozen mid-break at 1/1600s to catch every crest of sea spray.',
    camera: 'Canon EOS 80D · EF 24-105mm f/4L IS USM',
    settings: '1/1600s · f/4 · ISO 100',
  },
  {
    src: '/images/photos/photo-09.JPEG',
    alt: 'High-angle view of a red Ferrari SF90 Stradale surrounded by spectators at a car meet',
    orientation: 'portrait',
    location: '[Location]',
    caption: 'Rosso Corsa standing out from above at a morning car meet.',
    camera: 'Canon EOS 80D · EF 24-105mm f/4L IS USM',
    settings: '1/160s · f/4 · ISO 160',
  },
  {
    src: '/images/photos/photo-10.JPEG',
    alt: 'Splitsville Luxury Lanes and Black Tap signage against a bright blue sky',
    orientation: 'portrait',
    location: '[Location]',
    caption: 'Retro signage and crisp afternoon contrast.',
    camera: 'Canon EOS 80D · EF 24-105mm f/4L IS USM',
    settings: '1/400s · f/4 · ISO 250',
  },
];
