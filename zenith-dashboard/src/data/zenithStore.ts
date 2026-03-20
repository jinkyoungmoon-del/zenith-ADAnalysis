/**
 * Zenith Mock Data Store
 * Single source of truth for normalized Zenith data.
 * Consumes raw JSON via adapters and exposes clean data for UI.
 */

import tableDataJson from './raw/tableData.json';
import managerAccountsJson from './raw/managerAccounts.json';
import mediaAccountsJson from './raw/mediaAccounts.json';
import advertisersJson from './raw/advertisers.json';
import {
  adaptTablePayload,
  adaptTableRowsWithMediaAccounts,
  adaptManagerAccounts,
  adaptAdvertisers,
  adaptMediaAccounts,
  extractMediaOptions,
  extractStatusOptions,
} from './adapters/zenithAdapters';
import type {
  ZenithRow,
  ZenithKpiTotal,
  ZenithAdvertiserOption,
  ZenithManagerOption,
  ZenithMediaOption,
  ZenithStatusOption,
} from '../schema/zenithTypes';
import type { RawTablePayload } from './adapters/zenithAdapters';

// -----------------------------------------------------------------------------
// Load and normalize once at module init
// -----------------------------------------------------------------------------

const tablePayload = tableDataJson as RawTablePayload;
const rawTableRows = tablePayload.data ?? [];
const rawManagerAccounts = managerAccountsJson as { manageCustomer: string; name: string; team: string }[];
const rawMediaAccounts = mediaAccountsJson as import('../schema/zenithTypes').RawMediaAccount[];
const rawAdvertisers = advertisersJson as { company_id: string; company_name: string }[];

const mediaAccounts = adaptMediaAccounts(rawMediaAccounts);
const tableRows = adaptTableRowsWithMediaAccounts(rawTableRows, mediaAccounts);
const { kpiTotal: rawKpi } = adaptTablePayload(tablePayload);
const kpiTotal: ZenithKpiTotal = { ...rawKpi, totalCount: tableRows.length };

const managerOptions = adaptManagerAccounts(rawManagerAccounts);
const advertiserOptions = adaptAdvertisers(rawAdvertisers);
const mediaOptions = extractMediaOptions(tableRows);
const statusOptions = extractStatusOptions(tableRows);

// -----------------------------------------------------------------------------
// Store API - read-only for UI consumption
// -----------------------------------------------------------------------------

/**
 * Get all normalized table rows (with media account enrichment).
 */
export function getZenithTableRows(): ZenithRow[] {
  return tableRows;
}

/**
 * Get KPI totals for the current dataset.
 */
export function getZenithKpiTotal(): ZenithKpiTotal {
  return kpiTotal;
}

/**
 * Get advertiser filter options (광고주).
 */
export function getZenithAdvertiserOptions(): ZenithAdvertiserOption[] {
  return advertiserOptions;
}

/**
 * Get manager filter options (담당자).
 */
export function getZenithManagerOptions(): ZenithManagerOption[] {
  return managerOptions;
}

/**
 * Get media filter options (매체).
 */
export function getZenithMediaOptions(): ZenithMediaOption[] {
  return mediaOptions;
}

/**
 * Get status filter options (상태).
 */
export function getZenithStatusOptions(): ZenithStatusOption[] {
  return statusOptions;
}
