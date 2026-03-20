import type { ZenithTableRow } from '../../utils/zenithTable';
import type { ComputedKpi } from '../../utils/kpi';

interface CompareModalProps {
  open: boolean;
  onClose: () => void;
  data: ZenithTableRow[];
  kpi: ComputedKpi;
  compareMode: string;
  onCompareModeChange: (mode: string) => void;
  selectedCount?: number;
}

const COMPARE_MODES = [
  { id: '7d', label: '최근 7일' },
  { id: '14d', label: '최근 14일' },
  { id: '30d', label: '최근 30일' },
  { id: 'prev_week', label: '전주 대비' },
  { id: 'prev_month', label: '전월 대비' },
];

export function CompareModal({
  open,
  onClose,
  data,
  kpi,
  compareMode,
  onCompareModeChange,
  selectedCount = 0,
}: CompareModalProps) {
  if (!open) return null;

  const getPrevMultipliers = (mode: string) => {
    switch (mode) {
      case '7d':
        return { budget: 0.94, impressions: 0.94, clicks: 0.96, ctr: 0.97, conversions: 0.91, cpa: 1.06, roas: 0.93, goalAchievement: -2.5 };
      case '14d':
        return { budget: 0.88, impressions: 0.89, clicks: 0.92, ctr: 0.95, conversions: 0.87, cpa: 1.10, roas: 0.88, goalAchievement: -4 };
      case '30d':
        return { budget: 0.82, impressions: 0.85, clicks: 0.89, ctr: 0.92, conversions: 0.82, cpa: 1.15, roas: 0.82, goalAchievement: -6 };
      case 'prev_week':
        return { budget: 0.91, impressions: 0.91, clicks: 0.94, ctr: 0.96, conversions: 0.90, cpa: 1.08, roas: 0.91, goalAchievement: -3 };
      case 'prev_month':
        return { budget: 0.78, impressions: 0.82, clicks: 0.87, ctr: 0.90, conversions: 0.80, cpa: 1.18, roas: 0.78, goalAchievement: -8 };
      default:
        return { budget: 0.92, impressions: 0.93, clicks: 0.95, ctr: 0.98, conversions: 0.89, cpa: 1.05, roas: 0.95, goalAchievement: -3 };
    }
  };

  const m = getPrevMultipliers(compareMode);
  const mockComparison = {
    budget: { current: kpi.budget, prev: kpi.budget * m.budget, label: '예산' },
    impressions: { current: kpi.impressions, prev: Math.round(kpi.impressions * m.impressions), label: '노출수' },
    clicks: { current: kpi.clicks, prev: Math.round(kpi.clicks * m.clicks), label: '링크클릭' },
    ctr: { current: kpi.ctr, prev: kpi.ctr * m.ctr, label: 'CTR' },
    conversions: { current: kpi.conversions, prev: Math.round(kpi.conversions * m.conversions), label: '유효DB' },
    cpa: { current: kpi.cpa, prev: kpi.cpa * m.cpa, label: '현재DB단가' },
    roas: { current: kpi.roas, prev: kpi.roas * m.roas, label: '수익률' },
    goalAchievement: { current: kpi.goalAchievement, prev: kpi.goalAchievement + m.goalAchievement, label: '목표달성률' },
  };

  const formatVal = (v: number, key: string) => {
    if (key === 'budget' || key === 'cpa') return `${(v / 10000).toFixed(0)}만원`;
    if (key === 'impressions' || key === 'clicks' || key === 'conversions') return v.toLocaleString();
    return `${v.toFixed(1)}%`;
  };

  const getDiff = (curr: number, prev: number, key: string) => {
    if (prev === 0) return 0;
    const diff = key === 'cpa' ? (prev - curr) / prev : (curr - prev) / prev;
    return diff * 100;
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-40 modal-backdrop-enter" onClick={onClose} />
      <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-white rounded-m shadow-xl z-50 modal-enter border border-z-line max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-z-line">
          <h3 className="text-lg font-semibold text-z-txt-01">데이터 비교</h3>
          <button onClick={onClose} className="p-2 rounded-m hover:bg-z-input">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-4 border-b border-z-line">
          <p className="text-sm text-z-txt-03 mb-2">비교 기준</p>
          <div className="flex flex-wrap gap-2">
            {COMPARE_MODES.map((m) => (
              <button
                key={m.id}
                onClick={() => onCompareModeChange(m.id)}
                className={`px-3 py-1.5 rounded-m text-sm font-medium ${
                  compareMode === m.id ? 'bg-z-blue-50 text-white' : 'bg-z-input text-z-txt-02 hover:bg-z-blue-10/50'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
          <p className="text-xs text-z-txt-03 mt-2">
            {selectedCount > 0 ? `선택 ${data.length}건 비교 중` : `전체 ${data.length}건 비교 중`}
          </p>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-z-line bg-z-blue-50 text-white">
                <th className="text-left py-2 font-medium">지표</th>
                <th className="text-right py-2 font-medium">현재</th>
                <th className="text-right py-2 font-medium">이전</th>
                <th className="text-right py-2 font-medium">변동</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(mockComparison).map(([key, v]) => {
                const diff = getDiff(v.current, v.prev, key);
                return (
                  <tr key={key} className="border-b border-z-line">
                    <td className="py-2.5 text-z-txt-02">{v.label}</td>
                    <td className="py-2.5 text-right font-medium tabular-nums text-z-txt-01">{formatVal(v.current, key)}</td>
                    <td className="py-2.5 text-right text-z-txt-03 tabular-nums">{formatVal(v.prev, key)}</td>
                    <td className={`py-2.5 text-right tabular-nums font-medium ${diff >= 0 ? 'text-z-green-muted' : 'text-z-red'}`}>
                      {diff >= 0 ? '+' : ''}{diff.toFixed(1)}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
