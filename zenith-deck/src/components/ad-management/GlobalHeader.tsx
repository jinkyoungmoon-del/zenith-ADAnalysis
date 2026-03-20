import { Download, Filter, Star } from "lucide-react"

import { Button } from "@/components/ui/button"

export function GlobalHeader() {
  const today = new Date().toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-background px-6">
      <h1 className="text-lg font-semibold text-foreground">통합 광고관리</h1>
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground">
          <Filter className="size-4" />
          저장된 필터
        </Button>
        <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground">
          <Star className="size-4" />
          내 광고주
        </Button>
        <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground">
          <Download className="size-4" />
          다운로드
        </Button>
        <span className="text-xs text-muted-foreground">{today}</span>
        <span className="text-xs text-muted-foreground">· 10:32 업데이트</span>
      </div>
    </header>
  )
}
