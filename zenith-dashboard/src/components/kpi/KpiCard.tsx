interface KpiCardProps {
  label: string;
  value: string | number;
  unit?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
}

export function KpiCard({ label, value, unit = '', trend, trendValue }: KpiCardProps) {
  const trendColor = trend === 'up' ? 'text-z-green-muted' : trend === 'down' ? 'text-z-red' : 'text-z-txt-03';
  const trendIcon = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '−';

  return (
    <div className="bg-white rounded-m border border-z-line p-3 transition-colors">
      <p className="text-[11px] font-medium text-z-txt-03 uppercase tracking-wide">{label}</p>
      <div className="mt-1 flex items-baseline gap-2">
        <span className="text-lg font-semibold text-z-txt-01">
          {typeof value === 'number' ? value.toLocaleString('ko-KR') : value}
          {unit}
        </span>
        {trendValue && (
          <span className={`text-sm ${trendColor}`}>
            {trendIcon} {trendValue}
          </span>
        )}
      </div>
    </div>
  );
}
