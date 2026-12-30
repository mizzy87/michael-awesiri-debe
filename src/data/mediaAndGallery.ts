export type MediaCategory =
  | 'Content Writing'
  | 'Content Creation'
  | 'Media Projects'
  | 'Photography';

export interface MediaEntry {
  id: string;
  category: MediaCategory;
  title: string;
  format: string;
  status: 'Archive Slot — Ready for Publication';
  summary: string;
  url?: string;
}

/**
 * Flexible Content Writing & Media Registry
 * No fabricated articles or invented credentials.
 * Replace or append real published links, essays, videos or media projects here.
 */
export const MEDIA_PILLARS: MediaEntry[] = [
  {
    id: 'pillar-content-writing',
    category: 'Content Writing',
    title: 'Articles, Web Copy & Digital Commentary',
    format: 'Content Writing',
    status: 'Archive Slot — Ready for Publication',
    summary:
      'Dedicated space for published articles, brand copywriting, essays on technology and digital culture, and blog publications as they are released.',
  },
  {
    id: 'pillar-brand-storytelling',
    category: 'Content Writing',
    title: 'Brand Narratives & Editorial Features',
    format: 'Editorial Copy',
    status: 'Archive Slot — Ready for Publication',
    summary:
      'Reserved index for long-form brand storytelling, product narratives and written features. Ready to host published pieces and external publication links.',
  },
  {
    id: 'pillar-content',
    category: 'Content Creation',
    title: 'Short-Form Video & Visual Narratives',
    format: 'Video & Motion',
    status: 'Archive Slot — Ready for Publication',
    summary:
      'Curated showcase slot for edited video pieces, visual explainers and creative digital campaigns across social and web platforms.',
  },
  {
    id: 'pillar-media',
    category: 'Media Projects',
    title: 'Multidisciplinary Media Productions',
    format: 'Digital Media',
    status: 'Archive Slot — Ready for Publication',
    summary:
      'Container for collaborative brand media, digital storytelling series and creative direction initiatives.',
  },
];

export interface PhotoFrame {
  id: string;
  frameNumber: string;
  seriesLabel: string;
  caption: string;
  aspectClass: string;
  gridSpanClass: string;
  imageSrc?: string; // Add your real image path (e.g. '/photos/frame-01.jpg') to replace the placeholder
  locationNote: string;
}

/**
 * Photography Portfolio Frames
 * Clearly labelled placeholders until real original photographs are uploaded.
 */
export const PHOTOGRAPHY_FRAMES: PhotoFrame[] = [
  {
    id: 'frame-01',
    frameNumber: 'FRAME 01',
    seriesLabel: 'Editorial Portrait Study',
    caption: 'Placeholder — Reserved for original vertical portrait photography by Michael Awesiri Debe.',
    aspectClass: 'aspect-[4/5]',
    gridSpanClass: 'md:col-span-5',
    locationNote: '4:5 Vertical Composition',
  },
  {
    id: 'frame-02',
    frameNumber: 'FRAME 02',
    seriesLabel: 'Urban & Architectural Form',
    caption: 'Placeholder — Reserved for wide-format architectural or Lagos street photography.',
    aspectClass: 'aspect-[16/10]',
    gridSpanClass: 'md:col-span-7 md:mt-16',
    locationNote: '16:10 Widescreen Study',
  },
  {
    id: 'frame-03',
    frameNumber: 'FRAME 03',
    seriesLabel: 'Fashion & Luxury Detail',
    caption: 'Placeholder — Reserved for curated fashion, texture or personal styling imagery.',
    aspectClass: 'aspect-[16/11]',
    gridSpanClass: 'md:col-span-7',
    locationNote: '16:11 Editorial Plate',
  },
  {
    id: 'frame-04',
    frameNumber: 'FRAME 04',
    seriesLabel: 'Monochrome & Light',
    caption: 'Placeholder — Reserved for high-contrast black-and-white visual storytelling.',
    aspectClass: 'aspect-[3/4]',
    gridSpanClass: 'md:col-span-5 md:-mt-12',
    locationNote: '3:4 Vertical Plate',
  },
  {
    id: 'frame-05',
    frameNumber: 'FRAME 05',
    seriesLabel: 'Documentary & Atmosphere',
    caption: 'Placeholder — Reserved for environmental storytelling and candid cultural documentation.',
    aspectClass: 'aspect-[21/9]',
    gridSpanClass: 'md:col-span-12',
    locationNote: '21:9 Panoramic Study',
  },
];

export interface VentureItem {
  id: string;
  index: string;
  name: string;
  tagline: string;
  sector: string;
  status: 'Active Digital Brand' | 'Future Venture Slot';
  description: string;
  pillars: string[];
  url?: string;
}

/**
 * Business & Entrepreneurship Registry
 * Add future ventures here to automatically expand the Entrepreneurship section.
 */
export const VENTURES: VentureItem[] = [
  {
    id: 'venture-awemic',
    index: '01',
    name: 'AWÉMIC — Personal Shopping House',
    tagline: 'Fashion, luxury shopping & bespoke personal shopping assistance.',
    sector: 'Luxury Retail & Digital Commerce',
    status: 'Active Digital Brand',
    description:
      'An independent personal shopping venture built around thoughtful fashion curation, luxury sourcing and attentive client service. AWÉMIC bridges entrepreneurial ambition with digital brand craft and live web execution.',
    pillars: [
      'Fashion & Luxury Curation',
      'Personal Shopping Assistance',
      'Digital Brand Identity',
      'Live Web Platform',
    ],
    url: 'https://awemic.vercel.app/',
  },
];
