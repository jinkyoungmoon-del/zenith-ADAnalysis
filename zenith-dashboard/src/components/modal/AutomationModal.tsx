import { useState } from 'react';

interface AutomationModalProps {
  open: boolean;
  onClose: () => void;
  onRegister?: () => void;
}

const ACTION_OPTIONS = [
  { value: 'ad_on', label: '광고 ON' },
  { value: 'ad_off', label: '광고 OFF' },
  { value: 'budget_adjust', label: '예산 조정' },
  { value: 'bid_adjust', label: '입찰가 조정' },
  { value: 'alert', label: '알림 발송' },
];

const WEEKDAYS = [
  { value: 'mon', label: '월' },
  { value: 'tue', label: '화' },
  { value: 'wed', label: '수' },
  { value: 'thu', label: '목' },
  { value: 'fri', label: '금' },
  { value: 'sat', label: '토' },
  { value: 'sun', label: '일' },
];

const TIME_SLOTS = Array.from({ length: 24 }, (_, i) => ({
  value: i,
  label: `${i.toString().padStart(2, '0')}:00`,
}));

export function AutomationModal({ open, onClose, onRegister }: AutomationModalProps) {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [selectedDays, setSelectedDays] = useState<Set<string>>(new Set(['mon', 'tue', 'wed', 'thu', 'fri']));
  const [startTime, setStartTime] = useState(9);
  const [endTime, setEndTime] = useState(18);
  const [actionType, setActionType] = useState('ad_on');

  const toggleDay = (day: string) => {
    setSelectedDays((prev) => {
      const next = new Set(prev);
      if (next.has(day)) next.delete(day);
      else next.add(day);
      return next;
    });
  };

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-40 modal-backdrop-enter" onClick={onClose} />
      <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-white rounded-m shadow-xl z-50 p-6 modal-enter border border-z-line max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-z-line">
          <div>
            <h3 className="text-lg font-semibold text-z-txt-01">자동화 룰 등록</h3>
            <p className="text-sm text-z-txt-03 mt-0.5">조건에 따라 자동으로 액션을 실행합니다</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-m hover:bg-z-input text-z-txt-03 hover:text-z-txt-01 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-z-txt-02 mb-1.5">트리거 조건</label>
            <select className="w-full h-10 px-3 rounded-m border border-z-line bg-z-input text-sm focus:outline-none focus:ring-1 focus:ring-z-blue-40 focus:border-z-blue-40">
              <option>CPA 목표 초과 시</option>
              <option>예산 80% 소진 시</option>
              <option>ROAS 목표 미달 시</option>
              <option>CTR 급감 시</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-z-txt-02 mb-1.5">실행 액션</label>
            <select
              value={actionType}
              onChange={(e) => setActionType(e.target.value)}
              className="w-full h-10 px-3 rounded-m border border-z-line bg-z-input text-sm focus:outline-none focus:ring-1 focus:ring-z-blue-40 focus:border-z-blue-40"
            >
              {ACTION_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-z-txt-02 mb-1.5">시작일</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full h-10 px-3 rounded-m border border-z-line bg-z-input text-sm focus:outline-none focus:ring-1 focus:ring-z-blue-40 focus:border-z-blue-40"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-z-txt-02 mb-1.5">종료일</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full h-10 px-3 rounded-m border border-z-line bg-z-input text-sm focus:outline-none focus:ring-1 focus:ring-z-blue-40 focus:border-z-blue-40"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-z-txt-02 mb-1.5">운영 요일</label>
            <select
              onChange={(e) => {
                const v = e.target.value;
                if (v === 'weekdays') setSelectedDays(new Set(['mon', 'tue', 'wed', 'thu', 'fri']));
                else if (v === 'weekends') setSelectedDays(new Set(['sat', 'sun']));
                else if (v === 'all') setSelectedDays(new Set(WEEKDAYS.map((d) => d.value)));
              }}
              className="w-full h-10 px-3 rounded-m border border-z-line bg-z-input text-sm focus:outline-none focus:ring-1 focus:ring-z-blue-40 focus:border-z-blue-40 mb-2"
            >
              <option value="">직접 선택</option>
              <option value="weekdays">평일만 (월~금)</option>
              <option value="weekends">주말만 (토, 일)</option>
              <option value="all">매일</option>
            </select>
            <div className="flex flex-wrap gap-2">
              {WEEKDAYS.map((d) => (
                <button
                  key={d.value}
                  type="button"
                  onClick={() => toggleDay(d.value)}
                  className={`px-3 py-1.5 rounded-m text-sm font-medium transition-colors ${
                    selectedDays.has(d.value) ? 'bg-z-blue-50 text-white' : 'bg-z-input text-z-txt-02 hover:bg-z-blue-10/50'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-z-txt-02 mb-1.5">시작 시간</label>
              <select
                value={startTime}
                onChange={(e) => setStartTime(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-m border border-z-line bg-z-input text-sm focus:outline-none focus:ring-1 focus:ring-z-blue-40 focus:border-z-blue-40"
              >
                {TIME_SLOTS.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-z-txt-02 mb-1.5">종료 시간</label>
              <select
                value={endTime}
                onChange={(e) => setEndTime(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-m border border-z-line bg-z-input text-sm focus:outline-none focus:ring-1 focus:ring-z-blue-40 focus:border-z-blue-40"
              >
                {TIME_SLOTS.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>
          </div>
          <p className="text-xs text-z-txt-03">
            예: 평일 {startTime}:00~{endTime}:00 운영, 주말 OFF 등
          </p>
          <div>
            <label className="block text-sm font-medium text-z-txt-02 mb-1.5">적용 대상</label>
            <input
              type="text"
              placeholder="선택된 캠페인 또는 전체"
              className="w-full h-10 px-3 rounded-m border border-z-line bg-z-input text-sm placeholder:text-z-txt-03 focus:outline-none focus:ring-1 focus:ring-z-blue-40 focus:border-z-blue-40"
            />
          </div>
        </div>
        <div className="flex gap-3 mt-6 pt-4 border-t border-z-line">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-m border border-z-line bg-white text-z-txt-02 font-medium hover:bg-z-input transition-colors"
          >
            취소
          </button>
          <button
            onClick={() => onRegister?.() ?? onClose()}
            className="flex-1 py-2.5 rounded-m bg-z-blue-50 text-white font-medium hover:bg-z-blue-40 transition-colors"
          >
            룰 등록
          </button>
        </div>
      </div>
    </>
  );
}
