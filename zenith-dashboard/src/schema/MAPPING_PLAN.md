# Zenith Data Mapping Plan

## Final Mapping Table

### Main Table Columns (AS-IS)

| Zenith Column (한글) | Zenith Field   | Raw JSON Field   | Source File   | Normalization                    |
|---------------------|----------------|------------------|---------------|----------------------------------|
| 매체                | media          | media            | Untitled-1    | String, direct                   |
| 제목                | title          | name             | Untitled-1    | String, direct                   |
| 상태                | status         | status           | Untitled-1    | "ON" \| "OFF", mapStatus()       |
| 예산                | budget         | budget           | Untitled-1    | parseNumeric (strip commas)       |
| 입찰가              | bidPrice       | bidamount        | Untitled-1    | parseNumeric                     |
| 현재DB단가          | currentDb      | cpa              | Untitled-1    | parseNumeric (string \| number)  |
| 유효DB              | effectiveDb    | unique_total     | Untitled-1    | parseInteger                     |
| 지출액              | spend          | spend            | Untitled-1    | parseNumeric                     |
| 수익                | revenue        | margin           | Untitled-1    | parseNumeric                     |
| 수익률              | profitRate     | margin_ratio     | Untitled-1    | parseNumeric                     |
| 매출액              | sales          | sales            | Untitled-1    | parseNumeric                     |
| 노출수              | impressions    | impressions      | Untitled-1    | parseInteger                     |
| 링크클릭            | clicks         | click            | Untitled-1    | parseInteger                     |
| CPC                 | cpc            | cpc              | Untitled-1    | parseNumeric (string \| number)  |
| CTR                 | ctr            | ctr              | Untitled-1    | parseNumeric                     |
| DB전환률            | dbConversionRate | cvr            | Untitled-1    | parseNumeric                     |

### Supporting / Optional Fields

| Zenith Field      | Raw JSON Field    | Source File   | Purpose                          |
|-------------------|-------------------|---------------|----------------------------------|
| memoCnt           | memo_cnt          | Untitled-1    | 메모 여부 badge (0 = none)       |
| autoCnt           | auto_cnt          | Untitled-1    | 자동화 여부 badge (0 = none)    |
| approvedLimited   | approved_limited   | Untitled-3    | Join via customerId; optional   |
| over              | over              | Untitled-3    | Join via customerId; optional   |
| isExposed         | is_exposed        | Untitled-3    | Join via customerId; optional   |

### KPI Totals (from Untitled-1 total)

| KPI Display      | Zenith Field | Raw Field       | Normalization   |
|------------------|--------------|-----------------|-----------------|
| 예산 합계        | budget       | budget          | parseNumeric     |
| 지출액           | spend        | spend           | parseNumeric     |
| 수익             | revenue      | margin          | parseNumeric     |
| 매출액           | sales        | sales           | parseNumeric     |
| 노출수           | impressions  | impressions     | parseInteger     |
| 링크클릭         | clicks       | click           | parseInteger     |
| 유효DB           | effectiveDb  | unique_total    | parseInteger     |
| 평균 CPC         | avgCpc       | avg_cpc         | parseNumeric     |
| 평균 CPA         | avgCpa       | avg_cpa         | parseNumeric     |
| 평균 CTR         | avgCtr       | avg_ctr         | parseNumeric     |
| 평균 CVR         | avgCvr       | avg_cvr         | parseNumeric     |
| 수익률           | profitRate   | avg_margin_ratio | parseNumeric    |
| 예상 DB          | expectDb     | expect_db       | parseInteger     |

### Numeric Normalization Rules

| Rule              | Input Examples                    | Output   |
|-------------------|-----------------------------------|----------|
| parseNumeric       | "800,000", "3,734", "-1,564", 0   | number   |
| parseNumeric       | "", "0", null, undefined           | 0        |
| parseInteger       | Same as parseNumeric             | Math.round(n) |
| Invalid/NaN        | Any non-numeric                   | 0        |

### Filter Sources

| Filter        | Source File   | Join Key / Notes                    |
|---------------|---------------|-------------------------------------|
| 광고주        | Untitled-4    | company_id in Untitled-1            |
| 매체          | Untitled-1    | Distinct media                      |
| 상태          | Untitled-1    | Distinct status                     |
| 담당자(매니저) | Untitled-2    | No join key; needs backend or pattern |

### Media Account Join (Untitled-3)

- Join: `customerId` (Untitled-1) = `media_account_id` (Untitled-3)
- Enriches: approvedLimited, over, isExposed
