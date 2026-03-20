# Zenith Hierarchy Mapping Plan

Based on analysis of uploaded JSON files (Untitled-1, Untitled-1.1, Untitled-1.1.1, Untitled-2, Untitled-3, Untitled-4).

---

## 1. Hierarchy Linkage

### Relationship Keys

| Parent | Child | Link Key | Description |
|--------|-------|----------|-------------|
| Campaign | 광고세트 (Adset) | `adset.campaign_id` → `campaign.id` | 광고세트 belongs to Campaign |
| 광고세트 (Adset) | 광고 (Ad) | `ad.adset_id` → `adset.id` | 광고 belongs to 광고세트 |
| Campaign | 광고 (Ad) | `ad.campaign_id` → `campaign.id` | 광고 also references Campaign directly |

### Key Convention

| Entity | Primary Key | Parent Key(s) |
|--------|--------------|---------------|
| Campaign | `id` | — (top-level) |
| 광고세트 | `id` | `campaign_id` |
| 광고 | `id` | `campaign_id`, `adset_id` |

### Unique Identifier

- Each row uses `id` as the unique identifier within its level.
- **Composite IDs for cross-tab navigation**: Use `{level}:{id}` format (e.g. `campaign:23670549737`, `adset:194913594416`, `ad:800964552606`) to avoid collisions when the same numeric ID exists at different levels.

---

## 2. Data Source Mapping

| Tab | Data Source | Raw JSON File |
|-----|-------------|---------------|
| Campaign | Campaign-level API | Untitled-1.json |
| 광고세트 | Adset-level API | Untitled-1.1.json |
| 광고 | Ad-level API | Untitled-1.1.1.json |

### Raw Field → Zenith Column Mapping (All Levels)

| Zenith Column (Korean) | Raw Field | Zenith Schema Key | Notes |
|------------------------|-----------|-------------------|-------|
| 제목 | `name` | `name` / `title` | |
| 매체 | `media` | `media` | google, tiktok, facebook, kakao |
| 상태 | `status` | `status` | ON / OFF |
| 예산 | `budget` | `budget` | |
| 입찰가 | `bidamount` | `bidPrice` | campaign_bidamount for adset/ad when inherited |
| 현재DB단가 | `cpa` | `currentDb` | |
| 유효DB | `unique_total` | `effectiveDb` | |
| 지출액 | `spend` | `spend` | |
| 수익 | `margin` | `revenue` | |
| 수익률 | `margin_ratio` | `profitRate` | |
| 매출액 | `sales` | `sales` | |
| 노출수 | `impressions` | `impressions` | |
| 링크클릭 | `click` | `clicks` | |
| CPC | `cpc` | `cpc` | |
| CTR | `ctr` | `ctr` | |
| DB전환률 | `cvr` | `dbConversionRate` | |
| 광고주 | `company_name` | `advertiser` | |
| 매체 계정명 | `customerName` | `customerName` | |
| 목표달성률 | (derived) | `goalAchievement` | |

---

## 3. Tab Build Specification

### Campaign Tab

- **Data**: `Untitled-1.json` → `data[]`
- **Row key**: `id` (campaign ID)
- **No parent**: Top-level entity
- **Columns**: Same as current AS-IS Zenith table (see below)

### 광고세트 Tab

- **Data**: `Untitled-1.1.json` → `data[]`
- **Row key**: `id` (adset ID)
- **Parent**: `campaign_id` → Campaign
- **Columns**: Same Zenith metrics + optional `campaign_name` (display) when joined
- **Note**: `budget` often 0; `campaign_bidamount` shows inherited bid from campaign

### 광고 Tab

- **Data**: `Untitled-1.1.1.json` → `data[]`
- **Row key**: `id` (ad ID)
- **Parent**: `campaign_id`, `adset_id`
- **Columns**: Same Zenith metrics + ad-specific fields (thumbnail, landingUrl, approval_status) in detail only
- **Note**: `budget`, `bidamount` often 0; inherited from parent

---

## 4. Column Configuration per Tab

### Shared Columns (All Tabs)

| Column Key | Label | Source Field | Notes |
|------------|-------|--------------|-------|
| checkbox | — | — | Selection |
| title | 제목 | `name` | Truncate with tooltip |
| media | 매체 | `media` | Icon + tooltip |
| status | 상태 | `status` | ON/OFF badge |
| budget | 예산 | `budget` | |
| bidPrice | 입찰가 | `bidamount` or `campaign_bidamount` | Adset/Ad: use campaign_bidamount when bidamount=0 |
| currentDb | 현재DB단가 | `cpa` | |
| effectiveDb | 유효DB | `unique_total` | |
| spend | 지출액 | `spend` | |
| revenue | 수익 | `margin` | |
| profitRate | 수익률 | `margin_ratio` | |
| sales | 매출액 | `sales` | |
| impressions | 노출수 | `impressions` | |
| clicks | 링크클릭 | `click` | |
| cpc | CPC | `cpc` | |
| ctr | CTR | `ctr` | |
| dbConversionRate | DB전환률 | `cvr` | |
| advertiser | 광고주 | `company_name` | |
| goalAchievement | 목표달성률 | (derived) | |
| actions | — | — | Row actions |

### Tab-Specific Additions

| Tab | Extra Columns | Purpose |
|-----|---------------|---------|
| Campaign | — | None |
| 광고세트 | `campaign_name` (optional) | Display parent campaign name |
| 광고 | — | Ad-specific fields in detail drawer only |

### Ad-specific Fields (Detail Drawer Only)

- `thumbnail` | `landingUrl` | `approval_status` | `policyTopic` | `assets` | `code`

---

## 5. Detail Drawer: Parent/Child Relationships

### Structure

```
┌─────────────────────────────────────────┐
│ 상세 정보 | 메모 | 변경내역              │
├─────────────────────────────────────────┤
│ [Breadcrumb / Hierarchy Path]           │  ← NEW
│  광고주 > 캠페인 > 광고세트 > 광고        │
├─────────────────────────────────────────┤
│ [Entity Info]                           │
│  제목, 상태, 광고주, 매체, ...           │
├─────────────────────────────────────────┤
│ [Parent/Child Section]                 │  ← NEW
│  • 상위: [캠페인명] (클릭 → 상위 상세)   │
│  • 하위: N건 광고세트 (펼치기/접기)      │
│    - 광고세트1, 광고세트2, ...           │
└─────────────────────────────────────────┘
```

### Behavior by Entity Level

| Level | Breadcrumb | Parent Section | Child Section |
|-------|------------|----------------|---------------|
| Campaign | 광고주 > 캠페인 | — | 하위 광고세트 N건 (클릭 시 해당 광고세트 상세로 이동) |
| 광고세트 | 광고주 > 캠페인 > 광고세트 | 상위 캠페인 (클릭 시 캠페인 상세) | 하위 광고 N건 |
| 광고 | 광고주 > 캠페인 > 광고세트 > 광고 | 상위 광고세트 | — |

### Interaction Rules

1. **Breadcrumb**: Each segment is clickable; navigates to that entity's detail view and switches tab if needed.
2. **Parent**: Single clickable row; opens parent entity in drawer.
3. **Child list**: Compact list of child rows; click opens child in drawer. Optional expand/collapse if many children.
4. **Tab switching**: When opening a parent/child from another tab, the HierarchyTabs selection should update to the correct tab (Campaign / 광고세트 / 광고).

### Data Requirements for Drawer

- **Campaign drawer**: Needs `campaign_id` = id for children lookup; `adset_ids` from adset data where `campaign_id` = this.id.
- **광고세트 drawer**: Needs `campaign_id` for parent; `ad_ids` from ad data where `adset_id` = this.id.
- **광고 drawer**: Needs `campaign_id`, `adset_id` for parent; no children.

---

## 6. KPI Summary

- **Campaign tab**: Aggregate KPI from `Untitled-1.json` → `total`
- **광고세트 tab**: Aggregate KPI from `Untitled-1.1.json` → `total`
- **광고 tab**: Aggregate KPI from `Untitled-1.1.1.json` → `total`

Each tab uses its own `total` for the KPI grid above the table.

---

## 7. Filter & Supporting Data

| Filter | Data Source |
|--------|-------------|
| 담당자 | Untitled-2.json (managerAccounts) |
| 광고주 | Untitled-4.json (advertisers) |
| 매체 | Extracted from media field in data |
| 상태 | Extracted from status field |

| Supporting | Data Source |
|------------|-------------|
| Media account summary | Untitled-3.json (mediaAccounts) |
| Join key | `customerId` (in entity) = `media_account_id` (in mediaAccounts) |

---

## 8. Implementation Checklist

- [ ] Define `ZenithEntityLevel`: `'campaign' | 'adset' | 'ad'`
- [ ] Extend `ZenithTableRow` with `campaign_id?`, `adset_id?`, `entityLevel`
- [ ] Create mappers: `mapRawCampaignRow`, `mapRawAdsetRow`, `mapRawAdRow`
- [ ] Wire HierarchyTabs to switch data source and table columns per tab
- [ ] Add composite IDs for selection: `campaign:${id}`, `adset:${id}`, `ad:${id}`
- [ ] Detail drawer: Breadcrumb + Parent/Child sections
- [ ] Detail drawer: Navigate to parent/child on click → update drawer + tab selection
