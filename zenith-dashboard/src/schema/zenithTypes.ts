/**
 * Zenith Data Mapping - TypeScript Types
 * Preserves AS-IS business meaning from uploaded JSON.
 */

// =============================================================================
// RAW JSON TYPES (from uploaded files)
// =============================================================================

/** Raw row from Untitled-1.json data array. Fields may be string or number. */
export interface RawTableRow {
  auto_cnt?: string;
  company_id?: string;
  company_name?: string;
  customerName?: string;
  customerId?: string;
  media?: string;
  id?: string;
  name?: string;
  memo_cnt?: string;
  status?: string;
  budget?: string;
  bidamount?: string;
  bidamount_type?: string;
  biddingStrategyType?: string;
  bid_type?: string;
  impressions?: string;
  click?: string;
  spend?: string;
  sales?: string;
  unique_total?: string | number;
  margin?: string;
  create_date?: string;
  metrics?: string;
  margin_ratio?: string | number;
  cpc?: string | number;
  ctr?: string | number;
  cpa?: string | number;
  cvr?: string | number;
  class?: string;
  campaign_bidamount?: string;
}

/** Raw total/KPI from Untitled-1.json total object */
export interface RawTotal {
  impressions?: string;
  click?: string;
  spend?: string;
  margin?: string;
  unique_total?: number;
  sales?: string;
  budget?: string;
  bidamount?: string;
  cpc?: number;
  ctr?: number;
  cpa?: number;
  cvr?: number;
  margin_ratio?: number;
  expect_db?: number;
  avg_cpc?: string;
  avg_cpa?: string;
  avg_cvr?: number;
  avg_ctr?: number;
  avg_margin_ratio?: number;
}

/** Raw manager account from Untitled-2.json */
export interface RawManagerAccount {
  manageCustomer: string;
  name: string;
  team: string;
}

/** Raw media account summary from Untitled-3.json */
export interface RawMediaAccount {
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

/** Raw advertiser from Untitled-4.json */
export interface RawAdvertiser {
  company_id: string;
  company_name: string;
}

// =============================================================================
// NORMALIZED ZENITH TYPES (AS-IS schema)
// =============================================================================

/** AS-IS Zenith table row - all primary columns as numbers/strings */
export interface ZenithTableRow {
  id: string;
  media: string;
  title: string;
  status: ZenithStatus;
  budget: number;
  bidPrice: number;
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
  advertiser: string;
  companyId: string;
  customerId: string;
  customerName: string;
  createDate: string;
}

/** Zenith status - unified from raw ON/OFF */
export type ZenithStatus = 'ON' | 'OFF';

/** Optional/supporting fields kept for UI badges and filters */
export interface ZenithSupportingFields {
  memoCnt: number;
  autoCnt: number;
  approvedLimited?: string;
  over?: string;
  isExposed?: string;
}

/** Full normalized row = primary + supporting */
export interface ZenithRow extends ZenithTableRow, ZenithSupportingFields {}

/** Normalized KPI totals for header/summary */
export interface ZenithKpiTotal {
  totalCount: number;
  budget: number;
  spend: number;
  revenue: number;
  sales: number;
  impressions: number;
  clicks: number;
  effectiveDb: number;
  avgCpc: number;
  avgCpa: number;
  avgCtr: number;
  avgCvr: number;
  profitRate: number;
  expectDb: number;
}

/** Filter option for 광고주 (advertiser) dropdown */
export interface ZenithAdvertiserOption {
  companyId: string;
  companyName: string;
}

/** Filter option for 담당자 (manager) dropdown */
export interface ZenithManagerOption {
  manageCustomer: string;
  name: string;
  team: string;
}

/** Filter option for 매체 (media) dropdown */
export interface ZenithMediaOption {
  media: string;
}

/** Filter option for 상태 (status) dropdown */
export interface ZenithStatusOption {
  status: ZenithStatus;
}
