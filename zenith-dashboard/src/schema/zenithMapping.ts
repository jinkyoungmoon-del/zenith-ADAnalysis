/**
 * Zenith Data Mapping - JSON to AS-IS Column Mapping
 * Maps uploaded JSON fields to normalized Zenith schema.
 */

import { parseNumeric, parseInteger } from './zenithNormalize';
import type {
  RawTableRow,
  RawTotal,
  RawMediaAccount,
  ZenithRow,
  ZenithStatus,
  ZenithKpiTotal,
} from './zenithTypes';

// =============================================================================
// ROW MAPPING: RawTableRow -> ZenithRow
// =============================================================================

/** Map raw status string to ZenithStatus */
function mapStatus(raw: string | undefined): ZenithStatus {
  const s = String(raw ?? '').toUpperCase();
  return s === 'OFF' ? 'OFF' : 'ON';
}

/**
 * Map a raw table row to normalized Zenith row.
 * All numeric fields are normalized via parseNumeric/parseInteger.
 */
export function mapRawRowToZenith(raw: RawTableRow): ZenithRow {
  return {
    id: String(raw?.id ?? ''),
    media: String(raw.media ?? ''),
    title: String(raw.name ?? ''),
    status: mapStatus(raw.status),
    budget: parseNumeric(raw.budget),
    bidPrice: parseNumeric(raw.bidamount),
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
    advertiser: String(raw.company_name ?? ''),
    companyId: String(raw.company_id ?? ''),
    customerId: String(raw.customerId ?? ''),
    customerName: String(raw.customerName ?? ''),
    createDate: String(raw.create_date ?? ''),
    memoCnt: parseInteger(raw.memo_cnt),
    autoCnt: parseInteger(raw.auto_cnt),
  };
}

/**
 * Enrich a Zenith row with optional fields from RawMediaAccount (when joined).
 * Call after mapRawRowToZenith when media account data is available.
 */
export function enrichWithMediaAccount(
  row: ZenithRow,
  account: RawMediaAccount | null
): ZenithRow {
  if (!account) return row;
  return {
    ...row,
    approvedLimited: account.approved_limited || undefined,
    over: account.over || undefined,
    isExposed: account.is_exposed || undefined,
  };
}

// =============================================================================
// TOTAL MAPPING: RawTotal -> ZenithKpiTotal
// =============================================================================

/**
 * Map raw total object to normalized Zenith KPI total.
 */
export function mapRawTotalToKpi(raw: RawTotal, totalCount: number): ZenithKpiTotal {
  return {
    totalCount,
    budget: parseNumeric(raw.budget),
    spend: parseNumeric(raw.spend),
    revenue: parseNumeric(raw.margin),
    sales: parseNumeric(raw.sales),
    impressions: parseInteger(raw.impressions),
    clicks: parseInteger(raw.click),
    effectiveDb: parseInteger(raw.unique_total),
    avgCpc: parseNumeric(raw.avg_cpc),
    avgCpa: parseNumeric(raw.avg_cpa),
    avgCtr: parseNumeric(raw.avg_ctr),
    avgCvr: parseNumeric(raw.avg_cvr),
    profitRate: parseNumeric(raw.avg_margin_ratio),
    expectDb: parseInteger(raw.expect_db),
  };
}
