import { useState, useEffect, useCallback } from 'react';
import type { ChartType } from '../../data/chartData';
import { generateMockTimeSeries, CHART_TYPE_LABELS } from '../../data/chartData';
import { getColumnLabel } from '../../utils/columns';

interface InlineAnalyticsPanelProps {
  rowId: string;
  rowName: string;
  metricKey?: string;
  chartType: ChartType;
  baseValue: number;
  dateRange: string;
  onClose: () => void;
}

const CHART_COLORS = ['#1A86C4', '#003366', '#2a7d3e'];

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
  if (chartType === 'clicks_impressions') return v.toLocaleString() + '건';
  if (chartType === 'cpc_ctr') return seriesIdx === 0 ? `${v.toLocaleString()}원` : `${v.toFixed(2)}%`;
  return v.toLocaleString();
}

function formatYAxisLabel(v: number, chartType: ChartType): string {
  if (chartType === 'profit_rate') return `${v.toFixed(v < 1 ? 1 : 0)}%`;
  if (chartType === 'cpc_ctr') return v < 10 ? `${v.toFixed(1)}%` : `${v.toLocaleString()}`;
  if (chartType === 'spend' || chartType === 'revenue' || chartType === 'sales') {
    if (v >= 10000) return `${(v / 10000).toFixed(0)}만`;
    if (v >= 1000) return `${(v / 1000).toFixed(1)}k`;
  }
  if (chartType === 'clicks_impressions') return v >= 1000 ? `${(v / 1000).toFixed(1)}k` : String(Math.round(v));
  if (chartType === 'db_dual') return v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v < 1 ? v.toFixed(1) : String(Math.round(v));
  return v >= 10000 ? `${(v / 10000).toFixed(0)}만` : v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v.toFixed(v < 1 ? 1 : 0);
}

function MiniLineChart({
  labels,
  series,
  chartType,
  unit,
  width = 480,
  height = 220,
}: {
  labels: string[];
  series: { name: string; data: number[] }[];
  chartType: ChartType;
  unit: string;
  width?: number;
  height?: number;
}) {
  const [hoveredPoint, setHoveredPoint] = useState<{ x: number; y: number; idx: number } | null>(null);

  if (labels.length === 0) return null;

  const padding = { top: 24, right: 16, bottom: 36, left: 52 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const allValues = series.flatMap((s) => s.data);
  const minVal = Math.min(...allValues, 0);
  const maxVal = Math.max(...allValues, 1);
  const range = maxVal - minVal || 1;

  const xScale = (i: number) => padding.left + (i / (labels.length - 1 || 1)) * chartWidth;
  const yScale = (v: number) => padding.top + chartHeight - ((v - minVal) / range) * chartHeight;

  const yTicks = 5;
  const yTickValues = Array.from({ length: yTicks }, (_, i) => minVal + (range * i) / (yTicks - 1));

  const xLabelStep = Math.max(1, Math.floor(labels.length / 5));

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
    [labels.length, chartWidth, chartHeight]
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
              {formatYAxisLabel(v, chartType)}
            </text>
          </g>
        ))}
        {series.map((s, si) => {
          const points = s.data
            .map((v, i) => `${xScale(i)},${yScale(v)}`)
            .join(' ');
          const color = CHART_COLORS[si % CHART_COLORS.length];
          return (
            <polyline
              key={s.name}
              fill="none"
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              points={points}
            />
          );
        })}
        {labels.map((l, i) =>
          i % xLabelStep === 0 ? (
            <text key={`${l}-${i}`} x={xScale(i)} y={height - 10} textAnchor="middle" className="fill-z-txt-03 text-[10px]">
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
          className="absolute bg-white border border-z-line rounded-m shadow-lg px-3 py-2 text-sm z-10 min-w-[120px]"
          style={{
            left: Math.min(Math.max(hoveredPoint.x - 60, 8), width - 128),
            top: 8,
          }}
        >
          <p className="font-medium text-z-txt-01 mb-1.5">{formatLabel(labels[hoveredPoint.idx])}</p>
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

export function InlineAnalyticsPanel({
  rowId,
  rowName,
  metricKey,
  chartType,
  baseValue,
  dateRange,
  onClose,
}: InlineAnalyticsPanelProps) {
  const [loading, setLoading] = useState(true);
  const [chartData, setChartData] = useState<{ labels: string[]; series: { name: string; data: number[] }[] } | null>(null);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => {
      const data = generateMockTimeSeries(rowId, chartType, baseValue);
      setChartData(data);
      setLoading(false);
    }, 400);
    return () => clearTimeout(t);
  }, [rowId, chartType, baseValue]);

  const metricTitle = CHART_TYPE_LABELS[chartType];
  const metricLabel = metricKey ? getColumnLabel(metricKey) : metricTitle;

  return (
    <tr>
      <td colSpan={100} className="p-0 align-top bg-z-input border-b border-z-line">
        <div className="p-4">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="min-w-0">
              <h4 className="text-sm font-semibold text-z-txt-01">{metricTitle}</h4>
              <p className="text-xs text-z-txt-02 mt-1 truncate" title={rowName}>
                {rowName}
              </p>
              <p className="text-xs text-z-txt-03 mt-0.5">
                {dateRange || '최근 14일'} · 클릭한 지표: {metricLabel}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded hover:bg-z-gray-02 text-z-txt-03 hover:text-z-txt-01 shrink-0"
              title="닫기"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          {loading ? (
            <div className="h-[240px] rounded-m bg-z-gray-02/60 skeleton-pulse" />
          ) : chartData ? (
            <>
              <div className="flex gap-4 mb-2 flex-wrap">
                {chartData.series.map((s, i) => (
                  <span key={s.name} className="flex items-center gap-1.5 text-xs text-z-txt-02">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: CHART_COLORS[i % CHART_COLORS.length] }}
                    />
                    {s.name}
                  </span>
                ))}
              </div>
              <MiniLineChart
                labels={chartData.labels}
                series={chartData.series}
                chartType={chartType}
                unit={CHART_UNITS[chartType]}
              />
            </>
          ) : null}
        </div>
      </td>
    </tr>
  );
}
