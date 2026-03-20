interface BulkActionToolbarProps {
  selectedCount: number;
  onClearSelection: () => void;
  onExcelExport: () => void;
}

export function BulkActionToolbar({ selectedCount, onClearSelection, onExcelExport }: BulkActionToolbarProps) {
  if (selectedCount === 0) return null;

  return (
    <div className="flex items-center gap-3 px-3 py-2 bg-z-blue-10 border border-z-line rounded-m">
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-z-blue-50 text-white text-xs font-bold">
          {selectedCount}
        </span>
        <span className="text-sm font-semibold text-z-txt-01">건 선택됨</span>
      </div>
      <div className="flex gap-2">
        <button className="px-4 py-2 text-sm font-medium text-z-blue-50 bg-white border border-z-line rounded-m hover:bg-z-blue-10 transition-colors">
          일괄 일시정지
        </button>
        <button
          onClick={onExcelExport}
          className="px-3 py-1.5 text-sm font-medium text-z-blue-50 bg-white border border-z-line rounded-m hover:bg-z-blue-10/70 transition-colors"
        >
          엑셀 내보내기
        </button>
      </div>
      <button
        onClick={onClearSelection}
        className="ml-auto text-sm text-z-txt-03 hover:text-z-txt-01 font-medium px-3 py-1.5 rounded hover:bg-z-input transition-colors"
      >
        선택 해제
      </button>
    </div>
  );
}
