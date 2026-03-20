/**
 * Title cell with hierarchy visibility (child counts, parent info).
 */

import { TruncateWithTooltip } from '../common/TruncateWithTooltip';
import type { HierarchyTab } from '../../types';
import type { CampaignRow, AdsetRow, AdRow } from '../../schema/zenithHierarchyTypes';
import {
  getCampaignChildrenAdsets,
  getCampaignChildrenAds,
  getAdsetParentCampaign,
  getAdsetChildrenAds,
  getAdParents,
} from '../../data/zenithHierarchyHelpers';

interface HierarchyTitleCellProps {
  rowId: string;
  rowName: string;
  hierarchyTab: HierarchyTab;
  campaigns: CampaignRow[];
  adsets: AdsetRow[];
  ads: AdRow[];
  hasMemos?: boolean;
}

export function HierarchyTitleCell({
  rowId,
  rowName,
  hierarchyTab,
  campaigns,
  adsets,
  ads,
  hasMemos = false,
}: HierarchyTitleCellProps) {
  let hierarchyInfo: string | null = null;

  if (hierarchyTab === 'campaign') {
    const adsetCount = getCampaignChildrenAdsets(rowId, adsets).length;
    const adCount = getCampaignChildrenAds(rowId, ads).length;
    if (adsetCount > 0 || adCount > 0) {
      hierarchyInfo = `광고세트 ${adsetCount}건 · 광고 ${adCount}건`;
    }
  } else if (hierarchyTab === 'adset') {
    const parent = getAdsetParentCampaign(rowId, campaigns, adsets);
    const adCount = getAdsetChildrenAds(rowId, ads).length;
    const parts: string[] = [];
    if (parent) parts.push(`상위: ${parent.name}`);
    if (adCount > 0) parts.push(`광고 ${adCount}건`);
    if (parts.length > 0) hierarchyInfo = parts.join(' · ');
  } else if (hierarchyTab === 'ad') {
    const { campaign, adset } = getAdParents(rowId, campaigns, adsets, ads);
    const parts: string[] = [];
    if (campaign) parts.push(campaign.name);
    if (adset) parts.push(adset.name);
    if (parts.length > 0) hierarchyInfo = `상위: ${parts.join(' > ')}`;
  }

  return (
    <div className="flex flex-col gap-0.5 min-w-0">
      <div className="flex items-center gap-2 min-w-0">
        {hasMemos && (
          <span className="shrink-0 inline-flex items-center justify-center w-5 h-5 rounded-full bg-z-blue-10 text-z-blue-50 text-xs" title="메모 있음">
            📝
          </span>
        )}
        <TruncateWithTooltip text={rowName ?? ''} className="font-medium text-z-txt-01 flex-1 min-w-0" />
      </div>
      {hierarchyInfo && (
        <p className="text-xs text-z-txt-03 truncate" title={hierarchyInfo}>
          {hierarchyInfo}
        </p>
      )}
    </div>
  );
}
