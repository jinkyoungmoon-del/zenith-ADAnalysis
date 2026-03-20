/**
 * Zenith Hierarchy Data Types
 * Normalized types for Campaign, 광고세트 (Adset), 광고 (Ad) and supporting entities.
 * Preserves AS-IS Zenith business semantics.
 */

// =============================================================================
// RAW JSON TYPES (from uploaded files)
// =============================================================================

/** Raw campaign row from Untitled-1.json data array */
export interface RawCampaignRow {
  id?: string;
  name?: string;
  media?: string;
  status?: string;
  company_id?: string;
  company_name?: string;
  customerId?: string;
  customerName?: string;
  budget?: string;
  bidamount?: string;
  bidamount_type?: string;
  biddingStrategyType?: string;
  bid_type?: string;
  impressions?: string | number;
  click?: string | number;
  spend?: string;
  sales?: string;
  unique_total?: string | number;
  margin?: string;
  margin_ratio?: string | number;
  cpc?: string | number;
  ctr?: string | number;
  cpa?: string | number;
  cvr?: string | number;
  create_date?: string;
  memo_cnt?: string;
  auto_cnt?: string;
  metrics?: string;
  class?: string;
  campaign_bidamount?: string;
}

/** Raw adset row from Untitled-1.1.json data array */
export interface RawAdsetRow extends RawCampaignRow {
  campaign_id?: string;
}

/** Raw ad row from Untitled-1.1.1.json data array */
export interface RawAdRow extends RawAdsetRow {
  adset_id?: string;
  approval_status?: string;
  policyTopic?: string;
  thumbnail?: string;
  assets?: string;
  landingUrl?: string;
  code?: string;
}

/** Raw campaign payload: { total, data } */
export interface RawCampaignPayload {
  total?: Record<string, unknown>;
  data?: RawCampaignRow[];
}

/** Raw adset payload: { total, data } */
export interface RawAdsetPayload {
  total?: Record<string, unknown>;
  data?: RawAdsetRow[];
}

/** Raw ad payload: { total, data } */
export interface RawAdPayload {
  total?: Record<string, unknown>;
  data?: RawAdRow[];
}

/** Raw manager account from Untitled-2.json (structure for adapter input) */
export interface RawManagerAccountRow {
  manageCustomer?: string;
  name?: string;
  team?: string;
}

/** Raw advertiser from Untitled-4.json (structure for adapter input) */
export interface RawAdvertiserRow {
  company_id?: string;
  company_name?: string;
}

/** Raw media account summary from Untitled-3.json */
export interface RawMediaAccountSummary {
  media?: string;
  media_account_name?: string;
  media_account_id?: string;
  status?: string;
  isAdminStop?: string;
  is_exposed?: string;
  db_count?: number;
  db_sum?: number | string;
  date_count?: string;
  db_ratio?: number;
  over?: string;
  approved_limited?: string;
}

// =============================================================================
// STATUS METADATA (preserved for UI badges/filters)
// =============================================================================

export type ZenithEntityStatus = 'ON' | 'OFF';

/** Status metadata preserved from raw JSON */
export interface ZenithStatusMeta {
  status: ZenithEntityStatus;
  class?: string;
  approvalStatus?: string;
  approvedLimited?: string;
  over?: string;
  isExposed?: string;
  isAdminStop?: string;
}

// =============================================================================
// SHARED METRICS (Zenith columns - normalized numbers)
// =============================================================================

export interface ZenithMetrics {
  budget: number;
  bidPrice: number;
  campaignBidAmount: number;
  currentDb: number;
  effectiveDb: number;
  spend: number;
  revenue: number;
  profitRate: number;
  sales: number;
  impressions: number;
  clicks: number;
  cpc: number;
  ctr: number;
  dbConversionRate: number;
}

// =============================================================================
// NORMALIZED ENTITY TYPES
// =============================================================================

/** Shared fields across campaign, adset, ad */
export interface ZenithEntityBase extends ZenithMetrics, ZenithStatusMeta {
  id: string;
  name: string;
  media: string;
  companyId: string;
  advertiser: string;
  customerId: string;
  customerName: string;
  createDate: string;
  memoCnt: number;
  autoCnt: number;
}

/** Normalized campaign row (Untitled-1) */
export interface CampaignRow extends ZenithEntityBase {
  entityLevel: 'campaign';
}

/** Normalized 광고세트 row (Untitled-1.1) */
export interface AdsetRow extends ZenithEntityBase {
  entityLevel: 'adset';
  campaignId: string;
}

/** Normalized 광고 row (Untitled-1.1.1) */
export interface AdRow extends ZenithEntityBase {
  entityLevel: 'ad';
  campaignId: string;
  adsetId: string;
  approvalStatus?: string;
  policyTopic?: string;
  thumbnail?: string;
  assets?: string;
  landingUrl?: string;
  code?: string;
}

/** Normalized manager account (Untitled-2) */
export interface ManagerAccount {
  manageCustomer: string;
  name: string;
  team: string;
}

/** Normalized advertiser (Untitled-4) */
export interface Advertiser {
  companyId: string;
  companyName: string;
}

/** Normalized media account summary (Untitled-3) */
export interface MediaAccountSummary {
  media: string;
  mediaAccountName: string;
  mediaAccountId: string;
  status: string;
  isAdminStop: string;
  isExposed: string;
  dbCount: number;
  dbSum: number;
  dateCount: number;
  dbRatio: number;
  over: string;
  approvedLimited: string;
}
