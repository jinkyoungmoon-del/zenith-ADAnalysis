"use client"

import type { HierarchyLevel } from "./HierarchyTabs"
import type { PeriodType } from "@/lib/ad-management-data"

function formatCurrency(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}백만`
  return n.toLocaleString()
}

function periodLabel(p: PeriodType | "전체") {
  if (p === "전체") return "전체 기간"
  if (p === "오늘") return "오늘 기준"
  if (p === "최근7일") return "최근 7일 기준"
  if (p === "최근30일") return "최근 30일 기준"
  return "현재 필터"
}

function declineLabel(level: HierarchyLevel): string {
  if (level === "campaign") return "성과 급락 캠페인"
  if (level === "adSet") return "급락 광고세트"
  return "급락 광고"
}

function zeroDbLabel(level: HierarchyLevel): string {
  if (level === "campaign") return "DB 0 발생"
  if (level === "adSet") return "이슈 세트"
  return "이슈 광고"
}

interface KPISectionProps {
  kpi: {
    totalSpend: number
    totalDb: number
    avgCostPerDb: number
    roi: number
    declineCount: number
    zeroDbCount: number
  }
  periodFilter?: PeriodType | "전체"
  level?: HierarchyLevel
}

export function KPISection({
  kpi,
  periodFilter = "전체",
  level = "campaign",
}: KPISectionProps) {
  const periodText = periodLabel(periodFilter)

  return (
    <div className="shrink-0 space-y-3 px-6 py-3">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        <div className="rounded-lg border border-slate-200 bg-white px-3 py-3 transition-colors">
          <div className="text-xs text-slate-500">총 지출액</div>
          <div className="mt-0.5 text-sm font-semibold tabular-nums text-slate-800">
            {formatCurrency(kpi.totalSpend)}원
          </div>
          <div className="mt-1 text-[11px] text-slate-400">{periodText}</div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white px-3 py-3 transition-colors">
          <div className="text-xs text-slate-500">총 DB수</div>
          <div className="mt-0.5 text-sm font-semibold tabular-nums text-slate-800">
            {kpi.totalDb.toLocaleString()}
          </div>
          <div className="mt-1 text-[11px] text-slate-400">
            현재 필터 결과 합계
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white px-3 py-3 transition-colors">
          <div className="text-xs text-slate-500">평균 DB당 단가</div>
          <div className="mt-0.5 text-sm font-semibold tabular-nums text-slate-800">
            {kpi.avgCostPerDb > 0
              ? Math.round(kpi.avgCostPerDb).toLocaleString()
              : "—"}원
          </div>
          <div className="mt-1 text-[11px] text-slate-400">전기간 대비 +6%</div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white px-3 py-3 transition-colors">
          <div className="text-xs text-slate-500">수익률</div>
          <div className="mt-0.5 text-sm font-semibold tabular-nums text-slate-800">
            {kpi.roi.toFixed(1)}%
          </div>
          <div className="mt-1 text-[11px] text-red-500">전일 대비 -1.2%p</div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white px-3 py-3 transition-colors">
          <div className="text-xs text-slate-500">{declineLabel(level)}</div>
          <div className="mt-0.5 text-sm font-semibold tabular-nums text-slate-800">
            {kpi.declineCount}건
          </div>
          <div className="mt-1 text-[11px] text-slate-400">
            -10% 이하 {kpi.declineCount}건
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white px-3 py-3 transition-colors">
          <div className="text-xs text-slate-500">{zeroDbLabel(level)}</div>
          <div className="mt-0.5 text-sm font-semibold tabular-nums text-slate-800">
            {kpi.zeroDbCount}건
          </div>
          <div className="mt-1 text-[11px] text-slate-400">
            지출 발생 포함 {kpi.zeroDbCount}건
          </div>
        </div>
      </div>
    </div>
  )
}
