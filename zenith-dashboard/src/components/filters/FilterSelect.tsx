type FilterOption = string | { value: string; label: string };

interface FilterSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: FilterOption[];
  placeholder?: string;
}

export function FilterSelect({ value, onChange, options, placeholder = '전체' }: FilterSelectProps) {
  const displayValue = value || '';
  const normalized = options.map((opt): { value: string; label: string } =>
    typeof opt === 'string' ? { value: opt, label: opt } : opt
  );
  return (
    <select
      value={displayValue}
      onChange={(e) => onChange(e.target.value)}
      className="h-9 px-3 rounded-m border border-z-line bg-z-input text-sm text-z-txt-01 focus:outline-none focus:ring-1 focus:ring-z-blue-40 focus:border-z-blue-40"
    >
      <option value="">{placeholder}</option>
      {normalized.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
