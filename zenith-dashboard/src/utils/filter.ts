import type { AdEntity } from '../types';

export interface FilterState {
  managerAccount: string;
  /** Multi-select: empty = no filter (all) */
  advertisers: string[];
  /** Multi-select: empty = no filter (all) */
  media: string[];
  /** Multi-select: empty = no filter (all) */
  status: string[];
  period: string;
  searchQuery: string;
  /** 내 광고주: limit advertiser candidates to user's advertisers */
  myAdvertisersOnly?: boolean;
}

export function filterAdEntities(data: AdEntity[], filters: FilterState): AdEntity[] {
  return data.filter((row) => {
    if (filters.managerAccount && filters.managerAccount !== '전체' && row.managerAccount !== filters.managerAccount) {
      return false;
    }
    const advList = filters.advertisers ?? [];
    if (advList.length > 0 && !advList.includes(row.advertiser)) return false;
    const medList = filters.media ?? [];
    if (medList.length > 0 && !medList.includes(row.media)) return false;
    const stList = filters.status ?? [];
    if (stList.length > 0 && !stList.includes(row.status)) return false;
    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      if (
        !row.name.toLowerCase().includes(q) &&
        !row.advertiser.toLowerCase().includes(q) &&
        !row.media.toLowerCase().includes(q)
      ) {
        return false;
      }
    }
    return true;
  });
}
