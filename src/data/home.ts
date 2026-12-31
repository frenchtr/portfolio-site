export interface ProjectFact {
  term: string;
  value: string;
}

export interface ProjectLink {
  text: string;
  href: string;
  external?: boolean;
}

export interface ProjectMedia {
  videoSrc: string;
  poster: string;
  ariaLabel: string;
  mediaTag: string;
  fallbackUrl?: string;
  fallbackLabel?: string;
}

export interface HomeProject {
  layout: 'media-first' | 'body-first';
  kicker: string;
  title: string;
  pitch: string;
  facts: ProjectFact[];
  keyContribution: string;
  links: ProjectLink[];
  media: ProjectMedia;
}

export interface ToolCardData {
  metric: { from?: string; to: string };
  title: string;
  text: string;
  source: string;
}

export interface CreditData {
  name: string;
  meta: string;
  result: string;
}

export interface BeliefData {
  number: string;
  title: string;
  text: string;
  linkHref: string;
  linkText: string;
}

const sdsDemo = 'https://store.steampowered.com/app/5109660/Super_Duper_Siege_Demo/';
const hrcSteam = 'https://store.steampowered.com/app/4384880/Horse_Riding_Classic/';

export const homeProjects: HomeProject[] = [
  {
    layout: 'media-first',
    kicker: 'Demo on Steam · Sep 2026',
    title: 'Super Duper Siege',
    pitch:
      'An open-world tower defense roguelike where players build crazy combos, reclaim their kingdom, and fight off the Super Worm.',
    facts: [
      { term: 'Roles', value: 'Senior Technical Designer' },
      { term: 'Team', value: '7 people, 4 disciplines' },
      {
        term: 'Owned',
        value:
          'Release pipeline, Unity Analytics & Cloud Service, decrees and abilities systems',
      },
      {
        term: 'Constraints',
        value: 'Indie studio without funding, mostly junior devs with limited experience',
      },
      {
        term: 'Tools',
        value: 'Unity, Steamworks, Unity Analytics, Unity Gaming Services',
      },
      { term: 'Outcomes', value: 'Demo on Steam · 1,200+ downloads' },
    ],
    keyContribution:
      'Our team lacked structure early on, so I pitched a release cadence and built tooling to keep us consistent and focused.',
    links: [
      { text: 'Read the full story', href: 'work/super-duper-siege.html' },
      { text: 'Play the demo on Steam', href: sdsDemo, external: true },
    ],
    media: {
      videoSrc: 'assets/sds-clip.mp4',
      poster: 'assets/sds-screen-1.jpg',
      ariaLabel: 'Muted gameplay clip from the Super Duper Siege demo trailer.',
      mediaTag: 'Super Duper Siege - Demo Trailer',
      fallbackUrl: sdsDemo,
      fallbackLabel: 'Watch the demo trailer on Steam',
    },
  },
  {
    layout: 'body-first',
    kicker: 'Shipped on Steam · Feb 2026',
    title: 'Horse Riding Classic',
    pitch:
      'A collectathon where players fly around on their horse in search of apples, love, and an end to tyranny.',
    facts: [
      { term: 'Roles', value: 'Technical Designer' },
      { term: 'Team', value: '7 people' },
      {
        term: 'Owned',
        value:
          '"Apple Sense" pathfinding system for locating collectibles, various cinematic sequences',
      },
      { term: 'Constraints', value: '3 week deadline, zero budget, no formal dev process' },
      { term: 'Tools', value: 'Unity' },
      {
        term: 'Outcomes',
        value: 'Shipped on Steam, Feb 2026 · 2,000+ copies · 98% positive',
      },
    ],
    keyContribution:
      'Early playtests showed players were struggling to find apples in our world, so I designed and built an ability that would help players sniff out the most elusive of apples.',
    links: [
      { text: 'Read the full story', href: 'work/horse-riding-classic.html' },
      { text: 'View on Steam', href: hrcSteam, external: true },
    ],
    media: {
      videoSrc: 'assets/hrc-clip.mp4',
      poster: 'assets/hrc-poster.jpg',
      ariaLabel: 'Muted gameplay clip from the Horse Riding Classic trailer.',
      mediaTag: 'Horse Riding Classic - Muted clip',
      fallbackUrl: hrcSteam,
      fallbackLabel: 'Watch the trailer on Steam',
    },
  },
  {
    layout: 'media-first',
    kicker: 'Student project · 2025–2026',
    title: 'RAPID DESCENT',
    pitch:
      'A first-person movement shooter set in a corporate "Spacescraper" you can\'t seem to escape. Your boss just won\'t take a hint.',
    facts: [
      { term: 'Roles', value: 'Technical Producer' },
      { term: 'Team', value: '15 people, 4 disciplines' },
      {
        term: 'Owned',
        value:
          'Scheduling & reporting, backlog, Jira workflows, narrative sequences, and audio tooling',
      },
      {
        term: 'Constraints',
        value:
          'Restricted access to CI/CD tooling, team health issues, demands from other classes on the team',
      },
      { term: 'Tools', value: 'Unity, C#, Perforce, Jira, Wwise' },
      { term: 'Outcomes', value: 'Achieved all milestones on time, weekly build 30 → 5 min' },
    ],
    keyContribution:
      'Our design team was moving way faster than our art team could keep up, so I asked the team to do the hard thing and cut our scope so we could ship the game.',
    links: [{ text: 'Read the full story', href: 'work/rapid-descent.html' }],
    media: {
      videoSrc: 'assets/rapid-descent-clip.mp4',
      poster: 'assets/rapid-descent-poster.jpg',
      ariaLabel: 'Muted gameplay clip from the RAPID DESCENT trailer.',
      mediaTag: 'Muted clip · 0:18 · from the trailer',
    },
  },
];

export const homeTools: ToolCardData[] = [
  {
    metric: { from: '30 min', to: '5 min' },
    title: 'Weekly build script · RAPID DESCENT',
    text: 'One button replaced our multi-step build process, improving consistency, reducing bugs, and dramatically reducing our build time.',
    source: 'Unity · C# · Perforce',
  },
  {
    metric: { from: '~5 min', to: 'under 1 min' },
    title: 'Item Editor · Gallivant',
    text: 'Designers used to spend about 5 minutes making each item from assets scattered across the project. My tool cut that to under a minute and added checks that caught mistakes early.',
    source: 'Unity · C# · 4-person team',
  },
  {
    metric: { to: '3 environments' },
    title: 'Release pipeline · Super Duper Siege',
    text: 'I automated the release path to Steam for dev, playtest, and production builds supporting Windows and Mac, and ran every release through it.',
    source: 'Steamworks · Windows · macOS',
  },
  {
    metric: { to: 'Always playable' },
    title: 'CI pipeline · Attrition',
    text: 'I set up and maintained a CI/CD pipeline so there was always a playable build, and one broken change didn’t snowball into later work.',
    source: 'GitHub Actions · Butler · Unity',
  },
];

export const homeCredits: CreditData[] = [
  {
    name: 'Gallivant',
    meta: 'Student project · Technical Designer · 4 people',
    result:
      "Bullet hell platformer with rich narrative. Built the all-in-one item editor. Reduced item creation time from 5min → 1min. Led the game's narrative direction.",
  },
  {
    name: 'Ghost Mortem',
    meta: 'Student project · Jan 2025 · Primary producer · 10 people · 2 months · Unreal',
    result:
      'Third-person stealth adventure. I ran production alongside an Art Producer: planning meetings, stand-ups, and managing the backlog.',
  },
  {
    name: 'Attrition',
    meta: 'Student project · Dec 2024 · Producer · 9 designers (10 people) · 3 weeks',
    result:
      'Third-person dungeon crawler. Ran production, and set up CI so there was always a playable build.',
  },
  {
    name: 'Color Clash',
    meta: 'Student project · Producer and gameplay programmer · 3 people',
    result:
      "Top-down shooter about splashing color around and making a mess of the place. Primary gameplay programmer. I built systems that other designers could use to visually author content and tweak the game's balance.",
  },
];

export const homeBeliefs: BeliefData[] = [
  {
    number: '01',
    title: 'Start with why.',
    text: 'I believe in outcome-oriented development, and in organizations that have a clear purpose. On Running Rampant, I helped the team keep their shared goal in sight and Make Good Decisions™ that would bring them closer to it.',
    linkHref: 'work/telemetry-over-slopes.html',
    linkText: 'Why telemetry was more important than sloped terrain',
  },
  {
    number: '02',
    title: 'Play support.',
    text: "I'm a Swiss Army knife on a team. I recognize work that isn't getting done and fill in the gaps. I also love teaching and coaching others; I believe in leaving my teammates better off than I found them.",
    linkHref: 'testimonials.html',
    linkText: 'Testimonials from people who have worked with me',
  },
  {
    number: '03',
    title: 'Ship the right thing.',
    text: "It's easy to get lost in the weeds of development. I help keep teams focused on solving the right problems and building the right things for the right people.",
    linkHref: 'work/super-duper-siege-wrong-audience.html',
    linkText: 'Why Super Duper Siege was built for the wrong audience',
  },
];
