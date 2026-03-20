"use client"

import { ChevronRight } from "lucide-react"

import type { HierarchyLevel } from "./HierarchyTabs"
import { cn } from "@/lib/utils"

export interface BreadcrumbStep {
  type: "root" | "level" | "item"
  label: string
  onClick?: () => void
}

interface ContextBreadcrumbProps {
  level: HierarchyLevel
  selectedCampaign?: { id: string; campaignName: string } | null
  selectedAdSet?: { id: string; adSetName: string } | null
  onNavigateToCampaigns?: () => void
  onNavigateToAdSets?: (campaignId?: string) => void
  onNavigateToAds?: (adSetId?: string) => void
}

/**
 * Full drill-down path breadcrumb.
 * 예: 통합 광고관리 > 캠페인 > 강남퍼펙트치과_메타_리드 > 광고세트 > 리드확장세트_A > 광고
 * Each step is clickable for navigation.
 */
export function ContextBreadcrumb({
  level,
  selectedCampaign,
  selectedAdSet,
  onNavigateToCampaigns,
  onNavigateToAdSets,
  onNavigateToAds,
}: ContextBreadcrumbProps) {
  const steps: BreadcrumbStep[] = [
    { type: "root", label: "통합 광고관리" },
    {
      type: "level",
      label: "캠페인",
      onClick: onNavigateToCampaigns,
    },
  ]

  if (level === "adSet" || level === "ad") {
    if (selectedCampaign) {
      steps.push({
        type: "item",
        label: selectedCampaign.campaignName,
        onClick: () => onNavigateToAdSets?.(selectedCampaign.id),
      })
    }
    steps.push({
      type: "level",
      label: "광고세트",
      onClick: () => onNavigateToAdSets?.(),
    })
  }

  if (level === "ad") {
    if (selectedAdSet) {
      steps.push({
        type: "item",
        label: selectedAdSet.adSetName,
        onClick: () => onNavigateToAds?.(selectedAdSet.id),
      })
    }
    steps.push({
      type: "level",
      label: "광고",
      onClick: () => onNavigateToAds?.(),
    })
  }

  return (
    <nav
      className="flex items-center gap-1 text-sm text-slate-600 overflow-x-auto"
      aria-label="Breadcrumb"
    >
      {steps.map((step, i) => (
        <span key={i} className="flex items-center gap-1 shrink-0">
          {i > 0 && (
            <ChevronRight className="size-4 shrink-0 text-slate-400" />
          )}
          {step.onClick ? (
            <button
              onClick={step.onClick}
              className={cn(
                "hover:text-blue-600 hover:underline truncate max-w-[200px]",
                step.type === "item" && "font-medium"
              )}
              title={step.label}
            >
              {step.label}
            </button>
          ) : (
            <span
              className={cn(
                "truncate max-w-[200px]",
                step.type === "root" && "font-medium text-slate-800"
              )}
            >
              {step.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  )
}
