/**
 * Expands adData.json to 60+ rows for AD tab pagination and realistic operations.
 * Preserves Zenith ad shape, naming, and distribution across media/approval/operation.
 */
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const RAW_DIR = join(__dirname, '../src/data/raw');

const existing = JSON.parse(readFileSync(join(RAW_DIR, 'adData.json'), 'utf-8'));
const EMPTY_METRICS = '{"2026-03-19_0":{"cpa":0,"click":0,"sales":0,"spend":0,"margin":0,"impressions":0,"margin_ratio":0,"unique_total":0},"2026-03-19_1":{"cpa":0,"click":0,"sales":0,"spend":0,"margin":0,"impressions":0,"margin_ratio":0,"unique_total":0},"2026-03-20_0":{"cpa":0,"click":0,"sales":0,"spend":0,"margin":0,"impressions":0,"margin_ratio":0,"unique_total":0}}';

const AD_CONTEXTS = [
  { campaign_id: '23670549737', adset_id: '194913594416', media: 'google', company_name: '라이브치과병원', customerName: '라이브치과병원_3_(HS)', customerId: '4090847556', company_id: '2762', namePrefix: '#12287_', nameSuffix: ' *80000 &ger', siteBase: 10319, landingBase: 'https://cozydental.net/QA12287?site=' },
  { campaign_id: '1858901545568433', adset_id: '1858901545570497', media: 'tiktok', company_name: '나인비뇨의학과의원', customerName: '나인비뇨의학과의원_케어랩스', customerId: '7436293893135843329', company_id: '984', namePrefix: '#12301_', nameSuffix: ' *50000 &ter', siteBase: 101, landingBase: 'https://event.hotblood.co.kr/TT12301?site=' },
  { campaign_id: '120243375901110763', adset_id: '120243375901110800', media: 'facebook', company_name: '디데이의원', customerName: '디데이의원○', customerId: '284211373164231', company_id: '3143', namePrefix: '[FB] evt_', nameSuffix: ' @15', siteBase: 101, landingBase: 'https://event.example.com/FB?site=' },
  { campaign_id: '1572434', adset_id: '1572435', media: 'kakao', company_name: '플란치과병원인천점', customerName: '플란치과병원 부평점', customerId: '738471', company_id: '369', namePrefix: 'K_디스플레이_', nameSuffix: '', siteBase: 1, landingBase: 'https://bizform.kakao.com/' },
];

const APPROVAL_STATUSES = ['APPROVED', 'APPROVED', 'APPROVED_LIMITED', 'APPROVED_LIMITED', 'PENDING', 'REJECTED', 'DISAPPROVED'];
const THUMBNAILS_GOOGLE = [
  'http://i4.ytimg.com/vi/H5OtwSVgO1k/mqdefault.jpg',
  'http://i4.ytimg.com/vi/hEsJw4cUW_Y/mqdefault.jpg',
  'http://i4.ytimg.com/vi/ymOq6InGZtY/mqdefault.jpg',
  'http://i4.ytimg.com/vi/digVv4w4wNg/mqdefault.jpg',
  'http://i4.ytimg.com/vi/yZ9CJlr1mVY/mqdefault.jpg',
  'http://i4.ytimg.com/vi/ZzSI_7jonAM/mqdefault.jpg',
  'http://i4.ytimg.com/vi/JE7QLvYsj4k/mqdefault.jpg',
  'http://i4.ytimg.com/vi/RuGYgwpMTQ8/mqdefault.jpg',
];
const THUMBNAILS_TIKTOK = 'http://p16-sign-sg.tiktokcdn.com/tos-alisg-p-0051c001-sg/ooEoIBAGm6L1AaB0siabfLhdpUzBwiYwoSHmAu~tplv-noop.image?dr=18692&refresh_token=c452dc82&x-expires=1773993679&x-signature=h1QlZxASxbBcRFyUnxDkOL3wkzs%3D&t=9276707c&ps=14f1eb3e&shp=9e36835a&shcp=623c3a84&idc=my&VideoID=v10033g50000d6kekofog65jm79d4bkg';
const THUMBNAILS_FB = 'https://scontent.xx.fbcdn.net/v/t15.13418-10/placeholder.jpg';
const THUMBNAILS_KAKAO = 'https://dn-img-page.kakao.com/placeholder.jpg';

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function vary(n, pct = 0.2) { return Math.round(n * (1 + (Math.random() - 0.5) * pct)); }

function generateAdId(media, idx) {
  if (media === 'google') return String(800964552000 + idx);
  if (media === 'tiktok') return String(1860069805905000 + idx);
  if (media === 'facebook') return String(120243375901110000 + idx);
  return String(1572435000 + idx);
}

function generateAdRow(idx, ctx) {
  const site = ctx.siteBase + idx;
  const name = ctx.namePrefix + (ctx.namePrefix.includes('evt_') ? 'XN' + (12390 + idx) : ctx.namePrefix.includes('K_') ? String(100 + idx) : String(site)) + ctx.nameSuffix;
  const adId = generateAdId(ctx.media, idx);
  const approval = pick(APPROVAL_STATUSES);
  const autoCnt = Math.random() < 0.35 ? String(Math.floor(Math.random() * 3) + 1) : '0';
  const memoCnt = Math.random() < 0.15 ? '1' : '0';
  const status = Math.random() < 0.9 ? 'ON' : 'OFF';
  const impressions = vary(50 + idx * 12, 0.4);
  const clicks = Math.floor(impressions * (0.005 + Math.random() * 0.02));
  const spend = vary(100 + idx * 50, 0.3);
  const sales = clicks > 0 && Math.random() < 0.2 ? vary(50000, 0.3) : 0;
  const margin = sales - spend;
  const marginRatio = spend > 0 ? Math.round((margin / spend) * 100) : 0;
  const cpc = clicks > 0 ? Math.round(spend / clicks) : 0;
  const ctr = impressions > 0 ? Number(((clicks / impressions) * 100).toFixed(2)) : 0;
  const uniqueTotal = clicks > 0 ? Math.floor(clicks * (0.05 + Math.random() * 0.2)) : 0;
  const cpa = uniqueTotal > 0 ? Math.round(spend / uniqueTotal) : 0;
  const cvr = clicks > 0 ? Number(((uniqueTotal / clicks) * 100).toFixed(2)) : 0;

  let thumbnail = '';
  if (ctx.media === 'google') thumbnail = THUMBNAILS_GOOGLE[idx % THUMBNAILS_GOOGLE.length];
  else if (ctx.media === 'tiktok') thumbnail = THUMBNAILS_TIKTOK;
  else if (ctx.media === 'facebook') thumbnail = THUMBNAILS_FB;
  else thumbnail = THUMBNAILS_KAKAO;

  const classMap = { APPROVED: 'approved', APPROVED_LIMITED: 'approved_limited', REJECTED: 'rejected', DISAPPROVED: 'rejected', PENDING: '' };
  const classVal = classMap[approval] || (status === 'OFF' ? 'off' : '');

  return {
    auto_cnt: autoCnt,
    company_id: ctx.company_id,
    company_name: ctx.company_name,
    customerName: ctx.customerName,
    customerId: ctx.customerId,
    campaign_id: ctx.campaign_id,
    adset_id: ctx.adset_id,
    media: ctx.media,
    id: adId,
    name,
    memo_cnt: memoCnt,
    code: '',
    status,
    approval_status: approval,
    policyTopic: ctx.media === 'google' ? 'HEALTH_IN_PERSONALIZED_ADS' : '',
    thumbnail: thumbnail || undefined,
    assets: ctx.media === 'google' ? String(338000000000 + idx) : '',
    landingUrl: ctx.landingBase + site,
    budget: '0',
    bidamount: '0',
    bidamount_type: '',
    impressions: String(impressions),
    click: String(clicks),
    spend: String(spend),
    sales: String(sales),
    unique_total: String(uniqueTotal),
    margin: String(margin),
    create_date: '2026-03-19 16:06:45',
    metrics: EMPTY_METRICS,
    margin_ratio: String(marginRatio),
    cpc: String(cpc),
    ctr,
    cpa: String(cpa),
    cvr,
    class: classVal,
    campaign_bidamount: '0',
  };
}

const existingData = existing.data || [];
const targetCount = 65;
const toAdd = targetCount - existingData.length;

if (toAdd <= 0) {
  console.log('adData already has', existingData.length, 'rows. No expansion needed.');
  process.exit(0);
}

const newRows = [];
for (let i = 0; i < toAdd; i++) {
  const ctx = AD_CONTEXTS[i % AD_CONTEXTS.length];
  const row = generateAdRow(existingData.length + i, ctx);
  newRows.push(row);
}

const expandedData = [...existingData, ...newRows];

const totalImpressions = expandedData.reduce((s, r) => s + parseInt(r.impressions || 0, 10), 0);
const totalClick = expandedData.reduce((s, r) => s + parseInt(r.click || 0, 10), 0);
const totalSpend = expandedData.reduce((s, r) => s + parseInt(String(r.spend || 0).replace(/,/g, ''), 10), 0);
const totalMargin = expandedData.reduce((s, r) => s + parseInt(String(r.margin || 0).replace(/,/g, ''), 10), 0);
const totalSales = expandedData.reduce((s, r) => s + parseInt(String(r.sales || 0).replace(/,/g, ''), 10), 0);
const totalUnique = expandedData.reduce((s, r) => s + parseInt(r.unique_total || 0, 10), 0);

const output = {
  total: {
    impressions: String(totalImpressions.toLocaleString()),
    click: String(totalClick.toLocaleString()),
    spend: String(totalSpend.toLocaleString()),
    margin: String(totalMargin.toLocaleString()),
    unique_total: totalUnique,
    sales: String(totalSales.toLocaleString()),
    budget: '0',
    bidamount: '0',
    cpc: totalClick > 0 ? Math.round(totalSpend / totalClick) : 0,
    ctr: totalImpressions > 0 ? Number(((totalClick / totalImpressions) * 100).toFixed(2)) : 0,
    cpa: totalUnique > 0 ? Math.round(totalSpend / totalUnique) : 0,
    cvr: totalClick > 0 ? Number(((totalUnique / totalClick) * 100).toFixed(2)) : 0,
    margin_ratio: totalSpend > 0 ? Number(((totalMargin / totalSpend) * 100).toFixed(2)) : 0,
    expect_db: 0,
    avg_cpc: totalClick > 0 ? String(Math.round(totalSpend / totalClick)) : '0',
    avg_cpa: totalUnique > 0 ? String(Math.round(totalSpend / totalUnique)) : '0',
    avg_cvr: totalClick > 0 ? (totalUnique / totalClick) * 100 : 0,
    avg_ctr: totalImpressions > 0 ? (totalClick / totalImpressions) * 100 : 0,
    avg_margin_ratio: totalSpend > 0 ? (totalMargin / totalSpend) * 100 : 0,
  },
  data: expandedData,
};

writeFileSync(join(RAW_DIR, 'adData.json'), JSON.stringify(output, null, 4), 'utf-8');
console.log('Expanded adData.json from', existingData.length, 'to', expandedData.length, 'rows.');
console.log('Media distribution:', { google: expandedData.filter(r => r.media === 'google').length, tiktok: expandedData.filter(r => r.media === 'tiktok').length, facebook: expandedData.filter(r => r.media === 'facebook').length, kakao: expandedData.filter(r => r.media === 'kakao').length });
