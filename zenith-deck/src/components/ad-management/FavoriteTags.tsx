"use client"

import { cn } from "@/lib/utils"

interface FavoriteTagsProps {
  advertisers: string[]
  selectedAdvertiser: string | null
  onSelect: (advertiser: string) => void
}

export function FavoriteTags({
  advertisers,
  selectedAdvertiser,
  onSelect,
}: FavoriteTagsProps) {
  return (
    <>
      {advertisers.map((adv) => (
        <button
          key={adv}
          onClick={() => onSelect(adv)}
          className={cn(
            "rounded-md border px-2.5 py-1 text-xs font-medium transition-all duration-150",
            selectedAdvertiser === adv
              ? "border-blue-300 bg-blue-100 text-blue-800 ring-1 ring-blue-200"
              : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-100"
          )}
        >
          {adv}
        </button>
      ))}
    </>
  )
}
