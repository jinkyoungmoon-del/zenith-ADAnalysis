/**
 * Zenith Hierarchy Data Store
 * Loads campaign, adset, ad data and provides rows per tab + filter options.
 */

import campaignDataJson from './raw/campaignData.json';
import adsetDataJson from './raw/adsetData.json';
import adDataJson from './raw/adData.json';
import managerAccountsJson from './raw/managerAccounts.json';
import advertisersJson from './raw/advertisers.json';
import mediaAccountsJson from './raw/mediaAccounts.json';
import {
  adaptCampaignPayload,
  adaptAdsetPayload,
  adaptAdPayload,
  adaptManagerAccountPayload,
  adaptAdvertiserPayload,
  adaptMediaAccountSummaryPayload,
} from './adapters/zenithHierarchyAdapters';
import type {
  RawCampaignPayload,
  RawAdsetPayload,
  RawAdPayload,
  RawManagerAccountRow,
  RawAdvertiserRow,
  RawMediaAccountSummary,
} from '../schema/zenithHierarchyTypes';
import { hierarchyRowToTableRow } from '../utils/zenithTable';
import type { CampaignRow, AdsetRow, AdRow } from '../schema/zenithHierarchyTypes';
import type { ZenithTableRow } from '../utils/zenithTable';
import type { HierarchyTab } from '../types';

// -----------------------------------------------------------------------------
// Load and normalize at module init
// -----------------------------------------------------------------------------

const campaignPayload = campaignDataJson as RawCampaignPayload;
const adsetPayload = adsetDataJson as RawAdsetPayload;
const adPayload = adDataJson as RawAdPayload;
const rawManagerAccounts = managerAccountsJson as RawManagerAccountRow[];
const rawAdvertisers = advertisersJson as RawAdvertiserRow[];
const rawMediaAccounts = mediaAccountsJson as RawMediaAccountSummary[];

const campaigns: CampaignRow[] = adaptCampaignPayload(campaignPayload);
const adsets: AdsetRow[] = adaptAdsetPayload(adsetPayload);
const ads: AdRow[] = adaptAdPayload(adPayload);
const managerAccounts = adaptManagerAccountPayload(rawManagerAccounts);
const advertisers = adaptAdvertiserPayload(rawAdvertisers);
adaptMediaAccountSummaryPayload(rawMediaAccounts); // loaded for future use

// -----------------------------------------------------------------------------
// Filter options from normalized data
// -----------------------------------------------------------------------------

const MEDIA_LABELS: Record<string, string> = {
  google: '구글',
  tiktok: '틱톡',
  facebook: '페이스북',
  kakao: '카카오',
};

function getDistinctMedia(): string[] {
  const seen = new Set<string>();
  for (const r of [...campaigns, ...adsets, ...ads]) {
    const m = (r.media ?? '').trim();
    if (m && !seen.has(m)) seen.add(m);
  }
  return Array.from(seen).sort((a, b) => a.localeCompare(b));
}

function getDistinctStatus(): string[] {
  const seen = new Set<string>();
  for (const r of [...campaigns, ...adsets, ...ads]) {
    const s = r.status ?? 'ON';
    if (!seen.has(s)) seen.add(s);
  }
  return Array.from(seen);
}

// -----------------------------------------------------------------------------
// Store API
// -----------------------------------------------------------------------------

/**
 * Get table rows for the given hierarchy tab.
 */
export function getHierarchyTableRows(tab: HierarchyTab): ZenithTableRow[] {
  switch (tab) {
    case 'campaign':
      return campaigns.map((r) => hierarchyRowToTableRow(r));
    case 'adset':
      return adsets.map((r) => hierarchyRowToTableRow(r));
    case 'ad':
      return ads.map((r) => hierarchyRowToTableRow(r));
    default:
      return campaigns.map((r) => hierarchyRowToTableRow(r));
  }
}

/**
 * Get filter options for Zenith filters.
 * - 매니저 계정: manager account JSON (name)
 * - 광고주: advertiser JSON (companyName)
 * - 매체: distinct media from normalized data
 * - 상태: distinct status from normalized data
 */
export function getHierarchyFilterOptions(myAdvertisersOnly?: boolean, favoriteAdvertisers: string[] = []) {
  const mediaValues = getDistinctMedia();
  const mediaOptions: { value: string; label: string }[] = mediaValues.map((v) => ({
    value: v,
    label: MEDIA_LABELS[v] ?? v,
  }));
  const advertiserNames = myAdvertisersOnly && favoriteAdvertisers.length > 0
    ? favoriteAdvertisers
    : advertisers.map((a) => a.companyName).filter(Boolean);
  const advertiserOptions: { value: string; label: string }[] = advertiserNames.map((n) => ({
    value: n,
    label: n,
  }));
  const statusValues = getDistinctStatus();
  const statusOptions: { value: string; label: string }[] = statusValues.map((v) => ({
    value: v,
    label: v,
  }));
  return {
    managers: ['전체', ...managerAccounts.map((m) => m.name).filter(Boolean)],
    advertiserOptions,
    mediaOptions,
    statusOptions,
    period: ['오늘', '어제', '최근 7일', '최근 30일', '직접 설정'],
  };
}

/**
 * Get raw hierarchy data for helpers (campaigns, adsets, ads).
 */
export function getHierarchyData() {
  return { campaigns, adsets, ads };
}

const MEDIA_LABELS_PANEL: Record<string, string> = {
  google: '구글',
  tiktok: '틱톡',
  facebook: '페이스북',
  kakao: '카카오',
};

export interface AdvertiserPanelItem {
  name: string;
  count: number;
  spend: number;
  status: 'ON' | 'OFF';
  /** Mock: current | target for badge e.g. "26 | 40" */
  badgeCurrent: number;
  badgeTarget: number;
  /** Media keys this advertiser has data in */
  media: string[];
}

/**
 * Get advertiser list for the left panel.
 * - When myAdvertisersOnly: only favoriteAdvertisers that exist in data
 * - When not: all advertisers from hierarchy data (saved ones first)
 */
export function getAdvertisersForPanel(myAdvertisersOnly: boolean, favoriteAdvertisers: string[] = []): AdvertiserPanelItem[] {
  const allRows: ZenithTableRow[] = [
    ...campaigns.map((r) => hierarchyRowToTableRow(r)),
    ...adsets.map((r) => hierarchyRowToTableRow(r)),
    ...ads.map((r) => hierarchyRowToTableRow(r)),
  ];
  const byAdvertiser = new Map<string, { count: number; spend: number; onCount: number; offCount: number; effectiveDb: number; media: Set<string> }>();
  for (const row of allRows) {
    const adv = row.advertiser?.trim() || '';
    if (!adv) continue;
    if (myAdvertisersOnly && favoriteAdvertisers.length > 0 && !favoriteAdvertisers.includes(adv)) continue;
    const existing = byAdvertiser.get(adv) ?? { count: 0, spend: 0, onCount: 0, offCount: 0, effectiveDb: 0, media: new Set<string>() };
    existing.count += 1;
    existing.spend += row.spend || 0;
    existing.effectiveDb += row.effectiveDb || 0;
    if (row.media) existing.media.add(row.media);
    if (row.status === 'ON') existing.onCount += 1;
    else existing.offCount += 1;
    byAdvertiser.set(adv, existing);
  }
  const allNames = [...new Set(allRows.map((r) => r.advertiser).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  const names = myAdvertisersOnly && favoriteAdvertisers.length > 0
    ? favoriteAdvertisers.filter((n) => byAdvertiser.has(n))
    : [...favoriteAdvertisers.filter((n) => byAdvertiser.has(n)), ...allNames.filter((n) => !favoriteAdvertisers.includes(n))];
  return names.map((name) => {
    const agg = byAdvertiser.get(name) ?? { count: 0, spend: 0, onCount: 0, offCount: 0, effectiveDb: 0, media: new Set<string>() };
    const status: 'ON' | 'OFF' = agg.onCount >= agg.offCount ? 'ON' : 'OFF';
    const badgeCurrent = Math.min(99, Math.round(agg.effectiveDb / 100) || agg.count);
    const badgeTarget = Math.max(40, Math.ceil((agg.effectiveDb || agg.count * 100) / 1000) * 10);
    return {
      name,
      count: agg.count,
      spend: agg.spend,
      status,
      badgeCurrent,
      badgeTarget,
      media: Array.from(agg.media),
    };
  });
}

/** Get advertisers grouped by media for panel sections */
export function getAdvertisersByMedia(myAdvertisersOnly: boolean): { media: string; label: string; advertisers: AdvertiserPanelItem[] }[] {
  const all = getAdvertisersForPanel(myAdvertisersOnly);
  const mediaOrder = ['google', 'tiktok', 'facebook', 'kakao'];
  const byMedia = new Map<string, AdvertiserPanelItem[]>();
  for (const m of mediaOrder) byMedia.set(m, []);
  for (const a of all) {
    if (a.media.length === 0) byMedia.get('google')!.push(a);
    for (const m of a.media) {
      if (byMedia.has(m)) byMedia.get(m)!.push(a);
    }
  }
  return mediaOrder.map((m) => ({
    media: m,
    label: MEDIA_LABELS_PANEL[m] ?? m,
    advertisers: byMedia.get(m) ?? [],
  }));
}

/**
 * Find an entity by ID across all hierarchy tabs.
 * Returns the tab and table row if found; null otherwise.
 * Used for right-panel (alerts/schedule) linkage when entity may be in a different tab.
 */
export function findEntityById(entityId: string): { tab: HierarchyTab; row: ZenithTableRow } | null {
  if (!entityId) return null;
  const c = campaigns.find((r) => r.id === entityId);
  if (c) return { tab: 'campaign', row: hierarchyRowToTableRow(c) };
  const a = adsets.find((r) => r.id === entityId);
  if (a) return { tab: 'adset', row: hierarchyRowToTableRow(a) };
  const ad = ads.find((r) => r.id === entityId);
  if (ad) return { tab: 'ad', row: hierarchyRowToTableRow(ad) };
  return null;
}
