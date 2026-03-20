interface TableEmptyStateProps {
  message?: string;
  subMessage?: string;
}

export function TableEmptyState({
  message = '조건에 맞는 데이터가 없습니다',
  subMessage = '필터 조건을 변경해 보세요',
}: TableEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-14 h-14 rounded-full bg-z-gray-01 flex items-center justify-center mb-4">
        <svg className="w-7 h-7 text-z-txt-03" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      </div>
      <p className="text-z-txt-02 font-medium">{message}</p>
      <p className="text-sm text-z-txt-03 mt-1">{subMessage}</p>
    </div>
  );
}
