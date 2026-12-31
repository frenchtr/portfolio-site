export interface ProofItem {
  value: string;
  caption: string;
}

export const proof = {
  home: [
    { value: '2 shipped titles', caption: 'Horse Riding Classic, Super Duper Siege' },
    { value: '2000+ copies sold', caption: 'Horse Riding Classic' },
    { value: '98% positive reviews', caption: 'Horse Riding Classic' },
    { value: '1200+ downloads', caption: 'Super Duper Siege (Demo)' },
  ],
  production: [
    { value: '15 people', caption: 'on my largest team, across four disciplines' },
    { value: 'On time', caption: 'every milestone on RAPID DESCENT, Sep 2025–Apr 2026' },
    { value: '1,200+', caption: 'downloads of the Super Duper Siege demo, shipped Sep 2026' },
    { value: 'PSM I', caption: 'Professional Scrum Master I, certified in 2021' },
  ],
  technicalDesign: [
    { value: '2,000+', caption: 'copies of Horse Riding Classic sold' },
    { value: '98%', caption: 'positive reviews on Horse Riding Classic, Dec 2026' },
    { value: '5 → 1 min', caption: 'item creation with my Gallivant tool' },
    { value: '1,200+', caption: 'downloads of the Super Duper Siege demo' },
  ],
  devex: [
    { value: '30 → 5 min', caption: 'weekly build time after I wrote the build script' },
    { value: '5 → 1 min', caption: 'item creation with my Gallivant tool' },
    { value: '3 stages', caption: 'development, test, and production for Steam on Windows and Mac' },
    { value: '10+ years', caption: 'in IT before I moved into games' },
  ],
} satisfies Record<'home' | 'production' | 'technicalDesign' | 'devex', ProofItem[]>;
