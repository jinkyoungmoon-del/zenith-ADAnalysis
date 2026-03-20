"use client"

import {
  BarChart3,
  Database,
  ExternalLink,
  Users,
  UserCircle,
  Receipt,
  Settings,
} from "lucide-react"

import { cn } from "@/lib/utils"

const menuItems = [
  { id: "ads", label: "광고 분석 관리", icon: BarChart3, active: true },
  { id: "db", label: "고객 DB 관리", icon: Database, active: false },
  { id: "landing", label: "랜딩 관리", icon: ExternalLink, active: false },
  { id: "advertisers", label: "광고주 관리", icon: Users, active: false },
  { id: "members", label: "회원 관리", icon: UserCircle, active: false },
  { id: "accounting", label: "회계 관리", icon: Receipt, active: false },
  { id: "settings", label: "설정 관리", icon: Settings, active: false },
]

export function SlimNav() {
  return (
    <aside className="flex w-16 shrink-0 flex-col border-r border-border bg-card">
      <div className="flex h-14 items-center justify-center border-b border-border">
        <span className="text-lg font-semibold text-primary">Z</span>
      </div>
      <nav className="flex flex-1 flex-col gap-0.5 p-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              className={cn(
                "flex flex-col items-center gap-1 rounded-lg px-2 py-2.5 text-xs transition-colors",
                item.active
                  ? "bg-blue-50 text-blue-700 ring-1 ring-blue-200"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="size-5" />
              <span className="leading-tight">{item.label}</span>
            </button>
          )
        })}
      </nav>
      <div className="border-t border-border p-2">
        <button className="flex w-full flex-col items-center gap-1 rounded-lg px-2 py-2 text-xs text-muted-foreground hover:bg-muted hover:text-foreground">
          <UserCircle className="size-5" />
          <span>프로필</span>
        </button>
      </div>
    </aside>
  )
}
