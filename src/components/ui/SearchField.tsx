import { Search } from 'lucide-react';
import { inputClass } from './styles.ts';

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder: string;
}

function SearchField({ value, onChange, label, placeholder }: SearchFieldProps) {
  return (
    <div className="relative w-full sm:w-80">
      <Search
        size={17}
        aria-hidden="true"
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
      />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label={label}
        placeholder={placeholder}
        className={`${inputClass} pl-10`}
      />
    </div>
  );
}

export default SearchField;
