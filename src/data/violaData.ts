export type ListingIntent = 'all' | 'buy' | 'sell';

export interface DemoResidence {
  id: string;
  demoTag: string;
  name: string;
  location: string;
  priceDisplay: string;
  bedrooms: number;
  bathrooms: number;
  propertyType: string;
  intentTags: Exclude<ListingIntent, 'all'>[];
  layoutSpan: 'wide' | 'tall' | 'standard';
  summary: string;
  architecturalNotes: string[];
  imageSrc: string;
  imageAlt: string;
}

export interface ExclusiveCollectionItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  filterKey: ListingIntent;
}

export interface PhilosophyPrinciple {
  index: string;
  title: string;
  description: string;
}

export const VIOLA_INFO = {
  wordmark: 'VIOLA ESTATES',
  tagline: 'Beyond Property. Beyond Expectations.',
  email: 'Info@viola-estates.com',
  website: 'https://viola-estates.com/',
  demoDisclaimer:
    'Demonstration Showcase — Property entries below are illustrative editorial examples shown until verified listings, prices, and addresses are supplied.',
};

export const DEMO_RESIDENCES: DemoResidence[] = [
  {
    id: 'demo-terrace-villa',
    demoTag: 'Demonstration Listing · 01',
    name: 'The Limestone Terrace Residence',
    location: 'Coastal Peninsula (Demonstration Location)',
    priceDisplay: 'Price Upon Application (Demo)',
    bedrooms: 6,
    bathrooms: 7,
    propertyType: 'Exceptional Villa',
    intentTags: ['buy'],
    layoutSpan: 'wide',
    summary:
      'Expansive honed limestone living pavilions framed by manicured olive gardens, shaded timber loggias, and a tranquil horizon-edge pool.',
    architecturalNotes: [
      'Seamless indoor-outdoor pavilion architecture',
      'Natural travertine terraces and mature garden landscaping',
      'Private guest wing and serene ocean-facing orientation',
    ],
    imageSrc: '/src/assets/images/viola_villa_waterfront_1796472725141.jpg',
    imageAlt: 'Demonstration contemporary limestone waterfront villa with infinity pool at twilight',
  },
  {
    id: 'demo-sky-salon',
    demoTag: 'Demonstration Listing · 02',
    name: 'The Gallery Sky Penthouse',
    location: 'Metropolitan Skyline District (Demonstration)',
    priceDisplay: 'AED 48,000,000 (Demo Guide)',
    bedrooms: 4,
    bathrooms: 5,
    propertyType: 'Signature Residence',
    intentTags: ['buy'],
    layoutSpan: 'tall',
    summary:
      'Double-height reception salon anchored by book-matched stone, sculptural stair geometry, and uninterrupted twilight panoramas.',
    architecturalNotes: [
      'Double-volume entertaining salon with warm recessed lighting',
      'Private lift arrival and gallery-grade natural stone finishes',
      'Panoramic floor-to-ceiling architectural glazing',
    ],
    imageSrc: '/src/assets/images/viola_penthouse_skyline_1796472726532.jpg',
    imageAlt: 'Demonstration double-height luxury penthouse salon overlooking city skyline',
  },
  {
    id: 'demo-courtyard-house',
    demoTag: 'Demonstration Listing · 03',
    name: 'The Olive Court Sanctuary',
    location: 'Private Residential Enclave (Demonstration)',
    priceDisplay: 'AED 34,500,000 (Demo Guide)',
    bedrooms: 5,
    bathrooms: 6,
    propertyType: 'Private Residence',
    intentTags: ['sell'],
    layoutSpan: 'standard',
    summary:
      'Monolithic stone volumes arranged around a sunken courtyard lounge, sculptural olive trees, and quiet acoustic seclusion.',
    architecturalNotes: [
      'Sunken travertine courtyard with central architectural hearth',
      'Positioned for discreet private-treaty representation',
      'Balanced proportions designed around natural evening light',
    ],
    imageSrc: '/src/assets/images/viola_private_residence_1796472725196.jpg',
    imageAlt: 'Demonstration private courtyard residence with stone walls and olive trees',
  },
  {
    id: 'demo-cantilever-estate',
    demoTag: 'Demonstration Listing · 04',
    name: 'The Cantilever Water Pavilion',
    location: 'Hillside Reserve (Demonstration)',
    priceDisplay: 'Price Upon Application (Demo)',
    bedrooms: 6,
    bathrooms: 8,
    propertyType: 'Architectural Masterpiece',
    intentTags: ['buy', 'sell'],
    layoutSpan: 'wide',
    summary:
      'Dramatic cantilevered basalt and travertine architecture hovering above a still reflection basin and private manicured grounds.',
    architecturalNotes: [
      'Sculptural cantilevered upper volume over reflective water court',
      'Honed natural stone walkway and warm architectural bronze detailing',
      'Conceived as an enduring collectible work of modern architecture',
    ],
    imageSrc: '/src/assets/images/viola_architectural_masterpiece_1796472725576.jpg',
    imageAlt: 'Demonstration cantilevered architectural masterpiece hovering over calm reflection water',
  },
];

export const EXCLUSIVE_COLLECTION: ExclusiveCollectionItem[] = [
  {
    id: 'private-residences',
    index: '01',
    title: 'PRIVATE RESIDENCES',
    subtitle: 'Quiet seclusion and considered architectural proportion',
    description:
      'Discreet courtyard estates and intimate sanctuaries selected for privacy, serene material palettes, and effortless daily rhythm.',
    imageSrc: '/src/assets/images/viola_private_residence_1796472725196.jpg',
    imageAlt: 'Private courtyard residence illuminated warmly at dusk',
    filterKey: 'all',
  },
  {
    id: 'architectural-masterpieces',
    index: '02',
    title: 'ARCHITECTURAL MASTERPIECES',
    subtitle: 'One-of-one residences defined by structural clarity',
    description:
      'Collectible contemporary homes where cantilevered stone, natural light, and landscape coalesce into enduring architectural statements.',
    imageSrc: '/src/assets/images/viola_architectural_masterpiece_1796472725576.jpg',
    imageAlt: 'Modern cantilevered basalt and travertine architectural masterpiece',
    filterKey: 'all',
  },
  {
    id: 'exceptional-villas',
    index: '03',
    title: 'EXCEPTIONAL VILLAS',
    subtitle: 'Expansive grounds, infinity horizons, and timeless calm',
    description:
      'Detached villas offering generous landscaped gardens, sunlit limestone terraces, and refined indoor-outdoor entertaining.',
    imageSrc: '/src/assets/images/viola_villa_waterfront_1796472725141.jpg',
    imageAlt: 'Exceptional waterfront villa with travertine deck and infinity pool',
    filterKey: 'buy',
  },
  {
    id: 'signature-properties',
    index: '04',
    title: 'SIGNATURE PROPERTIES',
    subtitle: 'Distinguished urban penthouses and landmark residences',
    description:
      'Prime-address sky residences and bespoke city sanctuaries curated for clients seeking elevated vantage points and tailored service.',
    imageSrc: '/src/assets/images/viola_penthouse_skyline_1796472726532.jpg',
    imageAlt: 'Signature double-height urban penthouse overlooking evening skyline',
    filterKey: 'sell',
  },
];

export const BRAND_PHILOSOPHY_PRINCIPLES: PhilosophyPrinciple[] = [
  {
    index: '01',
    title: 'Personalised Service',
    description:
      'Every mandate is guided by attentive, bespoke counsel shaped around your individual aspirations, timeline, and privacy.',
  },
  {
    index: '02',
    title: 'Exceptional Attention to Detail',
    description:
      'From architectural provenance and natural light orientation to material longevity, we examine every residence with editorial rigour.',
  },
  {
    index: '03',
    title: 'Discretion & Trust',
    description:
      'Confidentiality sits at the heart of our practice—supporting private acquisitions and off-market placements with quiet integrity.',
  },
  {
    index: '04',
    title: 'Curated Property Experiences',
    description:
      'We favour thoughtful curation over volume, presenting only residences that resonate with architectural distinction.',
  },
  {
    index: '05',
    title: 'A Commitment to Excellence',
    description:
      'Each introduction, private viewing, and advisory conversation is held to an uncompromising international standard.',
  },
];
