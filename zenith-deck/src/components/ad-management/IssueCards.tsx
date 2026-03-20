"use client"

import type { CampaignStatus } from "@/lib/ad-management-data"
import { cn } from "@/lib/utils"
import type { HierarchyLevel } from "./HierarchyTabs"

interface IssueCardsProps {
  counts: {
    warning: number
    syncError: number
    ending: number
    pending: number
    bidIssue?: number
    convIssue?: number
    budgetIssue?: number
    targetIssue?: number
    ctrIssue?: number
    creativeIssue?: number
    perfIssue?: number
  }
  issueFilter: CampaignStatus | "syncError" | "zeroDb" | null
  onIssueClick: (
    filter: CampaignStatus | "syncError" | "zeroDb" | "pending" | null
  ) => void
  level?: HierarchyLevel
}

function getIssueLabel(
  key: string,
  level: HierarchyLevel
): string {
  if (level === "campaign") {
    if (key === "warning") return "주의 캠페인"
    if (key === "syncError") return "연동 실패"
    if (key === "ending") return "종료 임박"
    if (key === "pending") return "승인 대기"
  }
  if (level === "adSet") {
    if (key === "warning") return "입찰 이슈 세트"
    if (key === "syncError") return "연동 실패"
    if (key === "ending") return "종료 임박"
    if (key === "pending") return "승인 대기"
  }
  if (level === "ad") {
    if (key === "warning") return "성과 저하 광고"
    if (key === "syncError") return "승인 실패"
    if (key === "ending") return "종료 임박"
    if (key === "pending") return "승인 대기"
  }
  return ""
}

const issues = [
  {
    key: "warning" as const,
    labelKey: "warning",
    countKey: "warning" as const,
    filter: "warning" as CampaignStatus,
    desc: "즉시 확인 필요",
    className:
      "border-orange-200 bg-orange-50 hover:border-orange-300 hover:bg-orange-100",
    activeClassName: "ring-2 ring-orange-400 border-orange-300 shadow-sm",
    textClass: "text-orange-800",
  },
  {
    key: "syncError" as const,
    labelKey: "syncError",
    countKey: "syncError" as const,
    filter: "syncError" as const,
    desc: "광고 송출 영향 가능",
    className:
      "border-red-200 bg-red-50 hover:border-red-300 hover:bg-red-100",
    activeClassName: "ring-2 ring-red-400 border-red-300 shadow-sm",
    textClass: "text-red-800",
  },
  {
    key: "ending" as const,
    labelKey: "ending",
    countKey: "ending" as const,
    filter: "ending" as CampaignStatus,
    desc: "오늘 처리 1건 포함",
    className:
      "border-amber-200 bg-amber-50 hover:border-amber-300 hover:bg-amber-100",
    activeClassName: "ring-2 ring-amber-400 border-amber-300 shadow-sm",
    textClass: "text-amber-800",
  },
  {
    key: "pending" as const,
    labelKey: "pending",
    countKey: "pending" as const,
    filter: "pending" as CampaignStatus,
    desc: "평균 대기 2시간",
    className:
      "border-blue-200 bg-blue-50 hover:border-blue-300 hover:bg-blue-100",
    activeClassName: "ring-2 ring-blue-400 border-blue-300 shadow-sm",
    textClass: "text-blue-800",
  },
]

export function IssueCards({
  counts,
  issueFilter,
  onIssueClick,
  level = "campaign",
}: IssueCardsProps) {
  return (
    <div className="flex flex-wrap gap-3 px-6 pb-3">
      {issues.map((issue) => {
        const count = counts[issue.countKey]
        const label = getIssueLabel(issue.labelKey, level)
        const isActive = issueFilter === issue.filter
        return (
          <button
            key={issue.key}
            onClick={() => onIssueClick(isActive ? null : issue.filter)}
            className={cn(
              "rounded-lg border px-4 py-2.5 text-left transition-all duration-150",
              issue.className,
              isActive && issue.activeClassName
            )}
          >
            <div className={cn("font-medium", issue.textClass)}>
              {label} {count}건
            </div>
            <div className="mt-0.5 text-[11px] text-slate-500">
              {issue.desc}
            </div>
          </button>
        )
      })}
    </div>
  )
}
