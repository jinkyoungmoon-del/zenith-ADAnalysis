import { FilterBar } from '../filters/FilterBar';
import { DateRangePicker } from '../filters/DateRangePicker';
import type { FilterState } from '../../utils/filter';

interface HeaderProps {
  title: string;
  dateRange: string;
  onDateRangeChange: (value: string) => void;
  filters: FilterState;
  onFilterChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  onAutomationClick: () => void;
  onMemoClick: () => void;
  onChangesClick: () => void;
  onCompareClick: () => void;
  onExcelExport: () => void;
  onGoalQuantityClick?: () => void;
  onManualUpdateClick?: () => void;
  onAccountStatsClick?: () => void;
  onChartClick?: () => void;
  onFilterReset?: () => void;
  onMyAdvertisersToggle?: () => void;
  myAdvertisersOnly?: boolean;
  hasData?: boolean;
  advertiserPanelOpen?: boolean;
  onToggleAdvertiserPanel?: () => void;
  favoriteAdvertisers?: string[];
  favoriteCount?: number;
}

export function Header({
  title,
  dateRange,
  onDateRangeChange,
  filters,
  onFilterChange,
  onAutomationClick,
  onMemoClick,
  onChangesClick,
  onCompareClick,
  onExcelExport,
  onGoalQuantityClick,
  onManualUpdateClick,
  onAccountStatsClick,
  onChartClick,
  onFilterReset,
  onMyAdvertisersToggle,
  myAdvertisersOnly = false,
  hasData = true,
  advertiserPanelOpen = true,
  onToggleAdvertiserPanel,
  favoriteAdvertisers = [],
  favoriteCount,
}: HeaderProps) {
  return (
    <div className="bg-[#FFFFFF] border-b border-z-line p-3 shrink-0">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          {!advertiserPanelOpen && onToggleAdvertiserPanel && (
            <button
              type="button"
              onClick={onToggleAdvertiserPanel}
              className="p-1.5 rounded-m border border-z-line bg-white text-z-txt-03 hover:bg-z-input hover:text-z-blue-50 transition-colors"
              title="광고주 패널 열기"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v16M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
          <h2 className="text-lg font-bold text-z-txt-01">{title}</h2>
        </div>
        <div className="flex items-center gap-3">
          <DateRangePicker value={dateRange} onChange={onDateRangeChange} />
          <input
            type="search"
            placeholder="제목·광고주·매체 검색..."
            value={filters.searchQuery}
            onChange={(e) => onFilterChange('searchQuery', e.target.value)}
            className="h-8 px-2.5 rounded-m border border-z-line bg-z-input w-44 text-sm text-z-txt-01 placeholder:text-z-txt-03 focus:outline-none focus:ring-1 focus:ring-z-blue-40 focus:border-z-blue-40"
          />
        </div>
      </div>
      <div className="mb-3">
        <FilterBar
          filters={filters}
          onFilterChange={onFilterChange}
          favoriteAdvertisers={favoriteAdvertisers}
        />
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          onClick={onAutomationClick}
          className="px-3 py-1.5 rounded-m bg-z-blue-50 text-white text-sm font-medium hover:bg-z-blue-40"
        >
          자동화 등록
        </button>
        <button
          onClick={onMemoClick}
          disabled={!hasData}
          className="px-3 py-1.5 rounded-m border border-z-line bg-white text-z-txt-02 text-sm font-medium hover:bg-z-input disabled:opacity-50 disabled:cursor-not-allowed"
        >
          메모 보기
        </button>
        <button
          onClick={onChangesClick}
          disabled={!hasData}
          className="px-3 py-1.5 rounded-m border border-z-line bg-white text-z-txt-02 text-sm font-medium hover:bg-z-input disabled:opacity-50 disabled:cursor-not-allowed"
        >
          변경내역 보기
        </button>
        <button
          onClick={onCompareClick}
          className="px-3 py-1.5 rounded-m border border-z-line bg-white text-z-txt-02 text-sm font-medium hover:bg-z-input"
        >
          데이터 비교
        </button>
        <button
          onClick={onExcelExport}
          disabled={!hasData}
          className="px-3 py-1.5 rounded-m border border-z-line bg-white text-z-txt-02 text-sm font-medium hover:bg-z-input disabled:opacity-50 disabled:cursor-not-allowed"
        >
          엑셀 내보내기
        </button>
        {onGoalQuantityClick && (
          <button
            onClick={onGoalQuantityClick}
            className="px-3 py-1.5 rounded-m border border-z-line bg-white text-z-txt-02 text-sm font-medium hover:bg-z-input"
          >
            목표수량 설정
          </button>
        )}
        {onManualUpdateClick && (
          <button
            onClick={onManualUpdateClick}
            className="px-3 py-1.5 rounded-m border border-z-line bg-white text-z-txt-02 text-sm font-medium hover:bg-z-input"
          >
            수동업데이트
          </button>
        )}
        {onAccountStatsClick && (
          <button
            onClick={onAccountStatsClick}
            className="px-3 py-1.5 rounded-m border border-z-line bg-white text-z-txt-02 text-sm font-medium hover:bg-z-input"
          >
            계정별통계
          </button>
        )}
        {onChartClick && (
          <button
            onClick={onChartClick}
            disabled={!hasData}
            className="px-3 py-1.5 rounded-m border border-z-line bg-white text-z-txt-02 text-sm font-medium hover:bg-z-input disabled:opacity-50 disabled:cursor-not-allowed"
          >
            차트확인
          </button>
        )}
        {onFilterReset && (
          <button
            onClick={onFilterReset}
            className="px-3 py-1.5 rounded-m border border-z-line bg-white text-z-txt-03 text-sm font-medium hover:bg-z-input"
          >
            필터 초기화
        </button>
        )}
        {onMyAdvertisersToggle && (
          <button
            onClick={onMyAdvertisersToggle}
            className={`px-3 py-1.5 rounded-m border text-sm font-medium ${
              myAdvertisersOnly
                ? 'border-z-blue-50 bg-z-blue-50 text-white hover:bg-z-blue-40'
                : 'border-z-line bg-white text-z-txt-02 hover:bg-z-blue-10 hover:text-z-blue-50 hover:border-z-blue-20'
            }`}
          >
            내 광고주{favoriteCount !== undefined && favoriteCount > 0 ? ` (${favoriteCount})` : ''}
          </button>
        )}
      </div>
    </div>
  );
}
