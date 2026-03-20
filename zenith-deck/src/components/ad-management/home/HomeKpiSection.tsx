"use client"

import { cn } from "@/lib/utils"

function formatCurrency(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}백만`
  return n.toLocaleString()
}

interface HomeKpiSectionProps {
  kpi: {
    totalSpend: number
    totalDb: number
    avgCostPerDb: number
    roi: number
    activeCount: number
    problemCount: number
  }
}

export function HomeKpiSection({ kpi }: HomeKpiSectionProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
        <div className="text-xs text-slate-500">총 지출액</div>
        <div className="mt-0.5 text-sm font-semibold tabular-nums text-slate-800">
          {formatCurrency(kpi.totalSpend)}원
        </div>
        <div className="mt-1 text-[11px] text-slate-400">전체 기간</div>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
        <div className="text-xs text-slate-500">총 DB수</div>
        <div className="mt-0.5 text-sm font-semibold tabular-nums text-slate-800">
          {kpi.totalDb.toLocaleString()}
        </div>
        <div className="mt-1 text-[11px] text-slate-400">현재 운영 기준</div>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
        <div className="text-xs text-slate-500">평균 DB당 단가</div>
        <div className="mt-0.5 text-sm font-semibold tabular-nums text-slate-800">
          {kpi.avgCostPerDb > 0
            ? Math.round(kpi.avgCostPerDb).toLocaleString()
            : "—"}
          원
        </div>
        <div className="mt-1 text-[11px] text-slate-400">전일 대비 +6%</div>
      </div>
      <div
        className={cn(
          "rounded-lg border px-4 py-3",
          "border-blue-200 bg-blue-50/50"
        )}
      >
        <div className="text-xs font-medium text-blue-700">수익률</div>
        <div className="mt-0.5 text-sm font-bold tabular-nums text-blue-900">
          {kpi.roi.toFixed(1)}%
        </div>
        <div className="mt-1 text-[11px] text-blue-600">전일 대비 -1.2%p</div>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
        <div className="text-xs text-slate-500">활성 캠페인 수</div>
        <div className="mt-0.5 text-sm font-semibold tabular-nums text-slate-800">
          {kpi.activeCount}개
        </div>
        <div className="mt-1 text-[11px] text-slate-400">운영 중 항목</div>
      </div>
      <div
        className={cn(
          "rounded-lg border px-4 py-3",
          "border-amber-200 bg-amber-50/80",
          kpi.problemCount > 0 && "ring-1 ring-amber-300/50"
        )}
      >
        <div className="text-xs font-medium text-amber-800">오늘 문제 항목 수</div>
        <div className="mt-0.5 text-sm font-bold tabular-nums text-amber-900">
          {kpi.problemCount}건
        </div>
        <div className="mt-1 text-[11px] text-amber-700">
          {kpi.problemCount > 0 ? "오늘 기준 확인 필요" : "현재 이슈 없음"}
        </div>
      </div>
    </div>
  )
}
