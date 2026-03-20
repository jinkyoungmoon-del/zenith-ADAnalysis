import type { FilterState } from '../../utils/filter';
import { getZenithFilterOptions } from '../../data';
import { FilterSelect } from './FilterSelect';
import { SearchableMultiSelect } from './SearchableMultiSelect';
import { MultiSelect } from './MultiSelect';

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  favoriteAdvertisers?: string[];
}

export function FilterBar({ filters, onFilterChange, favoriteAdvertisers = [] }: FilterBarProps) {
  const filterOptions = getZenithFilterOptions(filters.myAdvertisersOnly, favoriteAdvertisers);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <FilterSelect
        value={filters.managerAccount}
        onChange={(v) => onFilterChange('managerAccount', v)}
        options={filterOptions.managers}
        placeholder="담당자"
      />
      <SearchableMultiSelect
        value={filters.advertisers ?? []}
        onChange={(v) => onFilterChange('advertisers', v)}
        options={filterOptions.advertiserOptions}
        placeholder="광고주"
      />
      <MultiSelect
        value={filters.media ?? []}
        onChange={(v) => onFilterChange('media', v)}
        options={filterOptions.mediaOptions}
        placeholder="매체"
      />
      <MultiSelect
        value={filters.status ?? []}
        onChange={(v) => onFilterChange('status', v)}
        options={filterOptions.statusOptions}
        placeholder="상태"
      />
      <FilterSelect
        value={filters.period}
        onChange={(v) => onFilterChange('period', v)}
        options={filterOptions.period}
        placeholder="기간"
      />
      <input
        type="text"
        placeholder="검색어"
        value={filters.searchQuery}
        onChange={(e) => onFilterChange('searchQuery', e.target.value)}
        className="h-9 px-3 rounded-m border border-z-line bg-z-input text-sm text-z-txt-01 placeholder:text-z-txt-03 focus:outline-none focus:ring-1 focus:ring-z-blue-40 focus:border-z-blue-40 w-40"
      />
    </div>
  );
}
