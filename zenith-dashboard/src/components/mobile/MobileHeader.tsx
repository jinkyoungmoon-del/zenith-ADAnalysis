interface MobileHeaderProps {
  title: string;
  onSearchClick: () => void;
  onFilterClick: () => void;
  onAdvertiserClick: () => void;
  filterActiveCount?: number;
}

export function MobileHeader({
  title,
  onSearchClick,
  onFilterClick,
  onAdvertiserClick,
  filterActiveCount = 0,
}: MobileHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-z-line shrink-0">
      <div className="flex items-center justify-between gap-2 px-4 py-3">
        <h1 className="text-base font-bold text-z-txt-01 truncate flex-1 min-w-0">{title}</h1>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onAdvertiserClick}
            className="p-2 rounded-m border border-z-line bg-z-input text-z-txt-02 hover:bg-z-gray-03 transition-colors"
            title="광고주 선택"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </button>
          <button
            type="button"
            onClick={onSearchClick}
            className="p-2 rounded-m border border-z-line bg-z-input text-z-txt-02 hover:bg-z-gray-03 transition-colors"
            title="검색"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button
            type="button"
            onClick={onFilterClick}
            className={`relative p-2 rounded-m border transition-colors ${
              filterActiveCount > 0
                ? 'border-z-blue-40 bg-z-blue-10 text-z-blue-50'
                : 'border-z-line bg-z-input text-z-txt-02 hover:bg-z-gray-03'
            }`}
            title="필터"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            {filterActiveCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full bg-z-blue-50 text-white text-[10px] font-bold">
                {filterActiveCount > 99 ? '99+' : filterActiveCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
