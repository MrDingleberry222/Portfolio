// ─────────────────────────────────────────────────────────────
//  HOW TO ADD YOUR UI WORK (creations):
//  1. Copy one block below, paste it after the last one (don't
//     forget the comma between blocks)
//  2. Paste your image URL into the image: '...' line
//     (any direct image link works, e.g. imgur/postimg)
//     → local images: put the file in public/ and use
//       '/Portfolio/your-file.png'
//  3. Save — the site updates automatically
// ─────────────────────────────────────────────────────────────
export interface Creation {
  title: string;
  description: string;
  image: string;
  tags: string[];
}

export const creations: Creation[] = [
  {
    title: 'Cartoony Concept',
    description: 'Bold, playful visuals with a strong silhouette.',
    image: '',
    tags: ['UI', 'Cartoon'],
  },
  {
    title: 'Minimal UI',
    description: 'Clean layout and purpose-driven interface design.',
    image: '',
    tags: ['UI', 'Minimal'],
  },
  {
    title: 'Anime-inspired',
    description: 'Stylized composition with a refined, energetic mood.',
    image: '',
    tags: ['UI', 'Anime'],
  },
];

// ─────────────────────────────────────────────────────────────
//  REVIEWS — copy a block, fill in the client name and text
// ─────────────────────────────────────────────────────────────
export interface Review {
  name: string;
  text: string;
}

export const reviews: Review[] = [
  {
    name: 'Client One',
    text: 'Amazing work on the frame — clean, fast delivery, and it matched my style perfectly.',
  },
  {
    name: 'Client Two',
    text: 'Very easy to work with. The revisions were quick and the result was exactly what I wanted.',
  },
  {
    name: 'Client Three',
    text: 'Strong presence, minimal design. Would absolutely commission again.',
  },
];

// ─────────────────────────────────────────────────────────────
//  REVIEW PROOF — screenshots of your conversations/reviews.
//  Paste the image URL into the image: '...' line
// ─────────────────────────────────────────────────────────────
export interface Proof {
  title: string;
  image: string;
}

export const proofs: Proof[] = [
  { title: 'Proof 1', image: '' },
  { title: 'Proof 2', image: '' },
  { title: 'Proof 3', image: '' },
];

// ─────────────────────────────────────────────────────────────
//  PAYMENT METHODS — add or edit your payment options here
// ─────────────────────────────────────────────────────────────
export interface Payment {
  name: string;
  detail: string;
  link?: string;
}

export const payments: Payment[] = [
  { name: 'PayPal', detail: 'paypal.me/yourname', link: 'https://paypal.me/yourname' },
  { name: 'Wise', detail: 'your email here' },
  { name: 'Crypto (USDT)', detail: 'your wallet address here' },
];

// ─────────────────────────────────────────────────────────────
//  LINKS — replace the Twitter URL with your profile
// ─────────────────────────────────────────────────────────────
export const socials = {
  twitter: 'https://x.com/MrDBofficial',
  github: 'https://github.com/MrDingleberry222',
  discord: 'https://discord.com/users/1262601236327301142',
};