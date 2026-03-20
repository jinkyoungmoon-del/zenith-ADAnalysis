import type { FilterState } from './filter';
import type { ZenithTableRow } from './zenithTable';

export function filterZenithRows(
  data: ZenithTableRow[],
  filters: FilterState,
  favoriteAdvertisers: string[] = []
): ZenithTableRow[] {
  return data.filter((row) => {
    if (filters.myAdvertisersOnly) {
      if (!favoriteAdvertisers.includes(row.advertiser)) return false;
    }
    const advList = filters.advertisers ?? [];
    if (advList.length > 0 && !advList.includes(row.advertiser)) return false;
    const medList = filters.media ?? [];
    if (medList.length > 0 && !medList.includes(row.media)) return false;
    const stList = filters.status ?? [];
    if (stList.length > 0 && !stList.includes(row.status)) return false;
    // Manager filter: no join key in row data; options shown for future use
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
