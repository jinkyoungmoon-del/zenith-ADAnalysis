"use client"

import type { NavigationState } from "./RootApp"
import { App } from "./App"

interface AdAnalysisPageProps {
  initialNavState: NavigationState
}

export function AdAnalysisPage({ initialNavState }: AdAnalysisPageProps) {
  return <App initialNavState={initialNavState} /> 
}
