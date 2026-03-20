import { useState, useRef, useEffect } from 'react';

interface DateRangePickerProps {
  value: string;
  onChange: (value: string) => void;
}

const PRESETS = [
  { label: '최근 7일', getValue: () => {
    const end = new Date();
    const start = new Date();
    start.setDate(start.getDate() - 6);
    return `${formatDate(start)} ~ ${formatDate(end)}`;
  }},
  { label: '최근 14일', getValue: () => {
    const end = new Date();
    const start = new Date();
    start.setDate(start.getDate() - 13);
    return `${formatDate(start)} ~ ${formatDate(end)}`;
  }},
  { label: '최근 30일', getValue: () => {
    const end = new Date();
    const start = new Date();
    start.setDate(start.getDate() - 29);
    return `${formatDate(start)} ~ ${formatDate(end)}`;
  }},
  { label: '이번 달', getValue: () => {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    return `${formatDate(start)} ~ ${formatDate(now)}`;
  }},
];

function formatDate(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function DateRangePicker({ value, onChange }: DateRangePickerProps) {
  const [open, setOpen] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const parts = value.split(' ~ ');
    if (parts.length === 2) {
      setStartDate(parts[0].trim());
      setEndDate(parts[1].trim());
    }
  }, [value]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  const handleApply = () => {
    if (startDate && endDate) {
      onChange(`${startDate} ~ ${endDate}`);
      setOpen(false);
    }
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-2 rounded-m border border-z-line bg-z-input text-sm text-z-txt-02 hover:border-z-line-strong"
      >
        <span className="text-z-txt-03">기간</span>
        <span>{value}</span>
        <svg className="w-4 h-4 text-z-txt-03" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </button>
      {open && (
        <div className="absolute top-full left-0 mt-1 w-80 p-4 bg-white rounded-m shadow-lg border border-z-line z-50">
          <div className="space-y-2 mb-4">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                onClick={() => { onChange(p.getValue()); setOpen(false); }}
                className="block w-full text-left px-3 py-2 text-sm text-z-txt-02 hover:bg-z-input rounded"
              >
                {p.label}
              </button>
            ))}
          </div>
          <div className="flex gap-2 mb-4">
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="flex-1 h-9 px-2 rounded-m border border-z-line bg-z-input text-sm text-z-txt-02"
            />
            <span className="self-center text-z-txt-03">~</span>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="flex-1 h-9 px-2 rounded-m border border-z-line bg-z-input text-sm text-z-txt-02"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setOpen(false)}
              className="flex-1 py-2 text-sm border border-z-line bg-white rounded-m hover:bg-z-input text-z-txt-02"
            >
              취소
            </button>
            <button
              onClick={handleApply}
              className="flex-1 py-2 text-sm bg-z-blue-50 text-white rounded-m hover:bg-z-blue-40"
            >
              적용
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
