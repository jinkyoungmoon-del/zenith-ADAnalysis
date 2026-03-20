import type { ZenithRow } from '../schema/zenithTypes';
import type { CampaignRow, AdsetRow, AdRow } from '../schema/zenithHierarchyTypes';

/**
 * Zenith table row - unified shape for DataTable.
 * Converted from ZenithRow for UI consumption.
 */
export interface ZenithTableRow {
  id: string;
  name: string;
  advertiser: string;
  media: string;
  status: 'ON' | 'OFF';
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
  goalAchievement: number;
  customerId?: string;
  customerName?: string;
  createDate?: string;
  memoCnt?: number;
  autoCnt?: number;
  /** Parent campaign ID (adsets, ads) - for hierarchy scope filtering */
  campaignId?: string;
  /** Parent adset ID (ads only) - for hierarchy scope filtering */
  adsetId?: string;
  /** Ad creative fields (광고 tab only) */
  thumbnailUrl?: string;
  approvalStatus?: string;
  previewUrl?: string;
}

/** Convert ZenithRow to table row shape. Maps ON/OFF status. */
export function zenithToTableRow(row: ZenithRow): ZenithTableRow {
  return {
    id: row.id,
    name: row.title,
    advertiser: row.advertiser,
    media: row.media,
    status: row.status,
    budget: row.budget,
    bidPrice: row.bidPrice,
    currentDb: row.currentDb,
    effectiveDb: row.effectiveDb,
    spend: row.spend,
    revenue: row.revenue,
    profitRate: row.profitRate,
    sales: row.sales,
    impressions: row.impressions,
    clicks: row.clicks,
    cpc: row.cpc,
    ctr: row.ctr,
    dbConversionRate: row.dbConversionRate,
    goalAchievement: row.profitRate,
    customerId: row.customerId,
    customerName: row.customerName,
    createDate: row.createDate,
    memoCnt: row.memoCnt,
    autoCnt: row.autoCnt,
  };
}

/** Convert hierarchy row (Campaign/Adset/Ad) to ZenithTableRow for table display. */
function hierarchyRowToTableRow(row: CampaignRow | AdsetRow | AdRow): ZenithTableRow {
  const bidPrice = row.bidPrice || row.campaignBidAmount;
  const base: ZenithTableRow = {
    id: row.id,
    name: row.name,
    advertiser: row.advertiser,
    media: row.media,
    status: row.status,
    budget: row.budget,
    bidPrice,
    currentDb: row.currentDb,
    effectiveDb: row.effectiveDb,
    spend: row.spend,
    revenue: row.revenue,
    profitRate: row.profitRate,
    sales: row.sales,
    impressions: row.impressions,
    clicks: row.clicks,
    cpc: row.cpc,
    ctr: row.ctr,
    dbConversionRate: row.dbConversionRate,
    goalAchievement: row.profitRate,
    customerId: row.customerId,
    customerName: row.customerName,
    createDate: row.createDate,
    memoCnt: row.memoCnt,
    autoCnt: row.autoCnt,
  };
  if ('campaignId' in row) base.campaignId = row.campaignId;
  if ('adsetId' in row) base.adsetId = row.adsetId;
  if ('approvalStatus' in row) base.approvalStatus = row.approvalStatus;
  if ('thumbnail' in row) base.thumbnailUrl = row.thumbnail;
  if ('landingUrl' in row) base.previewUrl = row.landingUrl;
  return base;
}

export { hierarchyRowToTableRow };
