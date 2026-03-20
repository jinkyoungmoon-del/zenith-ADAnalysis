import type { AdEntity } from '../types';
import { getEntityDerived } from './entityDerived';

export type SortKey =
  | 'budget'
  | 'bidPrice'
  | 'currentDb'
  | 'effectiveDb'
  | 'spend'
  | 'revenue'
  | 'profitRate'
  | 'sales'
  | 'impressions'
  | 'clicks'
  | 'cpc'
  | 'ctr'
  | 'dbConversionRate'
  | 'goalAchievement'
  | 'updatedAt';

export type SortDir = 'asc' | 'desc';

export const SORT_OPTIONS: { key: SortKey; dir: SortDir; label: string }[] = [
  { key: 'budget', dir: 'desc', label: '예산 높은 순' },
  { key: 'spend', dir: 'desc', label: '지출액 높은 순' },
  { key: 'currentDb', dir: 'asc', label: '현재DB단가 낮은 순' },
  { key: 'profitRate', dir: 'desc', label: '수익률 높은 순' },
  { key: 'ctr', dir: 'desc', label: 'CTR 높은 순' },
  { key: 'impressions', dir: 'desc', label: '노출수 높은 순' },
  { key: 'updatedAt', dir: 'desc', label: '최근 업데이트 순' },
];

function getSortValue(row: AdEntity, key: SortKey): number | string {
  const d = getEntityDerived(row);
  switch (key) {
    case 'budget': return row.budget;
    case 'bidPrice': return d.bidPrice;
    case 'currentDb': return d.currentDb;
    case 'effectiveDb': return d.effectiveDb;
    case 'spend': return d.spend;
    case 'revenue': return d.revenue;
    case 'profitRate': return row.roas;
    case 'sales': return d.sales;
    case 'impressions': return row.impressions;
    case 'clicks': return row.clicks;
    case 'cpc': return d.cpc;
    case 'ctr': return row.ctr;
    case 'dbConversionRate': return d.dbConversionRate;
    case 'goalAchievement': return row.goalAchievement;
    case 'updatedAt': return parseInt(row.id.replace(/\D/g, ''), 10) || 0;
    default: return 0;
  }
}

export function sortAdEntities(data: AdEntity[], key: SortKey, dir: SortDir): AdEntity[] {
  return [...data].sort((a, b) => {
    const aVal = getSortValue(a, key);
    const bVal = getSortValue(b, key);
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return dir === 'asc' ? aVal - bVal : bVal - aVal;
    }
    return String(aVal).localeCompare(String(bVal), undefined, { numeric: true });
  });
}
