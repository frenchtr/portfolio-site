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
        kicker: 'Production · How I run releases',
        title: 'See how I keep a team shipping',
        href: '../production.html#work',
      },
      {
        kicker: 'DevEx · How I build release pipelines',
        title: 'See the tools and pipelines I build',
        href: '../devex.html#work',
      },
      {
        kicker: 'Related article',
        title: 'Built for the wrong audience',
        href: 'super-duper-siege-wrong-audience.html',
      },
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
        { href: '../technical-design.html#work', text: 'More design stories →' },
      ],
    },
    next: [
      {
        kicker: 'Technical Design · Systems and tools',
        title: 'See the systems and tools I build',
        href: '../technical-design.html#work',
      },
      {
        kicker: 'Another story',
        title: 'Super Duper Siege: how I shipped a demo',
        href: 'super-duper-siege.html',
      },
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
        { href: '../production.html#work', text: 'More production stories →' },
        { href: 'super-duper-siege.html', text: 'Super Duper Siege →' },
        { href: 'running-rampant.html', text: 'Running Rampant →' },
      ],
    },
    next: [
      {
        kicker: 'Production · How I run production',
        title: 'See how I keep a team on time',
        href: '../production.html#work',
      },
      {
        kicker: 'DevEx · Builds and tools',
        title: 'See how I cut repeat work',
        href: '../devex.html#work',
      },
      {
        kicker: 'Technical Design · Systems and tools',
        title: 'See how I build tools for content',
        href: '../technical-design.html#work',
      },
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
        { href: '../production.html#work', text: 'More production stories →' },
        { href: 'super-duper-siege.html', text: 'Super Duper Siege →' },
        { href: 'rapid-descent.html', text: 'RAPID DESCENT →' },
        { href: 'telemetry-over-slopes.html', text: 'Why telemetry over slopes →' },
      ],
    },
    next: [
      {
        kicker: 'Production · How I run production',
        title: 'See how I keep a team aligned',
        href: '../production.html#work',
      },
      {
        kicker: 'Related article',
        title: 'Why telemetry over slopes',
        href: 'telemetry-over-slopes.html',
      },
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
        { href: '../production.html#work', text: 'More production stories →' },
        { href: 'super-duper-siege.html', text: 'Super Duper Siege →' },
      ],
    },
    next: [
      {
        kicker: 'Production · How I run production',
        title: 'See how I keep a team aligned',
        href: '../production.html#work',
      },
      {
        kicker: 'Full story',
        title: 'Running Rampant',
        href: 'running-rampant.html',
      },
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
        kicker: 'Production · Ship the right thing',
        title: 'See how I keep a team shipping',
        href: '../production.html#work',
      },
      {
        kicker: 'Technical Design · Systems and tools',
        title: 'See more of my design work',
        href: '../technical-design.html#work',
      },
      {
        kicker: 'Related article',
        title: 'The release cadence story',
        href: 'super-duper-siege.html',
      },
    ],
  },
};
