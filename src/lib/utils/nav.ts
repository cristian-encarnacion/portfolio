export interface NavLinkItem {
  href: string;
  label: string;
  active?: boolean;
}

export const navLinks: readonly NavLinkItem[] = [
  { href: '/', label: 'Inicio' },
  { href: '/proyectos/', label: 'Proyectos' },
  { href: '/experiencia/', label: 'Experiencia' },
];
