import { Search, X } from 'lucide-react';

interface SearchFieldProps {
  value: string;
  onChange: (nextValue: string) => void;
  placeholder: string;
  ariaLabel: string;
}

export default function SearchField({
  value,
  onChange,
  placeholder,
  ariaLabel,
}: SearchFieldProps) {
  return (
    <div className="search-field">
      <Search size={16} aria-hidden="true" className="search-field__icon" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="search-field__input"
      />
      {value && (
        <button
          type="button"
          className="search-field__clear"
          onClick={() => onChange('')}
          aria-label="Limpiar búsqueda"
        >
          <X size={14} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
