import type { BeliefData } from './home';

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
      project: 'Super Duper Siege · Juice Cube',
      title: 'A release cadence for a team that had none',
      text: 'The team worked on whatever people felt like, and releases were inconsistent. I pitched a regular cadence tied to shared goals, and built the tooling to keep it. The demo shipped on Steam and passed 1,200 downloads.',
      linkHref: 'work/super-duper-siege.html',
      linkText: 'Read the full story',
    },
    {
      project: 'RAPID DESCENT · DigiPen',
      title: 'A scope call that kept 15 people on time',
      text: 'Design was moving faster than art could keep up. I raised the gap, the team looked at why it existed, design cut scope, and art caught up. Every milestone landed on time.',
      linkHref: 'work/rapid-descent.html',
      linkText: 'Read the full story',
    },
    {
      project: 'Running Rampant · DigiPen',
      title: "Adopting another team's live game",
      text: "For my Senior project, I hired and led a team to take over another team's game and improve it under a live-services model. I kept us aligned on one shared goal: tangible experience that would help us get jobs.",
      linkHref: 'work/running-rampant.html',
      linkText: 'Read the full story',
    },
    {
      project: 'More production credits',
      title: 'Attrition, Ghost Mortem, and Color Clash',
      text: 'I produced a 10-person dungeon crawler team and a 10-person stealth adventure team, and first took the producer role on Color Clash. The details sit on the home page.',
      linkHref: 'index.html#work',
      linkText: 'See more credits on the home page',
    },
  ],
  technicalDesign: [
    {
      project: 'Horse Riding Classic · Steam',
      title: 'Horse Sense: helping players find apples',
      text: "Early playtests showed players were struggling to find apples. I designed and built the Horse Sense trail and the game's pathfinding system. The game shipped and sold 2,000+ copies.",
      linkHref: 'work/horse-riding-classic.html',
      linkText: 'Read the full story',
    },
    {
      project: 'Super Duper Siege · Juice Cube',
      title: 'Structure and tooling for a Steam demo',
      text: 'The team had no release rhythm. I proposed a two-week cadence and built the release tooling behind it. The demo shipped on Steam and passed 1,200 downloads.',
      linkHref: 'work/super-duper-siege.html',
      linkText: 'Read the full story',
    },
    {
      project: 'Gallivant · DigiPen',
      title: 'An all-in-one item creation tool',
      text: 'Making one item took about 5 minutes across scattered assets. My tool put everything on one screen, added checks that caught mistakes early, and cut the task to under 1 minute.',
      linkHref: 'index.html#tools',
      linkText: 'See the tool on the home page',
    },
    {
      project: 'RAPID DESCENT · DigiPen',
      title: 'Narrative sequences and audio tools',
      text: 'I implemented late-game narrative sequences and built the audio tools around them, turning story beats into lines, audio cues, and scenes that ran in Unity.',
      linkHref: 'index.html#work',
      linkText: 'See it on the home page',
    },
  ],
  devex: [
    {
      project: 'Super Duper Siege · Juice Cube',
      title: 'Release tooling for Steam on Windows and Mac',
      text: 'I planned the release strategy and built the automation across development, test, and production, then ran every release through it. I also proposed the two-week cadence that kept the team consistent.',
      linkHref: 'work/super-duper-siege.html',
      linkText: 'Read the full story',
    },
    {
      project: 'RAPID DESCENT · DigiPen',
      title: 'One button for the weekly build',
      text: 'A Unity build script turned a multi-step manual process into a five-minute build at the press of a button. It also collected art for portfolios, Jira cards, build notes, and dev logs.',
      linkHref: 'index.html#tools',
      linkText: 'See the tool on the home page',
    },
    {
      project: 'Gallivant · DigiPen',
      title: 'Item creation in under a minute',
      text: 'Designers used to spend about 5 minutes making each item by hand. My all-in-one tool cut that to under a minute and added checks that caught mistakes early.',
      linkHref: 'index.html#tools',
      linkText: 'See the tool on the home page',
    },
    {
      project: 'Attrition · DigiPen',
      title: 'A build that was always playable',
      text: 'I set up and maintained a CI/CD pipeline so there was always a playable build, and one broken change did not snowball into later work.',
      linkHref: 'index.html#tools',
      linkText: 'See it on the home page',
    },
  ],
} satisfies Record<'production' | 'technicalDesign' | 'devex', SystemCardData[]>;

export const roleBeliefs: Record<'production' | 'technicalDesign' | 'devex', BeliefData[]> = {
  production: [
    {
      number: '01',
      title: 'Ship the right thing.',
      text: 'On Super Duper Siege, I proposed a regular release and playtest cadence, planned one to two weeks ahead and tied to shared goals. The team agreed and kept to it. The demo shipped on Steam and passed 1,200 downloads.',
      linkHref: 'work/super-duper-siege.html',
      linkText: 'How we shipped the demo',
    },
    {
      number: '02',
      title: 'Start from the why.',
      text: 'On Running Rampant, our shared goal was tangible experience and jobs. I kept the team aligned on that goal and put the needs of the team over the needs of the game.',
      linkHref: 'work/running-rampant.html',
      linkText: "How we adopted another team's game",
    },
    {
      number: '03',
      title: 'Raise the hard call early.',
      text: 'On RAPID DESCENT, art fell behind design: levels were whiteboxed, and weapons had no models, VFX, or animations. I told the team we were in trouble and asked why the gap existed. Design cut scope, art caught up, and the deadline held.',
      linkHref: 'work/rapid-descent.html',
      linkText: 'How we closed the gap',
    },
  ],
  technicalDesign: [
    {
      number: '01',
      title: 'Build for the people who use it.',
      text: 'On Gallivant, I built an all-in-one item creation tool on one screen, made for anyone who creates content. Item creation went from about 5 minutes to under 1 minute, with checks that caught mistakes early.',
      linkHref: 'index.html#tools',
      linkText: 'See the tools I built',
    },
    {
      number: '02',
      title: 'Start from what players do.',
      text: 'On Horse Riding Classic, early playtests showed players were struggling to find apples. That problem led to Horse Sense, a trail that helped players find the apples scattered through the game.',
      linkHref: 'work/horse-riding-classic.html',
      linkText: 'How Horse Sense came about',
    },
    {
      number: '03',
      title: 'Make the path to release less painful.',
      text: 'On Super Duper Siege, I set up the release cadence and tooling that kept the team consistent and focused. The demo shipped on Steam and passed 1,200 downloads.',
      linkHref: 'work/super-duper-siege.html',
      linkText: 'How we shipped the demo',
    },
  ],
  devex: [
    {
      number: '01',
      title: 'Build tools people use.',
      text: 'On Gallivant, I built an all-in-one item creation tool on one screen, made for anyone who creates content. Item creation dropped from about 5 minutes to under 1 minute, with checks that caught mistakes early.',
      linkHref: 'index.html#tools',
      linkText: 'See the tools I built',
    },
    {
      number: '02',
      title: 'Automate the repeat work.',
      text: 'On RAPID DESCENT, I wrote a Unity build script that turned a multi-step process into one button. The weekly build went from about 30 minutes to about 5, and it collected art for portfolios, Jira cards, build notes, and dev logs.',
      linkHref: 'index.html#tools',
      linkText: 'See the build script',
    },
    {
      number: '03',
      title: 'Teach while building.',
      text: 'I teach by working next to people: shoulder surfing and whiteboards. On Super Duper Siege, I helped a teammate untangle a state machine and a character controller, and worked through status effects with another.',
      linkHref: 'index.html#approach',
      linkText: 'How I serve the team',
    },
  ],
};
