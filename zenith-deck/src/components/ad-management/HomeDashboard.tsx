"use client"

import { useMemo } from "react"
import {
  getChartData,
  getHomeIssueCounts,
  getHomeKpi,
  getMediaSummary,
  getQuickLinkMetrics,
} from "@/lib/ad-management-data"
import type { NavigationState } from "./RootApp"
import { ChartSection } from "./home/ChartSection"
import { HomeIssueCards } from "./home/HomeIssueCards"
import { HomeKpiSection } from "./home/HomeKpiSection"
import { MediaSummarySection } from "./home/MediaSummarySection"
import { QuickLinksSection } from "./home/QuickLinksSection"

import type { ViewType } from "./RootApp"

interface HomeDashboardProps {
  onNavigateToAdAnalysis: (state: NavigationState) => void
  onNavigateToView: (view: ViewType) => void
}

export function HomeDashboard({
  onNavigateToAdAnalysis,
  onNavigateToView,
}: HomeDashboardProps) {
  const kpi = useMemo(() => getHomeKpi(), [])
  const issueCounts = useMemo(() => getHomeIssueCounts(), [])
  const mediaSummary = useMemo(() => getMediaSummary(), [])
  const chartData = useMemo(() => getChartData(), [])
  const quickLinkMetrics = useMemo(() => getQuickLinkMetrics(), [])

  const todayPriorityText = useMemo(() => {
    const parts: string[] = []
    if (issueCounts.syncError > 0)
      parts.push(`연동 실패 ${issueCounts.syncError}건`)
    if (issueCounts.ending > 0)
      parts.push(`종료 임박 ${issueCounts.ending}건`)
    if (issueCounts.warning > 0)
      parts.push(`주의 캠페인 ${issueCounts.warning}건`)
    if (kpi.problemCount > 0 && !parts.length)
      parts.push(`문제 항목 ${kpi.problemCount}건`)
    return parts.length ? parts.join(", ") : null
  }, [issueCounts, kpi.problemCount])

  return (
    <div className="flex flex-1 flex-col overflow-auto px-6 py-4">
      <div className="space-y-6">
        <HomeKpiSection kpi={kpi} />
        {todayPriorityText && (
          <div className="rounded-lg border border-amber-200 bg-amber-50/80 px-4 py-2">
            <span className="text-xs font-medium text-amber-800">
              오늘 우선 확인:{" "}
            </span>
            <span className="text-xs text-amber-900">{todayPriorityText}</span>
          </div>
        )}
        <HomeIssueCards
          counts={issueCounts}
          problemCount={kpi.problemCount}
          onIssueClick={(filter) =>
            onNavigateToAdAnalysis({
              ...(filter != null ? { issueFilter: filter } : {}),
              problemOnly: filter ? true : undefined,
            })
          }
          onProblemOnlyClick={() =>
            onNavigateToAdAnalysis({ problemOnly: true })
          }
        />
        <ChartSection data={chartData} />
        <QuickLinksSection
            metrics={quickLinkMetrics}
            onNavigateToAdAnalysis={onNavigateToAdAnalysis}
            onNavigateToView={onNavigateToView}
          />
        <MediaSummarySection
          items={mediaSummary}
          onMediaClick={(media) =>
            onNavigateToAdAnalysis({ mediaFilter: media })
          }
        />
      </div>
    </div>
  )
}
