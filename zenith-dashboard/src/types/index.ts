export type StatusType = 'positive' | 'negative' | 'notice';

export type HierarchyTab = 'campaign' | 'adset' | 'ad';

export interface AdEntity {
  id: string;
  name: string;
  advertiser: string;
  media: string;
  budget: number;
  impressions: number;
  clicks: number;
  ctr: number;
  conversions: number;
  cpa: number;
  roas: number;
  goalAchievement: number;
  status: StatusType;
  managerAccount?: string;
}

export interface KpiData {
  budget: number;
  impressions: number;
  clicks: number;
  ctr: number;
  conversions: number;
  cpa: number;
  roas: number;
  goalAchievement: number;
}

export interface AlertItem {
  id: string;
  type: 'warning' | 'error' | 'info';
  title: string;
  message: string;
  timestamp: string;
  entityId?: string;
}

export interface ScheduleItem {
  id: string;
  title: string;
  time: string;
  status: 'pending' | 'in-progress' | 'completed';
  entityId?: string;
}

export interface MemoItem {
  id: string;
  entityId: string;
  content: string;
  createdAt: string;
}

export type ChangeHistoryAction =
  | '메모 추가'
  | '메모 삭제'
  | '메모 수정'
  | '자동화 등록'
  | '상태 변경'
  | '예산 변경'
  | '입찰가 변경';

export interface ChangeHistoryItem {
  id: string;
  entityId: string;
  action: ChangeHistoryAction;
  user: string;
  timestamp: string;
  contentSummary: string;
}
