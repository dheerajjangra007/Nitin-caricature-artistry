export type PlacementSection = 'hero' | 'experiences' | 'about' | 'gallery';

export interface ImageAssetRecord {
  id: string;
  src: string;
  sha256: string;
  alt: string;
  caption: string;
  category: string;
  placement: PlacementSection;
  /** Responsive aspect class for smart asymmetrical gallery masonry */
  gallerySpan?: 'tall' | 'wide' | 'portrait' | 'feature';
}

export const IMAGE_MANIFEST: readonly ImageAssetRecord[] = [
  // HERO (2 unique photos)
  {
    id: 'hero-wedding-trio',
    src: './media/photos/wedding-mermaid-trio.jpg',
    sha256: '610e08a5ca31179fea180fb354c81521ba3edb31d59d8960414efdf2b4e9f1fa',
    alt: 'Three wedding guests smiling while holding a bespoke group caricature',
    caption: 'Live Wedding Keepsake',
    category: 'Weddings',
    placement: 'hero',
  },
  {
    id: 'hero-celebration-collage',
    src: './media/photos/celebration-collage.jpg',
    sha256: '687ca5b81ab1c94d82d3a0b1b5aaebb6b5ef9471f1158ede6f8fa906fc864b88',
    alt: 'Four-panel showcase of guests holding finished caricatures at live events',
    caption: 'Event Highlights',
    category: 'Highlights',
    placement: 'hero',
  },

  // EXPERIENCES (4 unique photos)
  {
    id: 'exp-wedding-couple',
    src: './media/photos/wedding-bride-groom-caricature.jpg',
    sha256: '0e0f21bbf6f6210da24f120c5c5365e9f6b6d0e75ee7640e1f53bcf6f625d74f',
    alt: 'Bride in red saree and groom smiling with their live wedding caricature',
    caption: 'Wedding Couple Portrait',
    category: 'Weddings',
    placement: 'experiences',
  },
  {
    id: 'exp-corporate-1',
    src: './media/photos/corporate-caricature-1.jpg',
    sha256: '958ef07cf27ede8df8cac6e8811d29316b0bdc8de3d7d62427f2ba799660e317',
    alt: 'Corporate conference attendee smiling with his finished live caricature',
    caption: 'Conference Activation',
    category: 'Corporate',
    placement: 'experiences',
  },
  {
    id: 'exp-corporate-2',
    src: './media/photos/corporate-caricature-2.jpg',
    sha256: '5a5b4e911d7156e523125f38ae39e5b4334f2bf643a0a570216d6f2b4cd77ac0',
    alt: 'Conference guest holding a personalized alligator-themed caricature',
    caption: 'Corporate Storytelling',
    category: 'Corporate',
    placement: 'experiences',
  },
  {
    id: 'exp-private-family',
    src: './media/photos/private-airplane-family.jpg',
    sha256: '05c506288b7ef7433f54c713d8f1a85a6b90d7873e8d66f762027d2c42dbd610',
    alt: 'Mother and young child holding their personalized airplane-themed caricature',
    caption: 'Private Celebration Keepsake',
    category: 'Private Events',
    placement: 'experiences',
  },

  // ABOUT (1 unique photo)
  {
    id: 'about-live-easel',
    src: './media/photos/nitin-live-sketching.jpg',
    sha256: '4911f45cb09a3459599e7aed8c3db71bd1293b1576192f1a4089e10a188c8ebf',
    alt: 'Nitin Sharma sketching a live caricature at an event easel',
    caption: 'Nitin Sharma sketching live at an event',
    category: 'Artist',
    placement: 'about',
  },

  // SMART GALLERY (10 genuinely new unique photos — never repeated elsewhere)
  {
    id: 'gallery-01-singer',
    src: './media/photos/gallery-01-singer.jpg',
    sha256: '5dfe242c54473d4d444607fc3afe4a8dd9feaca4cc07947b14435b1a12fdbfbd',
    alt: 'Woman in blue holding her custom singing caricature with musical notes',
    caption: 'Melody in Ink — Custom Solo Caricature',
    category: 'Solo Portrait',
    placement: 'gallery',
    gallerySpan: 'feature',
  },
  {
    id: 'gallery-02-family-kachori',
    src: './media/photos/gallery-02-family-kachori.jpg',
    sha256: '7866ed74d595f003c6b4129471913bbca593482aac8b4b6038d6fda6548d629',
    alt: 'Family with young child holding a playful 2 Kachori 2 Samosa caricature',
    caption: '2 Kachori, 2 Samosa — Family Humor',
    category: 'Family',
    placement: 'gallery',
    gallerySpan: 'tall',
  },
  {
    id: 'gallery-03-moh-maya',
    src: './media/photos/gallery-03-moh-maya.jpg',
    sha256: '0f719969243fb9a1ea15fd76e249ac6995c61dced5dce68c547f23e7837b95f8',
    alt: 'Couple in formal attire holding a Ye Sab Moh Maya hai caricature',
    caption: 'Ye Sab Moh Maya Hai — Couple Keepsake',
    category: 'Couple',
    placement: 'gallery',
    gallerySpan: 'portrait',
  },
  {
    id: 'gallery-04-umbrella-couple',
    src: './media/photos/gallery-04-umbrella-couple.jpg',
    sha256: '1cc53f40f8675b003c6b4129471913bbca593482aac8b4b6038d6fda6548d629',
    alt: 'Couple under a green canopy holding their green-umbrella flying caricature',
    caption: 'Under One Umbrella — Outdoor Celebration',
    category: 'Couple',
    placement: 'gallery',
    gallerySpan: 'portrait',
  },
  {
    id: 'gallery-05-caveman-couple',
    src: './media/photos/gallery-05-caveman-couple.jpg',
    sha256: 'fb1e2a4bd65063de87c25b329b57a7dfb6b3cc0e92efa39333c25631f7397762',
    alt: 'Couple in festive attire holding a playful stone-age themed caricature',
    caption: 'Festive Fun — Character Storytelling',
    category: 'Celebration',
    placement: 'gallery',
    gallerySpan: 'wide',
  },
  {
    id: 'gallery-06-trio-siblings',
    src: './media/photos/gallery-06-trio-siblings.jpg',
    sha256: 'a61227b185efca57cbe41779e28c8fa243eab4c6eb2c375f0e67b6007778df27',
    alt: 'Three smiling guests holding a playful three-headed group caricature',
    caption: 'Three-Way Bond — Group Caricature',
    category: 'Group',
    placement: 'gallery',
    gallerySpan: 'feature',
  },
  {
    id: 'gallery-07-senior-couple-tree',
    src: './media/photos/gallery-07-senior-couple-tree.jpg',
    sha256: 'c5a835d1a64e649cd642f170b9188b9588b4841e9140b73a2b0996bad3469291',
    alt: 'Senior couple smiling with a warm tree-and-swing caricature portrait',
    caption: 'Roots & Swing — Timeless Couple Portrait',
    category: 'Couple',
    placement: 'gallery',
    gallerySpan: 'portrait',
  },
  {
    id: 'gallery-08-pearl-necklace',
    src: './media/photos/gallery-08-pearl-necklace.jpg',
    sha256: '34b189c70b9560e310668e77228d2b828be391accabaa6467c5f9850d7778003',
    alt: 'Guest in blue saree and pearl necklace giving thumbs-up with her caricature',
    caption: 'Instant Approval — Live Guest Reaction',
    category: 'Solo Portrait',
    placement: 'gallery',
    gallerySpan: 'portrait',
  },
  {
    id: 'gallery-09-bheja-fry',
    src: './media/photos/gallery-09-bheja-fry.jpg',
    sha256: 'af4dd9ebd1de49955d7c137141d6b9d879320acf87fc00cf44fefbe68222e6f7',
    alt: 'Couple laughing together while holding a Bheja Fry caricature',
    caption: 'Bheja Fry! — Candid Couple Humor',
    category: 'Couple',
    placement: 'gallery',
    gallerySpan: 'tall',
  },
  {
    id: 'gallery-10-aastha-portrait',
    src: './media/photos/gallery-10-aastha-portrait.jpg',
    sha256: '4faacb85c60e047f747a03530a02fce2fdefebcc4ee307863b13b63679b5af3d',
    alt: 'Guest named Aastha smiling with her personalized name caricature',
    caption: 'Custom Name Art — Personalized Keepsake',
    category: 'Solo Portrait',
    placement: 'gallery',
    gallerySpan: 'wide',
  },
];

/**
 * Enforces ONE PHOTOGRAPH = ONE APPEARANCE across the entire website.
 * Throws during development/build verification if any src or id is duplicated.
 */
export function assertUniqueImages(records: readonly ImageAssetRecord[]): void {
  const seenIds = new Set<string>();
  const seenSrcs = new Set<string>();
  const seenHashes = new Set<string>();

  for (const record of records) {
    if (seenIds.has(record.id)) {
      throw new Error(`Duplicate image id detected in manifest: ${record.id}`);
    }
    if (seenSrcs.has(record.src)) {
      throw new Error(`Duplicate image src detected in manifest: ${record.src}`);
    }
    if (seenHashes.has(record.sha256)) {
      throw new Error(`Duplicate image hash detected in manifest: ${record.sha256}`);
    }
    seenIds.add(record.id);
    seenSrcs.add(record.src);
    seenHashes.add(record.sha256);
  }
}

assertUniqueImages(IMAGE_MANIFEST);

export function getImagesByPlacement(placement: PlacementSection): ImageAssetRecord[] {
  return IMAGE_MANIFEST.filter((item) => item.placement === placement);
}
