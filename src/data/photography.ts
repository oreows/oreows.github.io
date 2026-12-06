// Curated photography grid powering the masonry layout and lightbox modal on `/photography/`.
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
    caption: 'Two figures along a flat horizon between blue sky and still water.',
    camera: 'Canon EOS 80D · EF-S 55-250mm f/4-5.6 IS STM',
    settings: '1/500s · f/8 · ISO 100',
  },
  {
    src: '/images/photos/photo-02.jpg',
    alt: 'White Acura Integra captured in a rolling panning shot with motion-blurred background',
    orientation: 'landscape',
    caption: 'White JDM-front Acura Integra tracked in a 1/50s rolling pan.',
    camera: 'Canon EOS 80D · EF 24-105mm f/4L IS USM',
    settings: '1/50s · f/22 · ISO 400',
  },
  {
    src: '/images/photos/photo-03.png',
    alt: 'Sunlit stone gothic archway corridor receding into deep shadow',
    orientation: 'portrait',
    caption: 'Afternoon sunlight cutting across a stone archway corridor.',
  },
  {
    src: '/images/photos/photo-04.jpg',
    alt: 'Gold Porsche 911 rolling shot from rear three-quarter angle on a palm-lined highway',
    orientation: 'portrait',
    caption: 'Gold Porsche 911 rolling shot at 1/20s down a palm-lined highway.',
    camera: 'Canon EOS 80D · EF-S 18-55mm f/3.5-5.6 IS STM',
    settings: '1/20s · f/22 · ISO 100',
  },
  {
    src: '/images/photos/photo-05.JPG',
    alt: 'Owl perched and peering through dense evergreen branches',
    orientation: 'landscape',
    caption: 'Owl perched inside dense evergreen branches.',
    camera: 'Canon EOS 80D · EF-S 55-250mm f/4-5.6 IS STM',
    settings: '1/320s · f/5.6 · ISO 2000',
  },
  {
    src: '/images/photos/photo-06.JPG',
    alt: 'Deep crimson sunset clouds silhouetted against palm trees and streetlights',
    orientation: 'landscape',
    caption: 'Crimson dusk sky behind coastal palms and streetlights.',
    camera: 'Canon EOS 80D · 105mm',
    settings: '1/640s · f/4 · ISO 1600',
  },
  {
    src: '/images/photos/photo-07.jpg',
    alt: 'Golden hour sun setting over a curving beach and coastal sea stacks',
    orientation: 'landscape',
    caption: 'Golden hour sunlight over coastal sea stacks and shoreline.',
    camera: 'Sony HDR-SR11 · 5mm',
    settings: '1/500s · f/3.4',
  },
  {
    src: '/images/photos/photo-08.JPEG',
    alt: 'Ocean wave cresting and crashing with white sea spray under an overcast sky',
    orientation: 'portrait',
    caption: 'Ocean wave breaking at 1/1600s to freeze the sea spray.',
    camera: 'Canon EOS 80D · EF 24-105mm f/4L IS USM',
    settings: '1/1600s · f/4 · ISO 100',
  },
  {
    src: '/images/photos/photo-09.JPEG',
    alt: 'High-angle view of a red Ferrari SF90 Stradale surrounded by spectators at a car meet',
    orientation: 'portrait',
    caption: 'Red Ferrari SF90 Stradale photographed from above at a morning meet.',
    camera: 'Canon EOS 80D · EF 24-105mm f/4L IS USM',
    settings: '1/160s · f/4 · ISO 160',
  },
  {
    src: '/images/photos/photo-10.JPEG',
    alt: 'Splitsville Luxury Lanes and Black Tap signage against a bright blue sky',
    orientation: 'portrait',
    caption: 'Splitsville and Black Tap signage against a clear afternoon sky.',
    camera: 'Canon EOS 80D · EF 24-105mm f/4L IS USM',
    settings: '1/400s · f/4 · ISO 250',
  },
];
