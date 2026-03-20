/**
 * Zenith Hierarchy Adapters
 * Transforms raw JSON into normalized Campaign, Adset, Ad, and supporting types.
 * Preserves Zenith business semantics and status metadata.
 */

import { parseNumeric, parseInteger } from '../../schema/zenithNormalize';
import type {
  RawCampaignRow,
  RawAdsetRow,
  RawAdRow,
  RawCampaignPayload,
  RawAdsetPayload,
  RawAdPayload,
  RawManagerAccountRow,
  RawAdvertiserRow,
  RawMediaAccountSummary,
  CampaignRow,
  AdsetRow,
  AdRow,
  ManagerAccount,
  Advertiser,
  MediaAccountSummary,
  ZenithEntityStatus,
  ZenithStatusMeta,
} from '../../schema/zenithHierarchyTypes';

// =============================================================================
// STATUS NORMALIZATION
// =============================================================================

function mapStatus(raw: string | undefined): ZenithEntityStatus {
  const s = String(raw ?? '').toUpperCase();
  return s === 'OFF' ? 'OFF' : 'ON';
}

function mapStatusMeta(raw: {
  status?: string;
  class?: string;
  approval_status?: string;
  approved_limited?: string;
  over?: string;
  is_exposed?: string;
  isAdminStop?: string;
}): ZenithStatusMeta {
  return {
    status: mapStatus(raw.status),
    class: raw.class && String(raw.class).trim() ? String(raw.class) : undefined,
    approvalStatus: raw.approval_status && String(raw.approval_status).trim() ? String(raw.approval_status) : undefined,
    approvedLimited: raw.approved_limited && String(raw.approved_limited).trim() ? String(raw.approved_limited) : undefined,
    over: raw.over && String(raw.over).trim() ? String(raw.over) : undefined,
    isExposed: raw.is_exposed && String(raw.is_exposed).trim() ? String(raw.is_exposed) : undefined,
    isAdminStop: raw.isAdminStop && String(raw.isAdminStop).trim() ? String(raw.isAdminStop) : undefined,
  };
}

// =============================================================================
// SHARED METRICS EXTRACTION
// =============================================================================

function mapMetrics(raw: RawCampaignRow | RawAdsetRow | RawAdRow) {
  const bidPrice = parseNumeric(raw.bidamount);
  const campaignBidAmount = parseNumeric(raw.campaign_bidamount ?? raw.bidamount);
  return {
    budget: parseNumeric(raw.budget),
    bidPrice,
    campaignBidAmount: campaignBidAmount || bidPrice,
    currentDb: parseNumeric(raw.cpa),
    effectiveDb: parseInteger(raw.unique_total),
    spend: parseNumeric(raw.spend),
    revenue: parseNumeric(raw.margin),
    profitRate: parseNumeric(raw.margin_ratio),
    sales: parseNumeric(raw.sales),
    impressions: parseInteger(raw.impressions),
    clicks: parseInteger(raw.click),
    cpc: parseNumeric(raw.cpc),
    ctr: parseNumeric(raw.ctr),
    dbConversionRate: parseNumeric(raw.cvr),
  };
}

function mapEntityBase(raw: RawCampaignRow | RawAdsetRow | RawAdRow) {
  const metrics = mapMetrics(raw);
  const statusMeta = mapStatusMeta(raw);
  return {
    id: String(raw?.id ?? ''),
    name: String(raw?.name ?? ''),
    media: String(raw?.media ?? ''),
    companyId: String(raw?.company_id ?? ''),
    advertiser: String(raw?.company_name ?? ''),
    customerId: String(raw?.customerId ?? ''),
    customerName: String(raw?.customerName ?? ''),
    createDate: String(raw?.create_date ?? ''),
    memoCnt: parseInteger(raw?.memo_cnt),
    autoCnt: parseInteger(raw?.auto_cnt),
    ...metrics,
    ...statusMeta,
  };
}

// =============================================================================
// CAMPAIGN ADAPTER
// =============================================================================

/**
 * Adapt a raw campaign row to CampaignRow.
 */
export function adaptCampaignRow(raw: RawCampaignRow): CampaignRow {
  const base = mapEntityBase(raw);
  return {
    ...base,
    entityLevel: 'campaign',
  };
}

/**
 * Adapt campaign JSON payload to CampaignRow[].
 */
export function adaptCampaignPayload(payload: RawCampaignPayload): CampaignRow[] {
  const rows = payload?.data ?? [];
  return rows.map((r) => adaptCampaignRow(r as RawCampaignRow));
}

// =============================================================================
// ADSET ADAPTER
// =============================================================================

/**
 * Adapt a raw adset row to AdsetRow.
 */
export function adaptAdsetRow(raw: RawAdsetRow): AdsetRow {
  const base = mapEntityBase(raw);
  return {
    ...base,
    entityLevel: 'adset',
    campaignId: String(raw?.campaign_id ?? ''),
  };
}

/**
 * Adapt adset JSON payload to AdsetRow[].
 */
export function adaptAdsetPayload(payload: RawAdsetPayload): AdsetRow[] {
  const rows = payload?.data ?? [];
  return rows.map((r) => adaptAdsetRow(r as RawAdsetRow));
}

// =============================================================================
// AD ADAPTER
// =============================================================================

/**
 * Adapt a raw ad row to AdRow.
 */
export function adaptAdRow(raw: RawAdRow): AdRow {
  const base = mapEntityBase(raw);
  return {
    ...base,
    entityLevel: 'ad',
    campaignId: String(raw?.campaign_id ?? ''),
    adsetId: String(raw?.adset_id ?? ''),
    approvalStatus: raw.approval_status && String(raw.approval_status).trim() ? String(raw.approval_status) : undefined,
    policyTopic: raw.policyTopic && String(raw.policyTopic).trim() ? String(raw.policyTopic) : undefined,
    thumbnail: raw.thumbnail && String(raw.thumbnail).trim() ? String(raw.thumbnail) : undefined,
    assets: raw.assets && String(raw.assets).trim() ? String(raw.assets) : undefined,
    landingUrl: raw.landingUrl && String(raw.landingUrl).trim() ? String(raw.landingUrl) : undefined,
    code: raw.code && String(raw.code).trim() ? String(raw.code) : undefined,
  };
}

/**
 * Adapt ad JSON payload to AdRow[].
 */
export function adaptAdPayload(payload: RawAdPayload): AdRow[] {
  const rows = payload?.data ?? [];
  return rows.map((r) => adaptAdRow(r as RawAdRow));
}

// =============================================================================
// MANAGER ACCOUNT ADAPTER
// =============================================================================

/**
 * Adapt raw manager account JSON to ManagerAccount[].
 */
export function adaptManagerAccountPayload(raw: RawManagerAccountRow[]): ManagerAccount[] {
  return (raw ?? []).map((m) => ({
    manageCustomer: String(m?.manageCustomer ?? ''),
    name: String(m?.name ?? ''),
    team: String(m?.team ?? ''),
  }));
}

// =============================================================================
// ADVERTISER ADAPTER
// =============================================================================

/**
 * Adapt raw advertiser JSON to Advertiser[].
 */
export function adaptAdvertiserPayload(raw: RawAdvertiserRow[]): Advertiser[] {
  return (raw ?? []).map((a) => ({
    companyId: String(a?.company_id ?? ''),
    companyName: String(a?.company_name ?? ''),
  }));
}

// =============================================================================
// MEDIA ACCOUNT SUMMARY ADAPTER
// =============================================================================

/**
 * Adapt raw media account summary JSON to MediaAccountSummary[].
 * Preserves status metadata: status, isAdminStop, is_exposed, over, approved_limited.
 */
export function adaptMediaAccountSummaryPayload(raw: RawMediaAccountSummary[]): MediaAccountSummary[] {
  return (raw ?? []).map((m) => ({
    media: String(m?.media ?? ''),
    mediaAccountName: String(m?.media_account_name ?? ''),
    mediaAccountId: String(m?.media_account_id ?? ''),
    status: String(m?.status ?? ''),
    isAdminStop: String(m?.isAdminStop ?? ''),
    isExposed: String(m?.is_exposed ?? ''),
    dbCount: typeof m?.db_count === 'number' ? m.db_count : parseInteger(m?.db_count),
    dbSum: parseNumeric(m?.db_sum),
    dateCount: parseInteger(m?.date_count),
    dbRatio: typeof m?.db_ratio === 'number' ? m.db_ratio : parseNumeric(m?.db_ratio),
    over: String(m?.over ?? ''),
    approvedLimited: String(m?.approved_limited ?? ''),
  }));
}
