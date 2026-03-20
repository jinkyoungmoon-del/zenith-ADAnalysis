import type { ComputedKpi } from '../../utils/kpi';
import { KpiCard } from './KpiCard';

interface KpiGridProps {
  kpi: ComputedKpi;
  isLoading?: boolean;
}

const KPI_ITEMS = [
  { key: 'budget', label: '예산', unit: '만원', trend: 'up' as const, trendValue: '+3.2%' },
  { key: 'impressions', label: '노출수', unit: '', trend: 'up' as const, trendValue: '+12%' },
  { key: 'clicks', label: '링크클릭', unit: '', trend: 'up' as const, trendValue: '+8.1%' },
  { key: 'ctr', label: 'CTR', unit: '%', trend: 'down' as const, trendValue: '-0.2%' },
  { key: 'conversions', label: '유효DB', unit: '', trend: 'up' as const, trendValue: '+15%' },
  { key: 'cpa', label: '현재DB단가', unit: '만원', trend: 'down' as const, trendValue: '-5%' },
  { key: 'roas', label: '수익률', unit: '%', trend: 'up' as const, trendValue: '+7.3%' },
  { key: 'goalAchievement', label: '목표달성률', unit: '%', trend: 'up' as const, trendValue: '+2%' },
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

export function KpiGrid({ kpi, isLoading }: KpiGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
        {KPI_ITEMS.map((item) => (
          <div key={item.key} className="bg-white rounded-m border border-z-line p-3">
            <div className="h-3.5 w-12 bg-z-gray-02 rounded skeleton-pulse mb-2" />
            <div className="h-6 w-20 bg-z-gray-02 rounded skeleton-pulse" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
      {KPI_ITEMS.map((item) => (
        <KpiCard
          key={item.key}
          label={item.label}
          value={formatValue(kpi, item.key)}
          unit={item.unit}
          trend={item.trend}
          trendValue={item.trendValue}
        />
      ))}
    </div>
  );
}
