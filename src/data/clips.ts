export interface HeroClip {
  variant?: 'hrc' | 'sds';
  videoSrc: string;
  poster: string;
  ariaLabel: string;
  caption: string;
  mediaTag: string;
  fallbackUrl?: string;
  fallbackLabel?: string;
}

const sdsSteam = 'https://store.steampowered.com/app/5109660/Super_Duper_Siege_Demo/';
const hrcSteam = 'https://store.steampowered.com/app/4384880/Horse_Riding_Classic/';

export const heroClips = {
  homeHrc: {
    variant: 'hrc',
    videoSrc: 'assets/hrc-clip.mp4',
    poster: 'assets/hrc-poster.jpg',
    ariaLabel: 'Muted gameplay clip from the Horse Riding Classic trailer.',
    caption: '2,000+ copies sold',
    mediaTag: 'Horse Riding Classic',
    fallbackUrl: hrcSteam,
    fallbackLabel: 'Watch the trailer on Steam',
  },
  homeSds: {
    variant: 'sds',
    videoSrc: 'assets/sds-clip.mp4',
    poster: 'assets/sds-screen-1.jpg',
    ariaLabel: 'Muted gameplay clip from the Super Duper Siege demo trailer.',
    caption: 'Demo available on Steam!',
    mediaTag: 'Super Duper Siege',
    fallbackUrl: sdsSteam,
    fallbackLabel: 'Watch the demo trailer on Steam',
  },
  production: {
    videoSrc: 'assets/rapid-descent-clip.mp4',
    poster: 'assets/rapid-descent-poster.jpg',
    ariaLabel: 'Muted gameplay clip from the RAPID DESCENT trailer.',
    caption: 'RAPID DESCENT · every milestone on time.',
    mediaTag: 'Trailer clip · muted',
  },
  technicalDesign: {
    videoSrc: 'assets/sds-clip.mp4',
    poster: 'assets/sds-screen-1.jpg',
    ariaLabel: 'Muted gameplay clip from the Super Duper Siege demo trailer.',
    caption: 'Shipped on Steam · 1,200+ downloads.',
    mediaTag: 'Demo clip · muted',
    fallbackUrl: sdsSteam,
    fallbackLabel: 'Watch the demo trailer on Steam',
  },
  devex: {
    videoSrc: 'assets/sds-clip.mp4',
    poster: 'assets/sds-screen-1.jpg',
    ariaLabel: 'Muted gameplay clip from the Super Duper Siege demo trailer.',
    caption: 'Shipped on Steam · 1,200+ downloads.',
    mediaTag: 'Demo clip · muted',
    fallbackUrl: sdsSteam,
    fallbackLabel: 'Watch the demo trailer on Steam',
  },
} satisfies Record<string, HeroClip>;
