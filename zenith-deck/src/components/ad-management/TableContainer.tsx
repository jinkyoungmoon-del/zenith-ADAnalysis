"use client"

import { cn } from "@/lib/utils"

interface TableContainerProps {
  children: React.ReactNode
  className?: string
  /** min-width for horizontal scroll */
  minWidth?: number
}

/**
 * TableContainer: sticky header, sticky first column, internal scroll.
 * - Header stays fixed on vertical scroll
 * - First column stays fixed on horizontal scroll
 * - Body scrolls internally (no page scroll)
 */
export function TableContainer({
  children,
  className,
  minWidth = 1100,
}: TableContainerProps) {
  return (
    <div
      className={cn(
        "flex flex-1 flex-col overflow-hidden min-h-0",
        className
      )}
    >
      <div className="flex-1 overflow-auto min-h-0">
        <div style={{ minWidth }} className="inline-block min-w-full">
          {children}
        </div>
      </div>
    </div>
  )
}

/** Sticky table cell classes - first column needs row bg for overlap */
export function getStickyFirstColClass(rowBg: "white" | "orange" | "blue" | "slate"): string {
  const bg =
    rowBg === "orange"
      ? "bg-orange-50/95"
      : rowBg === "blue"
        ? "bg-blue-50"
        : rowBg === "slate"
          ? "bg-slate-100/95"
          : "bg-white"
  return `sticky left-0 z-[5] ${bg} border-r border-slate-200`
}
