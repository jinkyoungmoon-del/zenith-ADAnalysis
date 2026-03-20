import type { AlertItem } from '../types';
import { getHierarchyData } from './zenithHierarchyStore';

const { campaigns, ads } = getHierarchyData();
const campaignIds = campaigns.map((r) => r.id);
const adIds = ads.map((r) => r.id);

export const alertsData: AlertItem[] = [
  { id: '1', type: 'warning', title: '예산 소진 임박', message: '예산이 90% 소진되었습니다.', timestamp: '10:30', entityId: campaignIds[2] ?? '' },
  { id: '2', type: 'error', title: 'CPA 목표 초과', message: 'CPA가 목표 대비 150% 초과했습니다.', timestamp: '09:15', entityId: campaignIds[6] ?? '' },
  { id: '3', type: 'info', title: '승인 완료', message: '크리에이티브가 승인되었습니다.', timestamp: '11:00', entityId: campaignIds[1] ?? '' },
  { id: '4', type: 'warning', title: '노출 감소', message: '일일 노출이 전일 대비 30% 감소했습니다.', timestamp: '08:45', entityId: campaignIds[4] ?? '' },
  { id: '5', type: 'warning', title: '광고 크리에이티브 검토', message: '제한적 승인 상태입니다.', timestamp: '14:20', entityId: adIds[0] ?? '' },
  { id: '6', type: 'info', title: '광고 노출 이슈', message: '노출이 정상화되었습니다.', timestamp: '15:00', entityId: adIds[2] ?? '' },
];

export function hasNoticeForEntity(entityId: string): boolean {
  return alertsData.some((a) => a.entityId === entityId);
}
