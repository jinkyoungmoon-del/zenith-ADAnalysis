"use client"

import { useState } from "react"
import {
  scheduleItems,
  syncErrors,
  aiBriefing,
} from "@/lib/ad-management-data"
import { AdAnalysisPage } from "./AdAnalysisPage"
import { Header } from "./Header"
import { HomeDashboard } from "./HomeDashboard"
import { RightBriefPanel } from "./RightBriefPanel"
import { Sidebar } from "./Sidebar"

export type ViewType =
  | "home"
  | "adAnalysis"
  | "customerDb"
  | "landing"
  | "advertisers"
  | "members"
  | "accounting"
  | "settings"

export interface NavigationState {
  mediaFilter?: string
  issueFilter?: string
  problemOnly?: boolean
  activeTab?: "all" | "mine" | "favorites"
}

export function RootApp() {
  const [currentView, setCurrentView] = useState<ViewType>("home")
  const [rightPanelCollapsed, setRightPanelCollapsed] = useState(true)
  const [navState, setNavState] = useState<NavigationState>({})

  const handleLogoClick = () => {
    setCurrentView("home")
    setNavState({})
  }

  const handleMenuClick = (view: ViewType) => {
    setCurrentView(view)
    if (view !== "adAnalysis") {
      setNavState({})
    }
  }

  const handleNavigateToAdAnalysis = (state: NavigationState) => {
    setCurrentView("adAnalysis")
    setNavState(state)
  }

  const handleNavigateToView = (view: ViewType) => {
    setCurrentView(view)
    setNavState({})
  }

  return (
    <div className="flex h-screen min-w-[1280px] bg-slate-50">
      <Sidebar
        currentView={currentView}
        onLogoClick={handleLogoClick}
        onMenuClick={handleMenuClick}
      />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header
          title={
            currentView === "home"
              ? "메인 대시보드"
              : currentView === "adAnalysis"
                ? "통합 광고관리"
                : currentView === "customerDb"
                  ? "고객 DB 관리"
                  : currentView === "landing"
                    ? "랜딩 관리"
                    : currentView === "advertisers"
                      ? "광고주 관리"
                      : currentView === "members"
                        ? "회원 관리"
                        : currentView === "accounting"
                          ? "회계 관리"
                          : currentView === "settings"
                            ? "설정 관리"
                            : "Zenith"
          }
        />
        <div className="flex flex-1 overflow-hidden min-h-0">
          {currentView === "home" && (
            <HomeDashboard
              onNavigateToAdAnalysis={handleNavigateToAdAnalysis}
              onNavigateToView={handleNavigateToView}
            />
          )}
          {currentView === "adAnalysis" && (
            <AdAnalysisPage initialNavState={navState} />
          )}
          {(currentView === "customerDb" ||
            currentView === "landing" ||
            currentView === "advertisers" ||
            currentView === "members" ||
            currentView === "accounting" ||
            currentView === "settings") && (
            <PlaceholderPage view={currentView} />
          )}
          <RightBriefPanel
            collapsed={rightPanelCollapsed}
            onToggle={() => setRightPanelCollapsed(!rightPanelCollapsed)}
            scheduleItems={scheduleItems}
            syncErrors={syncErrors}
            aiBriefing={aiBriefing}
          />
        </div>
      </div>
    </div>
  )
}

function PlaceholderPage({ view }: { view: ViewType }) {
  const labels: Record<ViewType, string> = {
    home: "",
    adAnalysis: "",
    customerDb: "고객 DB 관리",
    landing: "랜딩 관리",
    advertisers: "광고주 관리",
    members: "회원 관리",
    accounting: "회계 관리",
    settings: "설정 관리",
  }
  return (
    <div className="flex flex-1 items-center justify-center p-12">
      <div className="rounded-lg border border-slate-200 bg-white px-12 py-8 text-center">
        <p className="text-lg font-medium text-slate-700">{labels[view]}</p>
        <p className="mt-2 text-sm text-slate-500">준비 중입니다.</p>
      </div>
    </div>
  )
}
