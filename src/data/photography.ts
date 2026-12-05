// Curated photography grid powering the true masonry layout and lightbox modal on `/misc/`.
// Swap the SVG placeholders in `public/images/photos/` with your `.jpg` / `.webp` files.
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
    src: '/images/photos/photo-01-portrait.svg',
    alt: 'Bell Tower at dusk through autumn trees',
    orientation: 'portrait',
    location: 'West Lafayette, IN',
    caption: 'Last light cutting across campus brick just after sunset.',
    camera: 'Placeholder Mirrorless · 50mm f/1.8',
    settings: '1/250s · f/2.2 · ISO 400',
  },
  {
    src: '/images/photos/photo-02-landscape.svg',
    alt: 'Minimalist concrete geometry in low light',
    orientation: 'landscape',
    location: 'Purdue Engineering Mall',
    caption: 'Clean architectural lines during blue hour.',
    camera: 'Placeholder Mirrorless · 35mm f/1.8',
    settings: '1/160s · f/4.0 · ISO 320',
  },
  {
    src: '/images/photos/photo-03-portrait.svg',
    alt: 'Rain-slicked street reflection at night',
    orientation: 'portrait',
    location: 'Chicago, IL',
    caption: 'Warm sodium streetlights reflecting off wet asphalt.',
    camera: 'Placeholder Mirrorless · 50mm f/1.8',
    settings: '1/125s · f/1.8 · ISO 800',
  },
  {
    src: '/images/photos/photo-04-landscape.svg',
    alt: 'Open horizon over prairie sunset',
    orientation: 'landscape',
    location: 'Tippecanoe County, IN',
    caption: 'Wide Midwest sky clearing out right before twilight.',
    camera: 'Placeholder Mirrorless · 24-70mm',
    settings: '1/400s · f/5.6 · ISO 100',
  },
  {
    src: '/images/photos/photo-05-portrait.svg',
    alt: 'Spiral stairwell shadows in monochrome',
    orientation: 'portrait',
    location: 'West Lafayette, IN',
    caption: 'Repetition and contrast inside a quiet stairwell.',
    camera: 'Placeholder Mirrorless · 35mm',
    settings: '1/200s · f/2.8 · ISO 640',
  },
  {
    src: '/images/photos/photo-06-landscape.svg',
    alt: 'Late night workstation and terminal glow',
    orientation: 'landscape',
    location: 'Homelab Desk',
    caption: 'Late-night lab session illuminated by a single key light.',
    camera: 'Placeholder Mirrorless · 35mm',
    settings: '1/60s · f/2.0 · ISO 1250',
  },
  {
    src: '/images/photos/photo-07-portrait.svg',
    alt: 'Elevated train tracks in morning fog',
    orientation: 'portrait',
    location: 'Chicago Loop',
    caption: 'Early commuter mist softening steel trestles.',
    camera: 'Placeholder Mirrorless · 85mm',
    settings: '1/500s · f/2.8 · ISO 200',
  },
  {
    src: '/images/photos/photo-08-landscape.svg',
    alt: 'Lakefront breakwater ripples at dawn',
    orientation: 'landscape',
    location: 'Lake Michigan',
    caption: 'Long exposure smoothing choppy morning water.',
    camera: 'Placeholder Mirrorless · 24mm',
    settings: '1/4s · f/11 · ISO 100',
  },
  {
    src: '/images/photos/photo-09-portrait.svg',
    alt: 'Warm golden hour light against brutalist facade',
    orientation: 'portrait',
    location: 'West Lafayette, IN',
    caption: 'Sharp diagonal shadow across limestone and glass.',
    camera: 'Placeholder Mirrorless · 50mm',
    settings: '1/1000s · f/4.0 · ISO 100',
  },
  {
    src: '/images/photos/photo-10-landscape.svg',
    alt: 'Distant skyline silhouette after dusk',
    orientation: 'landscape',
    location: 'Midwest Corridor',
    caption: 'Quiet amber band separating horizon and night sky.',
    camera: 'Placeholder Mirrorless · 70-200mm',
    settings: '1/80s · f/4.0 · ISO 500',
  },
];
