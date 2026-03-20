/**
 * Approval status badge for 광고 (ad) creative operations.
 * Maps raw status to Korean labels with distinct colors.
 */

export type ApprovalStatusKey = 'approved' | 'limited' | 'rejected' | 'pending';

const STATUS_CONFIG: Record<ApprovalStatusKey, { label: string; bg: string; text: string }> = {
  approved: { label: '완전승인', bg: 'bg-z-green/20', text: 'text-z-txt-01' },
  limited: { label: '제한적승인', bg: 'bg-z-blue-10', text: 'text-z-blue-50' },
  rejected: { label: '반려', bg: 'bg-z-red-02', text: 'text-z-red' },
  pending: { label: '심사중', bg: 'bg-z-gray-01', text: 'text-z-txt-02' },
};

function mapRawToKey(raw: string | undefined): ApprovalStatusKey {
  const s = String(raw ?? '').toUpperCase();
  if (s === 'APPROVED') return 'approved';
  if (s === 'APPROVED_LIMITED' || s.includes('LIMITED')) return 'limited';
  if (s === 'REJECTED' || s === 'DISAPPROVED') return 'rejected';
  return 'pending';
}

interface ApprovalStatusBadgeProps {
  rawStatus?: string;
}

export function ApprovalStatusBadge({ rawStatus }: ApprovalStatusBadgeProps) {
  const key = mapRawToKey(rawStatus);
  const config = STATUS_CONFIG[key];
  return (
    <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium shrink-0 ${config.bg} ${config.text}`}>
      {config.label}
    </span>
  );
}
