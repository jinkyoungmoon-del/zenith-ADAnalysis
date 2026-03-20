import { useState, useMemo } from 'react';
import { getAdvertisersForPanel, type AdvertiserPanelItem } from '../../data/zenithHierarchyStore';

const MEDIA_OPTIONS: { key: string; label: string }[] = [
  { key: 'google', label: '구글' },
  { key: 'tiktok', label: '틱톡' },
  { key: 'facebook', label: '페이스북' },
  { key: 'kakao', label: '카카오' },
];

interface AdvertiserPanelProps {
  isOpen: boolean;
  onClose: () => void;
  myAdvertisersOnly: boolean;
  selectedAdvertisers: string[];
  selectedMedia: string[];
  onToggleAdvertiser: (advertiser: string) => void;
  onToggleMedia: (media: string) => void;
  onClearSelection?: () => void;
  onClearMedia?: () => void;
  favoriteAdvertisers?: string[];
  onToggleFavorite?: (advertiser: string) => void;
  isFavorite?: (advertiser: string) => boolean;
}

function FavoriteStar({
  isSaved,
  onToggle,
}: {
  isSaved: boolean;
  onToggle: (e: React.MouseEvent) => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="shrink-0 p-0.5 rounded hover:bg-z-blue-10/50 text-z-txt-03 hover:text-z-blue-50 transition-colors"
      title={isSaved ? '내 광고주에서 제거' : '내 광고주에 추가'}
    >
      {isSaved ? (
        <svg className="w-4 h-4 text-z-blue-50" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ) : (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      )}
    </button>
  );
}

function AdvertiserRow({
  item,
  isSelected,
  onToggle,
  isFavorite,
  onToggleFavorite,
}: {
  item: AdvertiserPanelItem;
  isSelected: boolean;
  onToggle: () => void;
  isFavorite?: (name: string) => boolean;
  onToggleFavorite?: (name: string) => void;
}) {
  const saved = isFavorite?.(item.name) ?? false;
  return (
    <li>
      <div
        className={`flex items-center gap-1.5 px-2.5 py-1.5 hover:bg-z-gray-03 transition-colors ${
          isSelected ? 'bg-z-blue-10/80 border-l-2 border-l-z-blue-50' : ''
        }`}
      >
        {onToggleFavorite && (
          <FavoriteStar
            isSaved={saved}
            onToggle={(e) => {
              e.stopPropagation();
              onToggleFavorite(item.name);
            }}
          />
        )}
        <button
          type="button"
          onClick={onToggle}
          className="flex-1 min-w-0 text-left flex items-center gap-2"
        >
          <span
            className={`flex-1 min-w-0 truncate text-sm ${
              isSelected ? 'font-medium text-z-blue-50' : 'text-z-txt-02'
            }`}
          >
            {item.name}
          </span>
          <span
            className={`shrink-0 inline-flex px-1.5 py-0.5 rounded text-[10px] font-medium tabular-nums ${
              item.status === 'ON' ? 'bg-z-green/20 text-z-txt-01' : 'bg-z-gray-01 text-z-txt-03'
            }`}
          >
            {item.status === 'ON' ? 'ON' : 'OFF'}
          </span>
          <span className="shrink-0 inline-flex px-1.5 py-0.5 rounded bg-z-gray-01 text-[10px] font-medium text-z-txt-02 tabular-nums">
            {item.badgeCurrent} | {item.badgeTarget}
          </span>
        </button>
      </div>
    </li>
  );
}

function filterBySearch(items: AdvertiserPanelItem[], search: string): AdvertiserPanelItem[] {
  const q = search.toLowerCase().trim();
  if (!q) return items;
  return items.filter((a) => a.name.toLowerCase().includes(q));
}

export function AdvertiserPanel({
  isOpen,
  onClose,
  myAdvertisersOnly,
  selectedAdvertisers,
  selectedMedia,
  onToggleAdvertiser,
  onToggleMedia,
  onClearSelection,
  onClearMedia,
  favoriteAdvertisers = [],
  onToggleFavorite,
  isFavorite,
}: AdvertiserPanelProps) {
  const [search, setSearch] = useState('');

  const allAdvertisers = useMemo(
    () => getAdvertisersForPanel(myAdvertisersOnly, favoriteAdvertisers),
    [myAdvertisersOnly, favoriteAdvertisers]
  );
  const filteredAdvertisers = useMemo(
    () => filterBySearch(allAdvertisers, search),
    [allAdvertisers, search]
  );

  if (!isOpen) return null;

  return (
    <div className="w-56 shrink-0 border-r border-z-line bg-z-panel-left flex flex-col overflow-hidden advertiser-panel-enter">
      {/* Header */}
      <div className="p-2.5 border-b border-z-line flex items-center justify-between shrink-0 bg-white/80">
        <h3 className="text-sm font-semibold text-z-txt-01">
          {myAdvertisersOnly ? '내 광고주' : '광고주'}
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-m border border-transparent hover:bg-z-input hover:border-z-line text-z-txt-03 transition-colors"
          title="광고주 패널 닫기"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v16M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>

      {/* Upper 2/3: Advertiser area */}
      <div className="flex-[2] flex flex-col min-h-0 overflow-hidden">
        <div className="p-2 border-b border-z-line shrink-0">
          <input
            type="search"
            placeholder="광고주 검색..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-8 px-2.5 rounded-m border border-z-line bg-z-input text-sm text-z-txt-01 placeholder:text-z-txt-03 focus:outline-none focus:ring-1 focus:ring-z-blue-40 focus:border-z-blue-40"
          />
        </div>
        <div className="px-3 py-2 flex items-center justify-between border-b border-z-line shrink-0">
          <span className="text-xs text-z-txt-03">총 {filteredAdvertisers.length}건</span>
          {selectedAdvertisers.length > 0 && onClearSelection && (
            <button
              type="button"
              onClick={onClearSelection}
              className="text-xs text-z-blue-50 hover:underline"
            >
              선택 해제
            </button>
          )}
        </div>
        <div className="flex-1 overflow-y-auto">
          <ul className="py-1">
            {filteredAdvertisers.map((item) => (
              <AdvertiserRow
                key={item.name}
                item={item}
                isSelected={selectedAdvertisers.includes(item.name)}
                onToggle={() => onToggleAdvertiser(item.name)}
                isFavorite={isFavorite}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </ul>
          {filteredAdvertisers.length === 0 && (
            <div className="px-3 py-8 text-center text-sm text-z-txt-03">
              {search ? '검색 결과가 없습니다' : myAdvertisersOnly && favoriteAdvertisers.length === 0
                ? '내 광고주를 추가하려면 별표를 클릭하세요'
                : '광고주가 없습니다'}
            </div>
          )}
        </div>
      </div>

      {/* Lower 1/3: Media filter area */}
      <div className="flex-[1] flex flex-col min-h-0 border-t border-z-line shrink-0">
        <div className="px-3 py-2 flex items-center justify-between border-b border-z-line">
          <h4 className="text-xs font-semibold text-z-txt-02">매체</h4>
          {selectedMedia.length > 0 && onClearMedia && (
            <button
              type="button"
              onClick={onClearMedia}
              className="text-xs text-z-blue-50 hover:underline"
            >
              선택 해제
            </button>
          )}
        </div>
        <div className="p-2 flex flex-col gap-1 overflow-y-auto">
          {MEDIA_OPTIONS.map(({ key, label }) => {
            const isChecked = selectedMedia.includes(key);
            return (
              <label
                key={key}
                className="flex items-center gap-2 px-2 py-1.5 rounded-m hover:bg-z-blue-10/50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => onToggleMedia(key)}
                  className="w-4 h-4 rounded border-z-line text-z-blue-50 focus:ring-z-blue-40"
                />
                <span className="text-sm text-z-txt-02">{label}</span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}
