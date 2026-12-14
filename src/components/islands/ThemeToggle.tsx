import { Moon, Sun } from 'lucide-react';
import { toggleTheme } from '../../lib/client/theme';

export default function ThemeToggle() {
  return (
    <button
      type="button"
      className="icon-button theme-toggle"
      onClick={toggleTheme}
      aria-label="Cambiar entre tema claro y oscuro"
      title="Cambiar tema"
    >
      <span className="theme-toggle__option theme-toggle__option--light">
        <Sun size={16} aria-hidden="true" />
        <span>Claro</span>
      </span>
      <span className="theme-toggle__option theme-toggle__option--dark">
        <Moon size={16} aria-hidden="true" />
        <span>Oscuro</span>
      </span>
    </button>
  );
}
