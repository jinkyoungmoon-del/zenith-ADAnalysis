import { useState, useMemo, useCallback, useEffect } from 'react';
import type { HierarchyTab } from '../types';
import type { MemoItem, ChangeHistoryItem, ChangeHistoryAction } from '../types';
import { getHierarchyTableRows, findEntityById } from '../data/zenithHierarchyStore';
import { filterZenithRows } from '../utils/zenithFilter';
import { sortZenithRows } from '../utils/zenithSort';
import { computeKpiFromZenithRows } from '../utils/zenithKpi';
import type { FilterState } from '../utils/filter';
import type { SortKey, SortDir } from '../utils/sort';
import { SORT_OPTIONS } from '../utils/sort';
import { loadColumnOrder, saveColumnOrder, type ColumnKey, DEFAULT_COLUMN_ORDER } from '../utils/columns';
import type { ZenithTableRow } from '../utils/zenithTable';
import { useFavoriteAdvertisers } from './useFavoriteAdvertisers';

const INITIAL_FILTERS: FilterState = {
  managerAccount: '',
  advertisers: [],
  media: [],
  status: [],
  period: '',
  searchQuery: '',
  myAdvertisersOnly: false,
};

const LOADING_DELAY_MS = 400;

const PAGE_SIZE_OPTIONS = [15, 30, 50, 100] as const;
const DEFAULT_PAGE_SIZE = 30;

export type DrawerTab = 'detail' | 'memo' | 'changes';

// Rows are loaded per-tab from hierarchy store (see rawData below)

export function useDashboard() {
  const [hierarchyTab, setHierarchyTab] = useState<HierarchyTab>('campaign');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [detailItem, setDetailItem] = useState<ZenithTableRow | null>(null);
  const [drawerTab, setDrawerTab] = useState<DrawerTab>('detail');
  const [automationOpen, setAutomationOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [compareMode, setCompareMode] = useState('7d');
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [dateRange, setDateRange] = useState('2025-03-01 ~ 2025-03-19');
  const [isLoading, setIsLoading] = useState(false);
  const [memos, setMemos] = useState<MemoItem[]>([]);
  const [sortKey, setSortKey] = useState<SortKey>('budget');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [columnOrder, setColumnOrderState] = useState<ColumnKey[]>(() => loadColumnOrder());
  const [highlightRowId, setHighlightRowId] = useState<string | null>(null);
  const [scrollToRowId, setScrollToRowId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [hierarchyScope, setHierarchyScope] = useState<{ type: 'campaign'; id: string } | { type: 'adset'; id: string } | null>(null);
  const [changeHistory, setChangeHistory] = useState<ChangeHistoryItem[]>([]);
  const [goalQuantityMap, setGoalQuantityMapState] = useState<Record<string, number>>({});
  const [advertiserPanelOpen, setAdvertiserPanelOpen] = useState(false);
  const [manualUpdateTimestamps, setManualUpdateTimestamps] = useState<Record<string, string>>({});
  const [recentlyUpdatedIds, setRecentlyUpdatedIds] = useState<Set<string>>(new Set());
  const { favoriteAdvertisers, toggleFavorite, isFavorite, favoriteCount } = useFavoriteAdvertisers();

  const performManualUpdate = useCallback((ids: Set<string>) => {
    const now = new Date().toISOString();
    setManualUpdateTimestamps((prev) => {
      const next = { ...prev };
      ids.forEach((id) => { next[id] = now; });
      return next;
    });
    setRecentlyUpdatedIds(new Set(ids));
  }, []);

  useEffect(() => {
    if (recentlyUpdatedIds.size === 0) return;
    const t = setTimeout(() => setRecentlyUpdatedIds(new Set()), 4000);
    return () => clearTimeout(t);
  }, [recentlyUpdatedIds]);

  useEffect(() => {
    const t = setTimeout(() => setHighlightRowId(null), 2000);
    return () => clearTimeout(t);
  }, [highlightRowId]);

  const setColumnOrder = useCallback((order: ColumnKey[]) => {
    setColumnOrderState(order);
    saveColumnOrder(order);
  }, []);

  const resetColumnOrder = useCallback(() => {
    setColumnOrderState([...DEFAULT_COLUMN_ORDER]);
    saveColumnOrder(DEFAULT_COLUMN_ORDER);
  }, []);

  const rawData = useMemo(
    () => getHierarchyTableRows(hierarchyTab),
    [hierarchyTab]
  );
  const scopeFilteredData = useMemo(() => {
    if (!hierarchyScope) return rawData;
    return rawData.filter((row) => {
      if (hierarchyScope.type === 'campaign') return row.campaignId === hierarchyScope.id;
      if (hierarchyScope.type === 'adset') return row.adsetId === hierarchyScope.id;
      return true;
    });
  }, [rawData, hierarchyScope]);
  const filteredData = useMemo(
    () => filterZenithRows(scopeFilteredData, filters, favoriteAdvertisers),
    [scopeFilteredData, filters, favoriteAdvertisers]
  );
  const sortedData = useMemo(() => sortZenithRows(filteredData, sortKey, sortDir), [filteredData, sortKey, sortDir]);
  const totalCount = sortedData.length;
  const paginatedData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, page, pageSize]);
  const compareData = useMemo(() => {
    if (selectedIds.size > 0) {
      return sortedData.filter((r) => selectedIds.has(r.id));
    }
    return sortedData;
  }, [sortedData, selectedIds]);
  const kpi = useMemo(() => computeKpiFromZenithRows(filteredData, goalQuantityMap), [filteredData, goalQuantityMap]);
  const compareKpi = useMemo(() => computeKpiFromZenithRows(compareData, goalQuantityMap), [compareData, goalQuantityMap]);

  useEffect(() => {
    setIsLoading(true);
    const t = setTimeout(() => setIsLoading(false), LOADING_DELAY_MS);
    return () => clearTimeout(t);
  }, [hierarchyTab, filters]);

  useEffect(() => {
    setPage(1);
  }, [filters, sortKey, sortDir, hierarchyTab, hierarchyScope]);

  const handleHierarchyChange = useCallback((tab: HierarchyTab) => {
    setHierarchyTab(tab);
    setSelectedIds(new Set());
    setHierarchyScope(null);
  }, []);

  const navigateToChildren = useCallback((tab: HierarchyTab, scope: { type: 'campaign'; id: string } | { type: 'adset'; id: string }) => {
    setHierarchyTab(tab);
    setHierarchyScope(scope);
    setSelectedIds(new Set());
    setDetailItem(null);
    setPage(1);
  }, []);

  const handleRowClick = useCallback((row: ZenithTableRow) => {
    setDetailItem(row);
    setDrawerTab('detail');
  }, []);

  const handleMemoClick = useCallback(() => {
    const target = selectedIds.size > 0
      ? filteredData.find((r) => selectedIds.has(r.id))
      : filteredData[0];
    if (target) {
      setDetailItem(target);
      setDrawerTab('memo');
    }
  }, [filteredData, selectedIds]);

  const handleChangesClick = useCallback(() => {
    const target = selectedIds.size > 0
      ? filteredData.find((r) => selectedIds.has(r.id))
      : filteredData[0];
    if (target) {
      setDetailItem(target);
      setDrawerTab('changes');
    }
  }, [filteredData, selectedIds]);

  const openDetailForEntity = useCallback((entityId: string, tab: DrawerTab = 'detail') => {
    let target = filteredData.find((r) => r.id === entityId) ?? scopeFilteredData.find((r) => r.id === entityId) ?? rawData.find((r) => r.id === entityId);
    let switchTab: HierarchyTab | null = null;
    if (!target) {
      const found = findEntityById(entityId);
      if (found) {
        target = found.row;
        switchTab = found.tab;
      }
    }
    if (target) {
      if (switchTab) handleHierarchyChange(switchTab);
      setDetailItem(target);
      setDrawerTab(tab);
      setHighlightRowId(entityId);
      setScrollToRowId(entityId);
      if (!switchTab) {
        const idx = sortedData.findIndex((r) => r.id === entityId);
        if (idx >= 0 && pageSize > 0) {
          const targetPage = Math.floor(idx / pageSize) + 1;
          if (targetPage !== page) setPage(targetPage);
        }
      }
    }
  }, [filteredData, scopeFilteredData, rawData, sortedData, pageSize, page, handleHierarchyChange]);

  const handleAlertClick = useCallback((entityId?: string) => {
    if (entityId) {
      setHighlightRowId(entityId);
      setScrollToRowId(entityId);
      setTimeout(() => openDetailForEntity(entityId), 150);
    }
  }, [openDetailForEntity]);

  const handleScheduleClick = useCallback((entityId?: string) => {
    if (entityId) {
      setHighlightRowId(entityId);
      setScrollToRowId(entityId);
      setTimeout(() => openDetailForEntity(entityId), 150);
    }
  }, [openDetailForEntity]);

  const handleSortChange = useCallback((key: SortKey, dir: SortDir) => {
    setSortKey(key);
    setSortDir(dir);
    setPage(1);
  }, []);

  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage);
  }, []);

  const handlePageSizeChange = useCallback((newSize: number) => {
    setPageSize(newSize);
    setPage(1);
  }, []);

  const addChangeHistoryEntry = useCallback((
    entityId: string,
    action: ChangeHistoryAction,
    contentSummary: string,
    user = '운영자'
  ) => {
    const entry: ChangeHistoryItem = {
      id: `ch-${Date.now()}`,
      entityId,
      action,
      user,
      timestamp: new Date().toISOString(),
      contentSummary,
    };
    setChangeHistory((prev) => [entry, ...prev]);
  }, []);

  const addMemo = useCallback((entityId: string, content: string) => {
    const newMemo: MemoItem = {
      id: `memo-${Date.now()}`,
      entityId,
      content,
      createdAt: new Date().toISOString(),
    };
    setMemos((prev) => [...prev, newMemo]);
    addChangeHistoryEntry(entityId, '메모 추가', content.slice(0, 50) + (content.length > 50 ? '...' : ''));
    return newMemo;
  }, [addChangeHistoryEntry]);

  const deleteMemo = useCallback((memoId: string) => {
    const memo = memos.find((m) => m.id === memoId);
    if (memo) {
      setMemos((prev) => prev.filter((m) => m.id !== memoId));
      addChangeHistoryEntry(memo.entityId, '메모 삭제', memo.content.slice(0, 50) + (memo.content.length > 50 ? '...' : ''));
    }
  }, [memos, addChangeHistoryEntry]);

  const updateMemo = useCallback((memoId: string, content: string) => {
    const memo = memos.find((m) => m.id === memoId);
    if (memo) {
      const prevContent = memo.content;
      setMemos((prev) => prev.map((m) => (m.id === memoId ? { ...m, content } : m)));
      addChangeHistoryEntry(memo.entityId, '메모 수정', `"${prevContent.slice(0, 30)}..." → "${content.slice(0, 30)}..."`);
    }
  }, [memos, addChangeHistoryEntry]);

  const getMemosForEntity = useCallback((entityId: string) => {
    return memos.filter((m) => m.entityId === entityId).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [memos]);

  const hasMemos = useCallback((entityId: string) => {
    return memos.some((m) => m.entityId === entityId);
  }, [memos]);

  const getChangeHistoryForEntity = useCallback((entityId: string) => {
    return changeHistory
      .filter((c) => c.entityId === entityId)
      .sort((a, b) => b.timestamp.localeCompare(a.timestamp));
  }, [changeHistory]);

  const updateFilter = useCallback(<K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters((f) => ({ ...f, [key]: value }));
  }, []);

  const setGoalQuantity = useCallback((entityId: string, quantity: number) => {
    setGoalQuantityMapState((prev) => ({ ...prev, [entityId]: quantity }));
  }, []);

  const getGoalQuantity = useCallback((entityId: string) => goalQuantityMap[entityId], [goalQuantityMap]);

  const resetFilters = useCallback(() => {
    setFilters({ ...INITIAL_FILTERS });
    setAdvertiserPanelOpen(false);
  }, []);

  const toggleMyAdvertisersFilter = useCallback(() => {
    const nextOn = !filters.myAdvertisersOnly;
    setFilters((f) => ({
      ...f,
      myAdvertisersOnly: nextOn,
      advertisers: [], // clear when toggling to restore full dataset
    }));
    setAdvertiserPanelOpen(nextOn);
  }, [filters.myAdvertisersOnly]);

  const toggleAdvertiserInPanel = useCallback((advertiser: string) => {
    setFilters((f) => {
      const list = f.advertisers ?? [];
      const next = list.includes(advertiser)
        ? list.filter((a) => a !== advertiser)
        : [...list, advertiser];
      return { ...f, advertisers: next };
    });
  }, []);

  const clearAdvertiserSelection = useCallback(() => {
    setFilters((f) => ({ ...f, advertisers: [] }));
  }, []);

  const toggleMediaInPanel = useCallback((media: string) => {
    setFilters((f) => {
      const list = f.media ?? [];
      const next = list.includes(media)
        ? list.filter((m) => m !== media)
        : [...list, media];
      return { ...f, media: next };
    });
  }, []);

  const clearMediaSelection = useCallback(() => {
    setFilters((f) => ({ ...f, media: [] }));
  }, []);

  const closeAdvertiserPanel = useCallback(() => setAdvertiserPanelOpen(false), []);
  const toggleAdvertiserPanel = useCallback(() => setAdvertiserPanelOpen((o) => !o), []);

  return {
    hierarchyTab,
    setHierarchyTab: handleHierarchyChange,
    selectedIds,
    setSelectedIds,
    detailItem,
    setDetailItem,
    drawerTab,
    setDrawerTab,
    automationOpen,
    setAutomationOpen,
    compareOpen,
    setCompareOpen,
    compareMode,
    setCompareMode,
    filters,
    updateFilter,
    resetFilters,
    toggleMyAdvertisersFilter,
    advertiserPanelOpen,
    closeAdvertiserPanel,
    toggleAdvertiserPanel,
    toggleAdvertiserInPanel,
    clearAdvertiserSelection,
    toggleMediaInPanel,
    favoriteAdvertisers,
    toggleFavorite,
    isFavorite,
    favoriteCount,
    clearMediaSelection,
    goalQuantityMap,
    setGoalQuantity,
    getGoalQuantity,
    dateRange,
    setDateRange,
    rawData,
    filteredData,
    sortedData,
    paginatedData,
    totalCount,
    page,
    pageSize,
    pageSizeOptions: PAGE_SIZE_OPTIONS,
    onPageChange: handlePageChange,
    onPageSizeChange: handlePageSizeChange,
    compareData,
    compareKpi,
    kpi,
    isLoading,
    memos,
    addMemo,
    deleteMemo,
    updateMemo,
    getMemosForEntity,
    hasMemos,
    getChangeHistoryForEntity,
    sortKey,
    sortDir,
    handleSortChange,
    sortOptions: SORT_OPTIONS,
    columnOrder,
    setColumnOrder,
    resetColumnOrder,
    highlightRowId,
    scrollToRowId,
    setScrollToRowId,
    handleRowClick,
    handleMemoClick,
    handleChangesClick,
    handleAlertClick,
    handleScheduleClick,
    openDetailForEntity,
    navigateToChildren,
    hierarchyScope,
    clearHierarchyScope: () => setHierarchyScope(null),
    firstEntityId: filteredData[0]?.id ?? null,
    performManualUpdate,
    recentlyUpdatedIds,
    manualUpdateTimestamps,
  };
}
