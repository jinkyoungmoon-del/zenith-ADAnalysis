"use client"

import { AlertCircle, Calendar, ChevronLeft, ChevronRight, Sparkles } from "lucide-react"

import { cn } from "@/lib/utils"

interface ScheduleItem {
  time: string
  title: string
}

interface SyncError {
  media: string
  campaign: string
  message: string
}

interface RightBriefPanelProps {
  collapsed: boolean
  onToggle: () => void
  scheduleItems: ScheduleItem[]
  syncErrors: SyncError[]
  aiBriefing: string[]
}

export function RightBriefPanel({
  collapsed,
  onToggle,
  scheduleItems,
  syncErrors,
  aiBriefing,
}: RightBriefPanelProps) {
  return (
    <div
      className={cn(
        "flex shrink-0 flex-col border-l border-slate-200 bg-slate-50/80 transition-all",
        collapsed ? "w-12" : "w-[200px]"
      )}
    >
      <button
        onClick={onToggle}
        className="flex h-10 items-center justify-center border-b border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
      >
        {collapsed ? (
          <ChevronRight className="size-4" />
        ) : (
          <ChevronLeft className="size-4" />
        )}
      </button>
      {!collapsed && (
        <>
          <div className="border-b border-slate-200 px-2 py-2">
            <div className="flex items-center gap-1.5 px-1 text-[11px] font-medium text-slate-500">
              <Calendar className="size-3.5" />
              오늘 일정
            </div>
            <ul className="mt-1.5 space-y-1">
              {scheduleItems.map((item, i) => (
                <li key={i} className="text-[11px]">
                  <span className="font-medium text-slate-700">{item.time}</span>
                  <span className="text-slate-600"> {item.title}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="border-b border-slate-200 px-2 py-2">
            <div className="flex items-center gap-1.5 px-1 text-[11px] font-medium text-slate-500">
              <AlertCircle className="size-3.5" />
              연동 오류
            </div>
            <ul className="mt-1.5 space-y-1">
              {syncErrors.map((err, i) => (
                <li
                  key={i}
                  className="rounded border border-red-100 bg-red-50/50 px-1.5 py-1 text-[11px]"
                >
                  <span className="font-medium text-red-800">{err.media}</span>
                  <span className="text-red-700"> {err.campaign}</span>
                  <div className="mt-0.5 text-red-600">{err.message}</div>
                </li>
              ))}
            </ul>
          </div>
          <div className="px-2 py-2">
            <div className="flex items-center gap-1.5 px-1 text-[11px] font-medium text-slate-500">
              <Sparkles className="size-3.5" />
              AI 브리핑
            </div>
            <ul className="mt-1.5 space-y-1">
              {aiBriefing.map((b, i) => (
                <li
                  key={i}
                  className="rounded border border-slate-200 bg-white px-1.5 py-1 text-[11px] text-slate-700"
                >
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  )
}
