/**
 * Zenith Hierarchy Helpers
 * Pure functions for traversing Campaign > 광고세트 > 광고 relationships.
 */

import type { CampaignRow, AdsetRow, AdRow } from '../schema/zenithHierarchyTypes';

// =============================================================================
// CAMPAIGN CHILDREN
// =============================================================================

/**
 * Get all 광고세트 (adsets) that belong to a campaign.
 */
export function getCampaignChildrenAdsets(
  campaignId: string,
  adsets: AdsetRow[]
): AdsetRow[] {
  if (!campaignId) return [];
  return adsets.filter((a) => a.campaignId === campaignId);
}

/**
 * Get all 광고 (ads) that belong to a campaign (direct children).
 */
export function getCampaignChildrenAds(
  campaignId: string,
  ads: AdRow[]
): AdRow[] {
  if (!campaignId) return [];
  return ads.filter((a) => a.campaignId === campaignId);
}

// =============================================================================
// ADSET PARENT & CHILDREN
// =============================================================================

/**
 * Get the parent campaign of an 광고세트.
 */
export function getAdsetParentCampaign(
  adsetId: string,
  campaigns: CampaignRow[],
  adsets: AdsetRow[]
): CampaignRow | null {
  const adset = adsets.find((a) => a.id === adsetId);
  if (!adset?.campaignId) return null;
  return campaigns.find((c) => c.id === adset.campaignId) ?? null;
}

/**
 * Get all 광고 (ads) that belong to an 광고세트.
 */
export function getAdsetChildrenAds(
  adsetId: string,
  ads: AdRow[]
): AdRow[] {
  if (!adsetId) return [];
  return ads.filter((a) => a.adsetId === adsetId);
}

// =============================================================================
// AD PARENTS
// =============================================================================

/**
 * Get the parent campaign and 광고세트 of an 광고.
 */
export function getAdParents(
  adId: string,
  campaigns: CampaignRow[],
  adsets: AdsetRow[],
  ads: AdRow[]
): { campaign: CampaignRow | null; adset: AdsetRow | null } {
  const ad = ads.find((a) => a.id === adId);
  if (!ad) {
    return { campaign: null, adset: null };
  }
  const campaign = ad.campaignId
    ? (campaigns.find((c) => c.id === ad.campaignId) ?? null)
    : null;
  const adset = ad.adsetId
    ? (adsets.find((a) => a.id === ad.adsetId) ?? null)
    : null;
  return { campaign, adset };
}
