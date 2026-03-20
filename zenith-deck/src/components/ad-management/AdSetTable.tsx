"use client"

import { ChevronDown, ChevronRight, Columns3, GitCompare, Target, Zap } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import { Switch } from "@/components/ui/switch"
import type { AdSet, CampaignStatus } from "@/lib/ad-management-data"
import type { TabType } from "./App"
import { TableContainer, getStickyFirstColClass } from "./TableContainer"
import { cn } from "@/lib/utils"

function formatCurrency(n: number) {
  if (n === 0) return "—"
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  return n.toLocaleString()
}

function StatusBadge({ status }: { status: CampaignStatus }) {
  const config: Record<
    CampaignStatus,
    { label: string; className: string }
  > = {
    active: {
      label: "활성",
      className: "bg-green-100 text-green-800 border-green-200",
    },
    warning: {
      label: "주의",
      className: "bg-orange-100 text-orange-800 border-orange-200",
    },
    error: {
      label: "오류",
      className: "bg-red-100 text-red-800 border-red-200",
    },
    ending: {
      label: "종료 예정",
      className: "bg-amber-100 text-amber-800 border-amber-200",
    },
    pending: {
      label: "승인 대기",
      className: "bg-blue-100 text-blue-800 border-blue-200",
    },
  }
  const { label, className } = config[status] ?? config.active
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium",
        className
      )}
    >
      {label}
    </span>
  )
}

function IssueBadge({ issueType }: { issueType: string }) {
  const style =
    issueType === "입찰 과다"
      ? "bg-red-100 text-red-800 border-red-200"
      : issueType === "타겟 과소" || issueType === "타겟 과다"
        ? "bg-orange-100 text-orange-800 border-orange-200"
        : issueType === "전환 저하" || issueType === "학습 부족"
          ? "bg-amber-100 text-amber-800 border-amber-200"
          : issueType === "예산 소진 빠름"
            ? "bg-amber-100 text-amber-800 border-amber-200"
            : "bg-slate-100 text-slate-700 border-slate-200"
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium",
        style
      )}
    >
      {issueType}
    </span>
  )
}

function getActionLabel(a: AdSet): string {
  if (a.issueType === "입찰 과다") return "입찰 점검"
  if (a.issueType === "타겟 과소" || a.issueType === "타겟 과다")
    return "타겟 수정 검토"
  if (a.issueType === "예산 소진 빠름") return "예산 조정"
  if (a.status === "error") return "즉시 확인"
  if (a.status === "warning") return "원인 보기"
  return "상세"
}

export type AdSetSortKey =
  | "budget"
  | "bid"
  | "dbCount"
  | "costPerDb"
  | "roi"
  | "changeRate"

const ADSET_SORT_OPTIONS: { key: AdSetSortKey; label: string }[] = [
  { key: "budget", label: "예산순" },
  { key: "bid", label: "입찰가순" },
  { key: "dbCount", label: "DB수순" },
  { key: "roi", label: "수익률순" },
  { key: "changeRate", label: "최근 변동순" },
  { key: "costPerDb", label: "DB당 단가순" },
]

interface AdSetTableProps {
  adSets: AdSet[]
  campaignNameMap: Record<string, string>
  activeTab: TabType
  onTabChange: (v: TabType) => void
  problemOnly: boolean
  onProblemOnlyChange: (v: boolean) => void
  sortBy: AdSetSortKey
  sortOrder: "asc" | "desc"
  onSortChange: (by: AdSetSortKey, order: "asc" | "desc") => void
  onRowClick: (a: AdSet) => void
  onDrillToAds?: (a: AdSet) => void
  selectedAdSet: AdSet | null
}

export function AdSetTable({
  adSets,
  campaignNameMap,
  activeTab,
  onTabChange,
  problemOnly,
  onProblemOnlyChange,
  sortBy,
  sortOrder,
  onSortChange,
  onRowClick,
  onDrillToAds,
  selectedAdSet,
}: AdSetTableProps) {
  const isProblem = (a: AdSet) =>
    a.status === "warning" ||
    a.status === "error" ||
    a.issueType !== null

  const getRowBorderClass = (a: AdSet) => {
    if (a.status === "error") return "border-l-4 border-l-red-500"
    if (a.status === "warning") return "border-l-4 border-l-orange-500"
    if (a.status === "ending") return "border-l-4 border-l-amber-400"
    return ""
  }

  const getRowBg = (a: AdSet) => {
    if (selectedAdSet?.id === a.id) return "blue"
    if (isProblem(a)) return "orange"
    return "white"
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden px-6 min-h-0">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 py-3 shrink-0">
        <div className="flex items-center gap-1">
          {(["all", "mine", "favorites"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              className={cn(
                "rounded-none border-b-2 px-3 py-2 text-sm font-medium transition-colors duration-150",
                activeTab === tab
                  ? "border-blue-600 text-blue-700"
                  : "border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700"
              )}
            >
              {tab === "all" ? "전체" : tab === "mine" ? "내 담당" : "즐겨찾기"}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <DropdownMenu
              trigger={
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1 transition-colors"
                >
                  {
                    ADSET_SORT_OPTIONS.find((o) => o.key === sortBy)?.label ??
                    "예산순"
                  }{" "}
                  <ChevronDown className="size-4" />
                </Button>
              }
            >
              {ADSET_SORT_OPTIONS.map((opt) => (
                <DropdownMenuItem
                  key={opt.key}
                  onClick={() =>
                    onSortChange(
                      opt.key,
                      sortBy === opt.key && sortOrder === "desc" ? "asc" : "desc"
                    )
                  }
                >
                  {opt.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenu>
            <Button
              variant="ghost"
              size="icon-sm"
              title="컬럼 설정"
              className="transition-colors"
            >
              <Columns3 className="size-4" />
            </Button>
          </div>
          <div className="h-5 w-px bg-slate-200" />
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="gap-1 transition-colors"
            >
              <Target className="size-4" />
              입찰 비교
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="gap-1 transition-colors"
            >
              <GitCompare className="size-4" />
              비교 보기
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="gap-1 transition-colors"
            >
              <Zap className="size-4" />
              자동화 등록
            </Button>
          </div>
          <div className="h-5 w-px bg-slate-200" />
          <div className="flex items-center gap-2">
            <Switch
              checked={problemOnly}
              onCheckedChange={onProblemOnlyChange}
            />
            <span className="text-sm text-slate-500">문제 항목만</span>
          </div>
        </div>
      </div>
      <TableContainer minWidth={1200}>
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-100/95 backdrop-blur-sm shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
              <th className="sticky top-0 left-0 z-20 bg-slate-100/95 backdrop-blur-sm border-b border-r border-slate-200 px-4 py-2.5 text-left text-xs font-semibold text-slate-600 min-w-[180px]">
                광고세트명
              </th>
              <th className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2.5 text-left text-xs font-semibold text-slate-600">
                상위 캠페인명
              </th>
              <th className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2.5 text-left text-xs font-semibold text-slate-600">
                타겟/세그먼트 요약
              </th>
              <th className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2.5 text-left text-xs font-semibold text-slate-600">
                상태
              </th>
              <th className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2.5 text-right text-xs font-semibold text-slate-600">
                예산
              </th>
              <th className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2.5 text-right text-xs font-semibold text-slate-600">
                입찰가
              </th>
              <th className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2.5 text-right text-xs font-semibold text-slate-600">
                DB수
              </th>
              <th className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2.5 text-right text-xs font-semibold text-slate-600">
                DB당 단가
              </th>
              <th className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2.5 text-right text-xs font-semibold text-slate-600">
                수익률
              </th>
              <th className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2.5 text-right text-xs font-semibold text-slate-600">
                최근 변동
              </th>
              <th className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2.5 text-left text-xs font-semibold text-slate-600">
                이슈
              </th>
              <th className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2.5 text-left text-xs font-semibold text-slate-600">
                액션
              </th>
            </tr>
          </thead>
          <tbody>
            {adSets.map((row) => {
              const problem = isProblem(row)
              const selected = selectedAdSet?.id === row.id
              const borderClass = getRowBorderClass(row)
              const actionLabel = getActionLabel(row)
              const campaignName =
                campaignNameMap[row.campaignId] ?? row.campaignId
              const rowBg = getRowBg(row)
              const stickyClass = getStickyFirstColClass(rowBg)
              return (
                <tr
                  key={row.id}
                  onClick={() => onRowClick(row)}
                  className={cn(
                    "cursor-pointer border-b border-slate-100 transition-all duration-150",
                    "hover:bg-slate-50",
                    problem && "bg-orange-50/60 hover:bg-orange-50/80",
                    selected && "bg-blue-50 ring-1 ring-inset ring-blue-200",
                    borderClass
                  )}
                >
                  <td className={cn("px-4 py-3", stickyClass)}>
                    <div className="font-medium text-slate-800">
                      {row.adSetName}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-600">
                    {campaignName}
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-600 max-w-[140px] truncate">
                    {row.targetSummary}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={row.status} />
                  </td>
                  <td className="px-4 py-3 text-right text-sm tabular-nums text-slate-800">
                    {formatCurrency(row.budget)}원
                  </td>
                  <td className="px-4 py-3 text-right text-sm tabular-nums text-slate-800">
                    {row.bid > 0 ? formatCurrency(row.bid) : "—"}
                  </td>
                  <td className="px-4 py-3 text-right text-sm tabular-nums text-slate-800">
                    {row.dbCount > 0 ? row.dbCount : "—"}
                  </td>
                  <td className="px-4 py-3 text-right text-sm tabular-nums text-slate-800">
                    {row.costPerDb > 0
                      ? `${formatCurrency(row.costPerDb)}원`
                      : "—"}
                  </td>
                  <td className="px-4 py-3 text-right text-sm tabular-nums text-slate-800">
                    {row.roi > 0 ? `${row.roi}%` : "—"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span
                      className={cn(
                        "text-sm font-medium tabular-nums",
                        row.changeRate !== null
                          ? row.changeRate >= 0
                            ? "text-green-600"
                            : "text-red-600"
                          : "text-slate-400"
                      )}
                    >
                      {row.changeRate !== null
                        ? `${row.changeRate >= 0 ? "+" : ""}${row.changeRate}%`
                        : "—"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {row.issueType && (
                      <IssueBadge issueType={row.issueType} />
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      {onDrillToAds && (
                        <Button
                          variant="outline"
                          size="xs"
                          className="gap-1 transition-colors hover:bg-blue-50 hover:border-blue-200"
                          onClick={(e) => {
                            e.stopPropagation()
                            onDrillToAds(row)
                          }}
                        >
                          광고 보기
                          <ChevronRight className="size-3" />
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="xs"
                        className="transition-colors hover:bg-slate-200"
                        onClick={(e) => {
                          e.stopPropagation()
                          onRowClick(row)
                        }}
                      >
                        {actionLabel}
                      </Button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </TableContainer>
    </div>
  )
}
