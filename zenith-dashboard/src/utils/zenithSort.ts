import type { SortKey, SortDir } from './sort';
import type { ZenithTableRow } from './zenithTable';

function getSortValue(row: ZenithTableRow, key: SortKey): number | string {
  switch (key) {
    case 'budget': return row.budget;
    case 'bidPrice': return row.bidPrice;
    case 'currentDb': return row.currentDb;
    case 'effectiveDb': return row.effectiveDb;
    case 'spend': return row.spend;
    case 'revenue': return row.revenue;
    case 'profitRate': return row.profitRate;
    case 'sales': return row.sales;
    case 'impressions': return row.impressions;
    case 'clicks': return row.clicks;
    case 'cpc': return row.cpc;
    case 'ctr': return row.ctr;
    case 'dbConversionRate': return row.dbConversionRate;
    case 'goalAchievement': return row.goalAchievement;
    case 'updatedAt': return parseInt(row.id.replace(/\D/g, ''), 10) || 0;
    default: return 0;
  }
}

export function sortZenithRows(
  data: ZenithTableRow[],
  key: SortKey,
  dir: SortDir
): ZenithTableRow[] {
  return [...data].sort((a, b) => {
    const aVal = getSortValue(a, key);
    const bVal = getSortValue(b, key);
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return dir === 'asc' ? aVal - bVal : bVal - aVal;
    }
    return String(aVal).localeCompare(String(bVal), undefined, { numeric: true });
  });
}
