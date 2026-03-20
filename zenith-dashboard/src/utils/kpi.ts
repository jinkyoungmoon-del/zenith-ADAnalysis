import type { AdEntity } from '../types';

export interface AggregatedKpi {
  budget: number;
  impressions: number;
  clicks: number;
  conversions: number;
}

export interface ComputedKpi extends AggregatedKpi {
  ctr: number;
  cpa: number;
  roas: number;
  goalAchievement: number;
}

export function aggregateKpi(data: AdEntity[]): AggregatedKpi {
  return data.reduce(
    (acc, row) => ({
      budget: acc.budget + row.budget,
      impressions: acc.impressions + row.impressions,
      clicks: acc.clicks + row.clicks,
      conversions: acc.conversions + row.conversions,
    }),
    { budget: 0, impressions: 0, clicks: 0, conversions: 0 }
  );
}

export function computeDerivedKpi(agg: AggregatedKpi): ComputedKpi {
  const ctr = agg.impressions > 0 ? (agg.clicks / agg.impressions) * 100 : 0;
  const cpa = agg.conversions > 0 ? agg.budget / agg.conversions : 0;
  const roas = agg.budget > 0 ? (agg.budget * 2.5) / agg.budget * 100 : 0;
  const goalAchievement = 85 + Math.random() * 20;
  return { ...agg, ctr, cpa, roas, goalAchievement };
}

export function computeKpi(data: AdEntity[]): ComputedKpi {
  const agg = aggregateKpi(data);
  return computeDerivedKpi(agg);
}
