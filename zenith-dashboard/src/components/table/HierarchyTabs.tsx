import type { HierarchyTab } from '../../types';

interface HierarchyTabsProps {
  activeTab: HierarchyTab;
  onTabChange: (tab: HierarchyTab) => void;
}

const TABS: { id: HierarchyTab; label: string }[] = [
  { id: 'campaign', label: 'Campaign' },
  { id: 'adset', label: 'Group' },
  { id: 'ad', label: 'AD' },
];

export function HierarchyTabs({ activeTab, onTabChange }: HierarchyTabsProps) {
  return (
    <div className="flex gap-0.5">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`px-3 py-1.5 rounded-m text-sm font-medium transition-colors ${
            activeTab === tab.id
              ? 'bg-white text-z-blue-50 border border-z-line'
              : 'text-z-txt-02 hover:bg-z-input border border-z-line bg-z-input'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
