import { useState, useMemo, useCallback } from 'react';
import type { ZenithTableRow } from '../../utils/zenithTable';
import type { ChartType } from '../../data/chartData';
import { generateMockTimeSeries, CHART_TYPE_LABELS } from '../../data/chartData';

const CHART_OPTIONS: { value: ChartType; label: string }[] = [
  { value: 'db_dual', label: '현재DB단가/유효DB' },
  { value: 'spend', label: '지출액' },
  { value: 'revenue', label: '수익' },
  { value: 'profit_rate', label: '수익률' },
  { value: 'sales', label: '매출액' },
  { value: 'clicks_impressions', label: '링크클릭/노출수' },
  { value: 'cpc_ctr', label: 'CPC/CTR' },
];

const CHART_UNITS: Record<ChartType, string> = {
  db_dual: '만원 / 건',
  spend: '만원',
  revenue: '만원',
  profit_rate: '%',
  sales: '만원',
  clicks_impressions: '건',
  cpc_ctr: '원 / %',
};

function formatLabel(dateStr: string): string {
  const [, m, d] = dateStr.split('-');
  return `${m}/${d}`;
}

function formatTooltipValue(v: number, chartType: ChartType, seriesIdx: number): string {
  if (chartType === 'db_dual') return seriesIdx === 0 ? `${(v / 10000).toFixed(1)}만원` : v.toLocaleString() + '건';
  if (chartType === 'spend' || chartType === 'revenue' || chartType === 'sales') return `${(v / 10000).toFixed(1)}만원`;
  if (chartType === 'profit_rate') return `${v.toFixed(1)}%`;
  if (chartType === 'clicks_impressions') return v.toLocaleString();
  if (chartType === 'cpc_ctr') return seriesIdx === 0 ? `${v.toLocaleString()}원` : `${v.toFixed(2)}%`;
  return v.toLocaleString();
}

interface ChartModalProps {
  open: boolean;
  onClose: () => void;
  data: ZenithTableRow[];
}

function getBaseValue(data: ZenithTableRow[], chartType: ChartType): number {
  if (data.length === 0) return 0;
  const sum = (key: keyof ZenithTableRow) => data.reduce((s, r) => s + (Number(r[key]) || 0), 0);
  switch (chartType) {
    case 'db_dual': return sum('currentDb') || 1000;
    case 'spend': return sum('spend') || 1000;
    case 'revenue': return sum('revenue') || 1000;
    case 'profit_rate': return data.reduce((s, r) => s + r.profitRate, 0) / data.length || 50;
    case 'sales': return sum('sales') || 1000;
    case 'clicks_impressions': return sum('clicks') || 100;
    case 'cpc_ctr': return sum('cpc') || 1000;
    default: return 1000;
  }
}

function MiniChart({
  labels,
  series,
  chartType,
  unit,
}: {
  labels: string[];
  series: { name: string; data: number[] }[];
  chartType: ChartType;
  unit: string;
}) {
  const [hoveredPoint, setHoveredPoint] = useState<{ x: number; y: number; idx: number } | null>(null);

  if (labels.length === 0) return null;
  const padding = { top: 24, right: 16, bottom: 36, left: 52 };
  const width = 480;
  const height = 220;
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  const allValues = series.flatMap((s) => s.data);
  const minVal = Math.min(...allValues, 0);
  const maxVal = Math.max(...allValues, 1);
  const range = maxVal - minVal || 1;
  const xScale = (i: number) => padding.left + (i / (labels.length - 1 || 1)) * chartWidth;
  const yScale = (v: number) => padding.top + chartHeight - ((v - minVal) / range) * chartHeight;
  const colors = ['#1A86C4', '#003366', '#2a7d3e'];

  const yTicks = 5;
  const yTickValues = Array.from({ length: yTicks }, (_, i) => minVal + (range * i) / (yTicks - 1));

  const xLabelStep = Math.max(1, Math.floor(labels.length / 7));

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<SVGSVGElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      let closestIdx = 0;
      let minDist = Infinity;
      for (let i = 0; i < labels.length; i++) {
        const dist = Math.abs(xScale(i) - x);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = i;
        }
      }
      setHoveredPoint({ x: xScale(closestIdx), y: padding.top + chartHeight / 2, idx: closestIdx });
    },
    [labels.length]
  );

  const handleMouseLeave = useCallback(() => setHoveredPoint(null), []);

  return (
    <div className="relative">
      <svg
        width={width}
        height={height}
        className="overflow-visible"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <text x={padding.left - 8} y={padding.top - 6} className="fill-z-txt-03 text-[10px]" textAnchor="end">
          {unit}
        </text>
        {yTickValues.map((v, i) => (
          <g key={i}>
            <line
              x1={padding.left}
              y1={yScale(v)}
              x2={padding.left + chartWidth}
              y2={yScale(v)}
              stroke="#E8EAED"
              strokeWidth={1}
              strokeDasharray="2,2"
            />
            <text
              x={padding.left - 6}
              y={yScale(v) + 4}
              className="fill-z-txt-03 text-[10px] tabular-nums"
              textAnchor="end"
            >
              {v >= 10000 ? `${(v / 10000).toFixed(0)}만` : v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v.toFixed(v < 1 ? 1 : 0)}
            </text>
          </g>
        ))}
        {series.map((s, si) => {
          const points = s.data
            .map((v, i) => `${xScale(i)},${yScale(v)}`)
            .join(' ');
          return (
            <polyline
              key={s.name}
              fill="none"
              stroke={colors[si % colors.length]}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              points={points}
            />
          );
        })}
        {labels.map((l, i) =>
          i % xLabelStep === 0 ? (
            <text key={l} x={xScale(i)} y={height - 10} textAnchor="middle" className="fill-z-txt-03 text-[10px]">
              {formatLabel(l)}
            </text>
          ) : null
        )}
        {hoveredPoint && (
          <line
            x1={hoveredPoint.x}
            y1={padding.top}
            x2={hoveredPoint.x}
            y2={padding.top + chartHeight}
            stroke="#003366"
            strokeWidth={1}
            strokeDasharray="4,2"
            opacity={0.5}
          />
        )}
      </svg>
      {hoveredPoint && (
        <div
          className="absolute bg-white border border-z-line rounded-m shadow-lg px-3 py-2 text-sm z-10 min-w-[140px]"
          style={{
            left: Math.min(hoveredPoint.x, width - 150),
            top: 8,
          }}
        >
          <p className="font-medium text-z-txt-01 mb-1.5">{labels[hoveredPoint.idx]}</p>
          {series.map((s, si) => (
            <p key={s.name} className="text-z-txt-02 text-xs flex justify-between gap-4">
              <span>{s.name}:</span>
              <span className="font-medium tabular-nums">{formatTooltipValue(s.data[hoveredPoint.idx], chartType, si)}</span>
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

export function ChartModal({ open, onClose, data }: ChartModalProps) {
  const [chartType, setChartType] = useState<ChartType>('spend');

  const chartData = useMemo(() => {
    const base = getBaseValue(data, chartType);
    return generateMockTimeSeries('aggregate', chartType, base);
  }, [data, chartType]);

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-40" onClick={onClose} />
      <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-xl bg-white rounded-m shadow-xl z-50 flex flex-col border border-z-line">
        <div className="p-4 border-b border-z-line flex items-center justify-between">
          <h3 className="text-lg font-semibold text-z-txt-01">전체 차트 확인</h3>
          <button onClick={onClose} className="p-2 rounded-m hover:bg-z-input text-z-txt-03">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-4 border-b border-z-line">
          <p className="text-sm text-z-txt-03 mb-2">현재 데이터 ({data.length}건) 기준 집계 차트</p>
          <select
            value={chartType}
            onChange={(e) => setChartType(e.target.value as ChartType)}
            className="w-full h-10 px-3 rounded-m border border-z-line bg-z-input text-sm focus:outline-none focus:ring-1 focus:ring-z-blue-40 focus:border-z-blue-40"
          >
            {CHART_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
        <div className="p-4 border-b border-z-line">
          <p className="text-sm font-medium text-z-txt-02 mb-1">{CHART_TYPE_LABELS[chartType]}</p>
          <p className="text-xs text-z-txt-03 mb-3">일별 추이 (최근 14일)</p>
          <MiniChart
            labels={chartData.labels}
            series={chartData.series}
            chartType={chartType}
            unit={CHART_UNITS[chartType]}
          />
        </div>
        <div className="p-4">
          <button onClick={onClose} className="w-full py-2.5 rounded-m bg-z-blue-50 text-white font-medium hover:bg-z-blue-40">
            닫기
          </button>
        </div>
      </div>
    </>
  );
}
