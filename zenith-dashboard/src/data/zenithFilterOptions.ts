import { getHierarchyFilterOptions } from './zenithHierarchyStore';

export function getZenithFilterOptions(myAdvertisersOnly?: boolean, favoriteAdvertisers: string[] = []) {
  return getHierarchyFilterOptions(myAdvertisersOnly, favoriteAdvertisers);
}
