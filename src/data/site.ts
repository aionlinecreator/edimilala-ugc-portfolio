/**
 * Personal details and links live here so they can be updated without editing
 * page markup. Leave unknown contact URLs blank until they are confirmed.
 */
export const site = {
  name: 'Edi Milala',
  shortName: 'Edi Milala',
  role: 'AI & SaaS Product Demo Creator',
  title: 'I make AI products easier to understand.',
  description:
    'Edi Milala creates human-led AI and SaaS product demos, UGC-style ads, and short-form videos for technology brands.',
  siteUrl: 'https://edimilala-ugc.pages.dev',
  location: 'Based in Indonesia',
  availability: 'Available for remote collaborations worldwide',
  email: 'heloedimilala@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/edimilalaa/',
  instagramUrl: '',
  // The local video is optimized to remain below Cloudflare Pages' 25 MiB
  // single-asset limit. Replace this path only if you move the video elsewhere.
  kamiVideoPath: '/videos/kami-so-sample.mp4',
  ogImage: '/images/og-cover.jpg',
};

/**
 * Draft-only work is intentionally not rendered until the final videos exist.
 * Set `published: true` and add a poster/video path when UNO Global and
 * Freebuff edits are approved. Their type remains independent concept/spec work.
 */
export const upcomingIndependentSamples = [
  {
    brand: 'UNO Global',
    category: 'UGC-style product video',
    projectType: 'Independent concept / spec work',
    status: 'In production',
    published: false,
  },
  {
    brand: 'Freebuff',
    category: 'Creative product video',
    projectType: 'Independent concept / spec work',
    status: 'In production',
    published: false,
  },
];

export const nativeAcademyReels = [
  {
    label: 'Instagram Reel 01',
    url: 'https://www.instagram.com/reel/DY9nsucj15w/',
  },
  {
    label: 'Instagram Reel 02',
    url: 'https://www.instagram.com/reel/DXtnv1KiaBU/',
  },
];
