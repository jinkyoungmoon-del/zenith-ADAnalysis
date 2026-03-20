"use client"

import { ChevronDown, Columns3, GitCompare, Image, ShieldCheck, Zap } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import { Switch } from "@/components/ui/switch"
import type { Ad, CampaignStatus } from "@/lib/ad-management-data"
import type { TabType } from "./App"
import { TableContainer, getStickyFirstColClass } from "./TableContainer"
import { cn } from "@/lib/utils"

function formatNumber(n: number) {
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
    issueType === "클릭률 저조" || issueType === "성과 저하"
      ? "bg-orange-100 text-orange-800 border-orange-200"
      : issueType === "소재 승인 실패"
        ? "bg-red-100 text-red-800 border-red-200"
        : issueType === "노출 저조" || issueType === "랜딩 이탈 높음"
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

function getActionLabel(a: Ad): string {
  if (a.issueType === "소재 승인 실패") return "소재 보기"
  if (a.status === "error") return "즉시 확인"
  if (a.status === "warning" || a.issueType) return "수정 검토"
  return "상세"
}

export type AdSortKey =
  | "impressions"
  | "clicks"
  | "ctr"
  | "cpc"
  | "conversions"
  | "conversionRate"
  | "changeRate"

const AD_SORT_OPTIONS: { key: AdSortKey; label: string }[] = [
  { key: "impressions", label: "노출수순" },
  { key: "clicks", label: "클릭수순" },
  { key: "ctr", label: "CTR순" },
  { key: "cpc", label: "CPC순" },
  { key: "conversions", label: "전환수순" },
  { key: "conversionRate", label: "전환율순" },
  { key: "changeRate", label: "최근 변동순" },
]

interface AdTableProps {
  ads: Ad[]
  adSetNameMap: Record<string, string>
  activeTab: TabType
  onTabChange: (v: TabType) => void
  problemOnly: boolean
  onProblemOnlyChange: (v: boolean) => void
  sortBy: AdSortKey
  sortOrder: "asc" | "desc"
  onSortChange: (by: AdSortKey, order: "asc" | "desc") => void
  onRowClick: (a: Ad) => void
  selectedAd: Ad | null
}

export function AdTable({
  ads,
  adSetNameMap,
  activeTab,
  onTabChange,
  problemOnly,
  onProblemOnlyChange,
  sortBy,
  sortOrder,
  onSortChange,
  onRowClick,
  selectedAd,
}: AdTableProps) {
  const isProblem = (a: Ad) =>
    a.status === "warning" ||
    a.status === "error" ||
    a.issueType !== null

  const getRowBorderClass = (a: Ad) => {
    if (a.status === "error") return "border-l-4 border-l-red-500"
    if (a.status === "warning") return "border-l-4 border-l-orange-500"
    if (a.status === "ending") return "border-l-4 border-l-amber-400"
    if (a.status === "pending") return "border-l-4 border-l-blue-400"
    return ""
  }

  const getRowBg = (a: Ad) => {
    if (selectedAd?.id === a.id) return "blue"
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
                    AD_SORT_OPTIONS.find((o) => o.key === sortBy)?.label ??
                    "노출수순"
                  }{" "}
                  <ChevronDown className="size-4" />
                </Button>
              }
            >
              {AD_SORT_OPTIONS.map((opt) => (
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
              <Image className="size-4" />
              소재 비교
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="gap-1 transition-colors"
            >
              <ShieldCheck className="size-4" />
              승인 상태 확인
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
      <TableContainer minWidth={1300}>
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-100/95 backdrop-blur-sm shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
              <th className="sticky top-0 left-0 z-20 bg-slate-100/95 backdrop-blur-sm border-b border-r border-slate-200 px-4 py-2.5 text-left text-xs font-semibold text-slate-600 min-w-[180px]">
                광고명
              </th>
              <th className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2.5 text-left text-xs font-semibold text-slate-600">
                상위 광고세트명
              </th>
              <th className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2.5 text-left text-xs font-semibold text-slate-600">
                소재 유형
              </th>
              <th className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2.5 text-left text-xs font-semibold text-slate-600">
                상태
              </th>
              <th className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2.5 text-right text-xs font-semibold text-slate-600">
                노출수
              </th>
              <th className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2.5 text-right text-xs font-semibold text-slate-600">
                클릭수
              </th>
              <th className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2.5 text-right text-xs font-semibold text-slate-600">
                CTR
              </th>
              <th className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2.5 text-right text-xs font-semibold text-slate-600">
                CPC
              </th>
              <th className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2.5 text-right text-xs font-semibold text-slate-600">
                전환수
              </th>
              <th className="sticky top-0 z-10 bg-slate-100/95 backdrop-blur-sm border-b border-slate-200 px-4 py-2.5 text-right text-xs font-semibold text-slate-600">
                전환율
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
            {ads.map((row) => {
              const problem = isProblem(row)
              const selected = selectedAd?.id === row.id
              const borderClass = getRowBorderClass(row)
              const actionLabel = getActionLabel(row)
              const adSetName = adSetNameMap[row.adSetId] ?? row.adSetId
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
                      {row.adName}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-600 max-w-[140px] truncate">
                    {adSetName}
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-700">
                    {row.creativeType}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={row.status} />
                  </td>
                  <td className="px-4 py-3 text-right text-sm tabular-nums text-slate-800">
                    {formatNumber(row.impressions)}
                  </td>
                  <td className="px-4 py-3 text-right text-sm tabular-nums text-slate-800">
                    {formatNumber(row.clicks)}
                  </td>
                  <td className="px-4 py-3 text-right text-sm tabular-nums text-slate-800">
                    {row.ctr > 0 ? `${row.ctr}%` : "—"}
                  </td>
                  <td className="px-4 py-3 text-right text-sm tabular-nums text-slate-800">
                    {row.cpc > 0 ? `${row.cpc}원` : "—"}
                  </td>
                  <td className="px-4 py-3 text-right text-sm tabular-nums text-slate-800">
                    {row.conversions > 0 ? row.conversions : "—"}
                  </td>
                  <td className="px-4 py-3 text-right text-sm tabular-nums text-slate-800">
                    {row.conversionRate > 0
                      ? `${row.conversionRate}%`
                      : "—"}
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
