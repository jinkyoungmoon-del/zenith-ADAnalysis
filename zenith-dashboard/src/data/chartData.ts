export type ChartType =
  | 'db_dual'      // DB단가 + 유효DB
  | 'spend'        // 지출액
  | 'revenue'      // 수익
  | 'profit_rate'  // 수익률
  | 'sales'        // 매출액
  | 'clicks_impressions'  // 링크클릭 + 노출수
  | 'cpc_ctr';     // CPC + CTR

export interface TimeSeriesPoint {
  date: string;
  value: number;
}

export interface DualSeriesPoint {
  date: string;
  value1: number;
  value2: number;
}

function generateDates(days: number): string[] {
  const dates: string[] = [];
  const d = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const x = new Date(d);
    x.setDate(x.getDate() - i);
    dates.push(x.toISOString().slice(0, 10));
  }
  return dates;
}

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export function generateMockTimeSeries(
  entityId: string,
  chartType: ChartType,
  baseValue: number
): { labels: string[]; series: { name: string; data: number[] }[] } {
  const seed = entityId.split('-').reduce((a, b) => a + (b.charCodeAt(0) || 0), 0);
  const days = 14;
  const labels = generateDates(days);

  switch (chartType) {
    case 'spend': {
      const data = labels.map((_, i) => {
        const trend = 1 + (seededRandom(seed + i) - 0.5) * 0.15;
        return Math.round(baseValue * (0.7 + (i / days) * 0.6) * trend);
      });
      return { labels, series: [{ name: '지출액', data }] };
    }
    case 'revenue': {
      const data = labels.map((_, i) => {
        const trend = 1 + (seededRandom(seed + i + 10) - 0.5) * 0.2;
        return Math.round(baseValue * 2.5 * (0.6 + (i / days) * 0.8) * trend);
      });
      return { labels, series: [{ name: '수익', data }] };
    }
    case 'profit_rate': {
      const data = labels.map((_, i) => {
        const trend = 1 + (seededRandom(seed + i + 20) - 0.5) * 0.1;
        return Number((baseValue * (0.9 + (i / days) * 0.2) * trend).toFixed(1));
      });
      return { labels, series: [{ name: '수익률(%)', data }] };
    }
    case 'sales': {
      const data = labels.map((_, i) => {
        const trend = 1 + (seededRandom(seed + i + 30) - 0.5) * 0.15;
        return Math.round(baseValue * 3 * (0.5 + (i / days) * 1) * trend);
      });
      return { labels, series: [{ name: '매출액', data }] };
    }
    case 'clicks_impressions': {
      const clicksBase = baseValue;
      const impBase = baseValue * 80;
      const data1 = labels.map((_, i) => Math.round(clicksBase * (0.8 + (i / days) * 0.4) * (1 + (seededRandom(seed + i) - 0.5) * 0.2)));
      const data2 = labels.map((_, i) => Math.round(impBase * (0.85 + (i / days) * 0.3) * (1 + (seededRandom(seed + i + 5) - 0.5) * 0.15)));
      return {
        labels,
        series: [
          { name: '링크클릭', data: data1 },
          { name: '노출수', data: data2 },
        ],
      };
    }
    case 'cpc_ctr': {
      const cpcBase = baseValue / 100;
      const ctrBase = baseValue;
      const data1 = labels.map((_, i) => Number((cpcBase * (1.1 - (i / days) * 0.2) * (1 + (seededRandom(seed + i) - 0.5) * 0.1)).toFixed(2)));
      const data2 = labels.map((_, i) => Number((ctrBase * (0.95 + (i / days) * 0.1) * (1 + (seededRandom(seed + i + 7) - 0.5) * 0.08)).toFixed(2)));
      return {
        labels,
        series: [
          { name: 'CPC', data: data1 },
          { name: 'CTR(%)', data: data2 },
        ],
      };
    }
    case 'db_dual': {
      const dbBase = baseValue / 10000;
      const effBase = baseValue / 12000;
      const data1 = labels.map((_, i) => Number((dbBase * (1 - (i / days) * 0.1) * (1 + (seededRandom(seed + i) - 0.5) * 0.12)).toFixed(1)));
      const data2 = labels.map((_, i) => Number((effBase * (0.9 + (i / days) * 0.2) * (1 + (seededRandom(seed + i + 3) - 0.5) * 0.1)).toFixed(1)));
      return {
        labels,
        series: [
          { name: 'DB단가', data: data1 },
          { name: '유효DB', data: data2 },
        ],
      };
    }
    default:
      return { labels, series: [{ name: '값', data: labels.map(() => baseValue) }] };
  }
}

export const CHART_TYPE_LABELS: Record<ChartType, string> = {
  db_dual: 'DB단가 · 유효DB',
  spend: '지출액 추이',
  revenue: '수익 추이',
  profit_rate: '수익률 추이',
  sales: '매출액 추이',
  clicks_impressions: '링크클릭 · 노출수',
  cpc_ctr: 'CPC · CTR',
};
