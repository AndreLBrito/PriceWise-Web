import { Input } from './Input';

type CurrencyFieldProps = {
  error?: string;
  label: string;
  name?: string;
};

export function CurrencyField({ error, label, name }: CurrencyFieldProps) {
  return <Input error={error} label={label} name={name} step="0.01" type="number" />;
}
