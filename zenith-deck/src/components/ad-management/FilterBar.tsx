"use client"

import { Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import type {
  CampaignStatus,
  MediaType,
  PeriodType,
} from "@/lib/ad-management-data"
import { FavoriteTags } from "./FavoriteTags"
import { cn } from "@/lib/utils"

const mediaOptions: (MediaType | "전체")[] = ["전체", "메타", "구글", "카카오", "틱톡"]
const statusOptions: { label: string; value: CampaignStatus | "전체" }[] = [
  { label: "전체", value: "전체" },
  { label: "활성", value: "active" },
  { label: "주의", value: "warning" },
  { label: "오류", value: "error" },
  { label: "종료 예정", value: "ending" },
  { label: "승인 대기", value: "pending" },
]
const periodOptions: { label: string; value: PeriodType | "전체" }[] = [
  { label: "전체", value: "전체" },
  { label: "오늘", value: "오늘" },
  { label: "최근 7일", value: "최근7일" },
  { label: "최근 30일", value: "최근30일" },
]

interface FilterBarProps {
  searchQuery: string
  onSearchChange: (v: string) => void
  selectedAdvertiser: string | null
  onAdvertiserSelect: (v: string) => void
  mediaFilter: MediaType | "전체"
  onMediaFilterChange: (v: MediaType | "전체") => void
  statusFilter: CampaignStatus | "전체"
  onStatusFilterChange: (v: CampaignStatus | "전체") => void
  periodFilter: PeriodType | "전체"
  onPeriodFilterChange: (v: PeriodType | "전체") => void
  favoriteAdvertisers: string[]
}

function FilterGroup({
  label,
  children,
  className,
}: {
  label: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-md bg-slate-50/80 px-3 py-2",
        className
      )}
    >
      <span className="shrink-0 text-[11px] font-medium uppercase tracking-wide text-slate-400">
        {label}
      </span>
      <div className="flex flex-wrap items-center gap-1.5">{children}</div>
    </div>
  )
}

export function FilterBar({
  searchQuery,
  onSearchChange,
  selectedAdvertiser,
  onAdvertiserSelect,
  mediaFilter,
  onMediaFilterChange,
  statusFilter,
  onStatusFilterChange,
  periodFilter,
  onPeriodFilterChange,
  favoriteAdvertisers,
}: FilterBarProps) {
  return (
    <div className="space-y-3 border-b border-slate-200 bg-white px-6 py-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <Input
            placeholder="광고주·캠페인 검색"
            className="pl-9 transition-colors"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        <DropdownMenu
          trigger={
            <Button variant="outline" size="sm" className="transition-colors">
              저장된 필터 ▾
            </Button>
          }
        >
          <DropdownMenuItem>최근 7일 주의 캠페인</DropdownMenuItem>
          <DropdownMenuItem>내 담당 활성</DropdownMenuItem>
          <DropdownMenuItem>오류 항목만</DropdownMenuItem>
        </DropdownMenu>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <FilterGroup label="즐겨찾기 광고주">
          <FavoriteTags
            advertisers={favoriteAdvertisers}
            selectedAdvertiser={selectedAdvertiser}
            onSelect={onAdvertiserSelect}
          />
        </FilterGroup>
        <FilterGroup label="매체">
          {mediaOptions.map((m) => (
            <button
              key={m}
              onClick={() => onMediaFilterChange(m)}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-medium transition-all duration-150",
                mediaFilter === m
                  ? "bg-blue-100 text-blue-800 ring-1 ring-blue-200"
                  : "text-slate-600 hover:bg-slate-200/80 hover:text-slate-800"
              )}
            >
              {m}
            </button>
          ))}
        </FilterGroup>
        <FilterGroup label="상태">
          {statusOptions.map((s) => (
            <button
              key={s.value}
              onClick={() => onStatusFilterChange(s.value)}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-medium transition-all duration-150",
                statusFilter === s.value
                  ? "bg-slate-200 text-slate-800 ring-1 ring-slate-300"
                  : "text-slate-600 hover:bg-slate-200/80 hover:text-slate-800"
              )}
            >
              {s.label}
            </button>
          ))}
        </FilterGroup>
        <FilterGroup label="기간">
          {periodOptions.map((p) => (
            <button
              key={p.value}
              onClick={() => onPeriodFilterChange(p.value)}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-medium transition-all duration-150",
                periodFilter === p.value
                  ? "bg-slate-200 text-slate-800 ring-1 ring-slate-300"
                  : "text-slate-600 hover:bg-slate-200/80 hover:text-slate-800"
              )}
            >
              {p.label}
            </button>
          ))}
        </FilterGroup>
      </div>
    </div>
  )
}
