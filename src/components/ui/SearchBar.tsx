import { Input } from './Input';

type SearchBarProps = {
  onChange: (value: string) => void;
  placeholder?: string;
  value: string;
};

export function SearchBar({ onChange, placeholder = 'Buscar', value }: SearchBarProps) {
  return (
    <Input
      aria-label="Buscar"
      label="Buscar"
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      value={value}
    />
  );
}
