import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavLink {
  href: string;
  label: string;
  active: boolean;
}

interface MobileMenuProps {
  links: NavLink[];
  gmailUrl: string;
  contactHref: string;
}

export default function MobileMenu({ links, gmailUrl, contactHref }: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  return (
    <div className="mobile-menu">
      <button
        type="button"
        className="icon-button mobile-menu__toggle"
        aria-expanded={open}
        aria-controls="mobile-menu-panel"
        aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
      </button>

      {open && (
        <div id="mobile-menu-panel" className="mobile-menu__panel">
          <nav aria-label="Navegación móvil" className="mobile-menu__nav">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="mobile-menu__link"
                aria-current={link.active ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={contactHref}
              className="mobile-menu__link"
              onClick={() => setOpen(false)}
            >
              Contacto
            </a>
            <a
              href={gmailUrl}
              className="button button--primary mobile-menu__cta"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              Escribir por Gmail
            </a>
          </nav>
        </div>
      )}
    </div>
  );
}
