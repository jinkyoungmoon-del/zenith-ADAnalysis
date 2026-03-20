interface RowActionsProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  onMemoClick: () => void;
  onAutomationClick: () => void;
  onChangesClick: () => void;
  onStatusChange: () => void;
  onCompareClick: () => void;
  onDetailClick: () => void;
  /** 광고 tab: 미리보기 URL 열기 (새 탭). 없으면 보기 버튼 비활성화 */
  previewUrl?: string;
  onPreviewClick?: (url: string) => void;
}

export function RowActions({
  isOpen,
  onToggle,
  onClose,
  onMemoClick,
  onAutomationClick,
  onChangesClick,
  onStatusChange,
  onCompareClick,
  onDetailClick,
  previewUrl,
  onPreviewClick,
}: RowActionsProps) {
  const hasPreview = !!previewUrl && !!onPreviewClick;
  const handlePreviewClick = () => {
    if (previewUrl && onPreviewClick) {
      onPreviewClick(previewUrl);
      onClose();
    }
  };

  return (
    <td className="px-4 py-3.5 relative text-center" onClick={(e) => e.stopPropagation()}>
      <button
        onClick={onToggle}
        className="inline-flex p-1 rounded hover:bg-z-input"
      >
        <svg className="w-4 h-4 text-z-txt-03" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
        </svg>
      </button>
      {isOpen && (
        <>
          <div className="fixed inset-0 z-20" onClick={onClose} />
          <div className="absolute right-0 top-full mt-1 py-1 w-40 bg-white rounded-m shadow-lg border border-z-line z-30">
            {hasPreview && (
              <button onClick={handlePreviewClick} className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-z-txt-02 hover:bg-z-input">
                <svg className="w-4 h-4 text-z-txt-03 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                보기
              </button>
            )}
            <button onClick={onDetailClick} className="block w-full text-left px-4 py-2 text-sm text-z-txt-02 hover:bg-z-input">상세 보기</button>
            <button onClick={onMemoClick} className="block w-full text-left px-4 py-2 text-sm text-z-txt-02 hover:bg-z-input">메모 보기</button>
            <button onClick={onChangesClick} className="block w-full text-left px-4 py-2 text-sm text-z-txt-02 hover:bg-z-input">변경내역 보기</button>
            <button onClick={onAutomationClick} className="block w-full text-left px-4 py-2 text-sm text-z-txt-02 hover:bg-z-input">자동화 등록</button>
            <button onClick={onStatusChange} className="block w-full text-left px-4 py-2 text-sm text-z-txt-02 hover:bg-z-input">상태 변경</button>
            <button onClick={onCompareClick} className="block w-full text-left px-4 py-2 text-sm text-z-txt-02 hover:bg-z-input">데이터 비교</button>
          </div>
        </>
      )}
    </td>
  );
}
