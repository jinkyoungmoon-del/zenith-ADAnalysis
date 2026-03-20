import { useState, useRef, useEffect } from 'react';

export interface MultiSelectOption {
  value: string;
  label: string;
}

interface SearchableMultiSelectProps {
  value: string[];
  onChange: (value: string[]) => void;
  options: MultiSelectOption[];
  placeholder?: string;
  maxChips?: number;
}

export function SearchableMultiSelect({
  value,
  onChange,
  options,
  placeholder = '선택',
  maxChips = 3,
}: SearchableMultiSelectProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  const filtered = options.filter(
    (o) =>
      !search.trim() ||
      o.label.toLowerCase().includes(search.toLowerCase()) ||
      o.value.toLowerCase().includes(search.toLowerCase())
  );

  const toggle = (opt: MultiSelectOption) => {
    const next = value.includes(opt.value)
      ? value.filter((v) => v !== opt.value)
      : [...value, opt.value];
    onChange(next);
  };

  const selectAll = () => {
    const allValues = filtered.map((o) => o.value);
    const next = [...new Set([...value, ...allValues])];
    onChange(next);
  };

  const clearAll = () => {
    onChange([]);
  };

  const summary =
    value.length === 0
      ? placeholder
      : value.length <= maxChips
        ? value
            .map((v) => options.find((o) => o.value === v)?.label ?? v)
            .join(', ')
        : `${value.length}개 선택`;

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`h-9 min-w-[120px] max-w-[220px] px-3 rounded-m border text-left text-sm flex items-center justify-between gap-2 ${
          open
            ? 'border-z-blue-40 bg-white'
            : 'border-z-line bg-z-input text-z-txt-02 hover:border-z-line-strong'
        }`}
      >
        <span className="truncate">{summary}</span>
        <svg
          className={`w-4 h-4 shrink-0 text-z-txt-03 transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="absolute left-0 top-full mt-1 w-64 max-h-72 bg-white rounded-m border border-z-line shadow-lg z-50 flex flex-col overflow-hidden">
          <div className="p-2 border-b border-z-line">
            <input
              type="search"
              placeholder="검색..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-8 px-2 rounded border border-z-line bg-z-input text-sm text-z-txt-01 placeholder:text-z-txt-03 focus:outline-none focus:ring-1 focus:ring-z-blue-40 focus:border-z-blue-40"
            />
          </div>
          <div className="flex gap-1 p-2 border-b border-z-line">
            <button
              type="button"
              onClick={selectAll}
              className="text-xs text-z-blue-50 hover:underline"
            >
              전체 선택
            </button>
            <span className="text-z-gray-02">|</span>
            <button type="button" onClick={clearAll} className="text-xs text-z-txt-03 hover:underline">
              선택 해제
            </button>
          </div>
          <div className="overflow-y-auto max-h-48 py-1">
            {filtered.map((opt) => {
              const checked = value.includes(opt.value);
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => toggle(opt)}
                  className={`w-full text-left px-3 py-2 text-sm flex items-center gap-2 hover:bg-z-input ${
                    checked ? 'bg-z-blue-10 text-z-blue-50' : 'text-z-txt-02'
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                      checked ? 'bg-z-blue-50 border-z-blue-50' : 'border-z-gray-02'
                    }`}
                  >
                    {checked && (
                      <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </span>
                  {opt.label}
                </button>
              );
            })}
            {filtered.length === 0 && (
              <div className="px-3 py-4 text-sm text-z-txt-03 text-center">검색 결과 없음</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
