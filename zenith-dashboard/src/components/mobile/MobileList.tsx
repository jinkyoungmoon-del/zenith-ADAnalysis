import type { ZenithTableRow } from '../../utils/zenithTable';
import type { HierarchyTab } from '../../types';
import { formatCurrency } from '../../utils/format';
import { MediaIcon } from '../common/MediaIcon';
import { getRowGoalAchievement } from '../../utils/zenithKpi';
import { TableEmptyState } from '../table/TableEmptyState';

interface MobileListProps {
  data: ZenithTableRow[];
  totalCount: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onRowClick: (row: ZenithTableRow) => void;
  hierarchyTab: HierarchyTab;
  isLoading?: boolean;
  hasMemos?: (id: string) => boolean;
  hasNotice?: (id: string) => boolean;
  onAdPreviewClick?: (url: string) => void;
  onAdMemoClick?: (row: ZenithTableRow) => void;
  onAdNoticeClick?: (row: ZenithTableRow) => void;
  goalQuantityMap?: Record<string, number>;
}

const MEDIA_LABELS: Record<string, string> = {
  google: '구글',
  tiktok: '틱톡',
  facebook: '페이스북',
  kakao: '카카오',
};

function formatPercent(n: number): string {
  return `${n}%`;
}

export function MobileList({
  data,
  totalCount,
  page,
  pageSize,
  onPageChange,
  onRowClick,
  hierarchyTab,
  isLoading,
  hasMemos,
  hasNotice,
  onAdPreviewClick,
  onAdMemoClick,
  onAdNoticeClick,
  goalQuantityMap,
}: MobileListProps) {
  if (isLoading) {
    return (
      <div className="p-4 space-y-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="rounded-m border border-z-line bg-white p-4">
            <div className="h-4 w-3/4 bg-z-gray-02 rounded skeleton-pulse mb-3" />
            <div className="h-3 w-1/2 bg-z-gray-02 rounded skeleton-pulse" />
          </div>
        ))}
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="rounded-m border border-z-line bg-white min-h-[200px]">
        <TableEmptyState />
      </div>
    );
  }

  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  return (
    <div className="pb-4">
      <div className="space-y-2 px-4">
        {data.map((row) => (
          <MobileListCard
            key={row.id}
            row={row}
            hierarchyTab={hierarchyTab}
            onClick={() => onRowClick(row)}
            hasMemos={hasMemos?.(row.id)}
            hasNotice={hasNotice?.(row.id)}
            onAdPreviewClick={onAdPreviewClick}
            onAdMemoClick={onAdMemoClick}
            onAdNoticeClick={onAdNoticeClick}
            goalQuantityMap={goalQuantityMap}
          />
        ))}
      </div>
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-4 px-4">
          <button
            type="button"
            onClick={() => onPageChange(page - 1)}
            disabled={page <= 1}
            className="h-9 px-3 rounded-m border border-z-line bg-white text-z-txt-02 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            이전
          </button>
          <span className="text-sm text-z-txt-02">
            {page} / {totalPages}
          </span>
          <button
            type="button"
            onClick={() => onPageChange(page + 1)}
            disabled={page >= totalPages}
            className="h-9 px-3 rounded-m border border-z-line bg-white text-z-txt-02 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            다음
          </button>
        </div>
      )}
    </div>
  );
}

function MobileListCard({
  row,
  hierarchyTab,
  onClick,
  hasMemos,
  hasNotice,
  onAdPreviewClick,
  onAdMemoClick,
  onAdNoticeClick,
  goalQuantityMap,
}: {
  row: ZenithTableRow;
  hierarchyTab: HierarchyTab;
  onClick: () => void;
  hasMemos?: boolean;
  hasNotice?: boolean;
  onAdPreviewClick?: (url: string) => void;
  onAdMemoClick?: (row: ZenithTableRow) => void;
  onAdNoticeClick?: (row: ZenithTableRow) => void;
  goalQuantityMap?: Record<string, number>;
}) {
  const mediaLabel = MEDIA_LABELS[row.media] ?? row.media;
  const opState = hierarchyTab === 'ad' ? ((row.autoCnt ?? 0) > 0 ? '자동운영' : '수동운영') : (row.status === 'ON' ? 'ON' : 'OFF');

  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full text-left rounded-m border border-z-line bg-white p-4 shadow-sm hover:border-z-blue-40/50 hover:bg-z-blue-10/30 active:bg-z-blue-10/50 transition-colors"
    >
      {hierarchyTab === 'ad' && (
        <div className="flex gap-3 mb-2">
          <div className="shrink-0 w-16 h-12 rounded-m border border-z-line bg-z-gray-01 overflow-hidden">
            {row.thumbnailUrl ? (
              <img src={row.thumbnailUrl} alt="" className="w-full h-full object-cover" loading="lazy" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-z-txt-03 text-xs">—</div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-z-txt-01 line-clamp-2 text-sm">{row.name}</p>
            <div className="flex items-center gap-2 mt-1 flex-wrap">
              <span className="text-xs text-z-txt-03">{mediaLabel}</span>
              <span className={`text-xs px-1.5 py-0.5 rounded ${
                (row.autoCnt ?? 0) > 0 ? 'bg-z-blue-10 text-z-blue-50' : 'bg-z-gray-01 text-z-txt-02'
              }`}>
                {opState}
              </span>
              <div className="flex gap-1">
                {row.previewUrl && onAdPreviewClick && (
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); onAdPreviewClick(row.previewUrl!); }}
                    className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-medium bg-z-blue-10 text-z-blue-50"
                  >
                    보기
                  </button>
                )}
                {onAdMemoClick && (
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); onAdMemoClick(row); }}
                    className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-medium ${
                      hasMemos ? 'bg-z-green/20 text-z-txt-01' : 'bg-z-gray-01 text-z-txt-03'
                    }`}
                  >
                    메모
                  </button>
                )}
                {onAdNoticeClick && (
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); onAdNoticeClick(row); }}
                    className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-medium ${
                      hasNotice ? 'bg-z-blue-10 text-z-blue-50' : 'bg-z-gray-01 text-z-txt-03'
                    }`}
                  >
                    알림
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
      {hierarchyTab !== 'ad' && (
        <div className="mb-2">
          <p className="font-medium text-z-txt-01 truncate text-sm">{row.name}</p>
          <div className="flex items-center gap-2 mt-1">
            <MediaIcon media={row.media} />
            <span className="text-xs text-z-txt-03">{mediaLabel}</span>
            <span className={`text-xs px-1.5 py-0.5 rounded ${
              row.status === 'ON' ? 'bg-z-green/20 text-z-txt-01' : 'bg-z-gray-01 text-z-txt-03'
            }`}>
              {opState}
            </span>
          </div>
        </div>
      )}
      <div className="grid grid-cols-3 gap-2 text-xs">
        <div>
          <p className="text-z-txt-03">예산</p>
          <p className="font-medium text-z-txt-01 tabular-nums">{formatCurrency(row.budget)}</p>
        </div>
        <div>
          <p className="text-z-txt-03">지출</p>
          <p className="font-medium text-z-txt-01 tabular-nums">{formatCurrency(row.spend)}</p>
        </div>
        <div>
          <p className="text-z-txt-03">{hierarchyTab === 'ad' ? 'CTR' : '유효DB'}</p>
          <p className="font-medium text-z-txt-01 tabular-nums">
            {hierarchyTab === 'ad' ? `${row.ctr}%` : row.effectiveDb.toLocaleString()}
          </p>
        </div>
      </div>
      {hierarchyTab === 'ad' && goalQuantityMap && (
        <div className="mt-2 pt-2 border-t border-z-line">
          <p className="text-z-txt-03 text-xs">목표달성률</p>
          <p className="font-medium text-z-txt-01 tabular-nums text-sm">
            {formatPercent(getRowGoalAchievement(row, goalQuantityMap))}
          </p>
        </div>
      )}
    </button>
  );
}
