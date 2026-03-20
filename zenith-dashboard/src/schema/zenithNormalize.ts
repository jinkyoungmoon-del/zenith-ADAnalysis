/**
 * Zenith Data Mapping - Numeric Normalization Rules
 * Handles string/number coercion and comma-separated values from raw JSON.
 */

// =============================================================================
// NORMALIZATION RULES
// =============================================================================
//
// 1. Comma-separated strings: "800,000" | "3,734" | "-1,564"
//    -> Strip commas, parse as number. Empty string -> 0.
//
// 2. Mixed string | number: cpc, cpa can be "0" | "3,734" | 0
//    -> Coerce to number via parseNumeric.
//
// 3. Percent-like values: ctr, cvr, margin_ratio (e.g. 2.17, 18.75, "17")
//    -> Parse to number. Already stored as percentage (not 0-1).
//
// 4. Zero handling: "0", "", 0, null, undefined -> 0
//
// 5. Invalid/NaN -> 0
//

/**
 * Parse a value that may be string (with commas) or number to a number.
 * - "800,000" -> 800000
 * - "0" -> 0
 * - "" -> 0
 * - 2.17 -> 2.17
 * - null | undefined -> 0
 */
export function parseNumeric(value: string | number | null | undefined): number {
  if (value === null || value === undefined) return 0;
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : 0;
  }
  const cleaned = String(value).replace(/,/g, '').trim();
  if (cleaned === '') return 0;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : 0;
}

/**
 * Parse integer (for counts: impressions, clicks, unique_total).
 * Rounds to nearest integer.
 */
export function parseInteger(value: string | number | null | undefined): number {
  return Math.round(parseNumeric(value));
}
