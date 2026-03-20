/**
 * Export Zenith table rows to Excel (.xlsx).
 * Uses Korean column headers.
 */

import * as XLSX from 'xlsx';
import type { ZenithTableRow } from './zenithTable';

const MEDIA_LABELS: Record<string, string> = {
  google: '구글',
  tiktok: '틱톡',
  facebook: '페이스북',
  kakao: '카카오',
};

const EXPORT_COLUMNS: { key: keyof ZenithTableRow; label: string }[] = [
  { key: 'name', label: '제목' },
  { key: 'media', label: '매체' },
  { key: 'status', label: '상태' },
  { key: 'advertiser', label: '광고주' },
  { key: 'budget', label: '예산' },
  { key: 'bidPrice', label: '입찰가' },
  { key: 'currentDb', label: '현재DB단가' },
  { key: 'effectiveDb', label: '유효DB' },
  { key: 'spend', label: '지출액' },
  { key: 'revenue', label: '수익' },
  { key: 'profitRate', label: '수익률' },
  { key: 'sales', label: '매출액' },
  { key: 'impressions', label: '노출수' },
  { key: 'clicks', label: '링크클릭' },
  { key: 'cpc', label: 'CPC' },
  { key: 'ctr', label: 'CTR' },
  { key: 'dbConversionRate', label: 'DB전환률' },
  { key: 'goalAchievement', label: '목표달성률' },
];

function formatCellValue(row: ZenithTableRow, key: keyof ZenithTableRow): string | number {
  const v = row[key];
  if (v === undefined || v === null) return '';
  switch (key) {
    case 'budget':
    case 'bidPrice':
    case 'currentDb':
    case 'effectiveDb':
    case 'spend':
    case 'revenue':
    case 'sales':
    case 'cpc':
      return typeof v === 'number' ? v : v;
    case 'profitRate':
    case 'ctr':
    case 'dbConversionRate':
    case 'goalAchievement':
      return typeof v === 'number' ? `${v}%` : String(v);
    case 'media':
      return MEDIA_LABELS[String(v).toLowerCase()] ?? String(v);
    default:
      return String(v);
  }
}

function rowToExportObject(row: ZenithTableRow): Record<string, string | number> {
  const obj: Record<string, string | number> = {};
  for (const { key, label } of EXPORT_COLUMNS) {
    obj[label] = formatCellValue(row, key);
  }
  return obj;
}

/** Generate filename: zenith_export_YYYY-MM-DD_HHmm.xlsx */
function getExportFilename(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const h = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  return `zenith_export_${y}-${m}-${d}_${h}${min}.xlsx`;
}

/**
 * Export rows to Excel and trigger download.
 * @returns Number of rows exported
 */
export function exportToExcel(rows: ZenithTableRow[]): number {
  if (rows.length === 0) return 0;

  const data = rows.map(rowToExportObject);
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Zenith');
  XLSX.writeFile(wb, getExportFilename());
  return rows.length;
}
