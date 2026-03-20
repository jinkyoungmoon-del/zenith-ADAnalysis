/**
 * Expands tableData.json to 200+ rows for pagination testing.
 * Preserves JSON pattern, naming style, and realistic metric relationships.
 */
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const RAW_DIR = join(__dirname, '../src/data/raw');

const advertisers = JSON.parse(
  readFileSync(join(RAW_DIR, 'advertisers.json'), 'utf-8')
);
const mediaAccounts = JSON.parse(
  readFileSync(join(RAW_DIR, 'mediaAccounts.json'), 'utf-8')
);
const existing = JSON.parse(
  readFileSync(join(RAW_DIR, 'tableData.json'), 'utf-8')
);

const MEDIA = ['google', 'facebook', 'tiktok'];
const STATUS = ['ON', 'ON', 'ON', 'OFF']; // ~75% ON
const BUDGET_TIERS = [150000, 200000, 300000, 500000, 700000, 1000000, 1500000, 2000000];
const BID_TYPES_GOOGLE = ['TARGET_CPA', 'TARGET_CPA', 'TARGET_CPA', 'BID_TYPE_NO_BID'];
const BID_TYPES_FB = ['BID_TYPE_NO_BID', 'BID_TYPE_NO_BID', 'BID_TYPE_NO_BID'];
const BID_TYPES_TT = ['', '', ''];

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function vary(n, pct = 0.15) { return Math.round(n * (1 + (Math.random() - 0.5) * pct)); }

function generateCustomerId(media) {
  const prefixes = { google: '2', facebook: '1', tiktok: '1' };
  const p = prefixes[media] || '2';
  return p + String(Math.floor(Math.random() * 1e15)).padStart(15, '0');
}

function generateId(media, idx) {
  const base = Date.now().toString().slice(-8) + String(idx).padStart(6, '0');
  if (media === 'google') return '23' + base;
  if (media === 'facebook') return '12024' + base.slice(-12);
  return '186' + base.slice(-12);
}

function generateName(company, media, dateStr) {
  const parts = dateStr.split('-');
  const mm = parts[1] || '03';
  const dd = (parts[2] || '19').slice(0, 2);
  const d = mm + dd;
  if (media === 'google') {
    const codes = ['ger', 'gercpm', 'ger'];
    const bid = vary(35000, 0.3);
    return `[병원]${company}>12${String(1000 + Math.floor(Math.random() * 200))}>${bid}>${pick(codes)}>${d} @${Math.floor(Math.random() * 30) + 5}`;
  }
  if (media === 'facebook') {
    const evt = 'evt_' + String.fromCharCode(65 + Math.floor(Math.random() * 26)) + String(12000 + Math.floor(Math.random() * 500));
    return `[${mm}.${dd}] [케랩7_${company}_울쎄라] ${evt}`;
  }
  const codes = ['OY', 'MO', 'IM', 'WW'];
  return `[${mm}.${dd}] ${company}_${pick(codes)}12${String(300 + Math.floor(Math.random() * 100))}_${d}`;
}

function generateRow(idx, baseRow) {
  const company = pick(advertisers);
  const media = pick(MEDIA);
  const status = pick(STATUS);
  const budget = pick(BUDGET_TIERS);
  const spendPct = 0.1 + Math.random() * 0.7;
  const spend = Math.round(budget * spendPct);
  const impressions = Math.round(vary(5000, 0.5));
  const clicks = Math.max(0, Math.round(impressions * (0.003 + Math.random() * 0.02)));
  const uniqueTotal = clicks > 0 ? Math.round(clicks * (0.05 + Math.random() * 0.25)) : 0;
  const sales = uniqueTotal > 0 ? Math.round(vary(50000 + uniqueTotal * 40000, 0.3)) : (Math.random() < 0.3 ? vary(50000) : 0);
  const margin = sales - spend;
  const marginRatio = spend > 0 ? Math.round((margin / spend) * 100) : 0;
  const cpc = clicks > 0 ? Math.round(spend / clicks) : 0;
  const ctr = impressions > 0 ? Number(((clicks / impressions) * 100).toFixed(2)) : 0;
  const cpa = uniqueTotal > 0 ? Math.round(spend / uniqueTotal) : 0;
  const cvr = clicks > 0 ? Number(((uniqueTotal / clicks) * 100).toFixed(2)) : 0;
  const bidamount = media === 'google' && Math.random() > 0.3 ? vary(40000, 0.3) : 0;
  const bidType = media === 'google' ? pick(BID_TYPES_GOOGLE) : (media === 'facebook' ? pick(BID_TYPES_FB) : pick(BID_TYPES_TT));
  const d = new Date();
  d.setDate(d.getDate() - Math.floor(Math.random() * 5));
  const createDate = d.toISOString().slice(0, 19).replace('T', ' ');

  const suffixes = ['(HS)', '(JE)', '_케어랩스', '○', '_3_(HS)', '_(1팀)'];
  const customerName = company.company_name + pick(suffixes);

  const mediaAccs = mediaAccounts.filter(a => a.media === media);
  const acc = mediaAccs.length ? mediaAccs[Math.floor(Math.random() * mediaAccs.length)] : null;
  const customerId = acc?.media_account_id || generateCustomerId(media);

  return {
    auto_cnt: String(Math.floor(Math.random() * 6)),
    company_id: company.company_id,
    company_name: company.company_name,
    customerName,
    customerId,
    media,
    id: generateId(media, idx),
    name: generateName(company.company_name, media, createDate.slice(0, 10)),
    memo_cnt: Math.random() < 0.1 ? '1' : '0',
    status,
    budget: budget.toLocaleString('ko-KR'),
    bidamount: bidamount > 0 ? bidamount.toLocaleString('ko-KR') : '0',
    bidamount_type: '',
    biddingStrategyType: '',
    bid_type: bidType,
    impressions: impressions.toLocaleString('ko-KR'),
    click: String(clicks),
    spend: spend.toLocaleString('ko-KR'),
    sales: sales.toLocaleString('ko-KR'),
    unique_total: String(uniqueTotal),
    margin: margin.toLocaleString('ko-KR'),
    create_date: createDate,
    metrics: '',
    margin_ratio: String(marginRatio),
    cpc: cpc > 0 ? cpc.toLocaleString('ko-KR') : '0',
    ctr,
    cpa: cpa > 0 ? cpa.toLocaleString('ko-KR') : '0',
    cvr,
    class: status === 'OFF' ? 'off' : '',
    campaign_bidamount: '0',
  };
}

const currentRows = existing.data || [];
const currentCount = currentRows.length;
const targetCount = 220;
const toAdd = Math.max(0, targetCount - currentCount);

const newRows = [];
for (let i = 0; i < toAdd; i++) {
  newRows.push(generateRow(currentCount + i, currentRows[i % currentRows.length]));
}

const expandedData = [...currentRows, ...newRows];

const totalImpressions = expandedData.reduce((s, r) => s + parseInt(String(r.impressions || '0').replace(/,/g, ''), 10), 0);
const totalClick = expandedData.reduce((s, r) => s + parseInt(String(r.click || '0').replace(/,/g, ''), 10), 0);
const totalSpend = expandedData.reduce((s, r) => s + parseInt(String(r.spend || '0').replace(/,/g, ''), 10), 0);
const totalMargin = expandedData.reduce((s, r) => s + parseInt(String(r.margin || '0').replace(/,/g, ''), 10), 0);
const totalSales = expandedData.reduce((s, r) => s + parseInt(String(r.sales || '0').replace(/,/g, ''), 10), 0);
const totalBudget = expandedData.reduce((s, r) => s + parseInt(String(r.budget || '0').replace(/,/g, ''), 10), 0);
const totalBidamount = expandedData.reduce((s, r) => s + parseInt(String(r.bidamount || '0').replace(/,/g, ''), 10), 0);
const totalUnique = expandedData.reduce((s, r) => s + parseInt(String(r.unique_total || '0').replace(/,/g, ''), 10), 0);

const avgCpc = totalClick > 0 ? Math.round(totalSpend / totalClick) : 0;
const avgCtr = totalImpressions > 0 ? Number(((totalClick / totalImpressions) * 100).toFixed(4)) : 0;
const avgCpa = totalUnique > 0 ? Math.round(totalSpend / totalUnique) : 0;
const avgCvr = totalClick > 0 ? Number(((totalUnique / totalClick) * 100).toFixed(4)) : 0;
const avgMarginRatio = totalSpend > 0 ? Number(((totalMargin / totalSpend) * 100).toFixed(2)) : 0;

const output = {
  total: {
    impressions: totalImpressions.toLocaleString('ko-KR'),
    click: totalClick.toLocaleString('ko-KR'),
    spend: totalSpend.toLocaleString('ko-KR'),
    margin: totalMargin.toLocaleString('ko-KR'),
    unique_total: totalUnique,
    sales: totalSales.toLocaleString('ko-KR'),
    budget: totalBudget.toLocaleString('ko-KR'),
    bidamount: totalBidamount.toLocaleString('ko-KR'),
    cpc: totalSpend,
    ctr: totalImpressions > 0 ? (totalClick / totalImpressions) * 100 : 0,
    cpa: totalSpend,
    cvr: totalClick > 0 ? (totalUnique / totalClick) * 100 : 0,
    margin_ratio: totalSpend > 0 ? (totalMargin / totalSpend) * 100 : 0,
    expect_db: Math.round(totalUnique * 1.2),
    avg_cpc: avgCpc.toLocaleString('ko-KR'),
    avg_cpa: avgCpa.toLocaleString('ko-KR'),
    avg_cvr: avgCvr,
    avg_ctr: avgCtr,
    avg_margin_ratio: avgMarginRatio,
  },
  data: expandedData,
};

writeFileSync(join(RAW_DIR, 'tableData.json'), JSON.stringify(output, null, 4), 'utf-8');
console.log(`Expanded from ${currentCount} to ${expandedData.length} rows.`);
