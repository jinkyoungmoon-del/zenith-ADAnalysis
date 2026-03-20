/**
 * AS-IS Zenith table column schema.
 * Column keys map to AdEntity fields or derived values.
 */
export const FIXED_COLUMNS = ['checkbox', 'title', 'actions'] as const;
export const DRAGGABLE_COLUMNS = [
  'media',
  'status',
  'budget',
  'bidPrice',
  'currentDb',
  'effectiveDb',
  'spend',
  'revenue',
  'profitRate',
  'sales',
  'impressions',
  'clicks',
  'cpc',
  'ctr',
  'dbConversionRate',
  'advertiser',
  'goalAchievement',
] as const;

export type ColumnKey = typeof FIXED_COLUMNS[number] | typeof DRAGGABLE_COLUMNS[number];

export const DEFAULT_COLUMN_ORDER: ColumnKey[] = [
  'checkbox',
  'title',
  'media',
  'status',
  'budget',
  'bidPrice',
  'currentDb',
  'effectiveDb',
  'spend',
  'revenue',
  'profitRate',
  'sales',
  'impressions',
  'clicks',
  'cpc',
  'ctr',
  'dbConversionRate',
  'actions',
];

const COLUMN_LABELS: Record<string, string> = {
  checkbox: '',
  title: '제목',
  media: '매체',
  status: '상태',
  budget: '예산',
  bidPrice: '입찰가',
  currentDb: '현재DB단가',
  effectiveDb: '유효DB',
  spend: '지출액',
  revenue: '수익',
  profitRate: '수익률',
  sales: '매출액',
  impressions: '노출수',
  clicks: '링크클릭',
  cpc: 'CPC',
  ctr: 'CTR',
  dbConversionRate: 'DB전환률',
  advertiser: '광고주',
  goalAchievement: '목표달성률',
  actions: '',
};

export function getColumnLabel(key: string): string {
  return COLUMN_LABELS[key] ?? key;
}

/** Column width hints for table layout. Text columns wider, numeric narrower. */
export const COLUMN_WIDTHS: Record<string, string> = {
  checkbox: '2.5rem',
  title: '220px',
  media: '3.5rem',
  status: '4rem',
  budget: '6.5rem',
  bidPrice: '6rem',
  currentDb: '6.5rem',
  effectiveDb: '5rem',
  spend: '7rem',
  revenue: '7rem',
  profitRate: '5.5rem',
  sales: '7rem',
  impressions: '6rem',
  clicks: '5rem',
  cpc: '5rem',
  ctr: '4rem',
  dbConversionRate: '6rem',
  advertiser: '140px',
  goalAchievement: '6rem',
  actions: '2.5rem',
};

export const CLICKABLE_METRIC_COLUMNS: ColumnKey[] = [
  'budget',
  'bidPrice',
  'currentDb',
  'effectiveDb',
  'spend',
  'revenue',
  'profitRate',
  'sales',
  'impressions',
  'clicks',
  'cpc',
  'ctr',
  'dbConversionRate',
];

const STORAGE_KEY = 'zenith-table-column-order';

export function loadColumnOrder(): ColumnKey[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as string[];
      if (Array.isArray(parsed)) {
        const valid = parsed.filter((k) => DEFAULT_COLUMN_ORDER.includes(k as ColumnKey));
        const missing = DEFAULT_COLUMN_ORDER.filter((k) => !valid.includes(k));
        return [...valid, ...missing] as ColumnKey[];
      }
    }
  } catch {
    // ignore
  }
  return [...DEFAULT_COLUMN_ORDER];
}

export function saveColumnOrder(order: ColumnKey[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
  } catch {
    // ignore
  }
}
