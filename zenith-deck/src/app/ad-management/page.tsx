import type { Metadata } from "next"

import { ErrorBoundary } from "@/components/ad-management/ErrorBoundary"
import { RootApp } from "@/components/ad-management/RootApp"

export const metadata: Metadata = {
  title: "Zenith | 통합 광고관리",
  description: "Zenith 메인 대시보드 및 통합 광고관리",
}

export default function AdManagementPage() {
  return (
    <ErrorBoundary>
      <RootApp />
    </ErrorBoundary>
  )
}
