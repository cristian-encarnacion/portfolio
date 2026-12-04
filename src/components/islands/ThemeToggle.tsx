import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Almacenamiento no disponible: el tema sigue funcionando en la sesión.
    }
  }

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
