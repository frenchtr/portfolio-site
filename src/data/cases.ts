export interface CaseFact {
  term: string;
  description: string;
}

export interface AsideLink {
  href: string;
  text: string;
  external?: boolean;
}

export interface NextLink {
  kicker: string;
  title: string;
  href: string;
}

export interface CaseData {
  facts: CaseFact[];
  aside: { text: string; links: AsideLink[] };
  next: NextLink[];
}

export type CaseSlug =
  | 'super-duper-siege'
  | 'horse-riding-classic'
  | 'rapid-descent'
  | 'running-rampant'
  | 'telemetry-over-slopes'
  | 'super-duper-siege-wrong-audience';

export const cases: Record<CaseSlug, CaseData> = {
  'super-duper-siege': {
    facts: [
      { term: 'Roles', description: 'Senior Technical Designer, Juice Cube · May–Sep 2026' },
      { term: 'Team', description: '7 people across 4 disciplines' },
      {
        term: 'Owned',
        description:
          'Release strategy and automation pipelines · Unity Analytics and Cloud Services · gameplay features, bug triage, and tools',
      },
      {
        term: 'Constraints',
        description:
          'Team lacked structure early on · demo needed Windows and Mac builds across three environments',
      },
      { term: 'Tools', description: 'Unity, Steamworks, Unity Analytics, Unity Cloud Services' },
      {
        term: 'Outcomes',
        description:
          'Demo on Steam Sep 3, 2026 · 1,200+ downloads · releases every two weeks · full release planned Q1 2027',
      },
    ],
    aside: {
      text: 'I gave the team a release cadence it kept, and built the release path that made every release follow the same steps.',
      links: [
        {
          href: 'https://store.steampowered.com/app/5109660/Super_Duper_Siege_Demo/',
          text: 'Play the demo on Steam ↗',
          external: true,
        },
        {
          href: 'https://store.steampowered.com/app/4698100/Super_Duper_Siege/',
          text: 'Wishlist the full game ↗',
          external: true,
        },
        {
          href: 'super-duper-siege-wrong-audience.html',
          text: 'Related: built for the wrong audience →',
        },
      ],
    },
    next: [
      {
        kicker: 'Related article',
        title: 'Built for the wrong audience',
        href: 'super-duper-siege-wrong-audience.html',
      },
      { kicker: 'Next article', title: 'RAPID DESCENT', href: 'rapid-descent.html' },
    ],
  },
  'horse-riding-classic': {
    facts: [
      { term: 'Role', description: 'Technical Designer' },
      { term: 'Team', description: '7 people' },
      { term: 'Tools', description: 'Unity, C#' },
      {
        term: 'Status',
        description: 'Shipped on Steam, Feb 2026 · 2,000+ copies · 98% positive (Dec 2026)',
      },
    ],
    aside: {
      text: 'I listened to playtests, then built Horse Sense: a particle trail that helped players find the apples.',
      links: [
        {
          href: 'https://store.steampowered.com/app/4384880/Horse_Riding_Classic/',
          text: 'View on Steam ↗',
          external: true,
        },
        { href: '../index.html#work', text: 'All projects →' },
      ],
    },
    next: [
      { kicker: 'More articles', title: 'Super Duper Siege', href: 'super-duper-siege.html' },
      { kicker: 'More articles', title: 'RAPID DESCENT', href: 'rapid-descent.html' },
    ],
  },
  'rapid-descent': {
    facts: [
      { term: 'Roles', description: 'Technical Producer' },
      { term: 'Team', description: '15 people across four disciplines' },
      {
        term: 'Owned',
        description:
          'Schedule, Jira workflows, and weekly build · Definition of Done · narrative sequences and audio tools',
      },
      {
        term: 'Constraints',
        description:
          'Art fell behind design; levels were whiteboxed and weapons had no models, VFX, or animations',
      },
      { term: 'Tools', description: 'Unity, C#, Perforce, Jira, Confluence' },
      {
        term: 'Outcomes',
        description: 'Every milestone delivered on time · weekly build 30 → 5 min',
      },
    ],
    aside: {
      text: 'I named the design–art scope gap early, and helped the team cut scope so art could catch up without losing the deadline.',
      links: [
        { href: '../index.html#work', text: 'All projects →' },
        { href: 'super-duper-siege.html', text: 'Super Duper Siege →' },
        { href: 'running-rampant.html', text: 'Running Rampant →' },
      ],
    },
    next: [
      { kicker: 'Next article', title: 'Horse Riding Classic', href: 'horse-riding-classic.html' },
      { kicker: 'More articles', title: 'Super Duper Siege', href: 'super-duper-siege.html' },
    ],
  },
  'running-rampant': {
    facts: [
      { term: 'Role', description: 'Technical Producer' },
      { term: 'Team', description: '8 people across 2 disciplines' },
      { term: 'Tools', description: 'Unity, Jira' },
      {
        term: 'Status',
        description:
          'Development complete · Release candidate reached · Public release blocked by Google',
      },
    ],
    aside: {
      text: "I kept an 8-person team aligned on one shared goal while we adopted and improved another team's live game.",
      links: [
        { href: '../index.html#work', text: 'All projects →' },
        { href: 'super-duper-siege.html', text: 'Super Duper Siege →' },
        { href: 'rapid-descent.html', text: 'RAPID DESCENT →' },
        { href: 'telemetry-over-slopes.html', text: 'Why telemetry over slopes →' },
      ],
    },
    next: [
      { kicker: 'More articles', title: 'Super Duper Siege', href: 'super-duper-siege.html' },
      { kicker: 'More articles', title: 'RAPID DESCENT', href: 'rapid-descent.html' },
    ],
  },
  'telemetry-over-slopes': {
    facts: [
      { term: 'Role', description: 'Technical Producer' },
      { term: 'Team', description: '8 people across 2 disciplines' },
      { term: 'Project', description: 'Running Rampant · DigiPen' },
      {
        term: 'Status',
        description:
          'Development complete · Release candidate reached · Public release blocked by Google',
      },
    ],
    aside: {
      text: 'I asked the team to weigh what we would learn from slopes against what we would learn from telemetry and a real release. Telemetry won, and we dropped the slopes.',
      links: [
        { href: 'running-rampant.html', text: 'Running Rampant full story →' },
        { href: '../index.html#work', text: 'All projects →' },
        { href: 'super-duper-siege.html', text: 'Super Duper Siege →' },
      ],
    },
    next: [
      { kicker: 'More articles', title: 'Running Rampant', href: 'running-rampant.html' },
      { kicker: 'More articles', title: 'Super Duper Siege', href: 'super-duper-siege.html' },
    ],
  },
  'super-duper-siege-wrong-audience': {
    facts: [
      {
        term: 'Role',
        description: 'Senior Technical Designer, Juice Cube (May–Sep 2026)',
      },
      { term: 'Team', description: '7 people across 4 disciplines' },
      { term: 'Tools', description: 'Unity, C#, Steamworks' },
      {
        term: 'Status',
        description:
          'Demo shipped Sep 3, 2026 · 1,200+ downloads · Full release planned Q1 2027',
      },
    ],
    aside: {
      text: 'I helped the team question the exploration goal, and we moved our effort into the buildcrafting players actually wanted.',
      links: [
        { href: 'super-duper-siege.html', text: 'Related: the release cadence story →' },
        {
          href: 'https://store.steampowered.com/app/5109660/Super_Duper_Siege_Demo/',
          text: 'Play the demo on Steam ↗',
          external: true,
        },
      ],
    },
    next: [
      {
        kicker: 'Related article',
        title: 'The release cadence story',
        href: 'super-duper-siege.html',
      },
      { kicker: 'More articles', title: 'Horse Riding Classic', href: 'horse-riding-classic.html' },
    ],
  },
};
