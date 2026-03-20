"use client"

import { useMemo, useState } from "react"
import {
  campaigns,
  adSets,
  ads,
  favoriteAdvertisers,
  getCampaignById,
  type Campaign,
  type AdSet,
  type Ad,
  type MediaType,
  type CampaignStatus,
  type PeriodType,
} from "@/lib/ad-management-data"
import { AdSetTable, type AdSetSortKey } from "./AdSetTable"
import { AdTable, type AdSortKey } from "./AdTable"
import { CampaignTable } from "./CampaignTable"
import { ContextBreadcrumb } from "./ContextBreadcrumb"
import { DetailPanel, type DetailPanelItem } from "./DetailPanel"
import { FilterBar } from "./FilterBar"
import { HierarchyTabs, type HierarchyLevel } from "./HierarchyTabs"
import { IssueCards } from "./IssueCards"
import { KPISection } from "./KpiSection"

export type TabType = "all" | "mine" | "favorites"
export type SortKey =
  | "spend"
  | "roi"
  | "dbCount"
  | "changeRate"
  | "revenue"
  | "costPerDb"

export interface AppState {
  searchQuery: string
  selectedAdvertiser: string | null
  mediaFilter: MediaType | "전체"
  statusFilter: CampaignStatus | "전체"
  periodFilter: PeriodType | "전체"
  activeTab: TabType
  problemOnly: boolean
  sortBy: SortKey
  sortOrder: "asc" | "desc"
  adSetSortBy: AdSetSortKey
  adSetSortOrder: "asc" | "desc"
  adSortBy: AdSortKey
  adSortOrder: "asc" | "desc"
  rightPanelCollapsed: boolean
  level: HierarchyLevel
  selectedCampaign: Campaign | null
  selectedAdSet: AdSet | null
  selectedAd: Ad | null
  detailPanelOpen: boolean
  issueFilter: CampaignStatus | "syncError" | "zeroDb" | "pending" | null
}

const DEFAULT_STATE: AppState = {
  searchQuery: "",
  selectedAdvertiser: null,
  mediaFilter: "전체",
  statusFilter: "전체",
  periodFilter: "전체",
  activeTab: "all",
  problemOnly: false,
  sortBy: "spend",
  sortOrder: "desc",
  adSetSortBy: "budget",
  adSetSortOrder: "desc",
  adSortBy: "impressions",
  adSortOrder: "desc",
  rightPanelCollapsed: true,
  level: "campaign",
  selectedCampaign: null,
  selectedAdSet: null,
  selectedAd: null,
  detailPanelOpen: false,
  issueFilter: null,
}

const DECLINE_THRESHOLD = -10

export interface AppProps {
  initialNavState?: {
    mediaFilter?: string
    issueFilter?: string
    problemOnly?: boolean
    activeTab?: "all" | "mine" | "favorites"
  }
}

export function App(props: AppProps = {}) {
  const { initialNavState } = props
  const [state, setState] = useState<AppState>(() => {
    const s = { ...DEFAULT_STATE }
    if (initialNavState?.mediaFilter && initialNavState.mediaFilter !== "전체") {
      s.mediaFilter = initialNavState.mediaFilter as AppState["mediaFilter"]
    }
    if (initialNavState?.issueFilter) {
      s.issueFilter = initialNavState.issueFilter as AppState["issueFilter"]
    }
    if (initialNavState?.problemOnly !== undefined) {
      s.problemOnly = initialNavState.problemOnly
    }
    if (initialNavState?.activeTab) {
      s.activeTab = initialNavState.activeTab
    }
    return s
  })

  const updateState = (updates: Partial<AppState>) => {
    setState((prev) => ({ ...prev, ...updates }))
  }

  const campaignNameMap = useMemo(
    () => Object.fromEntries(campaigns.map((c) => [c.id, c.campaignName])),
    []
  )
  const adSetNameMap = useMemo(
    () => Object.fromEntries(adSets.map((a) => [a.id, a.adSetName])),
    []
  )

  const filteredCampaignIds = useMemo(() => {
    let result = [...campaigns]

    if (state.searchQuery.trim()) {
      const q = state.searchQuery.toLowerCase().trim()
      result = result.filter(
        (c) =>
          c.campaignName.toLowerCase().includes(q) ||
          c.advertiserName.toLowerCase().includes(q)
      )
    }

    if (state.selectedAdvertiser) {
      result = result.filter(
        (c) => c.advertiserName === state.selectedAdvertiser
      )
    }

    if (state.mediaFilter !== "전체") {
      result = result.filter((c) => c.media === state.mediaFilter)
    }

    if (state.statusFilter !== "전체") {
      result = result.filter((c) => c.status === state.statusFilter)
    }

    if (state.periodFilter !== "전체") {
      result = result.filter((c) => c.period === state.periodFilter)
    }

    if (state.activeTab === "mine") {
      result = result.filter((c) => c.isMine)
    } else if (state.activeTab === "favorites") {
      result = result.filter((c) => c.isFavorite)
    }

    if (state.problemOnly) {
      result = result.filter(
        (c) =>
          c.status === "warning" ||
          c.status === "error" ||
          c.issueType !== null ||
          c.hasSyncError ||
          c.hasZeroDb
      )
    }

    if (state.issueFilter) {
      if (state.issueFilter === "syncError") {
        result = result.filter((c) => c.hasSyncError)
      } else if (state.issueFilter === "zeroDb") {
        result = result.filter((c) => c.hasZeroDb)
      } else {
        result = result.filter((c) => c.status === state.issueFilter)
      }
    }

    return new Set(result.map((c) => c.id))
  }, [state])

  const isCampaignProblem = (c: Campaign) =>
    c.status === "warning" ||
    c.status === "error" ||
    c.issueType !== null ||
    c.hasSyncError ||
    c.hasZeroDb

  const filteredCampaigns = useMemo(() => {
    const ids = filteredCampaignIds
    let result = campaigns.filter((c) => ids.has(c.id))

    result.sort((a, b) => {
      const aProblem = isCampaignProblem(a) ? 0 : 1
      const bProblem = isCampaignProblem(b) ? 0 : 1
      if (aProblem !== bProblem) return aProblem - bProblem
      let aVal: number | string
      let bVal: number | string
      switch (state.sortBy) {
        case "spend":
          aVal = a.spend
          bVal = b.spend
          break
        case "roi":
          aVal = a.roi
          bVal = b.roi
          break
        case "dbCount":
          aVal = a.dbCount
          bVal = b.dbCount
          break
        case "changeRate":
          aVal = a.changeRate ?? -999
          bVal = b.changeRate ?? -999
          break
        case "revenue":
          aVal = a.revenue
          bVal = b.revenue
          break
        case "costPerDb":
          aVal = a.costPerDb
          bVal = b.costPerDb
          break
        default:
          return 0
      }
      const mult = state.sortOrder === "asc" ? 1 : -1
      if (typeof aVal === "number" && typeof bVal === "number") {
        return mult * (aVal - bVal)
      }
      return mult * String(aVal).localeCompare(String(bVal))
    })

    return result
  }, [filteredCampaignIds, state.sortBy, state.sortOrder])

  const filteredAdSets = useMemo(() => {
    let result = adSets.filter((a) => filteredCampaignIds.has(a.campaignId))

    if (state.selectedCampaign) {
      result = result.filter((a) => a.campaignId === state.selectedCampaign!.id)
    }

    if (state.searchQuery.trim()) {
      const q = state.searchQuery.toLowerCase().trim()
      result = result.filter((a) => {
        const campaign = getCampaignById(a.campaignId)
        return (
          a.adSetName.toLowerCase().includes(q) ||
          (campaign?.campaignName.toLowerCase().includes(q) ?? false) ||
          (campaign?.advertiserName.toLowerCase().includes(q) ?? false)
        )
      })
    }

    if (state.statusFilter !== "전체") {
      result = result.filter((a) => a.status === state.statusFilter)
    }

    if (state.periodFilter !== "전체") {
      result = result.filter((a) => a.period === state.periodFilter)
    }

    if (state.activeTab === "mine") {
      result = result.filter((a) => {
        const c = getCampaignById(a.campaignId)
        return c?.isMine ?? false
      })
    } else if (state.activeTab === "favorites") {
      result = result.filter((a) => {
        const c = getCampaignById(a.campaignId)
        return c?.isFavorite ?? false
      })
    }

    if (state.problemOnly) {
      result = result.filter(
        (a) => a.status === "warning" || a.status === "error" || a.issueType !== null
      )
    }

    const isAdSetProblem = (a: AdSet) =>
      a.status === "warning" || a.status === "error" || a.issueType !== null

    result.sort((a, b) => {
      const aProblem = isAdSetProblem(a) ? 0 : 1
      const bProblem = isAdSetProblem(b) ? 0 : 1
      if (aProblem !== bProblem) return aProblem - bProblem
      let aVal: number | string
      let bVal: number | string
      switch (state.adSetSortBy) {
        case "budget":
          aVal = a.budget
          bVal = b.budget
          break
        case "bid":
          aVal = a.bid
          bVal = b.bid
          break
        case "dbCount":
          aVal = a.dbCount
          bVal = b.dbCount
          break
        case "roi":
          aVal = a.roi
          bVal = b.roi
          break
        case "changeRate":
          aVal = a.changeRate ?? -999
          bVal = b.changeRate ?? -999
          break
        case "costPerDb":
          aVal = a.costPerDb
          bVal = b.costPerDb
          break
        default:
          return 0
      }
      const mult = state.adSetSortOrder === "asc" ? 1 : -1
      return mult * ((aVal as number) - (bVal as number))
    })

    return result
  }, [
    filteredCampaignIds,
    state.selectedCampaign,
    state.searchQuery,
    state.statusFilter,
    state.periodFilter,
    state.activeTab,
    state.problemOnly,
    state.adSetSortBy,
    state.adSetSortOrder,
  ])

  const filteredAds = useMemo(() => {
    let result = ads.filter((a) => filteredCampaignIds.has(a.campaignId))

    if (state.selectedAdSet) {
      result = result.filter((a) => a.adSetId === state.selectedAdSet!.id)
    }

    if (state.searchQuery.trim()) {
      const q = state.searchQuery.toLowerCase().trim()
      result = result.filter((a) => {
        const adSet = adSets.find((s) => s.id === a.adSetId)
        const campaign = adSet ? getCampaignById(adSet.campaignId) : undefined
        return (
          a.adName.toLowerCase().includes(q) ||
          adSet?.adSetName.toLowerCase().includes(q) ||
          campaign?.campaignName.toLowerCase().includes(q) ||
          campaign?.advertiserName.toLowerCase().includes(q)
        )
      })
    }

    if (state.statusFilter !== "전체") {
      result = result.filter((a) => a.status === state.statusFilter)
    }

    if (state.periodFilter !== "전체") {
      result = result.filter((a) => a.period === state.periodFilter)
    }

    if (state.activeTab === "mine") {
      result = result.filter((a) => {
        const c = getCampaignById(a.campaignId)
        return c?.isMine ?? false
      })
    } else if (state.activeTab === "favorites") {
      result = result.filter((a) => {
        const c = getCampaignById(a.campaignId)
        return c?.isFavorite ?? false
      })
    }

    if (state.problemOnly) {
      result = result.filter(
        (a) => a.status === "warning" || a.status === "error" || a.issueType !== null
      )
    }

    const isAdProblem = (a: Ad) =>
      a.status === "warning" || a.status === "error" || a.issueType !== null

    result.sort((a, b) => {
      const aProblem = isAdProblem(a) ? 0 : 1
      const bProblem = isAdProblem(b) ? 0 : 1
      if (aProblem !== bProblem) return aProblem - bProblem
      let aVal: number | string
      let bVal: number | string
      switch (state.adSortBy) {
        case "impressions":
          aVal = a.impressions
          bVal = b.impressions
          break
        case "clicks":
          aVal = a.clicks
          bVal = b.clicks
          break
        case "ctr":
          aVal = a.ctr
          bVal = b.ctr
          break
        case "cpc":
          aVal = a.cpc
          bVal = b.cpc
          break
        case "conversions":
          aVal = a.conversions
          bVal = b.conversions
          break
        case "conversionRate":
          aVal = a.conversionRate
          bVal = b.conversionRate
          break
        case "changeRate":
          aVal = a.changeRate ?? -999
          bVal = b.changeRate ?? -999
          break
        default:
          return 0
      }
      const mult = state.adSortOrder === "asc" ? 1 : -1
      return mult * ((aVal as number) - (bVal as number))
    })

    return result
  }, [
    filteredCampaignIds,
    state.selectedAdSet,
    state.searchQuery,
    state.statusFilter,
    state.periodFilter,
    state.activeTab,
    state.problemOnly,
    state.adSortBy,
    state.adSortOrder,
  ])

  const kpi = useMemo(() => {
    if (state.level === "campaign") {
      const list = filteredCampaigns
      const totalSpend = list.reduce((s, c) => s + c.spend, 0)
      const totalDb = list.reduce((s, c) => s + c.dbCount, 0)
      const totalRevenue = list.reduce((s, c) => s + c.revenue, 0)
      const avgCostPerDb = totalDb > 0 ? totalSpend / totalDb : 0
      const roi = totalSpend > 0 ? (totalRevenue / totalSpend) * 100 : 0
      const declineCount = list.filter(
        (c) => c.changeRate !== null && c.changeRate <= DECLINE_THRESHOLD
      ).length
      const zeroDbCount = list.filter((c) => c.hasZeroDb).length
      return {
        totalSpend,
        totalDb,
        avgCostPerDb,
        roi,
        declineCount,
        zeroDbCount,
      }
    }
    if (state.level === "adSet") {
      const list = filteredAdSets
      const totalSpend = list.reduce(
        (s, a) => s + a.budget * 0.7,
        0
      )
      const totalDb = list.reduce((s, a) => s + a.dbCount, 0)
      const avgCostPerDb = totalDb > 0 ? totalSpend / totalDb : 0
      const roi =
        list.length > 0
          ? list.reduce((s, a) => s + a.roi, 0) / list.length
          : 0
      const declineCount = list.filter(
        (a) => a.changeRate !== null && a.changeRate <= DECLINE_THRESHOLD
      ).length
      const issueCount = list.filter(
        (a) => a.issueType !== null || a.status === "warning" || a.status === "error"
      ).length
      return {
        totalSpend,
        totalDb,
        avgCostPerDb,
        roi,
        declineCount,
        zeroDbCount: issueCount,
      }
    }
    const list = filteredAds
    const totalImpressions = list.reduce((s, a) => s + a.impressions, 0)
    const totalClicks = list.reduce((s, a) => s + a.clicks, 0)
    const totalConversions = list.reduce((s, a) => s + a.conversions, 0)
    const avgCtr =
      list.length > 0
        ? list.reduce((s, a) => s + a.ctr, 0) / list.length
        : 0
    const declineCount = list.filter(
      (a) => a.changeRate !== null && a.changeRate <= DECLINE_THRESHOLD
    ).length
    const issueCount = list.filter(
      (a) => a.issueType !== null || a.status === "warning" || a.status === "error"
    ).length
    return {
      totalSpend: totalClicks * 500,
      totalDb: totalConversions,
      avgCostPerDb: totalConversions > 0 ? (totalClicks * 500) / totalConversions : 0,
      roi: avgCtr * 10,
      declineCount,
      zeroDbCount: issueCount,
    }
  }, [
    state.level,
    filteredCampaigns,
    filteredAdSets,
    filteredAds,
  ])

  const issueCounts = useMemo(() => {
    if (state.level === "campaign") {
      const list = campaigns
      return {
        warning: list.filter((c) => c.status === "warning").length,
        syncError: list.filter((c) => c.hasSyncError).length,
        ending: list.filter((c) => c.status === "ending").length,
        pending: list.filter((c) => c.status === "pending").length,
      }
    }
    if (state.level === "adSet") {
      const list = adSets
      const bidIssue = list.filter((a) => a.issueType === "입찰 과다").length
      const convIssue = list.filter((a) => a.issueType === "전환 저하").length
      const budgetIssue = list.filter((a) => a.issueType === "예산 소진 빠름").length
      const targetIssue = list.filter(
        (a) => a.issueType === "타겟 과소" || a.issueType === "타겟 과다"
      ).length
      return {
        warning: list.filter((a) => a.status === "warning").length,
        syncError: 0,
        ending: list.filter((a) => a.status === "ending").length,
        pending: list.filter((a) => a.status === "pending").length,
        bidIssue,
        convIssue,
        budgetIssue,
        targetIssue,
      }
    }
    const list = ads
    const ctrIssue = list.filter((a) => a.issueType === "클릭률 저조").length
    const creativeIssue = list.filter((a) => a.issueType === "소재 승인 실패").length
    const perfIssue = list.filter((a) => a.issueType === "성과 저하").length
    return {
      warning: list.filter((a) => a.status === "warning").length,
      syncError: list.filter((a) => a.status === "error").length,
      ending: list.filter((a) => a.status === "ending").length,
      pending: list.filter((a) => a.status === "pending").length,
      ctrIssue,
      creativeIssue,
      perfIssue,
    }
  }, [state.level])

  const detailPanelItem = useMemo((): DetailPanelItem | null => {
    if (state.selectedCampaign && state.level === "adSet") {
      return { type: "campaign", data: state.selectedCampaign }
    }
    if (state.selectedAdSet && state.level === "ad") {
      const campaignName = campaignNameMap[state.selectedAdSet.campaignId] ?? ""
      return {
        type: "adSet",
        data: state.selectedAdSet,
        campaignName,
      }
    }
    if (state.selectedAd) {
      const adSetName = adSetNameMap[state.selectedAd.adSetId] ?? ""
      return { type: "ad", data: state.selectedAd, adSetName }
    }
    if (state.selectedCampaign && state.level === "campaign") {
      return { type: "campaign", data: state.selectedCampaign }
    }
    return null
  }, [
    state.selectedCampaign,
    state.selectedAdSet,
    state.selectedAd,
    state.level,
    campaignNameMap,
    adSetNameMap,
  ])

  const handleCampaignRowClick = (c: Campaign) => {
    updateState({
      selectedCampaign: c,
      selectedAdSet: null,
      selectedAd: null,
      detailPanelOpen: true,
    })
  }

  const handleDrillToAdSets = (c: Campaign) => {
    updateState({
      level: "adSet",
      selectedCampaign: c,
      selectedAdSet: null,
      selectedAd: null,
      detailPanelOpen: true,
    })
  }

  const handleAdSetRowClick = (a: AdSet) => {
    const campaign = getCampaignById(a.campaignId)
    updateState({
      selectedCampaign: campaign ?? state.selectedCampaign,
      selectedAdSet: a,
      selectedAd: null,
      detailPanelOpen: true,
    })
  }

  const handleDrillToAds = (a: AdSet) => {
    const campaign = getCampaignById(a.campaignId)
    updateState({
      level: "ad",
      selectedCampaign: campaign ?? state.selectedCampaign,
      selectedAdSet: a,
      selectedAd: null,
      detailPanelOpen: true,
    })
  }

  const handleAdRowClick = (a: Ad) => {
    updateState({ selectedAd: a, detailPanelOpen: true })
  }

  const handleLevelChange = (level: HierarchyLevel) => {
    if (level === "campaign") {
      updateState({
        level: "campaign",
        selectedCampaign: null,
        selectedAdSet: null,
        selectedAd: null,
      })
    } else if (level === "adSet") {
      updateState({
        level: "adSet",
        selectedAdSet: null,
        selectedAd: null,
      })
    } else {
      updateState({
        level: "ad",
        selectedAd: null,
      })
    }
  }

  const handleNavigateToCampaigns = () => {
    updateState({
      level: "campaign",
      selectedCampaign: null,
      selectedAdSet: null,
      selectedAd: null,
      detailPanelOpen: false,
    })
  }

  const handleNavigateToAdSets = (campaignId?: string) => {
    if (campaignId) {
      const campaign = getCampaignById(campaignId)
      if (campaign) {
        updateState({
          level: "adSet",
          selectedCampaign: campaign,
          selectedAdSet: null,
          selectedAd: null,
          detailPanelOpen: true,
        })
        return
      }
    }
    updateState({
      level: "adSet",
      selectedAdSet: null,
      selectedAd: null,
    })
  }

  const handleNavigateToAds = (adSetId?: string) => {
    if (adSetId) {
      const adSet = adSets.find((a) => a.id === adSetId)
      if (adSet) {
        const campaign = getCampaignById(adSet.campaignId)
        updateState({
          level: "ad",
          selectedCampaign: campaign ?? state.selectedCampaign,
          selectedAdSet: adSet,
          selectedAd: null,
          detailPanelOpen: true,
        })
        return
      }
    }
    updateState({ level: "ad", selectedAd: null })
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden min-h-0">
      <FilterBar
        searchQuery={state.searchQuery}
        onSearchChange={(v) => updateState({ searchQuery: v })}
        selectedAdvertiser={state.selectedAdvertiser}
        onAdvertiserSelect={(v) =>
          updateState({
            selectedAdvertiser: v === state.selectedAdvertiser ? null : v,
          })
        }
        mediaFilter={state.mediaFilter}
        onMediaFilterChange={(v) => updateState({ mediaFilter: v })}
        statusFilter={state.statusFilter}
        onStatusFilterChange={(v) => updateState({ statusFilter: v })}
        periodFilter={state.periodFilter}
        onPeriodFilterChange={(v) => updateState({ periodFilter: v })}
        favoriteAdvertisers={favoriteAdvertisers}
      />
      <div className="flex flex-1 overflow-hidden min-h-0">
          <div className="flex flex-1 flex-col overflow-hidden min-h-0">
            <KPISection
              kpi={kpi}
              periodFilter={state.periodFilter}
              level={state.level}
            />
            <IssueCards
              counts={issueCounts}
              issueFilter={state.issueFilter}
              onIssueClick={(filter) =>
                updateState({
                  issueFilter: filter === state.issueFilter ? null : filter,
                })
              }
              level={state.level}
            />
            <div className="shrink-0 space-y-2 px-6 pb-2">
              <ContextBreadcrumb
                level={state.level}
                selectedCampaign={state.selectedCampaign ?? undefined}
                selectedAdSet={state.selectedAdSet ?? undefined}
                onNavigateToCampaigns={handleNavigateToCampaigns}
                onNavigateToAdSets={handleNavigateToAdSets}
                onNavigateToAds={handleNavigateToAds}
              />
              <HierarchyTabs
                level={state.level}
                onLevelChange={handleLevelChange}
              />
            </div>
            {state.level === "campaign" && (
              <CampaignTable
                campaigns={filteredCampaigns}
                activeTab={state.activeTab}
                onTabChange={(v) => updateState({ activeTab: v })}
                problemOnly={state.problemOnly}
                onProblemOnlyChange={(v) => updateState({ problemOnly: v })}
                sortBy={state.sortBy}
                sortOrder={state.sortOrder}
                onSortChange={(by, order) =>
                  updateState({ sortBy: by, sortOrder: order })
                }
                onRowClick={handleCampaignRowClick}
                onDrillToAdSets={handleDrillToAdSets}
                selectedCampaign={state.selectedCampaign}
              />
            )}
            {state.level === "adSet" && (
              <AdSetTable
                adSets={filteredAdSets}
                campaignNameMap={campaignNameMap}
                activeTab={state.activeTab}
                onTabChange={(v) => updateState({ activeTab: v })}
                problemOnly={state.problemOnly}
                onProblemOnlyChange={(v) => updateState({ problemOnly: v })}
                sortBy={state.adSetSortBy}
                sortOrder={state.adSetSortOrder}
                onSortChange={(by, order) =>
                  updateState({ adSetSortBy: by, adSetSortOrder: order })
                }
                onRowClick={handleAdSetRowClick}
                onDrillToAds={handleDrillToAds}
                selectedAdSet={state.selectedAdSet}
              />
            )}
            {state.level === "ad" && (
              <AdTable
                ads={filteredAds}
                adSetNameMap={adSetNameMap}
                activeTab={state.activeTab}
                onTabChange={(v) => updateState({ activeTab: v })}
                problemOnly={state.problemOnly}
                onProblemOnlyChange={(v) => updateState({ problemOnly: v })}
                sortBy={state.adSortBy}
                sortOrder={state.adSortOrder}
                onSortChange={(by, order) =>
                  updateState({ adSortBy: by, adSortOrder: order })
                }
                onRowClick={handleAdRowClick}
                selectedAd={state.selectedAd}
              />
            )}
          </div>
          {detailPanelItem && state.detailPanelOpen ? (
            <DetailPanel
              item={detailPanelItem}
              onClose={() => updateState({ detailPanelOpen: false })}
              onDrillToAdSets={
                detailPanelItem.type === "campaign"
                  ? handleDrillToAdSets
                  : undefined
              }
              onDrillToAds={
                detailPanelItem.type === "adSet"
                  ? handleDrillToAds
                  : undefined
              }
              isDrillingDown={Boolean(
                (detailPanelItem.type === "campaign" && state.level === "adSet") ||
                (detailPanelItem.type === "adSet" && state.level === "ad")
              )}
            />
          ) : null}
        </div>
      </div>
  )
}
