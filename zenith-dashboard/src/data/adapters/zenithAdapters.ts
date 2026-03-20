/**
 * Zenith Data Adapters
 * Transforms raw JSON into normalized Zenith types.
 * Preserves Korean business semantics (매체, 제목, 지출액, 유효DB, etc.)
 */

import { mapRawRowToZenith, mapRawTotalToKpi, enrichWithMediaAccount } from '../../schema/zenithMapping';
import type {
  RawTableRow,
  RawTotal,
  RawManagerAccount,
  RawMediaAccount,
  RawAdvertiser,
  ZenithRow,
  ZenithKpiTotal,
  ZenithAdvertiserOption,
  ZenithManagerOption,
  ZenithMediaOption,
  ZenithStatusOption,
} from '../../schema/zenithTypes';

// =============================================================================
// TABLE DATA (Untitled-1)
// =============================================================================

export interface RawTablePayload {
  total: RawTotal;
  data: RawTableRow[];
}

/**
 * Adapt raw table payload to normalized Zenith rows and KPI total.
 */
export function adaptTablePayload(payload: RawTablePayload): {
  rows: ZenithRow[];
  kpiTotal: ZenithKpiTotal;
} {
  const rawRows = payload.data ?? [];
  const rawTotal = payload.total ?? ({} as RawTotal);

  const rows = rawRows.map((r) => mapRawRowToZenith(r as RawTableRow));
  const kpiTotal = mapRawTotalToKpi(rawTotal, rows.length);

  return { rows, kpiTotal };
}

/**
 * Adapt table rows with optional media account enrichment.
 * Builds a lookup by customerId for join.
 */
export function adaptTableRowsWithMediaAccounts(
  rawRows: RawTableRow[],
  mediaAccounts: RawMediaAccount[]
): ZenithRow[] {
  const byCustomerId = new Map<string, RawMediaAccount>();
  for (const acc of mediaAccounts) {
    const id = acc?.media_account_id;
    if (id != null && id !== '') {
      byCustomerId.set(String(id), acc);
    }
  }

  return rawRows.map((r) => {
    const row = mapRawRowToZenith(r);
    const account = r.customerId ? byCustomerId.get(String(r.customerId)) ?? null : null;
    return enrichWithMediaAccount(row, account);
  });
}

// =============================================================================
// MANAGER ACCOUNTS (Untitled-2)
// =============================================================================

/**
 * Adapt raw manager accounts to filter options.
 */
export function adaptManagerAccounts(raw: RawManagerAccount[]): ZenithManagerOption[] {
  return (raw ?? []).map((m) => ({
    manageCustomer: String(m.manageCustomer ?? ''),
    name: String(m.name ?? ''),
    team: String(m.team ?? ''),
  }));
}

// =============================================================================
// ADVERTISERS (Untitled-4)
// =============================================================================

/**
 * Adapt raw advertisers to filter options.
 */
export function adaptAdvertisers(raw: RawAdvertiser[]): ZenithAdvertiserOption[] {
  return (raw ?? []).map((a) => ({
    companyId: String(a.company_id ?? ''),
    companyName: String(a.company_name ?? ''),
  }));
}

// =============================================================================
// MEDIA ACCOUNTS (Untitled-3) - used for enrichment, not filter
// =============================================================================

/**
 * Adapt raw media accounts. Pass-through with type safety.
 */
export function adaptMediaAccounts(raw: RawMediaAccount[]): RawMediaAccount[] {
  return raw ?? [];
}

// =============================================================================
// DERIVED FILTER OPTIONS (from table data)
// =============================================================================

/**
 * Extract distinct media options from table rows.
 */
export function extractMediaOptions(rows: ZenithRow[]): ZenithMediaOption[] {
  const seen = new Set<string>();
  const options: ZenithMediaOption[] = [];
  for (const r of rows) {
    const m = (r.media ?? '').trim();
    if (m && !seen.has(m)) {
      seen.add(m);
      options.push({ media: m });
    }
  }
  return options.sort((a, b) => a.media.localeCompare(b.media));
}

/**
 * Extract distinct status options from table rows.
 */
export function extractStatusOptions(rows: ZenithRow[]): ZenithStatusOption[] {
  const seen = new Set<string>();
  const options: ZenithStatusOption[] = [];
  for (const r of rows) {
    const s = r.status ?? 'ON';
    if (!seen.has(s)) {
      seen.add(s);
      options.push({ status: s });
    }
  }
  return options;
}
