import type { ScheduleItem } from '../types';
import { getHierarchyData } from './zenithHierarchyStore';

const campaignIds = getHierarchyData().campaigns.map((r) => r.id);

export const scheduleData: ScheduleItem[] = [
  { id: '1', title: '예산 조정 검토', time: '14:00', status: 'pending', entityId: campaignIds[4] ?? '' },
  { id: '2', title: '광고주 주간 리포트 발송', time: '15:30', status: 'pending', entityId: campaignIds[0] ?? '' },
  { id: '3', title: '신규 광고 크리에이티브 업로드', time: '16:00', status: 'in-progress', entityId: campaignIds[1] ?? '' },
  { id: '4', title: '매체별 성과 분석 회의', time: '17:00', status: 'pending' },
];
