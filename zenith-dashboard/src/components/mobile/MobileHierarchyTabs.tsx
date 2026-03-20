import type { HierarchyTab } from '../../types';

interface MobileHierarchyTabsProps {
  activeTab: HierarchyTab;
  onTabChange: (tab: HierarchyTab) => void;
}

const TABS: { id: HierarchyTab; label: string }[] = [
  { id: 'campaign', label: '캠페인' },
  { id: 'adset', label: '광고세트' },
  { id: 'ad', label: '광고' },
];

export function MobileHierarchyTabs({ activeTab, onTabChange }: MobileHierarchyTabsProps) {
  return (
    <div className="flex gap-0.5 p-2 bg-z-input rounded-m">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex-1 py-2.5 rounded-m text-sm font-medium transition-colors ${
            activeTab === tab.id
              ? 'bg-white text-z-blue-50 shadow-sm border border-z-line'
              : 'text-z-txt-02 active:bg-z-gray-03'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
