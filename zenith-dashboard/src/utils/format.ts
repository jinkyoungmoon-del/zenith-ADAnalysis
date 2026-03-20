export function formatCurrency(n: number): string {
  return `${(n / 10000).toFixed(0)}만`;
}

export function formatPercent(n: number): string {
  return `${n}%`;
}
