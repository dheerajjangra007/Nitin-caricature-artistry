import { getImagesByPlacement, type ImageAssetRecord } from './imageManifest';

export interface ContactConfig {
  /** Digits with country code, e.g. "9198XXXXXXXX". Empty until verified by artist. */
  whatsappNumber: string;
  /** Verified contact email. Empty until verified by artist. */
  email: string;
  /** Instagram profile URL (@the_carricature_hub). */
  instagramUrl: string;
  /** Instagram handle displayed on official brand logo. */
  instagramHandle: string;
}

export const contactConfig: ContactConfig = {
  whatsappNumber: '916394631147',
  email: '',
  instagramUrl: 'https://www.instagram.com/the_carricature_hub/',
  instagramHandle: '@the_carricature_hub',
};

export interface ExperienceItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
}

const experienceAssets = getImagesByPlacement('experiences');
const byId = (list: ImageAssetRecord[], id: string): ImageAssetRecord => {
  const found = list.find((item) => item.id === id);
  if (!found) throw new Error(`Missing image asset in manifest: ${id}`);
  return found;
};

const weddingExp = byId(experienceAssets, 'exp-wedding-couple');
const corpExp1 = byId(experienceAssets, 'exp-corporate-1');
const corpExp2 = byId(experienceAssets, 'exp-corporate-2');
const privateExp = byId(experienceAssets, 'exp-private-family');

export const experiences: ExperienceItem[] = [
  {
    number: '01',
    title: 'Weddings & Celebrations',
    subtitle: 'Personalized caricatures that give guests a memorable keepsake.',
    description:
      'From intimate ceremonies to grand receptions, live caricature art gives every guest—couples, families, and friends—a bespoke portrait crafted in minutes to frame and treasure long after the celebration.',
    image: weddingExp.src,
    imageAlt: weddingExp.alt,
  },
  {
    number: '02',
    title: 'Corporate Events',
    subtitle:
      'Interactive live art experiences for corporate gatherings, brand activations and professional events.',
    description:
      'Designed for conferences, team offsites, and brand showcases. Guests gather naturally around the easel, sparking conversation and leaving with a personalized illustration on custom-branded stationery.',
    image: corpExp1.src,
    imageAlt: corpExp1.alt,
    secondaryImage: corpExp2.src,
    secondaryImageAlt: corpExp2.alt,
  },
  {
    number: '03',
    title: 'Private Events',
    subtitle: 'Unique entertainment for birthdays, parties and special occasions.',
    description:
      'Whether it is a milestone birthday, anniversary, or family gathering, live sketching adds warmth, laughter, and an unhurried creative focal point for guests of all ages.',
    image: privateExp.src,
    imageAlt: privateExp.alt,
  },
];

export interface VideoItem {
  id: string;
  src: string;
  title: string;
  category: string;
  description: string;
  featured?: boolean;
}

export const videos: VideoItem[] = [
  {
    id: 'live-events',
    src: './media/videos/live-caricature-events.mp4',
    title: 'Live Caricature in Motion',
    category: 'Weddings, Parties & Corporate',
    description:
      'Watch real-time ink strokes, expressive character details, and authentic guest reactions at live events.',
    featured: true,
  },
  {
    id: 'honeybee-story',
    src: './media/videos/husband-wife-honeybee.mp4',
    title: 'Her Little Honeybee',
    category: 'Couple Caricature',
    description:
      'A playful husband-and-wife caricature turning an inside joke into a custom illustrated keepsake.',
  },
  {
    id: 'wedding-story',
    src: './media/videos/wedding-caricature-story.mp4',
    title: 'Wedding Keepsake Moments',
    category: 'Wedding Entertainment',
    description:
      'Lighthearted storytelling and live caricature artistry elevating a wedding celebration.',
  },
];

export const heroImages = getImagesByPlacement('hero');
export const aboutImage = getImagesByPlacement('about')[0];
export const galleryItems = getImagesByPlacement('gallery');
