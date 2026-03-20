"use client"

import { BarChart3, ChevronDown, ChevronRight, Columns3, GitCompare, History, Zap } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import { Switch } from "@/components/ui/switch"
import type { Campaign, CampaignStatus } from "@/lib/ad-management-data"
import type { SortKey, TabType } from "./App"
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
    issueType === "수익률 저하"
      ? "bg-orange-100 text-orange-800 border-orange-200"
      : issueType === "DB 0" ||
          issueType === "지출만 발생" ||
          issueType === "연동 오류"
        ? "bg-red-100 text-red-800 border-red-200"
        : issueType === "종료 임박"
          ? "bg-amber-100 text-amber-800 border-amber-200"
          : issueType === "승인 대기"
            ? "bg-blue-100 text-blue-800 border-blue-200"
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

function getPrimaryActionLabel(c: Campaign): string {
  if (c.status === "error") return "즉시 확인"
  if (c.status === "warning") return "원인 보기"
  if (c.status === "ending") return "연장 검토"
  if (c.status === "pending") return "승인 확인"
  return "상세"
}

interface CampaignTableProps {
  campaigns: Campaign[]
  activeTab: TabType
  onTabChange: (v: TabType) => void
  problemOnly: boolean
  onProblemOnlyChange: (v: boolean) => void
  sortBy: SortKey
  sortOrder: "asc" | "desc"
  onSortChange: (by: SortKey, order: "asc" | "desc") => void
  onRowClick: (c: Campaign) => void
  onDrillToAdSets?: (c: Campaign) => void
  selectedCampaign: Campaign | null
}

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: "spend", label: "지출액순" },
  { key: "roi", label: "수익률순" },
  { key: "dbCount", label: "DB수순" },
  { key: "changeRate", label: "최근 변동순" },
  { key: "revenue", label: "매출순" },
  { key: "costPerDb", label: "DB당 단가순" },
]

export function CampaignTable({
  campaigns,
  activeTab,
  onTabChange,
  problemOnly,
  onProblemOnlyChange,
  sortBy,
  sortOrder,
  onSortChange,
  onRowClick,
  onDrillToAdSets,
  selectedCampaign,
}: CampaignTableProps) {
  const isProblem = (c: Campaign) =>
    c.status === "warning" ||
    c.status === "error" ||
    c.issueType !== null ||
    c.hasSyncError ||
    c.hasZeroDb

  const getRowBorderClass = (c: Campaign) => {
    if (c.status === "error") return "border-l-4 border-l-red-500"
    if (c.status === "warning") return "border-l-4 border-l-orange-500"
    if (c.status === "ending") return "border-l-4 border-l-amber-400"
    if (c.status === "pending") return "border-l-4 border-l-blue-400"
    return ""
  }

  const getRowBg = (c: Campaign) => {
    if (selectedCampaign?.id === c.id) return "blue"
    if (isProblem(c)) return "orange"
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
                    SORT_OPTIONS.find((o) => o.key === sortBy)?.label ??
                    "지출액순"
                  }{" "}
                  <ChevronDown className="size-4" />
                </Button>
              }
            >
              {SORT_OPTIONS.map((opt) => (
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
              <BarChart3 className="size-4" />
              계정별 통계
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="gap-1 transition-colors"
            >
              <History className="size-4" />
              변경 내역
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
                캠페인명
              </th>
              <th className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2.5 text-left text-xs font-semibold text-slate-600">
                광고주
              </th>
              <th className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2.5 text-left text-xs font-semibold text-slate-600">
                매체
              </th>
              <th className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2.5 text-left text-xs font-semibold text-slate-600">
                상태
              </th>
              <th className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2.5 text-right text-xs font-semibold text-slate-600">
                지출액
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
                매출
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
            {campaigns.map((row) => {
              const problem = isProblem(row)
              const selected = selectedCampaign?.id === row.id
              const borderClass = getRowBorderClass(row)
              const actionLabel = getPrimaryActionLabel(row)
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
                      {row.campaignName}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-600">
                    {row.advertiserName}
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-700">
                    {row.media}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={row.status} />
                  </td>
                  <td className="px-4 py-3 text-right text-sm tabular-nums text-slate-800">
                    {formatCurrency(row.spend)}원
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
                  <td className="px-4 py-3 text-right text-sm tabular-nums text-slate-800">
                    {formatCurrency(row.revenue)}원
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
                      {onDrillToAdSets && (
                        <Button
                          variant="outline"
                          size="xs"
                          className="gap-1 transition-colors hover:bg-blue-50 hover:border-blue-200"
                          onClick={(e) => {
                            e.stopPropagation()
                            onDrillToAdSets(row)
                          }}
                        >
                          광고세트 보기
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
