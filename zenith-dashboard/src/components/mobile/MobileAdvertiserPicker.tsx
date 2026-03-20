import { useState, useMemo } from 'react';
import { getAdvertisersForPanel, type AdvertiserPanelItem } from '../../data/zenithHierarchyStore';

const MEDIA_OPTIONS: { key: string; label: string }[] = [
  { key: 'google', label: '구글' },
  { key: 'tiktok', label: '틱톡' },
  { key: 'facebook', label: '페이스북' },
  { key: 'kakao', label: '카카오' },
];

interface MobileAdvertiserPickerProps {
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

function FavoriteStar({ isSaved, onToggle }: { isSaved: boolean; onToggle: (e: React.MouseEvent) => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="shrink-0 p-1 rounded hover:bg-z-blue-10/50 text-z-txt-03 hover:text-z-blue-50"
    >
      {isSaved ? (
        <svg className="w-5 h-5 text-z-blue-50" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ) : (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      )}
    </button>
  );
}

function filterBySearch(items: AdvertiserPanelItem[], search: string): AdvertiserPanelItem[] {
  const q = search.toLowerCase().trim();
  if (!q) return items;
  return items.filter((a) => a.name.toLowerCase().includes(q));
}

export function MobileAdvertiserPicker({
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
}: MobileAdvertiserPickerProps) {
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
    <>
      <div className="fixed inset-0 bg-black/40 z-40 drawer-backdrop-enter" onClick={onClose} aria-hidden="true" />
      <div className="fixed inset-0 z-50 flex flex-col bg-white drawer-enter overflow-hidden md:max-w-md md:mx-auto md:rounded-t-xl md:max-h-[90vh] md:mt-[5vh]">
        <div className="flex items-center justify-between p-4 border-b border-z-line shrink-0">
          <h3 className="text-base font-semibold text-z-txt-01">{myAdvertisersOnly ? '내 광고주' : '광고주 선택'}</h3>
          <button type="button" onClick={onClose} className="p-2 rounded-m hover:bg-z-input">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-3 border-b border-z-line shrink-0">
          <input
            type="search"
            placeholder="광고주 검색..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-10 px-3 rounded-m border border-z-line bg-z-input text-sm placeholder:text-z-txt-03 focus:outline-none focus:ring-1 focus:ring-z-blue-40"
          />
        </div>
        <div className="px-4 py-2 flex items-center justify-between border-b border-z-line shrink-0 bg-z-input/50">
          <span className="text-xs text-z-txt-03">총 {filteredAdvertisers.length}건</span>
          {(selectedAdvertisers.length > 0 || selectedMedia.length > 0) && (
            <div className="flex gap-2">
              {selectedAdvertisers.length > 0 && onClearSelection && (
                <button type="button" onClick={onClearSelection} className="text-xs text-z-blue-50 hover:underline">
                  광고주 해제
                </button>
              )}
              {selectedMedia.length > 0 && onClearMedia && (
                <button type="button" onClick={onClearMedia} className="text-xs text-z-blue-50 hover:underline">
                  매체 해제
                </button>
              )}
            </div>
          )}
        </div>
        <div className="flex-1 overflow-y-auto">
          <div className="p-2 border-b border-z-line">
            <h4 className="text-xs font-semibold text-z-txt-02 mb-2">매체 필터</h4>
            <div className="flex flex-wrap gap-2">
              {MEDIA_OPTIONS.map(({ key, label }) => {
                const isChecked = selectedMedia.includes(key);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onToggleMedia(key)}
                    className={`px-3 py-1.5 rounded-m text-sm font-medium transition-colors ${
                      isChecked ? 'bg-z-blue-50 text-white' : 'bg-z-input text-z-txt-02 hover:bg-z-gray-03'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
          <ul className="py-2">
            {filteredAdvertisers.map((item) => {
              const isSelected = selectedAdvertisers.includes(item.name);
              const saved = isFavorite?.(item.name) ?? false;
              return (
                <li key={item.name}>
                  <div
                    className={`flex items-center gap-2 px-4 py-3 active:bg-z-blue-10/50 ${
                      isSelected ? 'bg-z-blue-10/80 border-l-4 border-l-z-blue-50' : ''
                    }`}
                  >
                    {onToggleFavorite && (
                      <FavoriteStar isSaved={saved} onToggle={(e) => { e.stopPropagation(); onToggleFavorite(item.name); }} />
                    )}
                    <button
                      type="button"
                      onClick={() => onToggleAdvertiser(item.name)}
                      className="flex-1 min-w-0 text-left flex items-center gap-2"
                    >
                      <span className={`flex-1 truncate text-sm ${isSelected ? 'font-medium text-z-blue-50' : 'text-z-txt-02'}`}>
                        {item.name}
                      </span>
                      <span className={`shrink-0 px-1.5 py-0.5 rounded text-[10px] font-medium ${
                        item.status === 'ON' ? 'bg-z-green/20 text-z-txt-01' : 'bg-z-gray-01 text-z-txt-03'
                      }`}>
                        {item.status === 'ON' ? 'ON' : 'OFF'}
                      </span>
                      <span className="shrink-0 px-1.5 py-0.5 rounded bg-z-gray-01 text-[10px] font-medium text-z-txt-02">
                        {item.badgeCurrent} | {item.badgeTarget}
                      </span>
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
          {filteredAdvertisers.length === 0 && (
            <div className="px-4 py-12 text-center text-sm text-z-txt-03">
              {search ? '검색 결과가 없습니다' : myAdvertisersOnly && favoriteAdvertisers.length === 0
                ? '내 광고주를 추가하려면 별표를 클릭하세요'
                : '광고주가 없습니다'}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
