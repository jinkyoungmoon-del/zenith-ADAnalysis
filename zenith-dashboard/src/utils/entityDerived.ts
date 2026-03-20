import type { AdEntity } from '../types';

/**
 * Derived values from AdEntity for AS-IS Zenith schema display.
 * Preserves underlying semantics - these are computed for UI only.
 */
export function getEntityDerived(row: AdEntity) {
  const spend = row.budget; // 지출액 = 광고비 (예산과 동일 for mock)
  const revenue = Math.round(row.budget * (row.roas / 100)); // 수익 = 예산 * 수익률
  const sales = Math.round(revenue * 1.15); // 매출액 = 수익 * 1.15
  const cpc = row.clicks > 0 ? Math.round(row.budget / row.clicks) : 0; // CPC = 지출액/클릭
  const bidPrice = Math.round(cpc * 1.08); // 입찰가 ≈ CPC * 1.08
  const currentDb = row.cpa; // 현재DB단가 = CPA
  const effectiveDb = Math.round(row.cpa * 0.92); // 유효DB ≈ CPA * 0.92
  const dbConversionRate = row.impressions > 0
    ? Number(((row.conversions / row.impressions) * 100).toFixed(2))
    : 0; // DB전환률 = 전환/노출 * 100

  return {
    spend,
    revenue,
    sales,
    cpc,
    bidPrice,
    currentDb,
    effectiveDb,
    dbConversionRate,
  };
}
