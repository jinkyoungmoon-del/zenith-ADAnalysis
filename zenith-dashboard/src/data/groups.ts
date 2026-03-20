import type { AdEntity } from '../types';
import { ADVERTISERS, MEDIA_LIST, MANAGERS } from './constants';

function randomStatus(): 'positive' | 'negative' | 'notice' {
  const r = Math.random();
  if (r < 0.4) return 'positive';
  if (r < 0.7) return 'negative';
  return 'notice';
}

export function generateGroups(): AdEntity[] {
  return Array.from({ length: 24 }, (_, i) => ({
    id: `group-${i + 1}`,
    name: `광고그룹 ${i + 1} - 타겟 ${String.fromCharCode(65 + (i % 5))}`,
    advertiser: ADVERTISERS[i % ADVERTISERS.length],
    media: MEDIA_LIST[i % MEDIA_LIST.length],
    budget: Math.round((500000 + Math.random() * 5000000) / 10000) * 10000,
    impressions: Math.floor(10000 + Math.random() * 50000),
    clicks: Math.floor(100 + Math.random() * 2000),
    ctr: Number((1.2 + Math.random() * 5).toFixed(2)),
    conversions: Math.floor(5 + Math.random() * 80),
    cpa: Math.round(15000 + Math.random() * 50000),
    roas: Number((120 + Math.random() * 150).toFixed(1)),
    goalAchievement: Number((60 + Math.random() * 80).toFixed(1)),
    status: randomStatus(),
    managerAccount: MANAGERS[i % MANAGERS.length],
  }));
}

export const groupsData = generateGroups();
