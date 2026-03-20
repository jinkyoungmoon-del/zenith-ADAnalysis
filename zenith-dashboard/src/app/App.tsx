import {
  TopNav,
  Header,
  KpiGrid,
  HierarchyTabs,
  DataTable,
  RightPanel,
  AdvertiserPanel,
  DetailDrawer,
  AIBriefingDetailDrawer,
  AutomationModal,
  CompareModal,
  BulkActionToolbar,
  GoalQuantityModal,
  AccountStatsModal,
  ChartModal,
  MobileHeader,
  MobileFilterSheet,
  MobileAdvertiserPicker,
  MobileList,
  MobileDetailSheet,
  MobileRightPanel,
  MobileHierarchyTabs,
  MobileKpiSummary,
} from '../components';
import { useState } from 'react';
import { useDashboard, useToast, useBreakpoint } from '../hooks';
import { exportToExcel } from '../utils/exportExcel';
import { getHierarchyData, getHierarchyTableRows } from '../data/zenithHierarchyStore';
import type { AIBriefingItem } from '../components/drawer/AIBriefingDetailDrawer';
import { hasNoticeForEntity } from '../data/alerts';
import type { FilterState } from '../utils/filter';

const PAGE_TITLE = '광고 분석 관리';

function countActiveFilters(filters: FilterState): number {
  let n = 0;
  if (filters.managerAccount) n++;
  if (filters.advertisers?.length) n++;
  if (filters.media?.length) n++;
  if (filters.status?.length) n++;
  if (filters.period) n++;
  if (filters.searchQuery) n++;
  if (filters.myAdvertisersOnly) n++;
  return n;
}

export default function App() {
  const { showToast, ToastComponent } = useToast();
  const isMobile = useBreakpoint();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [mobileAdvertiserOpen, setMobileAdvertiserOpen] = useState(false);
  const {
    hierarchyTab,
    setHierarchyTab,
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
    dateRange,
    setDateRange,
    paginatedData,
    totalCount,
    page,
    pageSize,
    pageSizeOptions,
    onPageChange,
    onPageSizeChange,
    sortedData,
    compareData,
    compareKpi,
    kpi,
    isLoading,
    addMemo,
    deleteMemo,
    updateMemo,
    getChangeHistoryForEntity,
    getMemosForEntity,
    hasMemos,
    sortKey,
    sortDir,
    handleSortChange,
    sortOptions,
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
    clearHierarchyScope,
    performManualUpdate,
    recentlyUpdatedIds,
    resetFilters,
    toggleMyAdvertisersFilter,
    advertiserPanelOpen,
    closeAdvertiserPanel,
    toggleAdvertiserPanel,
    toggleAdvertiserInPanel,
    clearAdvertiserSelection,
    toggleMediaInPanel,
    clearMediaSelection,
    favoriteAdvertisers,
    toggleFavorite,
    isFavorite,
    favoriteCount,
    goalQuantityMap,
    setGoalQuantity,
    getGoalQuantity,
  } = useDashboard();

  const [goalModalOpen, setGoalModalOpen] = useState(false);
  const [accountStatsOpen, setAccountStatsOpen] = useState(false);
  const [chartModalOpen, setChartModalOpen] = useState(false);
  const [aiBriefingDetailItem, setAIBriefingDetailItem] = useState<AIBriefingItem | null>(null);

  const handleToggleFavorite = (advertiserName: string) => {
    const wasFavorite = favoriteAdvertisers.includes(advertiserName);
    toggleFavorite(advertiserName);
    showToast(wasFavorite ? '내 광고주에서 제거되었습니다' : '내 광고주에 추가되었습니다');
  };

  const handleAIBriefingClick = (item: AIBriefingItem) => {
    setAIBriefingDetailItem(item);
  };

  const handleAIBriefingNavigateToEntity = (entityId: string) => {
    setAIBriefingDetailItem(null);
    openDetailForEntity(entityId, 'detail');
  };

  const handleSaveMemo = (content: string) => {
    if (detailItem) {
      addMemo(detailItem.id, content);
      showToast('메모 저장 완료');
    }
  };

  const handleRowMemoClick = (row: { id: string }) => {
    setDetailItem(row as any);
    setDrawerTab('memo');
  };

  const handleRowAutomationClick = () => {
    setAutomationOpen(true);
    showToast('자동화 등록 화면을 엽니다');
  };

  const handleRowChangesClick = (row: { id: string }) => {
    setDetailItem(row as any);
    setDrawerTab('changes');
  };

  const handleRowStatusChange = () => {
    showToast('상태 변경 완료');
  };

  const handleRowCompareClick = () => {
    setCompareOpen(true);
  };

  const handleAdPreviewClick = (url: string) => {
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleAdMemoClick = (row: { id: string }) => {
    setDetailItem(row as any);
    setDrawerTab('memo');
  };

  const handleAdNoticeClick = (row: { id: string }) => {
    setDetailItem(row as any);
    setDrawerTab('changes');
  };

  const handleExcelExport = () => {
    const rowsToExport = selectedIds.size > 0
      ? sortedData.filter((r) => selectedIds.has(r.id))
      : sortedData;
    const count = exportToExcel(rowsToExport);
    if (count > 0) {
      const msg = selectedIds.size > 0
        ? `선택한 ${count}건을 엑셀로 내보냈습니다`
        : `현재 결과 ${count}건을 엑셀로 내보냈습니다`;
      showToast(msg);
    }
  };

  const handleAutomationRegister = () => {
    setAutomationOpen(false);
    showToast('자동화 룰이 등록되었습니다');
  };

  const handleManualUpdate = () => {
    if (selectedIds.size === 0) {
      showToast('선택된 항목이 없습니다. 수동업데이트할 행을 선택해주세요.');
      return;
    }
    performManualUpdate(selectedIds);
    showToast(`선택한 ${selectedIds.size}건 수동 업데이트를 완료했습니다.`);
  };

  const handleGoalSave = (entityId: string, quantity: number) => {
    setGoalQuantity(entityId, quantity);
    showToast('목표수량이 저장되었습니다.');
  };

  const filterActiveCount = countActiveFilters(filters);

  return (
    <div className="flex flex-col h-screen bg-z-page">
      <TopNav />
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {isMobile ? (
          /* Mobile layout */
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            <MobileHeader
              title={PAGE_TITLE}
              onSearchClick={() => setMobileFilterOpen(true)}
              onFilterClick={() => setMobileFilterOpen(true)}
              onAdvertiserClick={() => setMobileAdvertiserOpen(true)}
              filterActiveCount={filterActiveCount}
            />
            <div className="flex-1 overflow-y-auto bg-z-page">
              <div className="px-4 pt-3">
                <MobileKpiSummary kpi={kpi} isLoading={isLoading} />
              </div>
              <div className="px-4 py-3">
                <MobileHierarchyTabs activeTab={hierarchyTab} onTabChange={setHierarchyTab} />
              </div>
              {hierarchyScope && (() => {
                const { campaigns, adsets } = getHierarchyData();
                const parent = hierarchyScope.type === 'campaign'
                  ? campaigns.find((c) => c.id === hierarchyScope.id)
                  : adsets.find((a) => a.id === hierarchyScope.id);
                const childLabel = hierarchyTab === 'adset' ? '광고세트' : '광고';
                const label = hierarchyScope.type === 'campaign'
                  ? `캠페인 "${parent?.name ?? ''}"의 하위 ${childLabel}`
                  : `광고세트 "${parent?.name ?? ''}"의 하위 광고`;
                return (
                  <div className="mb-3 mx-4 flex items-center gap-2 px-3 py-2 rounded-m bg-z-blue-10 border border-z-line text-sm text-z-txt-01">
                    <span className="truncate">{label}</span>
                    <button type="button" onClick={clearHierarchyScope} className="shrink-0 text-z-blue-50 hover:underline">
                      필터 해제
                    </button>
                  </div>
                );
              })()}
              <MobileList
                data={paginatedData}
                totalCount={totalCount}
                page={page}
                pageSize={pageSize}
                onPageChange={onPageChange}
                onRowClick={handleRowClick}
                hierarchyTab={hierarchyTab}
                isLoading={isLoading}
                hasMemos={hasMemos}
                hasNotice={hasNoticeForEntity}
                onAdPreviewClick={handleAdPreviewClick}
                onAdMemoClick={handleAdMemoClick}
                onAdNoticeClick={handleAdNoticeClick}
                goalQuantityMap={goalQuantityMap}
              />
              <MobileRightPanel
                onAlertClick={handleAlertClick}
                onAIBriefingClick={handleAIBriefingClick}
                onScheduleClick={handleScheduleClick}
                onChartClick={() => setChartModalOpen(true)}
                totalCount={totalCount}
                totalBudget={kpi.budget}
              />
            </div>
          </div>
        ) : (
          /* Desktop layout */
        <div className="flex-1 flex overflow-hidden">
          {advertiserPanelOpen && (
            <AdvertiserPanel
              isOpen
              onClose={closeAdvertiserPanel}
              myAdvertisersOnly={filters.myAdvertisersOnly ?? false}
              selectedAdvertisers={filters.advertisers ?? []}
              selectedMedia={filters.media ?? []}
              onToggleAdvertiser={toggleAdvertiserInPanel}
              onToggleMedia={toggleMediaInPanel}
              onClearSelection={clearAdvertiserSelection}
              onClearMedia={clearMediaSelection}
              favoriteAdvertisers={favoriteAdvertisers}
              onToggleFavorite={handleToggleFavorite}
              isFavorite={isFavorite}
            />
          )}
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
            <Header
              advertiserPanelOpen={advertiserPanelOpen}
              onToggleAdvertiserPanel={toggleAdvertiserPanel}
              title={PAGE_TITLE}
              dateRange={dateRange}
              onDateRangeChange={setDateRange}
              filters={filters}
              onFilterChange={updateFilter}
              onAutomationClick={() => setAutomationOpen(true)}
              onMemoClick={handleMemoClick}
              onChangesClick={handleChangesClick}
              onCompareClick={() => setCompareOpen(true)}
              onExcelExport={handleExcelExport}
              onGoalQuantityClick={() => setGoalModalOpen(true)}
              onManualUpdateClick={handleManualUpdate}
              onAccountStatsClick={() => setAccountStatsOpen(true)}
              onChartClick={() => setChartModalOpen(true)}
              onFilterReset={resetFilters}
              onMyAdvertisersToggle={toggleMyAdvertisersFilter}
              myAdvertisersOnly={filters.myAdvertisersOnly ?? false}
              hasData={totalCount > 0}
              favoriteAdvertisers={favoriteAdvertisers}
              favoriteCount={favoriteCount}
            />

            <div className="p-4 bg-z-page overflow-auto">
              <div className="mb-4">
                <KpiGrid kpi={kpi} isLoading={isLoading} />
              </div>

              <div className="mb-4">
                <HierarchyTabs activeTab={hierarchyTab} onTabChange={setHierarchyTab} />
              </div>

              {hierarchyScope && (() => {
                const { campaigns, adsets } = getHierarchyData();
                const parent = hierarchyScope.type === 'campaign'
                  ? campaigns.find((c) => c.id === hierarchyScope.id)
                  : adsets.find((a) => a.id === hierarchyScope.id);
                const childLabel = hierarchyTab === 'adset' ? '광고세트' : '광고';
                const label = hierarchyScope.type === 'campaign'
                  ? `캠페인 "${parent?.name ?? ''}"의 하위 ${childLabel}`
                  : `광고세트 "${parent?.name ?? ''}"의 하위 광고`;
                return (
                  <div className="mb-3 flex items-center gap-2 px-3 py-2 rounded-m bg-z-blue-10 border border-z-line text-sm text-z-txt-01">
                    <span>{label}</span>
                    <button
                      type="button"
                      onClick={clearHierarchyScope}
                      className="text-z-blue-50 hover:text-z-blue-40 hover:underline"
                    >
                      필터 해제
                    </button>
                  </div>
                );
              })()}

              <BulkActionToolbar
                selectedCount={selectedIds.size}
                onClearSelection={() => setSelectedIds(new Set())}
                onExcelExport={handleExcelExport}
              />
              {selectedIds.size > 0 && <div className="h-2" />}

              <DataTable
                data={paginatedData}
                totalCount={totalCount}
                page={page}
                pageSize={pageSize}
                pageSizeOptions={pageSizeOptions}
                onPageChange={onPageChange}
                onPageSizeChange={onPageSizeChange}
                selectedIds={selectedIds}
                onSelectionChange={setSelectedIds}
                onRowClick={handleRowClick}
                activeRowId={detailItem?.id ?? null}
                highlightRowId={highlightRowId}
                scrollToRowId={scrollToRowId}
                onScrollDone={() => setScrollToRowId(null)}
                isLoading={isLoading}
                columnOrder={columnOrder}
                onColumnOrderChange={setColumnOrder}
                onResetColumns={resetColumnOrder}
                sortKey={sortKey}
                sortDir={sortDir}
                onSortChange={handleSortChange}
                sortOptions={sortOptions}
                hasMemos={hasMemos}
                onRowMemoClick={handleRowMemoClick}
                onRowAutomationClick={handleRowAutomationClick}
                onRowChangesClick={handleRowChangesClick}
                onRowStatusChange={handleRowStatusChange}
                onRowCompareClick={handleRowCompareClick}
                onAdPreviewClick={handleAdPreviewClick}
                hasNotice={hasNoticeForEntity}
                onAdMemoClick={handleAdMemoClick}
                onAdNoticeClick={handleAdNoticeClick}
                goalQuantityMap={goalQuantityMap}
                dateRange={dateRange}
                hierarchyTab={hierarchyTab}
                hierarchyData={getHierarchyData()}
                recentlyUpdatedIds={recentlyUpdatedIds}
              />
            </div>
          </div>
          <RightPanel
            onAlertClick={handleAlertClick}
            onAIBriefingClick={handleAIBriefingClick}
            onScheduleClick={handleScheduleClick}
            totalCount={totalCount}
            totalBudget={kpi.budget}
          />
        </div>
        )}
      </main>

      {aiBriefingDetailItem !== null && (
        <AIBriefingDetailDrawer
          item={aiBriefingDetailItem}
          onClose={() => setAIBriefingDetailItem(null)}
          onNavigateToEntity={handleAIBriefingNavigateToEntity}
          onNavigateToChildren={(tab, scope) => {
            setAIBriefingDetailItem(null);
            navigateToChildren(tab, scope);
          }}
        />
      )}

      {detailItem !== null && isMobile ? (
        <MobileDetailSheet
          item={detailItem}
          activeTab={drawerTab}
          onClose={() => setDetailItem(null)}
          onTabChange={setDrawerTab}
          memos={getMemosForEntity(detailItem.id)}
          onSaveMemo={handleSaveMemo}
          onDeleteMemo={deleteMemo}
          onUpdateMemo={updateMemo}
          changeHistory={getChangeHistoryForEntity(detailItem.id)}
          hierarchyTab={hierarchyTab}
          hierarchyData={getHierarchyData()}
          onNavigateToEntity={openDetailForEntity}
          onNavigateToChildren={navigateToChildren}
        />
      ) : detailItem !== null ? (
        <DetailDrawer
          item={detailItem}
          activeTab={drawerTab}
          onClose={() => setDetailItem(null)}
          onTabChange={setDrawerTab}
          memos={getMemosForEntity(detailItem.id)}
          onSaveMemo={handleSaveMemo}
          onDeleteMemo={deleteMemo}
          onUpdateMemo={updateMemo}
          changeHistory={getChangeHistoryForEntity(detailItem.id)}
          hierarchyTab={hierarchyTab}
          hierarchyData={getHierarchyData()}
          onNavigateToEntity={openDetailForEntity}
          onNavigateToChildren={navigateToChildren}
        />
      ) : null}

      <MobileFilterSheet
        isOpen={mobileFilterOpen}
        onClose={() => setMobileFilterOpen(false)}
        filters={filters}
        onFilterChange={updateFilter}
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
        onApply={() => {}}
        onReset={resetFilters}
        favoriteAdvertisers={favoriteAdvertisers}
      />

      <MobileAdvertiserPicker
        isOpen={mobileAdvertiserOpen}
        onClose={() => setMobileAdvertiserOpen(false)}
        myAdvertisersOnly={filters.myAdvertisersOnly ?? false}
        selectedAdvertisers={filters.advertisers ?? []}
        selectedMedia={filters.media ?? []}
        onToggleAdvertiser={toggleAdvertiserInPanel}
        onToggleMedia={toggleMediaInPanel}
        onClearSelection={clearAdvertiserSelection}
        onClearMedia={clearMediaSelection}
        favoriteAdvertisers={favoriteAdvertisers}
        onToggleFavorite={handleToggleFavorite}
        isFavorite={isFavorite}
      />

      <AutomationModal open={automationOpen} onClose={() => setAutomationOpen(false)} onRegister={handleAutomationRegister} />

      <CompareModal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        data={compareData}
        kpi={compareKpi}
        compareMode={compareMode}
        onCompareModeChange={setCompareMode}
        selectedCount={selectedIds.size}
      />

      <GoalQuantityModal
        open={goalModalOpen}
        onClose={() => setGoalModalOpen(false)}
        onSave={handleGoalSave}
        rows={getHierarchyTableRows('ad')}
        getGoalQuantity={getGoalQuantity}
      />

      <AccountStatsModal open={accountStatsOpen} onClose={() => setAccountStatsOpen(false)} />

      <ChartModal
        open={chartModalOpen}
        onClose={() => setChartModalOpen(false)}
        data={sortedData}
      />

      {ToastComponent}
    </div>
  );
}
