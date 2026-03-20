import type { HierarchyTab } from '../../types';

export interface AIBriefingItem {
  target: string;
  targetBreakdown?: {
    advertiser?: string;
    campaign?: string;
    adset?: string;
    ad?: string;
  };
  title: string;
  insight: string;
  evidence: string[];
  action: string;
  relatedMetrics?: string[];
  relatedIds?: {
    campaignId?: string;
    adsetId?: string;
    adId?: string;
  };
}

interface AIBriefingDetailDrawerProps {
  item: AIBriefingItem | null;
  onClose: () => void;
  onNavigateToEntity?: (entityId: string) => void;
  onNavigateToChildren?: (tab: HierarchyTab, scope: { type: 'campaign'; id: string } | { type: 'adset'; id: string }) => void;
}

export function AIBriefingDetailDrawer({
  item,
  onClose,
  onNavigateToEntity,
  onNavigateToChildren,
}: AIBriefingDetailDrawerProps) {
  if (!item) return null;

  const { targetBreakdown, title, insight, evidence, action, relatedMetrics, relatedIds } = item;

  return (
    <>
      <div className="fixed inset-0 bg-black/30 z-40 drawer-backdrop-enter" onClick={onClose} />
      <div className="fixed right-0 top-0 bottom-0 w-[420px] bg-white shadow-xl z-50 flex flex-col drawer-enter border-l border-z-line">
        <div className="flex items-center justify-between p-4 border-b border-z-line">
          <h3 className="font-semibold text-z-txt-01">AI 브리핑 상세</h3>
          <button onClick={onClose} className="p-2 rounded-m hover:bg-z-input">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* 대상 */}
          <div className="p-3 rounded-m bg-z-input border border-z-line">
            <p className="text-xs font-medium text-z-txt-03 mb-2">대상</p>
            {targetBreakdown ? (
              <div className="space-y-1.5 text-sm">
                {targetBreakdown.advertiser && (
                  <div className="flex justify-between">
                    <span className="text-z-txt-03">광고주</span>
                    <span className="font-medium text-z-txt-01">{targetBreakdown.advertiser}</span>
                  </div>
                )}
                {targetBreakdown.campaign && (
                  <div className="flex justify-between">
                    <span className="text-z-txt-03">캠페인</span>
                    <span className="font-medium text-z-txt-01 truncate max-w-[200px]" title={targetBreakdown.campaign}>{targetBreakdown.campaign}</span>
                  </div>
                )}
                {targetBreakdown.adset && (
                  <div className="flex justify-between">
                    <span className="text-z-txt-03">광고세트</span>
                    <span className="font-medium text-z-txt-01 truncate max-w-[200px]" title={targetBreakdown.adset}>{targetBreakdown.adset}</span>
                  </div>
                )}
                {targetBreakdown.ad && (
                  <div className="flex justify-between">
                    <span className="text-z-txt-03">광고</span>
                    <span className="font-medium text-z-txt-01 truncate max-w-[200px]" title={targetBreakdown.ad}>{targetBreakdown.ad}</span>
                  </div>
                )}
                {!targetBreakdown.advertiser && !targetBreakdown.campaign && !targetBreakdown.adset && !targetBreakdown.ad && (
                  <p className="font-medium text-z-txt-01">{item.target}</p>
                )}
              </div>
            ) : (
              <p className="font-medium text-z-txt-01">{item.target}</p>
            )}
          </div>

          {/* 브리핑 제목 */}
          <div>
            <p className="text-xs font-medium text-z-txt-03 mb-1">브리핑 제목</p>
            <p className="font-medium text-z-txt-01">{title}</p>
          </div>

          {/* 핵심 인사이트 요약 */}
          <div className="p-3 rounded-m bg-z-blue-10 border border-z-line">
            <p className="text-xs font-medium text-z-txt-03 mb-1">핵심 인사이트 요약</p>
            <p className="text-sm text-z-txt-01">{insight}</p>
          </div>

          {/* 근거 지표 */}
          <div>
            <p className="text-xs font-medium text-z-txt-03 mb-2">근거 지표</p>
            <ul className="space-y-1.5">
              {evidence.map((e, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-z-txt-02">
                  <span className="text-z-blue-50 shrink-0">•</span>
                  <span>{e}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 추천 액션 */}
          <div className="p-3 rounded-m border border-z-blue-40 bg-z-blue-10/50">
            <p className="text-xs font-medium text-z-txt-03 mb-1">추천 액션</p>
            <p className="text-sm font-medium text-z-blue-50">→ {action}</p>
          </div>

          {/* 관련 지표 (optional) */}
          {relatedMetrics && relatedMetrics.length > 0 && (
            <div>
              <p className="text-xs font-medium text-z-txt-03 mb-2">관련 지표</p>
              <div className="flex flex-wrap gap-2">
                {relatedMetrics.map((m, i) => (
                  <span key={i} className="px-2 py-1 rounded-m bg-z-input text-xs text-z-txt-02 border border-z-line">
                    {m}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Follow-up navigation */}
          {(relatedIds?.campaignId || relatedIds?.adsetId || relatedIds?.adId) && onNavigateToEntity && (
            <div className="pt-4 border-t border-z-line">
              <p className="text-xs font-medium text-z-txt-03 mb-2">관련 항목 보기</p>
              <div className="flex flex-wrap gap-2">
                {relatedIds.campaignId && (
                  <button
                    type="button"
                    onClick={() => onNavigateToEntity(relatedIds!.campaignId!)}
                    className="px-3 py-1.5 rounded-m text-sm font-medium bg-z-blue-10 text-z-blue-50 hover:bg-z-blue-20 transition-colors"
                  >
                    관련 캠페인 보기
                  </button>
                )}
                {relatedIds.adsetId && (
                  <button
                    type="button"
                    onClick={() => onNavigateToEntity(relatedIds!.adsetId!)}
                    className="px-3 py-1.5 rounded-m text-sm font-medium bg-z-blue-10 text-z-blue-50 hover:bg-z-blue-20 transition-colors"
                  >
                    관련 광고세트 보기
                  </button>
                )}
                {relatedIds.adId && (
                  <button
                    type="button"
                    onClick={() => onNavigateToEntity(relatedIds!.adId!)}
                    className="px-3 py-1.5 rounded-m text-sm font-medium bg-z-blue-10 text-z-blue-50 hover:bg-z-blue-20 transition-colors"
                  >
                    관련 광고 보기
                  </button>
                )}
              </div>
            </div>
          )}

          {/* navigateToChildren for campaign scope */}
          {relatedIds?.campaignId && onNavigateToChildren && (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onNavigateToChildren('adset', { type: 'campaign', id: relatedIds!.campaignId! })}
                className="px-3 py-1.5 rounded-m text-sm font-medium border border-z-line text-z-txt-02 hover:bg-z-input transition-colors"
              >
                하위 광고세트 전체 보기
              </button>
              <button
                type="button"
                onClick={() => onNavigateToChildren('ad', { type: 'campaign', id: relatedIds!.campaignId! })}
                className="px-3 py-1.5 rounded-m text-sm font-medium border border-z-line text-z-txt-02 hover:bg-z-input transition-colors"
              >
                하위 광고 전체 보기
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
