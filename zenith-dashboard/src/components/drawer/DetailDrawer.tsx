import { useState } from 'react';
import type { ZenithTableRow } from '../../utils/zenithTable';
import type { DrawerTab } from '../../hooks';
import type { HierarchyTab } from '../../types';
import type { CampaignRow, AdsetRow, AdRow } from '../../schema/zenithHierarchyTypes';
import { StatusBadge } from '../common/StatusBadge';
import {
  getCampaignChildrenAdsets,
  getCampaignChildrenAds,
  getAdsetParentCampaign,
  getAdsetChildrenAds,
  getAdParents,
} from '../../data/zenithHierarchyHelpers';

function ZenithStatusBadge({ status }: { status: 'ON' | 'OFF' }) {
  const mapped = status === 'ON' ? 'positive' as const : 'negative' as const;
  const label = status === 'ON' ? 'ON' : 'OFF';
  return <StatusBadge status={mapped} label={label} />;
}

function DetailHierarchySection({
  itemId,
  itemName,
  hierarchyTab,
  campaigns,
  adsets,
  ads,
  onNavigateToEntity,
  onNavigateToChildren,
}: {
  itemId: string;
  itemName: string;
  hierarchyTab: HierarchyTab;
  campaigns: CampaignRow[];
  adsets: AdsetRow[];
  ads: AdRow[];
  onNavigateToEntity?: (entityId: string) => void;
  onNavigateToChildren?: (tab: HierarchyTab, scope: { type: 'campaign'; id: string } | { type: 'adset'; id: string }) => void;
}) {
  const linkClass = 'text-z-blue-50 hover:text-z-blue-40 hover:underline cursor-pointer';
  const btnClass = 'text-xs px-2 py-1 rounded bg-z-blue-10 text-z-blue-50 hover:bg-z-blue-20 transition-colors';

  if (hierarchyTab === 'campaign') {
    const childAdsets = getCampaignChildrenAdsets(itemId, adsets);
    const childAds = getCampaignChildrenAds(itemId, ads);
    return (
      <div className="p-3 rounded-m bg-z-input border border-z-line space-y-3">
        <p className="text-xs font-medium text-z-txt-02">캠페인</p>
        <p className="font-medium text-z-txt-01">{itemName}</p>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-z-txt-02">하위 광고세트 {childAdsets.length}건</span>
            {childAdsets.length > 0 && (
              <button
                type="button"
                onClick={() => onNavigateToChildren?.('adset', { type: 'campaign', id: itemId })}
                className={btnClass}
              >
                전체 보기
              </button>
            )}
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-z-txt-02">하위 광고 {childAds.length}건</span>
            {childAds.length > 0 && (
              <button
                type="button"
                onClick={() => onNavigateToChildren?.('ad', { type: 'campaign', id: itemId })}
                className={btnClass}
              >
                전체 보기
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (hierarchyTab === 'adset') {
    const parent = getAdsetParentCampaign(itemId, campaigns, adsets);
    const childAds = getAdsetChildrenAds(itemId, ads);
    const previewAds = childAds.slice(0, 3);
    return (
      <div className="p-3 rounded-m bg-z-input border border-z-line space-y-3">
        <p className="text-xs font-medium text-z-txt-02">광고세트</p>
        <p className="font-medium text-z-txt-01">{itemName}</p>
        {parent && (
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs text-z-txt-03 mb-0.5">상위 캠페인</p>
              <p className="text-sm font-medium text-z-txt-01">{parent.name}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateToEntity?.(parent.id)}
              className={btnClass}
            >
              열기
            </button>
          </div>
        )}
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-xs text-z-txt-03">하위 광고 {childAds.length}건</span>
            {childAds.length > 0 && (
              <button
                type="button"
                onClick={() => onNavigateToChildren?.('ad', { type: 'adset', id: itemId })}
                className={btnClass}
              >
                전체 보기
              </button>
            )}
          </div>
          {previewAds.length > 0 && (
            <ul className="text-xs text-z-txt-02 space-y-0.5">
              {previewAds.map((a) => (
                <li key={a.id} className="truncate">{a.name}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    );
  }

  if (hierarchyTab === 'ad') {
    const { campaign, adset } = getAdParents(itemId, campaigns, adsets, ads);
    return (
      <div className="p-3 rounded-m bg-z-input border border-z-line space-y-2">
        <p className="text-xs font-medium text-z-txt-02">광고</p>
        <p className="font-medium text-z-txt-01">{itemName}</p>
        <nav className="text-sm text-z-txt-02 flex flex-wrap items-center gap-1 truncate" aria-label="계층 경로">
          {campaign ? (
            <button
              type="button"
              onClick={() => onNavigateToEntity?.(campaign.id)}
              className={`${linkClass} truncate max-w-[120px]`}
              title={campaign.name}
            >
              {campaign.name}
            </button>
          ) : (
            <span className="text-z-txt-03">캠페인</span>
          )}
          <span className="text-z-gray-02 shrink-0">›</span>
          {adset ? (
            <button
              type="button"
              onClick={() => onNavigateToEntity?.(adset.id)}
              className={`${linkClass} truncate max-w-[120px]`}
              title={adset.name}
            >
              {adset.name}
            </button>
          ) : (
            <span className="text-z-txt-03">광고세트</span>
          )}
          <span className="text-z-gray-02 shrink-0">›</span>
          <span className="font-medium text-z-txt-01 truncate">{itemName}</span>
        </nav>
      </div>
    );
  }

  return null;
}

interface HierarchyContext {
  campaigns: CampaignRow[];
  adsets: AdsetRow[];
  ads: AdRow[];
}

interface DetailDrawerProps {
  item: ZenithTableRow | null;
  activeTab: DrawerTab;
  onClose: () => void;
  onTabChange: (tab: DrawerTab) => void;
  memos: { id: string; content: string; createdAt: string }[];
  onSaveMemo: (content: string) => void;
  onDeleteMemo?: (memoId: string) => void;
  onUpdateMemo?: (memoId: string, content: string) => void;
  changeHistory?: { id: string; action: string; user: string; timestamp: string; contentSummary: string }[];
  hierarchyTab?: HierarchyTab;
  hierarchyData?: HierarchyContext;
  onNavigateToEntity?: (entityId: string) => void;
  onNavigateToChildren?: (tab: HierarchyTab, scope: { type: 'campaign'; id: string } | { type: 'adset'; id: string }) => void;
}

const TABS: { id: DrawerTab; label: string }[] = [
  { id: 'detail', label: '상세 정보' },
  { id: 'memo', label: '메모' },
  { id: 'changes', label: '변경내역' },
];

export function DetailDrawer({ item, activeTab, onClose, onTabChange, memos, onSaveMemo, onDeleteMemo, onUpdateMemo, changeHistory = [], hierarchyTab = 'campaign', hierarchyData, onNavigateToEntity, onNavigateToChildren }: DetailDrawerProps) {
  const [newMemo, setNewMemo] = useState('');
  const [editingMemoId, setEditingMemoId] = useState<string | null>(null);
  const [editingContent, setEditingContent] = useState('');

  if (!item) return null;

  const handleSaveMemo = () => {
    const trimmed = newMemo.trim();
    if (trimmed) {
      onSaveMemo(trimmed);
      setNewMemo('');
    }
  };

  const handleStartEdit = (memo: { id: string; content: string }) => {
    setEditingMemoId(memo.id);
    setEditingContent(memo.content);
  };

  const handleSaveEdit = () => {
    if (editingMemoId && editingContent.trim()) {
      onUpdateMemo?.(editingMemoId, editingContent.trim());
      setEditingMemoId(null);
      setEditingContent('');
    }
  };

  const handleCancelEdit = () => {
    setEditingMemoId(null);
    setEditingContent('');
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/30 z-40 drawer-backdrop-enter" onClick={onClose} />
      <div className="fixed right-0 top-0 bottom-0 w-[420px] bg-white shadow-xl z-50 flex flex-col drawer-enter border-l border-z-line">
        <div className="flex items-center justify-between p-4 border-b border-z-line">
          <h3 className="font-semibold text-z-txt-01">상세 정보</h3>
          <button onClick={onClose} className="p-2 rounded-m hover:bg-z-input">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="flex border-b border-z-line">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex-1 py-3 text-sm font-medium ${
                activeTab === tab.id ? 'text-z-blue-50 border-b-2 border-z-blue-50' : 'text-z-txt-03 hover:text-z-txt-01'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          {activeTab === 'detail' && (
            <div className="space-y-4">
              {hierarchyData && (
                <DetailHierarchySection
                  itemId={item.id}
                  itemName={item.name}
                  hierarchyTab={hierarchyTab}
                  campaigns={hierarchyData.campaigns}
                  adsets={hierarchyData.adsets}
                  ads={hierarchyData.ads}
                  onNavigateToEntity={onNavigateToEntity}
                  onNavigateToChildren={onNavigateToChildren}
                />
              )}
              <div>
                <p className="text-xs text-z-txt-03 mb-1">제목</p>
                <p className="font-medium text-z-txt-01">{item.name}</p>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {hierarchyTab === 'ad' ? (
                  <>
                    <span
                      className={`inline-flex px-1.5 py-0.5 rounded text-[10px] font-medium ${
                        (item.autoCnt ?? 0) > 0 ? 'bg-z-blue-10 text-z-blue-50' : 'bg-z-gray-01 text-z-txt-02'
                      }`}
                    >
                      {(item.autoCnt ?? 0) > 0 ? '자동운영' : '수동운영'}
                    </span>
                    {item.approvalStatus && (
                      <span className="text-xs text-z-txt-03">
                        승인: {item.approvalStatus === 'APPROVED' ? '완전승인' : item.approvalStatus === 'APPROVED_LIMITED' ? '제한적승인' : item.approvalStatus === 'REJECTED' || item.approvalStatus === 'DISAPPROVED' ? '반려' : '심사중'}
                      </span>
                    )}
                  </>
                ) : (
                  <ZenithStatusBadge status={item.status} />
                )}
                {item.customerName && (
                  <span className="text-sm text-z-txt-03">계정: {item.customerName}</span>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-z-txt-03 mb-1">광고주</p>
                  <p className="text-sm font-medium">{item.advertiser}</p>
                </div>
                <div>
                  <p className="text-xs text-z-txt-03 mb-1">매체</p>
                  <p className="text-sm font-medium">{item.media}</p>
                </div>
              </div>
              <hr className="border-z-line" />
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-z-txt-03">예산</p>
                  <p className="font-medium">{(item.budget / 10000).toFixed(0)}만원</p>
                </div>
                <div>
                  <p className="text-z-txt-03">지출액</p>
                  <p className="font-medium">{(item.spend / 10000).toFixed(0)}만원</p>
                </div>
                <div>
                  <p className="text-z-txt-03">노출수</p>
                  <p className="font-medium">{item.impressions.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-z-txt-03">링크클릭</p>
                  <p className="font-medium">{item.clicks.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-z-txt-03">CTR</p>
                  <p className="font-medium">{item.ctr}%</p>
                </div>
                <div>
                  <p className="text-z-txt-03">유효DB</p>
                  <p className="font-medium">{item.effectiveDb.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-z-txt-03">현재DB단가</p>
                  <p className="font-medium">{(item.currentDb / 10000).toFixed(0)}만원</p>
                </div>
                <div>
                  <p className="text-z-txt-03">수익률</p>
                  <p className="font-medium">{item.profitRate}%</p>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'memo' && (
            <div className="space-y-4">
              {memos.length > 0 && (
                <div className="space-y-3">
                  <p className="text-sm font-medium text-z-txt-02">등록된 메모</p>
                  {memos.map((m) => (
                    <div key={m.id} className="p-3 rounded-m bg-z-input border border-z-line">
                      {editingMemoId === m.id ? (
                        <div className="space-y-2">
                          <textarea
                            value={editingContent}
                            onChange={(e) => setEditingContent(e.target.value)}
                            className="w-full h-24 p-2 rounded-m border border-z-line bg-z-input text-sm resize-none focus:outline-none focus:ring-1 focus:ring-z-blue-40 focus:border-z-blue-40"
                            autoFocus
                          />
                          <div className="flex gap-2">
                            <button
                              onClick={handleSaveEdit}
                              className="px-3 py-1.5 bg-z-blue-50 text-white rounded-m text-sm font-medium hover:bg-z-blue-40"
                            >
                              저장
                            </button>
                            <button
                              onClick={handleCancelEdit}
                              className="px-3 py-1.5 bg-z-gray-02 text-z-txt-01 rounded-m text-sm font-medium hover:bg-z-gray-02/80"
                            >
                              취소
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <p className="text-sm text-z-txt-01">{m.content}</p>
                          <p className="text-xs text-z-txt-03 mt-1">{new Date(m.createdAt).toLocaleString('ko-KR')}</p>
                          <div className="flex gap-2 mt-2">
                            <button
                              onClick={() => handleStartEdit(m)}
                              className="text-xs text-z-blue-50 hover:underline"
                            >
                              수정
                            </button>
                            {onDeleteMemo && (
                              <button
                                onClick={() => onDeleteMemo(m.id)}
                                className="text-xs text-z-red hover:underline"
                              >
                                삭제
                              </button>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              )}
              <div>
                <p className="text-sm font-medium text-z-txt-02 mb-2">새 메모 작성</p>
                <textarea
                  value={newMemo}
                  onChange={(e) => setNewMemo(e.target.value)}
                  placeholder="메모를 입력하세요..."
                  className="w-full h-32 p-3 rounded-m border border-z-line bg-z-input text-sm resize-none focus:outline-none focus:ring-1 focus:ring-z-blue-40 focus:border-z-blue-40"
                />
                <button
                  onClick={handleSaveMemo}
                  disabled={!newMemo.trim()}
                  className="w-full mt-2 py-2 bg-z-blue-50 text-white rounded-m text-sm font-medium hover:bg-z-blue-40 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  메모 추가
                </button>
              </div>
            </div>
          )}
          {activeTab === 'changes' && (
            <div className="space-y-3">
              {changeHistory.length === 0 ? (
                <p className="text-sm text-z-txt-03 py-4">변경 내역이 없습니다.</p>
              ) : (
                changeHistory.map((h) => (
                  <div key={h.id} className="p-3 rounded-m bg-z-input border border-z-line">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-medium text-z-blue-50">{h.action}</span>
                      <span className="text-xs text-z-txt-03">{h.user}</span>
                      <span className="text-xs text-z-txt-03">{new Date(h.timestamp).toLocaleString('ko-KR')}</span>
                    </div>
                    <p className="text-sm mt-1 text-z-txt-01">{h.contentSummary}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
