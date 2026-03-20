/**
 * Ad creative cell for 광고 tab - Zenith badge system.
 * VIEW (action), NOTICE (presence), MEMO (presence), Operation state (자동운영/수동운영).
 * Approval status shown compactly near thumbnail.
 */

import { TruncateWithTooltip } from '../common/TruncateWithTooltip';
import type { ZenithTableRow } from '../../utils/zenithTable';

interface AdCreativeCellProps {
  row: ZenithTableRow;
  hasMemos?: boolean;
  hasNotice?: boolean;
  onPreviewClick?: (url: string) => void;
  onMemoClick?: (row: ZenithTableRow) => void;
  onNoticeClick?: (row: ZenithTableRow) => void;
}

export function AdCreativeCell({
  row,
  hasMemos = false,
  hasNotice = false,
  onPreviewClick,
  onMemoClick,
  onNoticeClick,
}: AdCreativeCellProps) {
  const hasPreview = !!row.previewUrl;

  const handlePreviewClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onPreviewClick && row.previewUrl) onPreviewClick(row.previewUrl);
  };
  const handleMemoClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onMemoClick?.(row);
  };
  const handleNoticeClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onNoticeClick?.(row);
  };

  return (
    <div className="flex items-center gap-2 min-w-0">
      <div className="shrink-0">
        {row.thumbnailUrl ? (
          <img
            src={row.thumbnailUrl}
            alt=""
            className="w-12 h-9 object-cover rounded border border-z-line"
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        ) : (
          <div className="w-12 h-9 rounded border border-z-line bg-z-gray-01 flex items-center justify-center text-z-txt-03 text-xs">
            —
          </div>
        )}
      </div>
      <div className="flex flex-col gap-1 min-w-0 flex-1">
        <TruncateWithTooltip text={row.name ?? ''} className="font-medium text-z-txt-01" />
        <div className="flex items-center gap-1.5 flex-wrap">
          {/* VIEW - action button */}
          <button
            type="button"
            onClick={handlePreviewClick}
            disabled={!hasPreview}
            className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-medium transition-colors ${
              hasPreview
                ? 'bg-z-blue-10 text-z-blue-50 hover:bg-z-blue-20 cursor-pointer'
                : 'bg-z-gray-01 text-z-txt-03 cursor-not-allowed'
            }`}
            title={hasPreview ? '미리보기 열기' : '미리보기 URL 없음'}
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            보기
          </button>
          {/* NOTICE - presence badge */}
          <button
            type="button"
            onClick={handleNoticeClick}
            className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-medium ${
              hasNotice
                ? 'bg-z-blue-10 text-z-blue-50 hover:bg-z-blue-20'
                : 'bg-z-gray-01 text-z-txt-03 hover:bg-z-gray-02/30'
            }`}
            title={hasNotice ? '알림 보기' : '알림 없음'}
          >
            알림
          </button>
          {/* MEMO - presence badge */}
          <button
            type="button"
            onClick={handleMemoClick}
            className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-medium ${
              hasMemos
                ? 'bg-z-green/20 text-z-txt-01 hover:bg-z-green/30'
                : 'bg-z-gray-01 text-z-txt-03 hover:bg-z-gray-02/30'
            }`}
            title={hasMemos ? '메모 보기' : '메모 없음'}
          >
            메모
          </button>
        </div>
      </div>
    </div>
  );
}
