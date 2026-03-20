"use client"

import {
  BarChart3,
  Database,
  ExternalLink,
  Receipt,
  Settings,
  UserCircle,
  Users,
} from "lucide-react"

import type { ViewType } from "./RootApp"
import { cn } from "@/lib/utils"

const menuItems: { id: ViewType; label: string; icon: typeof BarChart3 }[] = [
  { id: "adAnalysis", label: "광고 분석 관리", icon: BarChart3 },
  { id: "customerDb", label: "고객 DB 관리", icon: Database },
  { id: "landing", label: "랜딩 관리", icon: ExternalLink },
  { id: "advertisers", label: "광고주 관리", icon: Users },
  { id: "members", label: "회원 관리", icon: UserCircle },
  { id: "accounting", label: "회계 관리", icon: Receipt },
  { id: "settings", label: "설정 관리", icon: Settings },
]

interface SidebarProps {
  currentView: ViewType
  onLogoClick: () => void
  onMenuClick: (view: ViewType) => void
}

export function Sidebar({
  currentView,
  onLogoClick,
  onMenuClick,
}: SidebarProps) {
  return (
    <aside className="flex w-[64px] shrink-0 flex-col border-r border-slate-200 bg-white">
      <button
        onClick={onLogoClick}
        className="flex h-14 w-full items-center justify-center border-b border-slate-200 text-lg font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-blue-600"
      >
        Z
      </button>
      <nav className="flex flex-1 flex-col gap-0.5 p-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = currentView === item.id
          return (
            <button
              key={item.id}
              onClick={() => onMenuClick(item.id)}
              className={cn(
                "flex flex-col items-center gap-1 rounded-lg px-2 py-2.5 text-[11px] transition-colors",
                isActive
                  ? "bg-blue-50 text-blue-700 ring-1 ring-blue-200"
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-700"
              )}
            >
              <Icon className="size-5" />
              <span className="leading-tight">{item.label}</span>
            </button>
          )
        })}
      </nav>
      <div className="border-t border-slate-200 p-2">
        <button className="flex w-full flex-col items-center gap-1 rounded-lg px-2 py-2 text-[11px] text-slate-500 hover:bg-slate-100 hover:text-slate-700">
          <UserCircle className="size-5" />
          <span>프로필</span>
        </button>
      </div>
    </aside>
  )
}
