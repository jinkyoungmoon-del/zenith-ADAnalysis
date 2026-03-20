import type { FilterState } from '../../utils/filter';
import { getZenithFilterOptions } from '../../data';
import { FilterSelect } from '../filters/FilterSelect';
import { SearchableMultiSelect } from '../filters/SearchableMultiSelect';
import { MultiSelect } from '../filters/MultiSelect';
import { DateRangePicker } from '../filters/DateRangePicker';

interface MobileFilterSheetProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onFilterChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  dateRange: string;
  onDateRangeChange: (value: string) => void;
  onApply: () => void;
  onReset: () => void;
  favoriteAdvertisers?: string[];
}

export function MobileFilterSheet({
  isOpen,
  onClose,
  filters,
  onFilterChange,
  dateRange,
  onDateRangeChange,
  onApply,
  onReset,
  favoriteAdvertisers = [],
}: MobileFilterSheetProps) {
  if (!isOpen) return null;

  const filterOptions = getZenithFilterOptions(filters.myAdvertisersOnly, favoriteAdvertisers);

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-40 drawer-backdrop-enter" onClick={onClose} aria-hidden="true" />
      <div className="fixed inset-x-0 bottom-0 max-h-[85vh] bg-white rounded-t-xl shadow-2xl z-50 flex flex-col sheet-enter overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-z-line shrink-0">
          <h3 className="text-base font-semibold text-z-txt-01">필터</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-m hover:bg-z-input text-z-txt-03"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div>
            <label className="block text-xs font-medium text-z-txt-03 mb-1">담당자</label>
            <FilterSelect
              value={filters.managerAccount}
              onChange={(v) => onFilterChange('managerAccount', v)}
              options={filterOptions.managers}
              placeholder="담당자"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-z-txt-03 mb-1">광고주</label>
            <SearchableMultiSelect
              value={filters.advertisers ?? []}
              onChange={(v) => onFilterChange('advertisers', v)}
              options={filterOptions.advertiserOptions}
              placeholder="광고주"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-z-txt-03 mb-1">매체</label>
            <MultiSelect
              value={filters.media ?? []}
              onChange={(v) => onFilterChange('media', v)}
              options={filterOptions.mediaOptions}
              placeholder="매체"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-z-txt-03 mb-1">상태</label>
            <MultiSelect
              value={filters.status ?? []}
              onChange={(v) => onFilterChange('status', v)}
              options={filterOptions.statusOptions}
              placeholder="상태"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-z-txt-03 mb-1">기간</label>
            <DateRangePicker value={dateRange} onChange={onDateRangeChange} />
          </div>
          <div>
            <label className="block text-xs font-medium text-z-txt-03 mb-1">검색어</label>
            <input
              type="text"
              placeholder="제목·광고주·매체 검색..."
              value={filters.searchQuery}
              onChange={(e) => onFilterChange('searchQuery', e.target.value)}
              className="w-full h-10 px-3 rounded-m border border-z-line bg-z-input text-sm text-z-txt-01 placeholder:text-z-txt-03 focus:outline-none focus:ring-1 focus:ring-z-blue-40 focus:border-z-blue-40"
            />
          </div>
          <div>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={filters.myAdvertisersOnly ?? false}
                onChange={(e) => onFilterChange('myAdvertisersOnly', e.target.checked)}
                className="rounded border-z-line text-z-blue-50 focus:ring-z-blue-40"
              />
              <span className="text-sm text-z-txt-02">내 광고주</span>
            </label>
          </div>
        </div>
        <div className="flex gap-2 p-4 border-t border-z-line shrink-0 bg-z-input/50">
          <button
            type="button"
            onClick={onReset}
            className="flex-1 py-3 rounded-m border border-z-line bg-white text-z-txt-02 text-sm font-medium hover:bg-z-gray-03"
          >
            초기화
          </button>
          <button
            type="button"
            onClick={() => { onApply(); onClose(); }}
            className="flex-1 py-3 rounded-m bg-z-blue-50 text-white text-sm font-medium hover:bg-z-blue-40"
          >
            적용
          </button>
        </div>
      </div>
    </>
  );
}
