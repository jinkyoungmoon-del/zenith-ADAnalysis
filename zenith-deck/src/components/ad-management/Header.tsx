"use client"

import { useEffect, useState } from "react"
import { Download, Filter, Star } from "lucide-react"

import { Button } from "@/components/ui/button"

interface HeaderProps {
  title?: string
}

export function Header({ title = "통합 광고관리" }: HeaderProps) {
  const [today, setToday] = useState("")

  useEffect(() => {
    setToday(
      new Date().toLocaleDateString("ko-KR", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    )
  }, [])

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-6">
      <h1 className="text-lg font-semibold text-slate-800">{title}</h1>
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 text-slate-600 hover:text-slate-900"
        >
          <Filter className="size-4" />
          저장된 필터
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 text-slate-600 hover:text-slate-900"
        >
          <Star className="size-4" />
          내 광고주
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 text-slate-600 hover:text-slate-900"
        >
          <Download className="size-4" />
          다운로드
        </Button>
        {today && (
          <span className="text-xs text-slate-500">{today}</span>
        )}
        <span className="text-xs text-slate-500">· 10:32 업데이트</span>
      </div>
    </header>
  )
}
