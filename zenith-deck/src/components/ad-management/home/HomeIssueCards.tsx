"use client"

import {
  AlertTriangle,
  Calendar,
  CheckCircle,
  Link2,
} from "lucide-react"

import type { CampaignStatus } from "@/lib/ad-management-data"
import { cn } from "@/lib/utils"

interface HomeIssueCardsProps {
  counts: {
    warning: number
    syncError: number
    ending: number
    pending: number
  }
  problemCount: number
  onIssueClick: (
    filter: CampaignStatus | "syncError" | "zeroDb" | "pending" | null
  ) => void
  onProblemOnlyClick: () => void
}

const issues = [
  {
    key: "warning" as const,
    label: "주의 캠페인",
    countKey: "warning" as const,
    filter: "warning" as CampaignStatus,
    desc: "즉시 확인 필요",
    icon: AlertTriangle,
    className:
      "border-orange-200 bg-orange-50 hover:border-orange-400 hover:bg-orange-100 hover:shadow-sm active:ring-2 active:ring-orange-300",
    textClass: "text-orange-800",
    priority: false,
  },
  {
    key: "syncError" as const,
    label: "연동 실패",
    countKey: "syncError" as const,
    filter: "syncError" as const,
    desc: "광고 송출 영향 가능",
    icon: Link2,
    className:
      "border-red-200 bg-red-50 hover:border-red-400 hover:bg-red-100 hover:shadow-sm active:ring-2 active:ring-red-300",
    textClass: "text-red-800",
    priority: true,
  },
  {
    key: "ending" as const,
    label: "종료 임박",
    countKey: "ending" as const,
    filter: "ending" as CampaignStatus,
    desc: "오늘 처리 1건 포함",
    icon: Calendar,
    className:
      "border-amber-200 bg-amber-50 hover:border-amber-400 hover:bg-amber-100 hover:shadow-sm active:ring-2 active:ring-amber-300",
    textClass: "text-amber-800",
    priority: false,
  },
  {
    key: "pending" as const,
    label: "승인 대기",
    countKey: "pending" as const,
    filter: "pending" as CampaignStatus,
    desc: "현재 대기 없음",
    icon: CheckCircle,
    className:
      "border-blue-200 bg-blue-50 hover:border-blue-400 hover:bg-blue-100 hover:shadow-sm active:ring-2 active:ring-blue-300",
    textClass: "text-blue-800",
    priority: false,
  },
]

export function HomeIssueCards({
  counts,
  problemCount,
  onIssueClick,
  onProblemOnlyClick,
}: HomeIssueCardsProps) {
  const priorityIssues = issues.filter((i) => i.priority && counts[i.countKey] > 0)
  const normalIssues = issues.filter((i) => !i.priority || counts[i.countKey] === 0)
  const showProblemCard = problemCount > 0

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        {showProblemCard && (
          <button
            onClick={onProblemOnlyClick}
            className={cn(
              "relative flex items-start gap-3 rounded-lg border px-4 py-3 text-left transition-all duration-150 cursor-pointer min-w-[140px]",
              "ring-2 ring-offset-1 ring-amber-300/60",
              "border-amber-200 bg-amber-50 hover:border-amber-400 hover:bg-amber-100 hover:shadow-sm active:ring-2 active:ring-amber-300"
            )}
          >
            <AlertTriangle className="mt-0.5 size-4 shrink-0" />
            <div>
              <div className="font-semibold text-amber-900">
                오늘 문제 항목 {problemCount}건
              </div>
              <div className="mt-0.5 text-[11px] text-slate-600">
                즉시 확인 필요
              </div>
            </div>
          </button>
        )}
        {priorityIssues.map((issue) => {
          const count = counts[issue.countKey]
          const Icon = issue.icon
          return (
            <button
              key={issue.key}
              onClick={() => onIssueClick(issue.filter)}
              className={cn(
                "relative flex items-start gap-3 rounded-lg border px-4 py-3 text-left transition-all duration-150 cursor-pointer min-w-[140px]",
                "ring-2 ring-offset-1 ring-red-300/60",
                issue.className
              )}
            >
              <Icon className="mt-0.5 size-4 shrink-0" />
              <div>
                <div className={cn("font-semibold", issue.textClass)}>
                  {issue.label} {count}건
                </div>
                <div className="mt-0.5 text-[11px] text-slate-600">
                  {issue.desc}
                </div>
              </div>
            </button>
          )
        })}
        {normalIssues.map((issue) => {
          const count = counts[issue.countKey]
          const Icon = issue.icon
          const desc =
            issue.key === "pending" && count === 0
              ? "현재 대기 없음"
              : issue.key === "ending"
                ? count > 0
                  ? "오늘 처리 1건 포함"
                  : "오늘 처리 없음"
                : issue.desc
          return (
            <button
              key={issue.key}
              onClick={() => onIssueClick(issue.filter)}
              className={cn(
                "flex items-start gap-3 rounded-lg border px-4 py-2.5 text-left transition-all duration-150 cursor-pointer",
                issue.className
              )}
            >
              <Icon className="mt-0.5 size-4 shrink-0 opacity-80" />
              <div>
                <div className={cn("font-medium", issue.textClass)}>
                  {issue.label} {count}건
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500">{desc}</div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
