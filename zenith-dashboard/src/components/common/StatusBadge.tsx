import type { StatusType } from '../../types';

interface StatusBadgeProps {
  status: StatusType;
  label?: string;
}

const statusConfig: Record<StatusType, { bg: string; text: string; label: string }> = {
  positive: { bg: 'bg-z-green/20', text: 'text-z-txt-01', label: '양호' },
  negative: { bg: 'bg-z-red-02', text: 'text-z-red', label: '주의' },
  notice: { bg: 'bg-z-blue-10', text: 'text-z-blue-50', label: '점검' },
};

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium ${config.bg} ${config.text}`}>
      {label ?? config.label}
    </span>
  );
}
