import type { AdEntity } from '../types';
import { ADVERTISERS, MEDIA_LIST, MANAGERS } from './constants';

function randomStatus(): 'positive' | 'negative' | 'notice' {
  const r = Math.random();
  if (r < 0.4) return 'positive';
  if (r < 0.7) return 'negative';
  return 'notice';
}

export function generateAds(): AdEntity[] {
  return Array.from({ length: 36 }, (_, i) => ({
    id: `ad-${i + 1}`,
    name: `광고 ${i + 1} - 크리에이티브 v${(i % 3) + 1}`,
    advertiser: ADVERTISERS[i % ADVERTISERS.length],
    media: MEDIA_LIST[i % MEDIA_LIST.length],
    budget: Math.round((100000 + Math.random() * 2000000) / 10000) * 10000,
    impressions: Math.floor(1000 + Math.random() * 20000),
    clicks: Math.floor(10 + Math.random() * 500),
    ctr: Number((0.8 + Math.random() * 6).toFixed(2)),
    conversions: Math.floor(1 + Math.random() * 30),
    cpa: Math.round(20000 + Math.random() * 60000),
    roas: Number((100 + Math.random() * 200).toFixed(1)),
    goalAchievement: Number((50 + Math.random() * 100).toFixed(1)),
    status: randomStatus(),
    managerAccount: MANAGERS[i % MANAGERS.length],
  }));
}

export const adsData = generateAds();
