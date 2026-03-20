import { useState } from 'react';
import { alertsData, scheduleData } from '../../data';
import { AI_BRIEFING_ITEMS } from '../../data/aiBriefingData';
import type { AIBriefingItem } from '../drawer/AIBriefingDetailDrawer';

interface MobileRightPanelProps {
  onAlertClick?: (entityId?: string) => void;
  onAIBriefingClick?: (item: AIBriefingItem) => void;
  onScheduleClick?: (entityId?: string) => void;
  onChartClick?: () => void;
  totalCount?: number;
  totalBudget?: number;
}

const ALERT_CONFIG = {
  error: { label: '위험/문제', bg: 'bg-z-red-02', border: 'border-l-z-red', icon: '!', iconColor: 'text-z-red' },
  warning: { label: '주의', bg: 'bg-z-amber-10', border: 'border-l-z-amber-50', icon: '⚠', iconColor: 'text-z-amber-50' },
  info: { label: '정보/완료', bg: 'bg-z-blue-10/50', border: 'border-l-z-blue-40', icon: 'i', iconColor: 'text-z-blue-50' },
} as const;

const pendingCount = scheduleData.filter((s) => s.status === 'pending').length;

export function MobileRightPanel({
  onAlertClick,
  onAIBriefingClick,
  onScheduleClick,
  onChartClick,
  totalCount = 0,
  totalBudget = 0,
}: MobileRightPanelProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const toggle = (id: string) => setExpandedSection((s) => (s === id ? null : id));

  return (
    <div className="space-y-3 px-4 pb-4">
      {/* 운영 요약 */}
      <section className="rounded-m border border-z-line bg-white overflow-hidden">
        <button
          type="button"
          onClick={() => toggle('summary')}
          className="w-full flex items-center justify-between p-3 text-left"
        >
          <h3 className="text-sm font-semibold text-z-txt-01">오늘의 운영 요약</h3>
          <svg
            className={`w-5 h-5 text-z-txt-03 transition-transform ${expandedSection === 'summary' ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {expandedSection === 'summary' && (
          <div className="px-3 pb-3 space-y-2 text-sm border-t border-z-line pt-2">
            <div className="flex justify-between"><span className="text-z-txt-03">총 건수</span><span className="font-medium">{totalCount.toLocaleString()}건</span></div>
            <div className="flex justify-between"><span className="text-z-txt-03">총 예산</span><span className="font-medium">{(totalBudget / 10000).toFixed(0)}만원</span></div>
            <div className="flex justify-between"><span className="text-z-txt-03">알림</span><span className="font-medium text-z-blue-50">{alertsData.length}건</span></div>
            <div className="flex justify-between"><span className="text-z-txt-03">대기 작업</span><span className="font-medium">{pendingCount}건</span></div>
          </div>
        )}
      </section>

      {/* 알림 및 이슈 */}
      <section className="rounded-m border border-z-line bg-white overflow-hidden">
        <button
          type="button"
          onClick={() => toggle('alerts')}
          className="w-full flex items-center justify-between p-3 text-left"
        >
          <h3 className="text-sm font-semibold text-z-txt-01">알림 및 이슈</h3>
          <svg
            className={`w-5 h-5 text-z-txt-03 transition-transform ${expandedSection === 'alerts' ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {expandedSection === 'alerts' && (
          <div className="px-3 pb-3 space-y-1.5 border-t border-z-line pt-2">
            {alertsData.map((alert) => {
              const cfg = ALERT_CONFIG[alert.type];
              return (
                <div
                  key={alert.id}
                  onClick={() => onAlertClick?.(alert.entityId)}
                  className={`p-2 rounded-m border-l-2 ${cfg.border} ${cfg.bg} cursor-pointer`}
                >
                  <p className="font-medium text-xs">{alert.title}</p>
                  <p className="text-[11px] text-z-txt-02 line-clamp-2">{alert.message}</p>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* AI 브리핑 */}
      <section className="rounded-m border border-z-line bg-white overflow-hidden">
        <button
          type="button"
          onClick={() => toggle('ai')}
          className="w-full flex items-center justify-between p-3 text-left"
        >
          <h3 className="text-sm font-semibold text-z-txt-01">AI 브리핑</h3>
          <svg
            className={`w-5 h-5 text-z-txt-03 transition-transform ${expandedSection === 'ai' ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {expandedSection === 'ai' && (
          <div className="px-3 pb-3 space-y-2 border-t border-z-line pt-2">
            {AI_BRIEFING_ITEMS.slice(0, 3).map((item, i) => (
              <div key={i} className="p-2 rounded-m border border-z-line bg-z-input">
                <p className="text-[11px] font-medium text-z-txt-01">{item.target}</p>
                <p className="text-[11px] text-z-txt-02 mt-0.5">{item.insight}</p>
                <p className="text-[11px] text-z-blue-50 mt-0.5">→ {item.action}</p>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); onAIBriefingClick?.(item); }}
                  className="mt-2 w-full py-2 px-3 rounded-m text-xs font-medium bg-z-blue-50 text-white hover:bg-z-blue-40"
                >
                  상세 분석 보기
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 작업 예정 일정 */}
      <section className="rounded-m border border-z-line bg-white overflow-hidden">
        <button
          type="button"
          onClick={() => toggle('schedule')}
          className="w-full flex items-center justify-between p-3 text-left"
        >
          <h3 className="text-sm font-semibold text-z-txt-01">작업 예정 일정</h3>
          <svg
            className={`w-5 h-5 text-z-txt-03 transition-transform ${expandedSection === 'schedule' ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {expandedSection === 'schedule' && (
          <div className="px-3 pb-3 space-y-1 border-t border-z-line pt-2">
            {scheduleData.map((item) => (
              <div
                key={item.id}
                onClick={() => onScheduleClick?.(item.entityId)}
                className="flex items-center gap-2 p-2 rounded-m hover:bg-z-input cursor-pointer"
              >
                <span className="text-[11px] font-medium text-z-txt-03 w-10 shrink-0">{item.time}</span>
                <span className="flex-1 text-xs text-z-txt-02 truncate">{item.title}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                  item.status === 'in-progress' ? 'bg-z-blue-10 text-z-blue-50' : item.status === 'completed' ? 'bg-z-input text-z-txt-02' : 'bg-z-blue-10/70 text-z-txt-02'
                }`}>
                  {item.status === 'in-progress' ? '진행중' : item.status === 'completed' ? '완료' : '대기'}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 차트 확인 버튼 */}
      {onChartClick && (
        <button
          type="button"
          onClick={onChartClick}
          className="w-full py-3 rounded-m bg-z-blue-50 text-white text-sm font-medium hover:bg-z-blue-40"
        >
          차트 확인
        </button>
      )}
    </div>
  );
}
