import type { ComputedKpi } from '../../utils/kpi';

interface MobileKpiSummaryProps {
  kpi: ComputedKpi;
  isLoading?: boolean;
}

const KPI_ITEMS = [
  { key: 'budget', label: '예산', unit: '만원' },
  { key: 'impressions', label: '노출', unit: '' },
  { key: 'clicks', label: '클릭', unit: '' },
  { key: 'ctr', label: 'CTR', unit: '%' },
  { key: 'conversions', label: '유효DB', unit: '' },
  { key: 'roas', label: '수익률', unit: '%' },
];

function formatValue(kpi: ComputedKpi, key: string): string {
  const v = kpi[key as keyof ComputedKpi];
  if (typeof v === 'number') {
    if (key === 'budget' || key === 'cpa') return (v / 10000).toFixed(0);
    if (key === 'impressions' || key === 'clicks' || key === 'conversions') return v.toLocaleString();
    return v.toFixed(key === 'ctr' ? 2 : 1);
  }
  return String(v);
}

export function MobileKpiSummary({ kpi, isLoading }: MobileKpiSummaryProps) {
  if (isLoading) {
    return (
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="shrink-0 w-20 h-16 rounded-m border border-z-line bg-white p-2">
            <div className="h-2.5 w-10 bg-z-gray-02 rounded skeleton-pulse mb-1" />
            <div className="h-4 w-14 bg-z-gray-02 rounded skeleton-pulse" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
      {KPI_ITEMS.map((item) => (
        <div
          key={item.key}
          className="shrink-0 w-20 rounded-m border border-z-line bg-white p-2"
        >
          <p className="text-[10px] font-medium text-z-txt-03 truncate">{item.label}</p>
          <p className="text-sm font-semibold text-z-txt-01 tabular-nums mt-0.5">
            {formatValue(kpi, item.key)}{item.unit}
          </p>
        </div>
      ))}
    </div>
  );
}
