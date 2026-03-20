/**
 * Approval status color mapping for left-side vertical bar.
 * green = 완전승인/정상, yellow = 제한적승인/주의, blue/gray = 심사중, red = 반려/문제
 */

import type { ZenithTableRow } from './zenithTable';

export function getApprovalBarColor(row: ZenithTableRow): string {
  const s = String(row.approvalStatus ?? '').toUpperCase();
  if (s === 'APPROVED') return 'border-l-z-green';
  if (s === 'APPROVED_LIMITED' || s.includes('LIMITED')) return 'border-l-z-blue-40';
  if (s === 'REJECTED' || s === 'DISAPPROVED') return 'border-l-z-red';
  return 'border-l-z-gray-02';
}

export function getApprovalBarTitle(row: ZenithTableRow): string {
  const s = String(row.approvalStatus ?? '').toUpperCase();
  if (s === 'APPROVED') return '완전승인 / 정상';
  if (s === 'APPROVED_LIMITED' || s.includes('LIMITED')) return '제한적승인 / 주의';
  if (s === 'REJECTED' || s === 'DISAPPROVED') return '반려 / 문제';
  return '심사중';
}
