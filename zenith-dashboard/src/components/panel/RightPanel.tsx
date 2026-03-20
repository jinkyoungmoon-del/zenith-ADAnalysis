import { alertsData, scheduleData } from '../../data';
import { AI_BRIEFING_ITEMS } from '../../data/aiBriefingData';
import type { AIBriefingItem } from '../drawer/AIBriefingDetailDrawer';

interface RightPanelProps {
  onAlertClick?: (entityId?: string) => void;
  onAIBriefingClick?: (item: AIBriefingItem) => void;
  onScheduleClick?: (entityId?: string) => void;
  totalCount?: number;
  totalBudget?: number;
}

/** 위험/문제, 주의, 정보/완료 */
const ALERT_CONFIG = {
  error: {
    label: '위험/문제',
    bg: 'bg-z-red-02',
    border: 'border-l-z-red',
    icon: '!',
    iconColor: 'text-z-red',
    titleColor: 'text-z-txt-01',
  },
  warning: {
    label: '주의',
    bg: 'bg-z-amber-10',
    border: 'border-l-z-amber-50',
    icon: '⚠',
    iconColor: 'text-z-amber-50',
    titleColor: 'text-z-txt-01',
  },
  info: {
    label: '정보/완료',
    bg: 'bg-z-blue-10/50',
    border: 'border-l-z-blue-40',
    icon: 'i',
    iconColor: 'text-z-blue-50',
    titleColor: 'text-z-txt-01',
  },
} as const;

const pendingCount = scheduleData.filter((s) => s.status === 'pending').length;

export function RightPanel({ onAlertClick, onAIBriefingClick, onScheduleClick, totalCount = 0, totalBudget = 0 }: RightPanelProps) {
  return (
    <aside className="w-72 shrink-0 border-l border-z-line bg-z-panel-right flex flex-col overflow-y-auto">
      {/* 1. 오늘의 운영 요약 */}
      <section className="p-3 border-b border-z-line bg-white/95">
        <h3 className="text-xs font-semibold text-z-txt-01 mb-2">오늘의 운영 요약</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between items-center">
            <span className="text-z-txt-03">총 건수</span>
            <span className="font-medium text-z-txt-01">{totalCount.toLocaleString()}건</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-z-txt-03">총 예산</span>
            <span className="font-medium text-z-txt-01">{(totalBudget / 10000).toFixed(0)}만원</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-z-txt-03">알림</span>
            <span className="font-medium text-z-blue-50">{alertsData.length}건</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-z-txt-03">대기 작업</span>
            <span className="font-medium text-z-txt-01">{pendingCount}건</span>
          </div>
        </div>
      </section>

      {/* 2. 알림 및 이슈 */}
      <section className="p-3 border-b border-z-line bg-white/95">
        <h3 className="text-xs font-semibold text-z-txt-01 mb-2">알림 및 이슈</h3>
        <div className="space-y-1.5">
          {alertsData.map((alert) => {
            const cfg = ALERT_CONFIG[alert.type];
            return (
              <div
                key={alert.id}
                onClick={() => onAlertClick?.(alert.entityId)}
                className={`p-2 rounded-m border-l-2 ${cfg.border} ${cfg.bg} cursor-pointer hover:opacity-95 transition-opacity`}
              >
                <div className="flex items-start gap-2">
                  <span className={`text-xs font-bold ${cfg.iconColor} shrink-0`}>{cfg.icon}</span>
                  <div className="min-w-0 flex-1">
                    <p className={`font-medium text-xs ${cfg.titleColor}`}>{alert.title}</p>
                    <p className="text-[11px] text-z-txt-02 mt-0.5 line-clamp-2">{alert.message}</p>
                    <p className="text-[10px] text-z-txt-03 mt-1">{alert.timestamp}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. AI 브리핑 */}
      <section className="p-3 border-b border-z-line bg-white/95">
        <h3 className="text-xs font-semibold text-z-txt-01 mb-2">AI 브리핑</h3>
        <div className="space-y-2">
          {AI_BRIEFING_ITEMS.map((item, i) => (
            <div key={i} className="p-2 rounded-m border border-z-line bg-z-input">
              <p className="text-[11px] font-medium text-z-txt-01">{item.target}</p>
              <p className="text-[11px] text-z-txt-02 mt-0.5">{item.insight}</p>
              <p className="text-[11px] text-z-blue-50 mt-0.5">→ {item.action}</p>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onAIBriefingClick?.(item);
                }}
                className="mt-2 w-full py-1.5 px-2 rounded-m text-[11px] font-medium bg-z-blue-10 text-z-blue-50 hover:bg-z-blue-20 border border-z-blue-40/50 transition-colors"
              >
                상세 분석 보기 →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 4. 작업 예정 일정 */}
      <section className="p-3 bg-white/95">
        <h3 className="text-xs font-semibold text-z-txt-01 mb-2">작업 예정 일정</h3>
        <div className="space-y-1">
          {scheduleData.map((item) => (
            <div
              key={item.id}
              onClick={() => onScheduleClick?.(item.entityId)}
              className="flex items-center gap-2 p-2 rounded-m hover:bg-z-input cursor-pointer transition-colors"
            >
              <span className="text-[11px] font-medium text-z-txt-03 w-10 shrink-0">{item.time}</span>
              <span className="flex-1 text-xs text-z-txt-02 truncate">{item.title}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded shrink-0 ${
                  item.status === 'in-progress'
                    ? 'bg-z-blue-10 text-z-blue-50'
                    : item.status === 'completed'
                      ? 'bg-z-input text-z-txt-02'
                      : 'bg-z-blue-10/70 text-z-txt-02'
                }`}
              >
                {item.status === 'in-progress' ? '진행중' : item.status === 'completed' ? '완료' : '대기'}
              </span>
            </div>
          ))}
        </div>
      </section>
    </aside>
  );
}
