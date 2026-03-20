import type { ColumnKey } from './columns';
import type { ChartType } from '../data/chartData';

export const METRIC_TO_CHART: Partial<Record<ColumnKey, ChartType>> = {
  budget: 'spend',
  bidPrice: 'spend',
  currentDb: 'db_dual',
  effectiveDb: 'db_dual',
  spend: 'spend',
  revenue: 'revenue',
  profitRate: 'profit_rate',
  sales: 'sales',
  impressions: 'clicks_impressions',
  clicks: 'clicks_impressions',
  cpc: 'cpc_ctr',
  ctr: 'cpc_ctr',
  dbConversionRate: 'profit_rate',
};

export function getChartTypeForMetric(metricKey: ColumnKey): ChartType | null {
  return METRIC_TO_CHART[metricKey] ?? null;
}
