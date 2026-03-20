"use client"

import { cn } from "@/lib/utils"

export type HierarchyLevel = "campaign" | "adSet" | "ad"

interface HierarchyTabsProps {
  level: HierarchyLevel
  onLevelChange: (level: HierarchyLevel) => void
}

const TABS: { value: HierarchyLevel; label: string }[] = [
  { value: "campaign", label: "캠페인" },
  { value: "adSet", label: "광고세트" },
  { value: "ad", label: "광고" },
]

export function HierarchyTabs({ level, onLevelChange }: HierarchyTabsProps) {
  return (
    <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1">
      {TABS.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onLevelChange(tab.value)}
          className={cn(
            "rounded-md px-4 py-2 text-sm font-medium transition-all duration-150",
            level === tab.value
              ? "bg-blue-100 text-blue-800 shadow-sm"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-800"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
