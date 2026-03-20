"use client"

import { Component, type ReactNode } from "react"

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error?: Error
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("AdManagement Error:", error, info)
  }

  render() {
    if (this.state.hasError && this.state.error) {
      return (
        this.props.fallback ?? (
          <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 p-8 text-slate-700">
            <h2 className="text-lg font-semibold">오류가 발생했습니다</h2>
            <pre className="max-w-2xl overflow-auto rounded bg-slate-100 p-4 text-sm">
              {this.state.error.message}
            </pre>
          </div>
        )
      )
    }
    return this.props.children
  }
}
