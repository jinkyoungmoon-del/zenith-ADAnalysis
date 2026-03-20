import type { AIBriefingItem } from '../components/drawer/AIBriefingDetailDrawer';

export const AI_BRIEFING_ITEMS: AIBriefingItem[] = [
  {
    target: '라이브치과병원 · 캠페인 A',
    targetBreakdown: {
      advertiser: '라이브치과병원',
      campaign: '[병원]라이브치과_인천점>12287>80000>ger>0319_345만원',
    },
    title: 'CTR 목표 초과 달성 캠페인',
    insight: 'CTR 목표 초과 달성 중 (+12%)',
    evidence: [
      '최근 7일 CTR 1.12% (목표 1.0% 대비 +12%)',
      '노출수 182회, 클릭 2회',
      '입찰가 5만원 유지 중',
    ],
    action: '입찰가 소폭 상향 검토',
    relatedMetrics: ['CTR 1.12%', '노출 182', '클릭 2'],
    relatedIds: {
      campaignId: '23670549737',
      adsetId: '194913594416',
    },
  },
  {
    target: '나인비뇨의학과의원 · 전체',
    targetBreakdown: {
      advertiser: '나인비뇨의학과의원',
    },
    title: 'CPA 목표 초과 광고주',
    insight: 'CPA 목표 대비 8% 초과',
    evidence: [
      '전체 캠페인 평균 CPA 42,000원 (목표 39,000원)',
      '틱톡 매체 비중 65%',
      '타겟팅 세그먼트별 편차 존재',
    ],
    action: '타겟팅 재조정 권장',
    relatedMetrics: ['CPA 42,000원', '수익률 88%'],
    relatedIds: {
      campaignId: '1858901545568433',
      adsetId: '1858901545570497',
    },
  },
  {
    target: '전체',
    targetBreakdown: {},
    title: '전체 수익률 개선',
    insight: '오늘 수익률 전일 대비 +5.2%',
    evidence: [
      '전체 매체 수익률 36.8%',
      '전일 대비 +5.2%p 상승',
      'DB단가 안정적 유지',
    ],
    action: '현재DB단가 모니터링 유지',
    relatedMetrics: ['수익률 36.8%', '전일 대비 +5.2%p'],
  },
];
