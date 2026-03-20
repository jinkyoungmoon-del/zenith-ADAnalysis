import { useState, useMemo } from 'react';
import type { ZenithTableRow } from '../../utils/zenithTable';

interface GoalQuantityModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (entityId: string, quantity: number) => void;
  rows: ZenithTableRow[];
  getGoalQuantity: (id: string) => number | undefined;
}

export function GoalQuantityModal({ open, onClose, onSave, rows, getGoalQuantity }: GoalQuantityModalProps) {
  const [search, setSearch] = useState('');
  const [edits, setEdits] = useState<Record<string, string>>({});

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return rows;
    return rows.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.advertiser.toLowerCase().includes(q) ||
        r.id.includes(q)
    );
  }, [rows, search]);

  const handleSave = (id: string) => {
    const val = edits[id] ?? String(getGoalQuantity(id) ?? '');
    const num = parseInt(val, 10);
    if (!isNaN(num) && num >= 0) {
      onSave(id, num);
      setEdits((e) => {
        const next = { ...e };
        delete next[id];
        return next;
      });
    }
  };

  const handleSaveAll = () => {
    Object.entries(edits).forEach(([id, val]) => {
      const num = parseInt(val, 10);
      if (!isNaN(num) && num >= 0) onSave(id, num);
    });
    setEdits({});
    onClose();
  };

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-40" onClick={onClose} />
      <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[80vh] bg-white rounded-m shadow-xl z-50 flex flex-col border border-z-line">
        <div className="p-4 border-b border-z-line flex items-center justify-between">
          <h3 className="text-lg font-semibold text-z-txt-01">목표수량 설정</h3>
          <button onClick={onClose} className="p-2 rounded-m hover:bg-z-input text-z-txt-03">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-4 border-b border-z-line">
          <input
            type="search"
            placeholder="광고 검색 (제목, 광고주, ID)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-10 px-3 rounded-m border border-z-line bg-z-input text-sm focus:outline-none focus:ring-1 focus:ring-z-blue-40 focus:border-z-blue-40"
          />
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-2">
            {filtered.length === 0 ? (
              <p className="text-sm text-z-txt-03 py-4">검색 결과가 없습니다.</p>
            ) : (
              filtered.slice(0, 50).map((row) => {
                const current = getGoalQuantity(row.id);
                const editVal = edits[row.id] ?? (current != null ? String(current) : '');
                return (
                  <div
                    key={row.id}
                    className="flex items-center gap-3 p-2 rounded-m border border-z-line hover:bg-z-input"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-z-txt-01 truncate">{row.name}</p>
                      <p className="text-xs text-z-txt-03">{row.advertiser} · 유효DB {row.effectiveDb.toLocaleString()}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <input
                        type="number"
                        min={0}
                        value={editVal}
                        onChange={(e) => setEdits((prev) => ({ ...prev, [row.id]: e.target.value }))}
                        placeholder="목표"
                        className="w-24 h-9 px-2 rounded-m border border-z-line bg-z-input text-sm text-right"
                      />
                      <button
                        onClick={() => handleSave(row.id)}
                        className="px-3 py-1.5 bg-z-blue-50 text-white rounded-m text-sm font-medium hover:bg-z-blue-40"
                      >
                        저장
                      </button>
                    </div>
                  </div>
                );
              })
            )}
            {filtered.length > 50 && (
              <p className="text-xs text-z-txt-03">상위 50건만 표시됩니다. 검색으로 범위를 좁혀주세요.</p>
            )}
          </div>
        </div>
        <div className="p-4 border-t border-z-line flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-m border border-z-line bg-white text-z-txt-02 font-medium hover:bg-z-input">
            닫기
          </button>
          <button onClick={handleSaveAll} className="flex-1 py-2.5 rounded-m bg-z-blue-50 text-white font-medium hover:bg-z-blue-40">
            모두 저장 후 닫기
          </button>
        </div>
      </div>
    </>
  );
}
