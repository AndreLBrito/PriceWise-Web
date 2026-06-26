import { Input } from './Input';

type DatePickerProps = {
  label: string;
  onChange: (value: string) => void;
  value: string;
};

export function DatePicker({ label, onChange, value }: DatePickerProps) {
  return (
    <Input
      label={label}
      onChange={(event) => onChange(event.target.value)}
      type="date"
      value={value}
    />
  );
}
