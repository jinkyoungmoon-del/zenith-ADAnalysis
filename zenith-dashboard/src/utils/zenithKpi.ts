import type { ZenithTableRow } from './zenithTable';
import type { ZenithKpiTotal } from '../schema/zenithTypes';
import type { ComputedKpi } from './kpi';

/** Compute KPI from filtered Zenith rows (for filtered view). */
export function computeKpiFromZenithRows(
  rows: ZenithTableRow[],
  goalQuantityMap?: Record<string, number>
): ComputedKpi {
  const budget = rows.reduce((s, r) => s + r.budget, 0);
  const impressions = rows.reduce((s, r) => s + r.impressions, 0);
  const clicks = rows.reduce((s, r) => s + r.clicks, 0);
  const effectiveDb = rows.reduce((s, r) => s + r.effectiveDb, 0);
  const spend = rows.reduce((s, r) => s + r.spend, 0);
  const revenue = rows.reduce((s, r) => s + r.revenue, 0);

  const ctr = impressions > 0 ? (clicks / impressions) * 100 : 0;
  const cpa = effectiveDb > 0 ? spend / effectiveDb : 0;
  const roas = spend > 0 ? (revenue / spend) * 100 : 0;

  let goalAchievement = roas;
  if (goalQuantityMap && Object.keys(goalQuantityMap).length > 0) {
    const totalGoal = rows.reduce((s, r) => s + (goalQuantityMap[r.id] ?? 0), 0);
    const totalActual = rows.reduce((s, r) => s + (goalQuantityMap[r.id] ? r.effectiveDb : 0), 0);
    if (totalGoal > 0) goalAchievement = (totalActual / totalGoal) * 100;
  }

  return {
    budget,
    impressions,
    clicks,
    conversions: effectiveDb,
    ctr,
    cpa,
    roas,
    goalAchievement,
  };
}

/** Get per-row goal achievement when goal quantity is set. */
export function getRowGoalAchievement(row: ZenithTableRow, goalQuantityMap?: Record<string, number>): number {
  const goal = goalQuantityMap?.[row.id];
  if (goal != null && goal > 0) return (row.effectiveDb / goal) * 100;
  return row.goalAchievement;
}

/** Convert ZenithKpiTotal to ComputedKpi for KpiGrid. */
export function zenithKpiToComputed(total: ZenithKpiTotal): ComputedKpi {
  return {
    budget: total.budget,
    impressions: total.impressions,
    clicks: total.clicks,
    conversions: total.effectiveDb,
    ctr: total.avgCtr,
    cpa: total.avgCpa,
    roas: total.profitRate,
    goalAchievement: total.profitRate,
  };
}
