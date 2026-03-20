"use client"

import { ChevronRight } from "lucide-react"

import type { MediaType } from "@/lib/ad-management-data"
import { cn } from "@/lib/utils"

function formatCurrency(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  return n.toLocaleString()
}

interface MediaSummaryItem {
  media: MediaType
  spend: number
  dbCount: number
  revenue: number
  roi: number
  costPerDb: number
  campaignCount: number
  statusText?: string
}

interface MediaSummarySectionProps {
  items: MediaSummaryItem[]
  onMediaClick: (media: MediaType) => void
}

const mediaDisplayNames: Record<MediaType, string> = {
  메타: "메타",
  구글: "구글 애드워즈",
  카카오: "카카오 모먼트",
  틱톡: "틱톡",
}

function getStatusBadgeClass(statusText: string): string {
  if (statusText.includes("문제") || statusText.includes("주의"))
    return "bg-amber-100 text-amber-800"
  if (statusText.includes("연동"))
    return "bg-red-100 text-red-800"
  if (statusText.includes("양호") || statusText.includes("안정") || statusText.includes("정상"))
    return "bg-emerald-100 text-emerald-800"
  return "bg-slate-100 text-slate-600"
}

export function MediaSummarySection({
  items,
  onMediaClick,
}: MediaSummarySectionProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="text-sm font-semibold text-slate-800">
        매체별 요약
      </div>
      <div className="mt-1 text-[11px] text-slate-500">
        숫자 + 상태 해석 · 클릭 시 광고분석관리로 이동
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <button
            key={item.media}
            onClick={() => onMediaClick(item.media)}
            className="flex flex-col rounded-lg border border-slate-200 bg-slate-50/50 p-4 text-left transition-all hover:border-blue-300 hover:bg-blue-50/50 hover:shadow-sm active:border-blue-400 cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="font-medium text-slate-800">
                {mediaDisplayNames[item.media]}
              </span>
              <ChevronRight className="size-4 text-slate-400" />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-[11px]">
              <span className="text-slate-500">수익률</span>
              <span className="text-right font-medium tabular-nums">
                {item.roi.toFixed(1)}%
              </span>
              <span className="text-slate-500">지출액</span>
              <span className="text-right font-medium tabular-nums">
                {formatCurrency(item.spend)}원
              </span>
              <span className="text-slate-500">DB수</span>
              <span className="text-right font-medium tabular-nums">
                {item.dbCount}
              </span>
              <span className="text-slate-500">매출</span>
              <span className="text-right font-medium tabular-nums">
                {formatCurrency(item.revenue)}원
              </span>
            </div>
            {item.statusText && (
              <div
                className={cn(
                  "mt-3 rounded px-2 py-1 text-[10px] font-medium",
                  getStatusBadgeClass(item.statusText)
                )}
              >
                {item.statusText}
              </div>
            )}
            <div className="mt-2 text-[10px] text-slate-400">
              광고분석관리로 이동 →
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
