import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { NavLinkItem } from '../../lib/utils/nav';

interface MobileMenuProps {
  links: readonly NavLinkItem[];
  gmailUrl: string;
  contactHref: string;
}

export default function MobileMenu({ links, gmailUrl, contactHref }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  return (
    <div className="mobile-menu">
      <button
        ref={toggleRef}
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
