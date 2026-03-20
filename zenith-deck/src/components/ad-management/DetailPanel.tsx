"use client"

import { ChevronRight, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import type {
  Ad,
  AdSet,
  Campaign,
} from "@/lib/ad-management-data"
import { cn } from "@/lib/utils"

function formatCurrency(n: number) {
  if (n === 0) return "—"
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}백만`
  return n.toLocaleString()
}

function getCampaignRecommendedActions(c: Campaign): string[] {
  const actions: string[] = []
  if (c.issueType === "수익률 저하") {
    actions.push("입찰가 점검 필요")
    actions.push("타겟팅 재검토 권장")
  }
  if (c.issueType === "지출만 발생" || c.hasZeroDb) {
    actions.push("전환 데이터 누락 확인 필요")
    actions.push("랜딩 페이지 연동 상태 점검")
  }
  if (c.hasSyncError) {
    actions.push("매체 API 연동 상태 확인")
    actions.push("토큰 갱신 또는 재연동")
  }
  if (c.issueType === "종료 임박") {
    actions.push("예산 소진 속도 확인")
    actions.push("연장 여부 결정 필요")
  }
  if (c.changeRate !== null && c.changeRate <= -15) {
    actions.push("성과 급락 원인 분석")
  }
  if (actions.length === 0) {
    actions.push("현재 정상 운영 중")
  }
  return actions
}

function getAdSetRecommendedActions(a: AdSet): string[] {
  const actions: string[] = []
  if (a.issueType === "입찰 과다") {
    actions.push("입찰가 하향 조정 검토")
    actions.push("경쟁 키워드 재평가")
  }
  if (a.issueType === "타겟 과소" || a.issueType === "타겟 과다") {
    actions.push("타겟팅 범위 조정")
  }
  if (a.issueType === "전환 저하") {
    actions.push("랜딩 페이지 점검")
    actions.push("전환 퍼널 분석")
  }
  if (a.issueType === "예산 소진 빠름") {
    actions.push("예산 확대 또는 재분배 검토")
  }
  if (actions.length === 0) {
    actions.push("현재 정상 운영 중")
  }
  return actions
}

function getAdRecommendedActions(a: Ad): string[] {
  const actions: string[] = []
  if (a.issueType === "클릭률 저조") {
    actions.push("소재/카피 A/B 테스트")
  }
  if (a.issueType === "소재 승인 실패") {
    actions.push("가이드라인 확인 후 수정")
  }
  if (a.issueType === "성과 저하") {
    actions.push("소재 교체 검토")
  }
  if (a.issueType === "랜딩 이탈 높음") {
    actions.push("랜딩 페이지 UX 점검")
  }
  if (actions.length === 0) {
    actions.push("현재 정상 운영 중")
  }
  return actions
}

export type DetailPanelItem =
  | { type: "campaign"; data: Campaign }
  | { type: "adSet"; data: AdSet; campaignName: string }
  | { type: "ad"; data: Ad; adSetName: string }

interface DetailPanelProps {
  item: DetailPanelItem
  onClose: () => void
  onDrillToAdSets?: (campaign: Campaign) => void
  onDrillToAds?: (adSet: AdSet) => void
  isDrillingDown?: boolean
}

export function DetailPanel({
  item,
  onClose,
  onDrillToAdSets,
  onDrillToAds,
  isDrillingDown = false,
}: DetailPanelProps) {
  return (
    <div className="flex w-[320px] shrink-0 flex-col border-l border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <h3 className="text-sm font-semibold text-slate-800">
          {item.type === "campaign" && "캠페인 상세"}
          {item.type === "adSet" && "광고세트 상세"}
          {item.type === "ad" && "광고 상세"}
        </h3>
        <Button variant="ghost" size="icon-xs" onClick={onClose}>
          <X className="size-4" />
        </Button>
      </div>
      <div className="flex-1 overflow-auto p-4">
        {item.type === "campaign" && (
          <CampaignDetailContent
            campaign={item.data}
            onDrillToAdSets={onDrillToAdSets}
            isDrillingDown={isDrillingDown}
          />
        )}
        {item.type === "adSet" && (
          <AdSetDetailContent
            adSet={item.data}
            campaignName={item.campaignName}
            onDrillToAds={onDrillToAds}
            isDrillingDown={isDrillingDown}
          />
        )}
        {item.type === "ad" && (
          <AdDetailContent ad={item.data} adSetName={item.adSetName} />
        )}
      </div>
    </div>
  )
}

function CampaignDetailContent({
  campaign,
  onDrillToAdSets,
  isDrillingDown,
}: {
  campaign: Campaign
  onDrillToAdSets?: (campaign: Campaign) => void
  isDrillingDown?: boolean
}) {
  const actions = getCampaignRecommendedActions(campaign) as string[]

  return (
    <div className="space-y-4">
      <div>
        <div className="text-xs text-slate-500">캠페인명</div>
        <div className="mt-0.5 font-medium text-slate-800">
          {campaign.campaignName}
        </div>
      </div>
      <div>
        <div className="text-xs text-slate-500">광고주</div>
        <div className="mt-0.5 text-sm text-slate-700">
          {campaign.advertiserName}
        </div>
      </div>
      <div>
        <div className="text-xs text-slate-500">매체</div>
        <div className="mt-0.5 text-sm text-slate-700">{campaign.media}</div>
      </div>
      <div>
        <div className="text-xs text-slate-500">담당자</div>
        <div className="mt-0.5 text-sm text-slate-700">{campaign.owner}</div>
      </div>
      <div>
        <div className="text-xs text-slate-500">최근 업데이트</div>
        <div className="mt-0.5 text-sm text-slate-700">
          {campaign.updatedAt}
        </div>
      </div>
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
        <div className="text-xs font-medium text-slate-500">지표 요약</div>
        <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
          <div>
            <span className="text-slate-500">지출</span>
            <span className="ml-1 font-medium">
              {formatCurrency(campaign.spend)}원
            </span>
          </div>
          <div>
            <span className="text-slate-500">DB</span>
            <span className="ml-1 font-medium">{campaign.dbCount}</span>
          </div>
          <div>
            <span className="text-slate-500">수익률</span>
            <span className="ml-1 font-medium">{campaign.roi}%</span>
          </div>
          <div>
            <span className="text-slate-500">매출</span>
            <span className="ml-1 font-medium">
              {formatCurrency(campaign.revenue)}원
            </span>
          </div>
        </div>
      </div>
      {campaign.issueType && (
        <div>
          <div className="text-xs text-slate-500">현재 이슈</div>
          <div
            className={cn(
              "mt-0.5 rounded-md px-2 py-1 text-sm font-medium",
              campaign.status === "error"
                ? "bg-red-100 text-red-800"
                : "bg-orange-100 text-orange-800"
            )}
          >
            {campaign.issueType}
          </div>
        </div>
      )}
      <div>
        <div className="text-xs font-medium text-slate-500">추천 액션</div>
        <ul className="mt-1.5 space-y-1">
          {actions.map((a, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-sm text-slate-700"
            >
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-blue-500" />
              {a}
            </li>
          ))}
        </ul>
      </div>
      {onDrillToAdSets && !isDrillingDown && (
        <Button
          variant="outline"
          size="sm"
          className="w-full gap-2"
          onClick={() => onDrillToAdSets(campaign)}
        >
          이 캠페인의 광고세트 보기
          <ChevronRight className="size-4" />
        </Button>
      )}
    </div>
  )
}

function AdSetDetailContent({
  adSet,
  campaignName,
  onDrillToAds,
  isDrillingDown,
}: {
  adSet: AdSet
  campaignName: string
  onDrillToAds?: (adSet: AdSet) => void
  isDrillingDown?: boolean
}) {
  const actions = getAdSetRecommendedActions(adSet)

  return (
    <div className="space-y-4">
      <div>
        <div className="text-xs text-slate-500">광고세트명</div>
        <div className="mt-0.5 font-medium text-slate-800">
          {adSet.adSetName}
        </div>
      </div>
      <div>
        <div className="text-xs text-slate-500">상위 캠페인명</div>
        <div className="mt-0.5 text-sm text-slate-700">{campaignName}</div>
      </div>
      <div>
        <div className="text-xs text-slate-500">타겟/세그먼트 요약</div>
        <div className="mt-0.5 text-sm text-slate-700">
          {adSet.targetSummary}
        </div>
      </div>
      <div>
        <div className="text-xs text-slate-500">예산 / 입찰</div>
        <div className="mt-0.5 text-sm text-slate-700">
          {formatCurrency(adSet.budget)}원 / {formatCurrency(adSet.bid)}원
        </div>
      </div>
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
        <div className="text-xs font-medium text-slate-500">지표 요약</div>
        <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
          <div>
            <span className="text-slate-500">DB</span>
            <span className="ml-1 font-medium">{adSet.dbCount}</span>
          </div>
          <div>
            <span className="text-slate-500">수익률</span>
            <span className="ml-1 font-medium">{adSet.roi}%</span>
          </div>
          <div>
            <span className="text-slate-500">DB당 단가</span>
            <span className="ml-1 font-medium">
              {adSet.costPerDb > 0 ? formatCurrency(adSet.costPerDb) : "—"}원
            </span>
          </div>
          <div>
            <span className="text-slate-500">최근 변동</span>
            <span className="ml-1 font-medium">
              {adSet.changeRate !== null ? `${adSet.changeRate}%` : "—"}
            </span>
          </div>
        </div>
      </div>
      {adSet.issueType && (
        <div>
          <div className="text-xs text-slate-500">현재 이슈</div>
          <div
            className={cn(
              "mt-0.5 rounded-md px-2 py-1 text-sm font-medium",
              adSet.status === "error"
                ? "bg-red-100 text-red-800"
                : "bg-orange-100 text-orange-800"
            )}
          >
            {adSet.issueType}
          </div>
        </div>
      )}
      <div>
        <div className="text-xs font-medium text-slate-500">추천 액션</div>
        <ul className="mt-1.5 space-y-1">
          {actions.map((a, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-sm text-slate-700"
            >
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-blue-500" />
              {a}
            </li>
          ))}
        </ul>
      </div>
      {onDrillToAds && !isDrillingDown && (
        <Button
          variant="outline"
          size="sm"
          className="w-full gap-2"
          onClick={() => onDrillToAds(adSet)}
        >
          이 광고세트의 광고 보기
          <ChevronRight className="size-4" />
        </Button>
      )}
    </div>
  )
}

function AdDetailContent({
  ad,
  adSetName,
}: {
  ad: Ad
  adSetName: string
}) {
  const actions = getAdRecommendedActions(ad)

  return (
    <div className="space-y-4">
      <div>
        <div className="text-xs text-slate-500">광고명</div>
        <div className="mt-0.5 font-medium text-slate-800">{ad.adName}</div>
      </div>
      <div>
        <div className="text-xs text-slate-500">상위 광고세트명</div>
        <div className="mt-0.5 text-sm text-slate-700">{adSetName}</div>
      </div>
      <div>
        <div className="text-xs text-slate-500">소재 유형</div>
        <div className="mt-0.5 text-sm text-slate-700">
          {ad.creativeType}
        </div>
      </div>
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
        <div className="text-xs font-medium text-slate-500">성과 요약</div>
        <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
          <div>
            <span className="text-slate-500">노출</span>
            <span className="ml-1 font-medium">
              {ad.impressions.toLocaleString()}
            </span>
          </div>
          <div>
            <span className="text-slate-500">클릭</span>
            <span className="ml-1 font-medium">{ad.clicks}</span>
          </div>
          <div>
            <span className="text-slate-500">CTR</span>
            <span className="ml-1 font-medium">{ad.ctr}%</span>
          </div>
          <div>
            <span className="text-slate-500">전환</span>
            <span className="ml-1 font-medium">{ad.conversions}</span>
          </div>
        </div>
      </div>
      {ad.issueType && (
        <div>
          <div className="text-xs text-slate-500">현재 이슈</div>
          <div
            className={cn(
              "mt-0.5 rounded-md px-2 py-1 text-sm font-medium",
              ad.status === "error"
                ? "bg-red-100 text-red-800"
                : "bg-orange-100 text-orange-800"
            )}
          >
            {ad.issueType}
          </div>
        </div>
      )}
      <div>
        <div className="text-xs font-medium text-slate-500">추천 액션</div>
        <ul className="mt-1.5 space-y-1">
          {actions.map((a, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-sm text-slate-700"
            >
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-blue-500" />
              {a}
            </li>
          ))}
        </ul>
      </div>
      <Button variant="outline" size="sm" className="w-full gap-2">
        소재 보기
        <ChevronRight className="size-4" />
      </Button>
    </div>
  )
}
