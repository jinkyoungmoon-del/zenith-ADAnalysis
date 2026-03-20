import { Calendar, AlertCircle, Sparkles } from "lucide-react"

import { scheduleItems, syncErrors, aiBriefing } from "@/lib/ad-management-data"

export function RightPanel() {
  return (
    <aside className="flex w-[260px] shrink-0 flex-col border-l border-border bg-muted/30">
      <div className="border-b border-border px-3 py-3">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <Calendar className="size-4" />
          오늘 일정
        </div>
        <ul className="mt-2 space-y-1.5">
          {scheduleItems.map((item, i) => (
            <li key={i} className="text-xs">
              <span className="font-medium text-foreground">{item.time}</span>
              <span className="text-muted-foreground"> {item.title}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-b border-border px-3 py-3">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <AlertCircle className="size-4" />
          연동 오류
        </div>
        <ul className="mt-2 space-y-1.5">
          {syncErrors.map((err, i) => (
            <li
              key={i}
              className="rounded border border-red-100 bg-red-50/50 px-2 py-1.5 text-xs"
            >
              <span className="font-medium text-red-800">{err.media}</span>
              <span className="text-red-700"> {err.campaign}</span>
              <div className="mt-0.5 text-red-600">{err.message}</div>
            </li>
          ))}
        </ul>
      </div>
      <div className="px-3 py-3">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <Sparkles className="size-4" />
          AI 브리핑
        </div>
        <ul className="mt-2 space-y-1.5">
          {aiBriefing.map((b, i) => (
            <li
              key={i}
              className="rounded border border-border bg-card px-2 py-1.5 text-xs text-foreground"
            >
              {b}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}
