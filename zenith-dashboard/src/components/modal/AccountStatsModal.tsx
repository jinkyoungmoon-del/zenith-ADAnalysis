import { useState, useMemo } from 'react';
import { getHierarchyData } from '../../data/zenithHierarchyStore';
import { hierarchyRowToTableRow } from '../../utils/zenithTable';

const MEDIA_LABELS: Record<string, string> = {
  google: '구글',
  tiktok: '틱톡',
  facebook: '페이스북',
  kakao: '카카오',
};

interface AccountStatsModalProps {
  open: boolean;
  onClose: () => void;
}

interface AccountRow {
  media: string;
  accountName: string;
  count: number;
  budget: number;
  spend: number;
  revenue: number;
  impressions: number;
  clicks: number;
  effectiveDb: number;
}

export function AccountStatsModal({ open, onClose }: AccountStatsModalProps) {
  const [mediaFilter, setMediaFilter] = useState<string>('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const accountRows = useMemo(() => {
    const { campaigns, adsets, ads } = getHierarchyData();
    const all = [
      ...campaigns.map((r) => hierarchyRowToTableRow(r)),
      ...adsets.map((r) => hierarchyRowToTableRow(r)),
      ...ads.map((r) => hierarchyRowToTableRow(r)),
    ];
    const byAccount = new Map<string, AccountRow>();
    for (const r of all) {
      const key = `${r.media}|${r.customerName || r.advertiser || '기본'}`;
      const existing = byAccount.get(key);
      if (existing) {
        existing.count += 1;
        existing.budget += r.budget;
        existing.spend += r.spend;
        existing.revenue += r.revenue;
        existing.impressions += r.impressions;
        existing.clicks += r.clicks;
        existing.effectiveDb += r.effectiveDb;
      } else {
        byAccount.set(key, {
          media: r.media,
          accountName: r.customerName || r.advertiser || '기본',
          count: 1,
          budget: r.budget,
          spend: r.spend,
          revenue: r.revenue,
          impressions: r.impressions,
          clicks: r.clicks,
          effectiveDb: r.effectiveDb,
        });
      }
    }
    return Array.from(byAccount.values());
  }, []);

  const filtered = useMemo(() => {
    let list = accountRows;
    if (mediaFilter) {
      list = list.filter((r) => r.media === mediaFilter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (r) =>
          r.accountName.toLowerCase().includes(q) ||
          (MEDIA_LABELS[r.media] ?? r.media).toLowerCase().includes(q)
      );
    }
    return list;
  }, [accountRows, mediaFilter, search]);

  const paginated = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));

  if (!open) return null;

  const mediaOptions = [...new Set(accountRows.map((r) => r.media))];

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-40" onClick={onClose} />
      <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl max-h-[85vh] bg-white rounded-m shadow-xl z-50 flex flex-col border border-z-line">
        <div className="p-4 border-b border-z-line flex items-center justify-between">
          <h3 className="text-lg font-semibold text-z-txt-01">계정별 통계</h3>
          <button onClick={onClose} className="p-2 rounded-m hover:bg-z-input text-z-txt-03">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-4 border-b border-z-line flex flex-wrap gap-3">
          <select
            value={mediaFilter}
            onChange={(e) => { setMediaFilter(e.target.value); setPage(1); }}
            className="h-9 px-3 rounded-m border border-z-line bg-z-input text-sm"
          >
            <option value="">전체 매체</option>
            {mediaOptions.map((m) => (
              <option key={m} value={m}>{MEDIA_LABELS[m] ?? m}</option>
            ))}
          </select>
          <input
            type="search"
            placeholder="계정 검색..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="h-9 px-3 rounded-m border border-z-line bg-z-input text-sm w-48"
          />
        </div>
        <div className="flex-1 overflow-auto p-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-z-line bg-z-blue-50 text-white text-left">
                <th className="py-2 pr-4">매체</th>
                <th className="py-2 pr-4">계정</th>
                <th className="py-2 pr-4 text-right">건수</th>
                <th className="py-2 pr-4 text-right">예산</th>
                <th className="py-2 pr-4 text-right">지출액</th>
                <th className="py-2 pr-4 text-right">수익</th>
                <th className="py-2 pr-4 text-right">노출</th>
                <th className="py-2 pr-4 text-right">클릭</th>
                <th className="py-2 text-right">유효DB</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((row, i) => (
                <tr key={i} className="border-b border-z-line hover:bg-z-input">
                  <td className="py-2 pr-4">{MEDIA_LABELS[row.media] ?? row.media}</td>
                  <td className="py-2 pr-4 font-medium">{row.accountName}</td>
                  <td className="py-2 pr-4 text-right">{row.count.toLocaleString()}</td>
                  <td className="py-2 pr-4 text-right">{(row.budget / 10000).toFixed(0)}만</td>
                  <td className="py-2 pr-4 text-right">{(row.spend / 10000).toFixed(0)}만</td>
                  <td className="py-2 pr-4 text-right">{(row.revenue / 10000).toFixed(0)}만</td>
                  <td className="py-2 pr-4 text-right">{row.impressions.toLocaleString()}</td>
                  <td className="py-2 pr-4 text-right">{row.clicks.toLocaleString()}</td>
                  <td className="py-2 text-right">{row.effectiveDb.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-z-line flex items-center justify-between">
          <span className="text-sm text-z-txt-03">총 {filtered.length}건</span>
          <div className="flex gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
              className="px-3 py-1 rounded-m border border-z-line bg-z-input text-sm disabled:opacity-50"
            >
              이전
            </button>
            <span className="px-3 py-1 text-sm text-z-txt-02">{page} / {totalPages}</span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
              className="px-3 py-1 rounded-m border border-z-line bg-z-input text-sm disabled:opacity-50"
            >
              다음
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
