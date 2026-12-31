export interface SystemCardData {
  project: string;
  title: string;
  text: string;
  linkHref: string;
  linkText: string;
}

export const systemCards = {
  production: [
    {
      project: 'RAPID DESCENT · DigiPen',
      title: '15 people, every milestone on time',
      text: 'Design was moving faster than art could keep up. Levels were whiteboxed, and weapons had no models, VFX, or animations. I told the team we were in trouble and asked why the gap existed. Design cut scope, art caught up, and every milestone landed on time.',
      linkHref: 'work/rapid-descent.html',
      linkText: 'How we closed the gap',
    },
    {
      project: 'Super Duper Siege · Juice Cube',
      title: 'A two-week release cadence the team kept',
      text: 'The team had no release rhythm and released when someone felt ready. I proposed a two-week cadence tied to shared goals, and built the tooling to keep it. The demo shipped on Steam and passed 1,200 downloads.',
      linkHref: 'work/super-duper-siege.html',
      linkText: 'How we shipped the demo',
    },
    {
      project: 'Running Rampant · DigiPen',
      title: '8 people, one shared goal',
      text: "I hired and led a team to take over another team's live game. We agreed on one shared goal: tangible experience and jobs. I kept that goal in front of the team every day, so each choice could be checked against it. We reached a release candidate. Public release is blocked by Google.",
      linkHref: 'work/running-rampant.html',
      linkText: 'How we kept the team aligned',
    },
  ],
  technicalDesign: [
    {
      project: 'Horse Riding Classic · Steam',
      title: 'Horse Sense: a trail that helps players find apples',
      text: 'Early playtests showed players could not find the apples. I built the pathfinding system and designed and built Horse Sense, a particle trail that pointed the way. The game shipped with 2,000+ copies sold and 98% positive reviews.',
      linkHref: 'work/horse-riding-classic.html',
      linkText: 'How I built Horse Sense',
    },
    {
      project: 'Gallivant · DigiPen',
      title: 'An item creation tool that fits on one screen',
      text: 'Making each item took about 5 minutes, using assets spread across the project. I built an all-in-one tool for anyone who creates content, with checks that catch mistakes early. Item creation went from about 5 minutes to under 1 minute.',
      linkHref: 'tools.html#gallivant',
      linkText: 'See the item tool',
    },
    {
      project: 'RAPID DESCENT · DigiPen',
      title: 'Narrative and audio tools for the late game',
      text: 'I implemented the late-game narrative sequences and built the audio tools around them. Story beats became lines, audio cues, and scenes that ran in Unity.',
      linkHref: 'work/rapid-descent.html#narrative',
      linkText: 'See the narrative tools',
    },
  ],
  devex: [
    {
      project: 'Super Duper Siege · Juice Cube',
      title: 'Release tooling for Steam on Windows and Mac',
      text: 'I planned the release strategy and built the pipeline across development, test, and production. I built a release once, then moved that same build through each stage. Every release ran through it. The demo shipped on Steam and passed 1,200 downloads.',
      linkHref: 'work/super-duper-siege.html#pipeline',
      linkText: 'How I built the release pipeline',
    },
    {
      project: 'RAPID DESCENT · DigiPen',
      title: 'One button for the weekly build',
      text: 'A Unity build script turned a multi-step manual job into one button. The weekly build went from about 30 minutes to about 5. It also gathered art for portfolios, Jira cards, build notes, and dev logs.',
      linkHref: 'tools.html#weekly-build',
      linkText: 'See the build script',
    },
    {
      project: 'GDIT · 2018–2021',
      title: 'The Scripting Guy: automation for a real service desk',
      text: 'I taught myself PowerShell on the job. Service Desk staff used to fix user accounts in Active Directory by hand. I built a script with a screen where they entered the data, and the script checked it against business rules.',
      linkHref: 'tools.html#gdit',
      linkText: 'See the Active Directory script',
    },
  ],
} satisfies Record<'production' | 'technicalDesign' | 'devex', SystemCardData[]>;
