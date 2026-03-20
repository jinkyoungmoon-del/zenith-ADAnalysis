"use client"

import { useMemo } from "react"
import { getMediaRoiData } from "@/lib/ad-management-data"

function formatCurrency(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  return (n / 1000).toFixed(0) + "K"
}

interface ChartDataPoint {
  day: string
  spend: number
  revenue: number
}

interface ChartSectionProps {
  data: ChartDataPoint[]
}

const mediaColors: Record<string, string> = {
  메타: "bg-blue-500",
  구글: "bg-green-500",
  카카오: "bg-yellow-500",
  틱톡: "bg-pink-500",
}

export function ChartSection({ data }: ChartSectionProps) {
  const mediaRoiData = useMemo(() => getMediaRoiData(), [])
  const maxVal = Math.max(
    ...data.flatMap((d) => [d.spend, d.revenue])
  )
  const maxRoi = Math.max(...mediaRoiData.map((d) => d.roi), 1)

  const lastSpend = data[data.length - 1]?.spend ?? 0
  const prevSpend = data[data.length - 2]?.spend ?? lastSpend
  const spendChange = prevSpend > 0
    ? ((lastSpend - prevSpend) / prevSpend) * 100
    : 0

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold text-slate-800">
            최근 7일 지출액 vs 매출 추이
          </div>
          <div className="text-[11px] text-slate-500">
            전일 대비{" "}
            <span
              className={
                spendChange >= 0 ? "text-slate-600" : "text-red-600"
              }
            >
              {spendChange >= 0 ? "+" : ""}
              {spendChange.toFixed(1)}%
            </span>
          </div>
        </div>
        <div className="mt-4 flex h-[160px] items-end gap-1.5">
          {data.map((d, i) => (
            <div
              key={i}
              className="group relative flex flex-1 flex-col items-center gap-1"
            >
              <div className="flex w-full flex-1 items-end justify-center gap-0.5">
                <div
                  className="w-1/2 rounded-t bg-blue-400 transition-opacity group-hover:opacity-90"
                  style={{
                    height: `${(d.spend / maxVal) * 100}%`,
                    minHeight: "4px",
                  }}
                  title={`지출 ${formatCurrency(d.spend)}원`}
                />
                <div
                  className="w-1/2 rounded-t bg-emerald-400 transition-opacity group-hover:opacity-90"
                  style={{
                    height: `${(d.revenue / maxVal) * 100}%`,
                    minHeight: "4px",
                  }}
                  title={`매출 ${formatCurrency(d.revenue)}원`}
                />
              </div>
              <span className="text-[10px] font-medium text-slate-500">
                {d.day}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-center gap-6 text-[11px]">
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded bg-blue-400" />
            <span className="text-slate-600">지출</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded bg-emerald-400" />
            <span className="text-slate-600">매출</span>
          </span>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <div className="text-sm font-semibold text-slate-800">
          매체별 수익률 비교
        </div>
        <div className="mt-4 flex h-[160px] items-end gap-3">
          {mediaRoiData.map((d) => (
            <div
              key={d.media}
              className="flex flex-1 flex-col items-center gap-1"
            >
              <div
                className={`w-full max-w-[48px] rounded-t ${mediaColors[d.media] ?? "bg-slate-400"}`}
                style={{
                  height: `${(d.roi / maxRoi) * 100}%`,
                  minHeight: "8px",
                }}
                title={`${d.media} ${d.roi.toFixed(1)}%`}
              />
              <span className="text-[10px] font-medium text-slate-600">
                {d.media}
              </span>
              <span className="text-[10px] text-slate-500">
                {d.roi.toFixed(0)}%
              </span>
            </div>
          ))}
        </div>
        <div className="mt-2 text-[11px] text-slate-500">
          한눈에 상태 파악 · 상세는 광고분석관리에서
        </div>
      </div>
    </div>
  )
}
