import type { AdEntity } from '../types';
import { ADVERTISERS, MEDIA_LIST, MANAGERS } from './constants';

function randomStatus(): 'positive' | 'negative' | 'notice' {
  const r = Math.random();
  if (r < 0.4) return 'positive';
  if (r < 0.7) return 'negative';
  return 'notice';
}

export function generateCampaigns(): AdEntity[] {
  return Array.from({ length: 12 }, (_, i) => ({
    id: `camp-${i + 1}`,
    name: `캠페인 ${i + 1} - ${ADVERTISERS[i % ADVERTISERS.length]} 프로모션`,
    advertiser: ADVERTISERS[i % ADVERTISERS.length],
    media: MEDIA_LIST[i % MEDIA_LIST.length],
    budget: Math.round((5000000 + Math.random() * 15000000) / 10000) * 10000,
    impressions: Math.floor(100000 + Math.random() * 500000),
    clicks: Math.floor(1000 + Math.random() * 15000),
    ctr: Number((1.5 + Math.random() * 4).toFixed(2)),
    conversions: Math.floor(50 + Math.random() * 500),
    cpa: Math.round(10000 + Math.random() * 50000),
    roas: Number((150 + Math.random() * 200).toFixed(1)),
    goalAchievement: Number((70 + Math.random() * 60).toFixed(1)),
    status: randomStatus(),
    managerAccount: MANAGERS[i % MANAGERS.length],
  }));
}

export const campaignsData = generateCampaigns();
