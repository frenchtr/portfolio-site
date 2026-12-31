export interface RoleListItem {
  name: string;
  description: string;
  href: string;
  linkText: string;
}

export const roles = {
  production: {
    name: 'Production',
    description: 'Planning, risk management & leadership.',
    href: 'production.html',
    linkText: 'View my production experience ',
  },
  technicalDesign: {
    name: 'Technical Design',
    description: 'Gameplay systems, pipelines & tools.',
    href: 'technical-design.html',
    linkText: 'View my tech design experience',
  },
  devex: {
    name: 'DevEx',
    description: 'Automation, process improvement, and developer enablement.',
    href: 'devex.html',
    linkText: 'View my DevEx experience',
  },
} satisfies Record<string, RoleListItem>;
