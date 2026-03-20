"use client"

import {
  AlertCircle,
  BarChart3,
  Database,
  ExternalLink,
  Star,
  Users,
} from "lucide-react"

import type { ViewType } from "../RootApp"
import type { NavigationState } from "../RootApp"

interface QuickLinkMetrics {
  problemCount: number
  newDbToday: number
  landingReview: number
  myAdvertisers: number
  syncErrorCount: number
  endingCount: number
}

interface QuickLink {
  id: string
  label: string
  icon: typeof BarChart3
  view: ViewType
  metric?: string
  navState?: NavigationState
}

interface QuickLinksSectionProps {
  metrics: QuickLinkMetrics
  onNavigateToAdAnalysis: (state: NavigationState) => void
  onNavigateToView: (view: ViewType) => void
}

export function QuickLinksSection({
  metrics,
  onNavigateToAdAnalysis,
  onNavigateToView,
}: QuickLinksSectionProps) {
  const mainLinks: QuickLink[] = [
    {
      id: "adAnalysis",
      label: "광고분석관리",
      icon: BarChart3,
      view: "adAnalysis",
      metric: `문제 항목 ${metrics.problemCount}건`,
    },
    {
      id: "customerDb",
      label: "고객DB관리",
      icon: Database,
      view: "customerDb",
      metric: `오늘 신규 DB ${metrics.newDbToday}건`,
    },
    {
      id: "landing",
      label: "랜딩관리",
      icon: ExternalLink,
      view: "landing",
      metric: `검수 필요 ${metrics.landingReview}건`,
    },
    {
      id: "advertisers",
      label: "광고주관리",
      icon: Users,
      view: "advertisers",
      metric: `내 담당 ${metrics.myAdvertisers}개`,
    },
  ]

  const operationLinks: QuickLink[] = [
    {
      id: "problem",
      label: "문제 항목 보기",
      icon: AlertCircle,
      view: "adAnalysis",
      navState: { problemOnly: true },
      metric: `${metrics.problemCount}건`,
    },
    {
      id: "mine",
      label: "내 담당 광고주",
      icon: Star,
      view: "adAnalysis",
      navState: { activeTab: "mine" },
      metric: `${metrics.myAdvertisers}개`,
    },
    {
      id: "syncError",
      label: "연동 오류 보기",
      icon: AlertCircle,
      view: "adAnalysis",
      navState: { issueFilter: "syncError", problemOnly: true },
      metric: `${metrics.syncErrorCount}건`,
    },
    {
      id: "ending",
      label: "종료 임박 보기",
      icon: AlertCircle,
      view: "adAnalysis",
      navState: { issueFilter: "ending", problemOnly: true },
      metric: `${metrics.endingCount}건`,
    },
  ]

  const handleMainLinkClick = (link: QuickLink) => {
    if (link.view === "adAnalysis") {
      onNavigateToAdAnalysis({})
    } else {
      onNavigateToView(link.view)
    }
  }

  const handleOperationClick = (link: QuickLink) => {
    onNavigateToAdAnalysis(link.navState ?? {})
  }

  const hasPriority =
    metrics.problemCount > 0 ||
    metrics.syncErrorCount > 0 ||
    metrics.endingCount > 0

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold text-slate-800">
          빠른 바로가기
        </div>
        {hasPriority && (
          <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-medium text-amber-800">
            오늘 우선 확인
          </span>
        )}
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {mainLinks.map((link) => {
          const Icon = link.icon
          return (
            <button
              key={link.id}
              onClick={() => handleMainLinkClick(link)}
              className="flex items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 text-left transition-all hover:border-blue-300 hover:bg-blue-50/60 hover:shadow-sm active:border-blue-400 cursor-pointer"
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-slate-100">
                <Icon className="size-4 text-slate-600" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-medium text-slate-800">{link.label}</div>
                <div className="mt-0.5 text-[11px] text-slate-500">
                  {link.metric}
                </div>
              </div>
            </button>
          )
        })}
      </div>
      <div className="mt-4 border-t border-slate-200 pt-4">
        <div className="mb-2 text-xs font-medium text-slate-600">
          운영형 바로가기 · 지금 처리 필요
        </div>
        <div className="flex flex-wrap gap-2">
          {operationLinks.map((link) => {
            const Icon = link.icon
            return (
              <button
                key={link.id}
                onClick={() => handleOperationClick(link)}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm transition-all hover:border-blue-200 hover:bg-blue-50/50 hover:shadow-sm cursor-pointer"
              >
                <Icon className="size-4 text-slate-500" />
                <span className="font-medium text-slate-700">{link.label}</span>
                {link.metric && (
                  <span className="text-[11px] text-slate-500">
                    {link.metric}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
