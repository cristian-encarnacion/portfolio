const rawBase = import.meta.env.BASE_URL || '/';

export const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

export function withBase(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  return `${base}${path.replace(/^\/+/, '')}`;
}

export function stripBase(pathname: string): string {
  const prefix = base.replace(/\/$/, '');
  const stripped =
    prefix && pathname.startsWith(prefix) ? pathname.slice(prefix.length) : pathname;
  return stripped.startsWith('/') ? stripped : `/${stripped}`;
}

export function isActive(currentPathname: string, href: string): boolean {
  const current = stripBase(currentPathname).replace(/\/+$/, '') || '/';
  const target = href.replace(/\/+$/, '') || '/';

  if (target === '/') return current === '/';
  return current === target || current.startsWith(`${target}/`);
}
