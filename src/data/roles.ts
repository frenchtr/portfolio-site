export interface RoleListItem {
  name: string;
  description: string;
  href: string;
  linkText: string;
}

export const roles = {
  production: {
    name: 'Production',
    description: 'For teams that need a producer. Shows 15 people on time.',
    href: 'production.html',
    linkText: 'See production work',
  },
  technicalDesign: {
    name: 'Technical Design',
    description: 'For teams that need systems and tools. Shows a shipped game.',
    href: 'technical-design.html',
    linkText: 'See Technical Design work',
  },
  devex: {
    name: 'DevEx',
    description: 'For teams that need tools and pipelines. Shows 30 → 5 min builds.',
    href: 'devex.html',
    linkText: 'See DevEx work',
  },
} satisfies Record<string, RoleListItem>;
