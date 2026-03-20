import { useState, useRef, useEffect, Fragment } from 'react';
import type { ZenithTableRow } from '../../utils/zenithTable';
import type { SortKey, SortDir } from '../../utils/sort';
import type { ColumnKey } from '../../utils/columns';
import { StatusBadge } from '../common/StatusBadge';

function ZenithStatusBadge({ status }: { status: 'ON' | 'OFF' }) {
  const mapped = status === 'ON' ? 'positive' as const : 'negative' as const;
  const label = status === 'ON' ? 'ON' : 'OFF';
  return <StatusBadge status={mapped} label={label} />;
}
import { RowActions } from './RowActions';
import { TableEmptyState } from './TableEmptyState';
import { InlineAnalyticsPanel } from './InlineAnalyticsPanel';
import { formatCurrency, formatPercent } from '../../utils/format';
import { getColumnLabel as getColLabel, CLICKABLE_METRIC_COLUMNS, COLUMN_WIDTHS } from '../../utils/columns';
import { TruncateWithTooltip } from '../common/TruncateWithTooltip';
import { MediaIcon } from '../common/MediaIcon';
import { HierarchyTitleCell } from './HierarchyTitleCell';
import { AdCreativeCell } from './AdCreativeCell';
import { getChartTypeForMetric } from '../../utils/metricChartMap';
import { getApprovalBarColor, getApprovalBarTitle } from '../../utils/approvalBarColor';
import { getRowGoalAchievement } from '../../utils/zenithKpi';
import type { HierarchyTab } from '../../types';
import type { CampaignRow, AdsetRow, AdRow } from '../../schema/zenithHierarchyTypes';

interface HierarchyContext {
  campaigns: CampaignRow[];
  adsets: AdsetRow[];
  ads: AdRow[];
}

interface DataTableProps {
  data: ZenithTableRow[];
  totalCount: number;
  page: number;
  pageSize: number;
  pageSizeOptions: readonly number[];
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  selectedIds: Set<string>;
  onSelectionChange: (ids: Set<string>) => void;
  onRowClick: (row: ZenithTableRow) => void;
  activeRowId?: string | null;
  highlightRowId?: string | null;
  scrollToRowId?: string | null;
  onScrollDone?: () => void;
  isLoading?: boolean;
  columnOrder: ColumnKey[];
  onColumnOrderChange: (order: ColumnKey[]) => void;
  onResetColumns?: () => void;
  sortKey: SortKey;
  sortDir: SortDir;
  onSortChange: (key: SortKey, dir: SortDir) => void;
  sortOptions: { key: SortKey; dir: SortDir; label: string }[];
  hasMemos?: (id: string) => boolean;
  onRowMemoClick: (row: ZenithTableRow) => void;
  onRowAutomationClick: (row: ZenithTableRow) => void;
  onRowChangesClick: (row: ZenithTableRow) => void;
  onRowStatusChange: (row: ZenithTableRow) => void;
  onRowCompareClick: (row: ZenithTableRow) => void;
  onAdPreviewClick?: (url: string) => void;
  hasNotice?: (id: string) => boolean;
  onAdMemoClick?: (row: ZenithTableRow) => void;
  onAdNoticeClick?: (row: ZenithTableRow) => void;
  goalQuantityMap?: Record<string, number>;
  dateRange?: string;
  hierarchyTab?: HierarchyTab;
  hierarchyData?: HierarchyContext;
  recentlyUpdatedIds?: Set<string>;
}

const DRAGGABLE_COLS: ColumnKey[] = [
  'media', 'status', 'budget', 'bidPrice', 'currentDb', 'effectiveDb',
  'spend', 'revenue', 'profitRate', 'sales', 'impressions', 'clicks',
  'cpc', 'ctr', 'dbConversionRate', 'advertiser', 'goalAchievement',
];

const NUMERIC_RIGHT_COLS: ColumnKey[] = [
  'budget', 'bidPrice', 'currentDb', 'effectiveDb', 'spend', 'revenue',
  'profitRate', 'sales', 'impressions', 'clicks', 'cpc', 'ctr', 'dbConversionRate', 'goalAchievement',
];

const SORTABLE_KEYS: SortKey[] = [
  'budget', 'bidPrice', 'currentDb', 'effectiveDb', 'spend', 'revenue',
  'profitRate', 'sales', 'impressions', 'clicks', 'cpc', 'ctr', 'dbConversionRate', 'goalAchievement', 'updatedAt',
];

export function DataTable({
  data,
  totalCount,
  page,
  pageSize,
  pageSizeOptions,
  onPageChange,
  onPageSizeChange,
  selectedIds,
  onSelectionChange,
  onRowClick,
  activeRowId,
  highlightRowId,
  scrollToRowId,
  onScrollDone,
  isLoading,
  columnOrder,
  onColumnOrderChange,
  onResetColumns,
  sortKey,
  sortDir,
  onSortChange,
  sortOptions,
  hasMemos,
  onRowMemoClick,
  onRowAutomationClick,
  onRowChangesClick,
  onRowStatusChange,
  onRowCompareClick,
  onAdPreviewClick,
  hasNotice,
  onAdMemoClick,
  onAdNoticeClick,
  goalQuantityMap,
  dateRange = '',
  hierarchyTab = 'campaign',
  hierarchyData,
  recentlyUpdatedIds = new Set(),
}: DataTableProps) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [columnMenuOpen, setColumnMenuOpen] = useState(false);
  const [draggedCol, setDraggedCol] = useState<ColumnKey | null>(null);
  const [dragOverCol, setDragOverCol] = useState<ColumnKey | null>(null);
  const [expandedRowId, setExpandedRowId] = useState<string | null>(null);
  const [expandedMetric, setExpandedMetric] = useState<ColumnKey | null>(null);
  const rowRefs = useRef<Record<string, HTMLTableRowElement>>({});

  const handleMetricClick = (row: ZenithTableRow, metricKey: ColumnKey) => {
    const chartType = getChartTypeForMetric(metricKey);
    if (!chartType) return;
    if (expandedRowId === row.id && expandedMetric === metricKey) {
      setExpandedRowId(null);
      setExpandedMetric(null);
    } else {
      setExpandedRowId(row.id);
      setExpandedMetric(metricKey);
    }
  };

  const getBaseValueForChart = (row: ZenithTableRow, metricKey: ColumnKey): number => {
    switch (metricKey) {
      case 'budget': return row.budget;
      case 'bidPrice': return row.bidPrice;
      case 'currentDb': return row.currentDb;
      case 'effectiveDb': return row.effectiveDb;
      case 'spend': return row.spend;
      case 'revenue': return row.revenue;
      case 'profitRate': return row.profitRate;
      case 'sales': return row.sales;
      case 'clicks': return row.clicks;
      case 'impressions': return row.impressions;
      case 'cpc': return row.cpc;
      case 'ctr': return row.ctr;
      case 'dbConversionRate': return row.dbConversionRate;
      case 'goalAchievement': return row.goalAchievement;
      default: return 0;
    }
  };

  useEffect(() => {
    if (!scrollToRowId) return;
    const scroll = () => {
      const el = rowRefs.current[scrollToRowId!];
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        onScrollDone?.();
      }
    };
    const t = setTimeout(scroll, 100);
    return () => clearTimeout(t);
  }, [scrollToRowId, onScrollDone]);

  const toggleSelectAll = () => {
    if (selectedIds.size === data.length) {
      onSelectionChange(new Set());
    } else {
      onSelectionChange(new Set(data.map((r) => r.id)));
    }
  };

  const toggleSelect = (id: string) => {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    onSelectionChange(next);
  };

  const handleHeaderSort = (key: ColumnKey) => {
    if (!SORTABLE_KEYS.includes(key as SortKey)) return;
    const newDir = sortKey === key && sortDir === 'desc' ? 'asc' : 'desc';
    onSortChange(key as SortKey, newDir);
  };

  const handleDragStart = (col: ColumnKey) => {
    if (!DRAGGABLE_COLS.includes(col)) return;
    setDraggedCol(col);
  };

  const handleDragOver = (e: React.DragEvent, col: ColumnKey) => {
    e.preventDefault();
    if (DRAGGABLE_COLS.includes(col)) setDragOverCol(col);
  };

  const handleDrop = (e: React.DragEvent, targetCol: ColumnKey) => {
    e.preventDefault();
    setDragOverCol(null);
    if (!draggedCol || !DRAGGABLE_COLS.includes(targetCol)) return;
    const idx = columnOrder.indexOf(draggedCol);
    const targetIdx = columnOrder.indexOf(targetCol);
    if (idx === -1 || targetIdx === -1 || idx === targetIdx) return;
    const newOrder = [...columnOrder];
    newOrder.splice(idx, 1);
    newOrder.splice(targetIdx, 0, draggedCol);
    onColumnOrderChange(newOrder);
    setDraggedCol(null);
  };

  const renderMetricCell = (row: ZenithTableRow, key: ColumnKey, value: string) => {
    const isClickable = CLICKABLE_METRIC_COLUMNS.includes(key);
    const chartType = getChartTypeForMetric(key);
    const canExpand = isClickable && chartType;
    const isExpanded = expandedRowId === row.id && expandedMetric === key;
    return (
      <td
        key={key}
        onClick={(e) => {
          if (canExpand) {
            e.stopPropagation();
            handleMetricClick(row, key);
          }
        }}
        className={`px-4 py-2.5 text-right tabular-nums whitespace-nowrap ${
          canExpand ? 'cursor-pointer hover:bg-z-blue-10/50 group relative' : ''
        }`}
      >
        {canExpand ? (
          <span className="inline-flex items-center gap-1 justify-end">
            {value}
            <span className="opacity-0 group-hover:opacity-70 text-z-txt-03 transition-opacity" title="차트 보기">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
              </svg>
            </span>
          </span>
        ) : (
          value
        )}
        {isExpanded && (
          <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-z-blue-40 rounded pointer-events-none" />
        )}
      </td>
    );
  };

  const renderCell = (row: ZenithTableRow, key: ColumnKey) => {
    switch (key) {
      case 'checkbox':
        return (
          <td key={key} className="px-4 py-2.5 text-center" onClick={(e) => e.stopPropagation()}>
            <input
              type="checkbox"
              checked={selectedIds.has(row.id)}
              onChange={() => toggleSelect(row.id)}
              className="rounded border-z-line text-z-blue-50 focus:ring-z-blue-40"
            />
          </td>
        );
      case 'title':
        return (
          <td key={key} className="px-4 py-2.5 max-w-0 text-left">
            {hierarchyTab === 'ad' ? (
              <AdCreativeCell
                row={row}
                hasMemos={hasMemos?.(row.id)}
                hasNotice={hasNotice?.(row.id)}
                onPreviewClick={onAdPreviewClick}
                onMemoClick={onAdMemoClick}
                onNoticeClick={onAdNoticeClick}
              />
            ) : hierarchyData ? (
              <HierarchyTitleCell
                rowId={row.id}
                rowName={row.name ?? ''}
                hierarchyTab={hierarchyTab}
                campaigns={hierarchyData.campaigns}
                adsets={hierarchyData.adsets}
                ads={hierarchyData.ads}
                hasMemos={hasMemos?.(row.id)}
              />
            ) : (
              <div className="flex items-center gap-2 min-w-0">
                {hasMemos?.(row.id) && (
                  <span className="shrink-0 inline-flex items-center justify-center w-5 h-5 rounded-full bg-z-blue-10 text-z-blue-50 text-xs" title="메모 있음">📝</span>
                )}
                <span className="font-medium text-z-txt-01 truncate">{row.name ?? ''}</span>
              </div>
            )}
          </td>
        );
      case 'media':
        return (
          <td key={key} className="px-4 py-2.5 text-z-txt-02 whitespace-nowrap text-center">
            <div className="flex justify-center">
              <MediaIcon media={row.media} />
            </div>
          </td>
        );
      case 'status':
        return (
          <td key={key} className="px-4 py-2.5 whitespace-nowrap text-center">
            <div className="flex justify-center">
              {hierarchyTab === 'ad' ? (
                <span
                  className={`inline-flex px-1.5 py-0.5 rounded text-[10px] font-medium ${
                    (row.autoCnt ?? 0) > 0 ? 'bg-z-blue-10 text-z-blue-50' : 'bg-z-gray-01 text-z-txt-02'
                  }`}
                  title={(row.autoCnt ?? 0) > 0 ? '자동화 운영 중' : '수동 운영'}
                >
                  {(row.autoCnt ?? 0) > 0 ? '자동운영' : '수동운영'}
                </span>
              ) : (
                <ZenithStatusBadge status={row.status} />
              )}
            </div>
          </td>
        );
      case 'advertiser':
        return (
          <td key={key} className="px-4 py-2.5 text-z-txt-02 max-w-0 text-left">
            <TruncateWithTooltip text={row.advertiser ?? ''} />
          </td>
        );
      case 'budget':
        return renderMetricCell(row, key, formatCurrency(row.budget));
      case 'bidPrice':
        return renderMetricCell(row, key, formatCurrency(row.bidPrice));
      case 'currentDb':
        return renderMetricCell(row, key, formatCurrency(row.currentDb));
      case 'effectiveDb':
        return renderMetricCell(row, key, formatCurrency(row.effectiveDb));
      case 'spend':
        return renderMetricCell(row, key, formatCurrency(row.spend));
      case 'revenue':
        return renderMetricCell(row, key, formatCurrency(row.revenue));
      case 'profitRate':
        return renderMetricCell(row, key, `${row.profitRate}%`);
      case 'sales':
        return renderMetricCell(row, key, formatCurrency(row.sales));
      case 'impressions':
        return renderMetricCell(row, key, row.impressions.toLocaleString());
      case 'clicks':
        return renderMetricCell(row, key, row.clicks.toLocaleString());
      case 'cpc':
        return renderMetricCell(row, key, formatCurrency(row.cpc));
      case 'ctr':
        return renderMetricCell(row, key, `${row.ctr}%`);
      case 'dbConversionRate':
        return renderMetricCell(row, key, `${row.dbConversionRate}%`);
      case 'goalAchievement':
        return renderMetricCell(row, key, formatPercent(getRowGoalAchievement(row, goalQuantityMap)));
      case 'actions':
        return (
          <RowActions
            key={key}
            isOpen={openMenuId === row.id}
            onToggle={() => setOpenMenuId(openMenuId === row.id ? null : row.id)}
            onClose={() => setOpenMenuId(null)}
            onMemoClick={() => { onRowMemoClick(row); setOpenMenuId(null); }}
            onAutomationClick={() => { onRowAutomationClick(row); setOpenMenuId(null); }}
            onChangesClick={() => { onRowChangesClick(row); setOpenMenuId(null); }}
            onStatusChange={() => { onRowStatusChange(row); setOpenMenuId(null); }}
            onCompareClick={() => { onRowCompareClick(row); setOpenMenuId(null); }}
            onDetailClick={() => { onRowClick(row); setOpenMenuId(null); }}
            previewUrl={row.previewUrl}
            onPreviewClick={onAdPreviewClick}
          />
        );
      default:
        return null;
    }
  };

  if (isLoading) {
    return (
      <div className="overflow-x-auto rounded-m border border-z-line bg-white shadow-sm min-h-[280px]">
        <div className="p-8">
          <div className="flex items-center justify-center gap-2 text-z-txt-03">
            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            <span className="text-sm">데이터 로딩 중...</span>
          </div>
        </div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="overflow-x-auto rounded-m border border-z-line bg-white shadow-sm min-h-[280px]">
        <TableEmptyState />
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <select
            value={`${sortKey}_${sortDir}`}
            onChange={(e) => {
              const [k, d] = e.target.value.split('_') as [SortKey, SortDir];
              onSortChange(k, d);
            }}
            className="h-9 px-3 rounded-m border border-z-line bg-z-input text-sm focus:outline-none focus:ring-1 focus:ring-z-blue-40 focus:border-z-blue-40"
          >
            {sortOptions.map((opt) => (
              <option key={`${opt.key}-${opt.dir}`} value={`${opt.key}_${opt.dir}`}>{opt.label}</option>
            ))}
          </select>
        </div>
        <div className="relative">
          <button
            onClick={() => setColumnMenuOpen(!columnMenuOpen)}
            className="px-3 py-1.5 text-sm text-z-txt-02 border border-z-line bg-white rounded-m hover:bg-z-input"
          >
            컬럼 설정
          </button>
          {columnMenuOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setColumnMenuOpen(false)} />
              <div className="absolute right-0 top-full mt-1 py-2 w-48 bg-white rounded-m shadow-lg border border-z-line z-20">
                <button
                  onClick={() => { onResetColumns?.(); setColumnMenuOpen(false); }}
                  className="block w-full text-left px-4 py-2 text-sm text-z-txt-02 hover:bg-z-input"
                >
                  컬럼 초기화
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      <div className="rounded-m border border-z-line bg-white overflow-hidden">
      <div className="overflow-auto max-h-[calc(100vh-320px)] min-h-[320px]">
        <table className="w-full text-sm table-fixed">
          <colgroup>
            {columnOrder.map((key) => (
              <col key={key} style={{ width: COLUMN_WIDTHS[key] ?? 'auto' }} />
            ))}
          </colgroup>
          <thead className="bg-z-table-header sticky top-0 z-10">
            <tr>
              {columnOrder.map((key) => {
                const alignClass =
                  key === 'media' || key === 'status' || key === 'actions' ? 'text-center' :
                  key === 'checkbox' ? 'text-center' :
                  NUMERIC_RIGHT_COLS.includes(key) ? 'text-right' : 'text-left';
                if (key === 'checkbox') {
                  return (
                    <th key={key} className={`w-10 px-3 py-2 ${alignClass}`}>
                      <input
                        type="checkbox"
                        checked={data.length > 0 && selectedIds.size === data.length}
                        onChange={toggleSelectAll}
                        className="rounded border-z-line text-z-blue-50 focus:ring-z-blue-40"
                      />
                    </th>
                  );
                }
                if (key === 'title') {
                  return (
                    <th key={key} className={`px-3 py-2 ${alignClass} font-medium text-white/95 text-xs uppercase tracking-wider`}>
                      {getColLabel(key)}
                    </th>
                  );
                }
                if (key === 'actions') {
                  return (
                    <th key={key} className={`px-3 py-2 ${alignClass} font-medium text-white/95 text-xs uppercase tracking-wider`}>
                      {getColLabel(key)}
                    </th>
                  );
                }
                const isDraggable = DRAGGABLE_COLS.includes(key);
                return (
                  <th
                    key={key}
                    draggable={isDraggable}
                    onDragStart={() => handleDragStart(key)}
                    onDragOver={(e) => handleDragOver(e, key)}
                    onDrop={(e) => handleDrop(e, key)}
                    onDragEnd={() => setDraggedCol(null)}
                    onClick={() => isDraggable && handleHeaderSort(key)}
                    className={`px-3 py-2 font-medium text-white/90 text-xs uppercase tracking-wider cursor-pointer select-none ${alignClass} ${
                      dragOverCol === key ? 'bg-z-blue-40' : ''
                    } ${draggedCol === key ? 'opacity-50' : ''}`}
                  >
                    {key === 'status' && hierarchyTab === 'ad' ? '운영' : getColLabel(key)}
                    {sortKey === key && (
                      <span className="ml-1">{sortDir === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {data.map((row) => {
              const isSelected = selectedIds.has(row.id);
              const isActive = activeRowId === row.id;
              const isHighlighted = highlightRowId === row.id;
              const isRecentlyUpdated = recentlyUpdatedIds.has(row.id);
              const isExpanded = expandedRowId === row.id && expandedMetric;
              const chartType = expandedMetric ? getChartTypeForMetric(expandedMetric) : null;
              return (
                <Fragment key={row.id}>
                  <tr
                    ref={(el) => { if (el) rowRefs.current[row.id] = el; }}
                    onClick={() => onRowClick(row)}
                    title={hierarchyTab === 'ad' ? getApprovalBarTitle(row) : undefined}
                    className={`border-t border-z-line cursor-pointer transition-colors duration-150 ${
                      hierarchyTab === 'ad' ? `border-l-4 ${getApprovalBarColor(row)}` : ''
                    } ${
                      isHighlighted
                        ? 'bg-z-red-02/70 ring-1 ring-inset ring-z-red/20'
                        : isRecentlyUpdated
                          ? 'bg-[#2a7d3e]/10 ring-1 ring-inset ring-[#2a7d3e]/25'
                          : isActive
                            ? 'bg-z-blue-10 ring-1 ring-inset ring-z-blue-40/30'
                            : isSelected
                              ? 'bg-z-blue-10/70 hover:bg-z-blue-10'
                              : 'bg-white hover:bg-z-blue-10/40'
                    }`}
                  >
                    {columnOrder.map((colKey) => renderCell(row, colKey))}
                  </tr>
                  {isExpanded && chartType && (
                    <InlineAnalyticsPanel
                      key={`${row.id}-analytics`}
                      rowId={row.id}
                      rowName={row.name ?? ''}
                      metricKey={expandedMetric}
                      chartType={chartType}
                      baseValue={getBaseValueForChart(row, expandedMetric)}
                      dateRange={dateRange}
                      onClose={() => { setExpandedRowId(null); setExpandedMetric(null); }}
                    />
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between gap-4 px-3 py-2.5 bg-z-input border-t border-z-line text-sm text-z-txt-02">
        <div className="flex items-center gap-4">
          <span>총 {totalCount.toLocaleString()}건</span>
          <span className="flex items-center gap-2">
            <span>페이지당</span>
            <select
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              className="h-8 px-2 rounded-m border border-z-line bg-z-input text-z-txt-02 focus:outline-none focus:ring-1 focus:ring-z-blue-40 focus:border-z-blue-40"
            >
              {pageSizeOptions.map((n) => (
                <option key={n} value={n}>{n}개</option>
              ))}
            </select>
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onPageChange(page - 1)}
            disabled={page <= 1}
            className="h-8 px-2.5 rounded-m border border-z-line bg-white text-z-txt-02 hover:bg-z-input disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white"
          >
            이전
          </button>
          {(() => {
            const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
            const pages: number[] = [];
            const delta = 2;
            for (let i = Math.max(1, page - delta); i <= Math.min(totalPages, page + delta); i++) {
              pages.push(i);
            }
            if (pages[0] > 1) pages.unshift(1);
            if (pages[pages.length - 1] < totalPages) pages.push(totalPages);
            const unique = [...new Set(pages)].sort((a, b) => a - b);
            return (
              <>
                {unique.map((p, i) => (
                  <Fragment key={p}>
                    {i > 0 && unique[i - 1] !== p - 1 && <span className="px-1 text-z-txt-03">…</span>}
                    <button
                      onClick={() => onPageChange(p)}
                      className={`min-w-[2rem] h-8 px-2 rounded-m border ${
                        p === page
                          ? 'border-z-blue-50 bg-z-blue-50 text-white font-medium'
                          : 'border-z-line bg-white text-z-txt-02 hover:bg-z-input'
                      }`}
                    >
                      {p}
                    </button>
                  </Fragment>
                ))}
              </>
            );
          })()}
          <button
            onClick={() => onPageChange(page + 1)}
            disabled={page >= Math.ceil(totalCount / pageSize)}
            className="h-8 px-2.5 rounded-m border border-z-line bg-white text-z-txt-02 hover:bg-z-input disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white"
          >
            다음
          </button>
        </div>
      </div>
      </div>
    </div>
  );
}
