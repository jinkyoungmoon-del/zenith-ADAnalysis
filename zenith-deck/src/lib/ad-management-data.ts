export type CampaignStatus =
  | "active"
  | "warning"
  | "error"
  | "ending"
  | "pending";
export type MediaType = "메타" | "구글" | "카카오" | "틱톡";
export type PeriodType = "오늘" | "최근7일" | "최근30일";

export type CampaignIssueType =
  | "수익률 저하"
  | "지출만 발생"
  | "DB 0"
  | "연동 오류"
  | "종료 임박"
  | null;

export type AdSetIssueType =
  | "입찰 과다"
  | "타겟 과소"
  | "타겟 과다"
  | "전환 저하"
  | "학습 부족"
  | "예산 소진 빠름"
  | null;

export type AdIssueType =
  | "클릭률 저조"
  | "소재 승인 실패"
  | "성과 저하"
  | "노출 저조"
  | "랜딩 이탈 높음"
  | null;

export interface Campaign {
  id: string;
  campaignName: string;
  advertiserName: string;
  media: MediaType;
  owner: string;
  isFavorite: boolean;
  isMine: boolean;
  status: CampaignStatus;
  spend: number;
  dbCount: number;
  costPerDb: number;
  roi: number;
  revenue: number;
  changeRate: number | null;
  issueType: CampaignIssueType;
  hasSyncError: boolean;
  hasZeroDb: boolean;
  updatedAt: string;
  period: PeriodType;
}

export interface AdSet {
  id: string;
  campaignId: string;
  adSetName: string;
  targetSummary: string;
  owner: string;
  status: CampaignStatus;
  budget: number;
  bid: number;
  dbCount: number;
  costPerDb: number;
  roi: number;
  changeRate: number | null;
  issueType: AdSetIssueType;
  updatedAt: string;
  period: PeriodType;
}

export interface Ad {
  id: string;
  campaignId: string;
  adSetId: string;
  adName: string;
  creativeType: string;
  owner: string;
  status: CampaignStatus;
  impressions: number;
  clicks: number;
  ctr: number;
  cpc: number;
  conversions: number;
  conversionRate: number;
  changeRate: number | null;
  issueType: AdIssueType;
  updatedAt: string;
  period: PeriodType;
}

export const campaigns: Campaign[] = [
  {
    id: "c1",
    campaignName: "강남퍼펙트치과_메타_리드",
    advertiserName: "강남퍼펙트치과",
    media: "메타",
    owner: "김운영",
    isFavorite: true,
    isMine: true,
    status: "active",
    spend: 3_200_000,
    dbCount: 132,
    costPerDb: 24_242,
    roi: 38,
    revenue: 4_416_000,
    changeRate: 5,
    issueType: null,
    hasSyncError: false,
    hasZeroDb: false,
    updatedAt: "2025-03-17 10:15",
    period: "최근7일",
  },
  {
    id: "c2",
    campaignName: "서울더샵의원_구글_전환",
    advertiserName: "서울더샵의원",
    media: "구글",
    owner: "이담당",
    isFavorite: true,
    isMine: false,
    status: "warning",
    spend: 2_100_000,
    dbCount: 51,
    costPerDb: 41_176,
    roi: 12,
    revenue: 235_200,
    changeRate: -18,
    issueType: "수익률 저하",
    hasSyncError: false,
    hasZeroDb: false,
    updatedAt: "2025-03-17 09:42",
    period: "최근7일",
  },
  {
    id: "c3",
    campaignName: "라이브치과병원_틱톡_리드",
    advertiserName: "라이브치과병원",
    media: "틱톡",
    owner: "박매니저",
    isFavorite: true,
    isMine: true,
    status: "error",
    spend: 850_000,
    dbCount: 0,
    costPerDb: 0,
    roi: 0,
    revenue: 0,
    changeRate: null,
    issueType: "지출만 발생",
    hasSyncError: true,
    hasZeroDb: true,
    updatedAt: "2025-03-16 18:20",
    period: "최근7일",
  },
  {
    id: "c4",
    campaignName: "리턴성형외과_카카오_리드",
    advertiserName: "리턴성형외과",
    media: "카카오",
    owner: "최운영",
    isFavorite: true,
    isMine: true,
    status: "active",
    spend: 4_500_000,
    dbCount: 98,
    costPerDb: 45_918,
    roi: 52,
    revenue: 6_840_000,
    changeRate: 3,
    issueType: null,
    hasSyncError: false,
    hasZeroDb: false,
    updatedAt: "2025-03-17 08:30",
    period: "최근30일",
  },
  {
    id: "c5",
    campaignName: "강남스마일치과_메타_리드",
    advertiserName: "강남스마일치과",
    media: "메타",
    owner: "김운영",
    isFavorite: false,
    isMine: true,
    status: "active",
    spend: 1_800_000,
    dbCount: 67,
    costPerDb: 26_866,
    roi: 45,
    revenue: 2_610_000,
    changeRate: 2,
    issueType: null,
    hasSyncError: false,
    hasZeroDb: false,
    updatedAt: "2025-03-17 07:15",
    period: "최근7일",
  },
  {
    id: "c6",
    campaignName: "홍대미소치과_구글_전환",
    advertiserName: "홍대미소치과",
    media: "구글",
    owner: "이담당",
    isFavorite: false,
    isMine: false,
    status: "ending",
    spend: 1_200_000,
    dbCount: 28,
    costPerDb: 42_857,
    roi: 8,
    revenue: 96_000,
    changeRate: -25,
    issueType: "종료 임박",
    hasSyncError: false,
    hasZeroDb: false,
    updatedAt: "2025-03-16 22:00",
    period: "최근7일",
  },
  {
    id: "c7",
    campaignName: "서울뷰티의원_카카오_리드",
    advertiserName: "서울뷰티의원",
    media: "카카오",
    owner: "최운영",
    isFavorite: false,
    isMine: true,
    status: "error",
    spend: 0,
    dbCount: 0,
    costPerDb: 0,
    roi: 0,
    revenue: 0,
    changeRate: null,
    issueType: "연동 오류",
    hasSyncError: true,
    hasZeroDb: true,
    updatedAt: "2025-03-15 14:00",
    period: "최근7일",
  },
  {
    id: "c8",
    campaignName: "강남라미드_메타_전환",
    advertiserName: "강남라미드",
    media: "메타",
    owner: "박매니저",
    isFavorite: false,
    isMine: false,
    status: "warning",
    spend: 2_800_000,
    dbCount: 45,
    costPerDb: 62_222,
    roi: 15,
    revenue: 420_000,
    changeRate: -12,
    issueType: "수익률 저하",
    hasSyncError: false,
    hasZeroDb: false,
    updatedAt: "2025-03-17 06:00",
    period: "최근30일",
  },
  {
    id: "c9",
    campaignName: "이태원성형_틱톡_리드",
    advertiserName: "이태원성형",
    media: "틱톡",
    owner: "김운영",
    isFavorite: false,
    isMine: true,
    status: "active",
    spend: 1_500_000,
    dbCount: 58,
    costPerDb: 25_862,
    roi: 42,
    revenue: 2_100_000,
    changeRate: 8,
    issueType: null,
    hasSyncError: false,
    hasZeroDb: false,
    updatedAt: "2025-03-17 09:00",
    period: "오늘",
  },
  {
    id: "c10",
    campaignName: "잠실치과_구글_리드",
    advertiserName: "잠실치과",
    media: "구글",
    owner: "이담당",
    isFavorite: true,
    isMine: false,
    status: "active",
    spend: 3_100_000,
    dbCount: 89,
    costPerDb: 34_831,
    roi: 48,
    revenue: 4_656_000,
    changeRate: 4,
    issueType: null,
    hasSyncError: false,
    hasZeroDb: false,
    updatedAt: "2025-03-17 10:00",
    period: "최근7일",
  },
  {
    id: "c11",
    campaignName: "분당피부과_카카오_전환",
    advertiserName: "분당피부과",
    media: "카카오",
    owner: "최운영",
    isFavorite: false,
    isMine: true,
    status: "warning",
    spend: 920_000,
    dbCount: 12,
    costPerDb: 76_667,
    roi: 6,
    revenue: 55_200,
    changeRate: -22,
    issueType: "수익률 저하",
    hasSyncError: false,
    hasZeroDb: false,
    updatedAt: "2025-03-16 16:30",
    period: "최근7일",
  },
  {
    id: "c12",
    campaignName: "마포성형_구글_전환",
    advertiserName: "마포성형",
    media: "구글",
    owner: "이담당",
    isFavorite: true,
    isMine: true,
    status: "active",
    spend: 5_200_000,
    dbCount: 112,
    costPerDb: 46_429,
    roi: 55,
    revenue: 8_580_000,
    changeRate: 7,
    issueType: null,
    hasSyncError: false,
    hasZeroDb: false,
    updatedAt: "2025-03-17 10:32",
    period: "오늘",
  },
];

export const adSets: AdSet[] = [
  { id: "as1", campaignId: "c1", adSetName: "리드확장세트_A", targetSummary: "25-44세 여성, 서울", owner: "김운영", status: "active", budget: 1_500_000, bid: 5000, dbCount: 68, costPerDb: 22_059, roi: 42, changeRate: 6, issueType: null, updatedAt: "2025-03-17 10:00", period: "최근7일" },
  { id: "as2", campaignId: "c1", adSetName: "리드확장세트_B", targetSummary: "30-50세 남녀, 경기", owner: "김운영", status: "active", budget: 1_700_000, bid: 4500, dbCount: 64, costPerDb: 26_563, roi: 34, changeRate: 4, issueType: null, updatedAt: "2025-03-17 09:45", period: "최근7일" },
  { id: "as3", campaignId: "c2", adSetName: "전환타겟_검색", targetSummary: "치과 검색 키워드", owner: "이담당", status: "warning", budget: 1_200_000, bid: 8500, dbCount: 28, costPerDb: 42_857, roi: 10, changeRate: -20, issueType: "입찰 과다", updatedAt: "2025-03-17 09:30", period: "최근7일" },
  { id: "as4", campaignId: "c2", adSetName: "전환타겟_리타겟", targetSummary: "방문자 리타겟", owner: "이담당", status: "warning", budget: 900_000, bid: 3200, dbCount: 23, costPerDb: 39_130, roi: 14, changeRate: -15, issueType: "전환 저하", updatedAt: "2025-03-17 09:00", period: "최근7일" },
  { id: "as5", campaignId: "c3", adSetName: "틱톡_리드세트", targetSummary: "18-35세 관심타겟", owner: "박매니저", status: "error", budget: 500_000, bid: 2000, dbCount: 0, costPerDb: 0, roi: 0, changeRate: null, issueType: null, updatedAt: "2025-03-16 18:00", period: "최근7일" },
  { id: "as6", campaignId: "c3", adSetName: "틱톡_백업세트", targetSummary: "35-50세 확장", owner: "박매니저", status: "error", budget: 350_000, bid: 1800, dbCount: 0, costPerDb: 0, roi: 0, changeRate: null, issueType: null, updatedAt: "2025-03-16 17:30", period: "최근7일" },
  { id: "as7", campaignId: "c4", adSetName: "카카오_채널리드", targetSummary: "채널 구독자", owner: "최운영", status: "active", budget: 2_500_000, bid: 3500, dbCount: 55, costPerDb: 45_455, roi: 55, changeRate: 5, issueType: null, updatedAt: "2025-03-17 08:15", period: "최근30일" },
  { id: "as8", campaignId: "c4", adSetName: "카카오_키워드리드", targetSummary: "키워드 매칭", owner: "최운영", status: "active", budget: 2_000_000, bid: 4200, dbCount: 43, costPerDb: 46_512, roi: 48, changeRate: 1, issueType: null, updatedAt: "2025-03-17 08:00", period: "최근30일" },
  { id: "as9", campaignId: "c5", adSetName: "메타_리드_A", targetSummary: "25-40세 여성", owner: "김운영", status: "active", budget: 1_000_000, bid: 4000, dbCount: 42, costPerDb: 23_810, roi: 48, changeRate: 3, issueType: null, updatedAt: "2025-03-17 07:00", period: "최근7일" },
  { id: "as10", campaignId: "c5", adSetName: "메타_리드_B", targetSummary: "30-45세 남성", owner: "김운영", status: "active", budget: 800_000, bid: 3800, dbCount: 25, costPerDb: 32_000, roi: 40, changeRate: 1, issueType: null, updatedAt: "2025-03-17 06:45", period: "최근7일" },
  { id: "as11", campaignId: "c6", adSetName: "종료임박_세트", targetSummary: "잔여 예산 타겟", owner: "이담당", status: "ending", budget: 200_000, bid: 3000, dbCount: 8, costPerDb: 25_000, roi: 5, changeRate: -30, issueType: "예산 소진 빠름", updatedAt: "2025-03-16 21:00", period: "최근7일" },
  { id: "as12", campaignId: "c6", adSetName: "종료임박_백업", targetSummary: "확장 타겟", owner: "이담당", status: "ending", budget: 150_000, bid: 2500, dbCount: 6, costPerDb: 25_000, roi: 12, changeRate: -18, issueType: null, updatedAt: "2025-03-16 20:30", period: "최근7일" },
  { id: "as13", campaignId: "c7", adSetName: "연동오류_세트", targetSummary: "기본 타겟", owner: "최운영", status: "error", budget: 0, bid: 0, dbCount: 0, costPerDb: 0, roi: 0, changeRate: null, issueType: null, updatedAt: "2025-03-15 13:00", period: "최근7일" },
  { id: "as14", campaignId: "c8", adSetName: "입찰과다_세트", targetSummary: "경쟁 키워드", owner: "박매니저", status: "warning", budget: 1_500_000, bid: 12000, dbCount: 22, costPerDb: 68_182, roi: 8, changeRate: -15, issueType: "입찰 과다", updatedAt: "2025-03-17 05:30", period: "최근30일" },
  { id: "as15", campaignId: "c8", adSetName: "타겟과소_세트", targetSummary: "좁은 타겟", owner: "박매니저", status: "warning", budget: 1_300_000, bid: 8000, dbCount: 23, costPerDb: 56_522, roi: 20, changeRate: -8, issueType: "타겟 과소", updatedAt: "2025-03-17 05:00", period: "최근30일" },
  { id: "as16", campaignId: "c9", adSetName: "틱톡_리드_메인", targetSummary: "18-35세", owner: "김운영", status: "active", budget: 900_000, bid: 2200, dbCount: 35, costPerDb: 25_714, roi: 45, changeRate: 10, issueType: null, updatedAt: "2025-03-17 08:45", period: "오늘" },
  { id: "as17", campaignId: "c9", adSetName: "틱톡_리드_확장", targetSummary: "35-50세", owner: "김운영", status: "active", budget: 600_000, bid: 2000, dbCount: 23, costPerDb: 26_087, roi: 38, changeRate: 5, issueType: null, updatedAt: "2025-03-17 08:30", period: "오늘" },
  { id: "as18", campaignId: "c10", adSetName: "구글_리드_검색", targetSummary: "검색 캠페인", owner: "이담당", status: "active", budget: 1_800_000, bid: 5500, dbCount: 52, costPerDb: 34_615, roi: 52, changeRate: 6, issueType: null, updatedAt: "2025-03-17 09:45", period: "최근7일" },
  { id: "as19", campaignId: "c10", adSetName: "구글_리드_디스플레이", targetSummary: "디스플레이 네트워크", owner: "이담당", status: "active", budget: 1_300_000, bid: 1200, dbCount: 37, costPerDb: 35_135, roi: 43, changeRate: 2, issueType: null, updatedAt: "2025-03-17 09:30", period: "최근7일" },
  { id: "as20", campaignId: "c12", adSetName: "마포_전환_메인", targetSummary: "고전환 타겟", owner: "이담당", status: "active", budget: 2_800_000, bid: 6500, dbCount: 68, costPerDb: 41_176, roi: 58, changeRate: 8, issueType: null, updatedAt: "2025-03-17 10:20", period: "오늘" },
];

export const ads: Ad[] = [
  { id: "a1", campaignId: "c1", adSetId: "as1", adName: "강남치과_이미지_1", creativeType: "이미지", owner: "김운영", status: "active", impressions: 125000, clicks: 3200, ctr: 2.56, cpc: 450, conversions: 42, conversionRate: 1.31, changeRate: 8, issueType: null, updatedAt: "2025-03-17 09:50", period: "최근7일" },
  { id: "a2", campaignId: "c1", adSetId: "as1", adName: "강남치과_이미지_2", creativeType: "이미지", owner: "김운영", status: "active", impressions: 98000, clicks: 2100, ctr: 2.14, cpc: 520, conversions: 26, conversionRate: 1.24, changeRate: -5, issueType: "클릭률 저조", updatedAt: "2025-03-17 09:45", period: "최근7일" },
  { id: "a3", campaignId: "c1", adSetId: "as1", adName: "강남치과_비디오_1", creativeType: "비디오", owner: "김운영", status: "active", impressions: 85000, clicks: 2800, ctr: 3.29, cpc: 380, conversions: 38, conversionRate: 1.36, changeRate: 12, issueType: null, updatedAt: "2025-03-17 09:40", period: "최근7일" },
  { id: "a4", campaignId: "c1", adSetId: "as2", adName: "강남치과_경기_이미지", creativeType: "이미지", owner: "김운영", status: "active", impressions: 72000, clicks: 1850, ctr: 2.57, cpc: 410, conversions: 28, conversionRate: 1.51, changeRate: 5, issueType: null, updatedAt: "2025-03-17 09:35", period: "최근7일" },
  { id: "a5", campaignId: "c1", adSetId: "as2", adName: "강남치과_경기_카피A", creativeType: "이미지", owner: "김운영", status: "active", impressions: 68000, clicks: 1650, ctr: 2.43, cpc: 445, conversions: 24, conversionRate: 1.45, changeRate: 2, issueType: null, updatedAt: "2025-03-17 09:30", period: "최근7일" },
  { id: "a6", campaignId: "c1", adSetId: "as2", adName: "강남치과_경기_카피B", creativeType: "이미지", owner: "김운영", status: "warning", impressions: 45000, clicks: 820, ctr: 1.82, cpc: 580, conversions: 12, conversionRate: 1.46, changeRate: -12, issueType: "성과 저하", updatedAt: "2025-03-17 09:25", period: "최근7일" },
  { id: "a7", campaignId: "c2", adSetId: "as3", adName: "더샵_검색_텍스트1", creativeType: "텍스트", owner: "이담당", status: "warning", impressions: 35000, clicks: 980, ctr: 2.8, cpc: 920, conversions: 12, conversionRate: 1.22, changeRate: -18, issueType: "클릭률 저조", updatedAt: "2025-03-17 09:20", period: "최근7일" },
  { id: "a8", campaignId: "c2", adSetId: "as3", adName: "더샵_검색_텍스트2", creativeType: "텍스트", owner: "이담당", status: "warning", impressions: 28000, clicks: 720, ctr: 2.57, cpc: 950, conversions: 10, conversionRate: 1.39, changeRate: -22, issueType: "노출 저조", updatedAt: "2025-03-17 09:15", period: "최근7일" },
  { id: "a9", campaignId: "c2", adSetId: "as3", adName: "더샵_검색_확장", creativeType: "반응형", owner: "이담당", status: "active", impressions: 42000, clicks: 1150, ctr: 2.74, cpc: 880, conversions: 16, conversionRate: 1.39, changeRate: -8, issueType: null, updatedAt: "2025-03-17 09:10", period: "최근7일" },
  { id: "a10", campaignId: "c2", adSetId: "as4", adName: "더샵_리타겟_이미지", creativeType: "이미지", owner: "이담당", status: "warning", impressions: 52000, clicks: 1850, ctr: 3.56, cpc: 310, conversions: 14, conversionRate: 0.76, changeRate: -15, issueType: "랜딩 이탈 높음", updatedAt: "2025-03-17 09:05", period: "최근7일" },
  { id: "a11", campaignId: "c2", adSetId: "as4", adName: "더샵_리타겟_비디오", creativeType: "비디오", owner: "이담당", status: "active", impressions: 38000, clicks: 1420, ctr: 3.74, cpc: 285, conversions: 12, conversionRate: 0.85, changeRate: -5, issueType: null, updatedAt: "2025-03-17 09:00", period: "최근7일" },
  { id: "a12", campaignId: "c3", adSetId: "as5", adName: "라이브_틱톡_소재1", creativeType: "비디오", owner: "박매니저", status: "error", impressions: 0, clicks: 0, ctr: 0, cpc: 0, conversions: 0, conversionRate: 0, changeRate: null, issueType: "소재 승인 실패", updatedAt: "2025-03-16 17:45", period: "최근7일" },
  { id: "a13", campaignId: "c3", adSetId: "as5", adName: "라이브_틱톡_소재2", creativeType: "비디오", owner: "박매니저", status: "error", impressions: 0, clicks: 0, ctr: 0, cpc: 0, conversions: 0, conversionRate: 0, changeRate: null, issueType: "소재 승인 실패", updatedAt: "2025-03-16 17:40", period: "최근7일" },
  { id: "a14", campaignId: "c4", adSetId: "as7", adName: "리턴_채널_이미지A", creativeType: "이미지", owner: "최운영", status: "active", impressions: 95000, clicks: 3200, ctr: 3.37, cpc: 320, conversions: 32, conversionRate: 1.0, changeRate: 7, issueType: null, updatedAt: "2025-03-17 08:10", period: "최근30일" },
  { id: "a15", campaignId: "c4", adSetId: "as7", adName: "리턴_채널_이미지B", creativeType: "이미지", owner: "최운영", status: "active", impressions: 78000, clicks: 2650, ctr: 3.4, cpc: 305, conversions: 23, conversionRate: 0.87, changeRate: 3, issueType: null, updatedAt: "2025-03-17 08:05", period: "최근30일" },
  { id: "a16", campaignId: "c4", adSetId: "as8", adName: "리턴_키워드_텍스트", creativeType: "텍스트", owner: "최운영", status: "active", impressions: 62000, clicks: 1980, ctr: 3.19, cpc: 380, conversions: 25, conversionRate: 1.26, changeRate: 2, issueType: null, updatedAt: "2025-03-17 08:00", period: "최근30일" },
  { id: "a17", campaignId: "c4", adSetId: "as8", adName: "리턴_키워드_이미지", creativeType: "이미지", owner: "최운영", status: "active", impressions: 55000, clicks: 1720, ctr: 3.13, cpc: 395, conversions: 18, conversionRate: 1.05, changeRate: -2, issueType: null, updatedAt: "2025-03-17 07:55", period: "최근30일" },
  { id: "a18", campaignId: "c5", adSetId: "as9", adName: "스마일_리드_이미지1", creativeType: "이미지", owner: "김운영", status: "active", impressions: 68000, clicks: 1850, ctr: 2.72, cpc: 385, conversions: 24, conversionRate: 1.3, changeRate: 5, issueType: null, updatedAt: "2025-03-17 06:55", period: "최근7일" },
  { id: "a19", campaignId: "c5", adSetId: "as9", adName: "스마일_리드_이미지2", creativeType: "이미지", owner: "김운영", status: "active", impressions: 52000, clicks: 1420, ctr: 2.73, cpc: 395, conversions: 18, conversionRate: 1.27, changeRate: 1, issueType: null, updatedAt: "2025-03-17 06:50", period: "최근7일" },
  { id: "a20", campaignId: "c5", adSetId: "as10", adName: "스마일_남성_이미지", creativeType: "이미지", owner: "김운영", status: "active", impressions: 45000, clicks: 1180, ctr: 2.62, cpc: 405, conversions: 14, conversionRate: 1.19, changeRate: 2, issueType: null, updatedAt: "2025-03-17 06:40", period: "최근7일" },
  { id: "a21", campaignId: "c5", adSetId: "as10", adName: "스마일_남성_비디오", creativeType: "비디오", owner: "김운영", status: "active", impressions: 38000, clicks: 1020, ctr: 2.68, cpc: 392, conversions: 11, conversionRate: 1.08, changeRate: -3, issueType: null, updatedAt: "2025-03-17 06:35", period: "최근7일" },
  { id: "a22", campaignId: "c6", adSetId: "as11", adName: "미소_잔여_텍스트", creativeType: "텍스트", owner: "이담당", status: "ending", impressions: 12000, clicks: 280, ctr: 2.33, cpc: 320, conversions: 4, conversionRate: 1.43, changeRate: -25, issueType: null, updatedAt: "2025-03-16 20:55", period: "최근7일" },
  { id: "a23", campaignId: "c6", adSetId: "as11", adName: "미소_잔여_이미지", creativeType: "이미지", owner: "이담당", status: "ending", impressions: 9500, clicks: 220, ctr: 2.32, cpc: 318, conversions: 4, conversionRate: 1.82, changeRate: -28, issueType: "노출 저조", updatedAt: "2025-03-16 20:50", period: "최근7일" },
  { id: "a24", campaignId: "c8", adSetId: "as14", adName: "라미드_경쟁_텍스트", creativeType: "텍스트", owner: "박매니저", status: "warning", impressions: 28000, clicks: 650, ctr: 2.32, cpc: 1150, conversions: 10, conversionRate: 1.54, changeRate: -18, issueType: "클릭률 저조", updatedAt: "2025-03-17 05:25", period: "최근30일" },
  { id: "a25", campaignId: "c8", adSetId: "as14", adName: "라미드_경쟁_확장", creativeType: "반응형", owner: "박매니저", status: "warning", impressions: 22000, clicks: 520, ctr: 2.36, cpc: 1180, conversions: 8, conversionRate: 1.54, changeRate: -22, issueType: "성과 저하", updatedAt: "2025-03-17 05:20", period: "최근30일" },
  { id: "a26", campaignId: "c8", adSetId: "as15", adName: "라미드_좁은_이미지", creativeType: "이미지", owner: "박매니저", status: "warning", impressions: 15000, clicks: 420, ctr: 2.8, cpc: 780, conversions: 9, conversionRate: 2.14, changeRate: -10, issueType: "노출 저조", updatedAt: "2025-03-17 05:15", period: "최근30일" },
  { id: "a27", campaignId: "c9", adSetId: "as16", adName: "이태원_틱톡_비디오1", creativeType: "비디오", owner: "김운영", status: "active", impressions: 72000, clicks: 2450, ctr: 3.4, cpc: 198, conversions: 22, conversionRate: 0.9, changeRate: 12, issueType: null, updatedAt: "2025-03-17 08:40", period: "오늘" },
  { id: "a28", campaignId: "c9", adSetId: "as16", adName: "이태원_틱톡_비디오2", creativeType: "비디오", owner: "김운영", status: "active", impressions: 58000, clicks: 1920, ctr: 3.31, cpc: 205, conversions: 13, conversionRate: 0.68, changeRate: 7, issueType: null, updatedAt: "2025-03-17 08:35", period: "오늘" },
  { id: "a29", campaignId: "c12", adSetId: "as20", adName: "마포_고전환_이미지A", creativeType: "이미지", owner: "이담당", status: "active", impressions: 125000, clicks: 4200, ctr: 3.36, cpc: 580, conversions: 42, conversionRate: 1.0, changeRate: 10, issueType: null, updatedAt: "2025-03-17 10:15", period: "오늘" },
  { id: "a30", campaignId: "c12", adSetId: "as20", adName: "마포_고전환_이미지B", creativeType: "이미지", owner: "이담당", status: "active", impressions: 98000, clicks: 3280, ctr: 3.35, cpc: 585, conversions: 26, conversionRate: 0.79, changeRate: 6, issueType: null, updatedAt: "2025-03-17 10:10", period: "오늘" },
];

export function getCampaignById(id: string): Campaign | undefined {
  return campaigns.find((c) => c.id === id)
}

export const favoriteAdvertisers = [
  "강남퍼펙트치과",
  "서울더샵의원",
  "리턴성형외과",
  "라이브치과병원",
  "잠실치과",
  "마포성형",
];

export const scheduleItems = [
  { time: "10:00", title: "강남퍼펙트치과 캠페인 검토" },
  { time: "14:00", title: "주간 리포트 발송" },
  { time: "16:30", title: "신규 광고주 온보딩" },
];

export const syncErrors = [
  { media: "틱톡", campaign: "라이브치과병원", message: "API 연결 끊김" },
  { media: "카카오", campaign: "서울뷰티의원", message: "토큰 만료" },
  { media: "틱톡", campaign: "건대치과", message: "데이터 동기화 실패" },
];

export const aiBriefing = [
  "메타 캠페인 전반 CPM 12% 상승, 타겟팅 재검토 권장",
  "구글 서울더샵의원 전환 비용 급등, 입찰 전략 점검 필요",
  "카카오 채널 성과 양호, 예산 확대 검토",
];

// Home dashboard - derived from campaigns
export function getHomeKpi() {
  const totalSpend = campaigns.reduce((s, c) => s + c.spend, 0)
  const totalDb = campaigns.reduce((s, c) => s + c.dbCount, 0)
  const totalRevenue = campaigns.reduce((s, c) => s + c.revenue, 0)
  const activeCount = campaigns.filter((c) => c.status === "active").length
  const problemCount = campaigns.filter(
    (c) =>
      c.status === "warning" ||
      c.status === "error" ||
      c.issueType !== null ||
      c.hasSyncError ||
      c.hasZeroDb
  ).length
  const avgCostPerDb = totalDb > 0 ? totalSpend / totalDb : 0
  const roi = totalSpend > 0 ? (totalRevenue / totalSpend) * 100 : 0
  return {
    totalSpend,
    totalDb,
    avgCostPerDb,
    roi,
    activeCount,
    problemCount,
  }
}

const mediaStatusLabels: Record<
  MediaType,
  (list: Campaign[], roi: number, costPerDb: number) => string
> = {
  메타: (list) => {
    const issueCount = list.filter((c) => c.status === "warning" || c.status === "error").length
    return issueCount > 0 ? `문제 항목 ${issueCount}건` : "전일 대비 안정"
  },
  구글: (_, roi) => (roi >= 35 ? "성과 양호" : "점검 필요"),
  카카오: (_, __, costPerDb) =>
    costPerDb > 40000 ? "DB 단가 상승 주의" : "안정 운영 중",
  틱톡: (list) => {
    const hasSync = list.some((c) => c.hasSyncError)
    return hasSync ? "연동 확인 필요" : "연동 정상"
  },
}

export function getMediaSummary() {
  const mediaTypes: MediaType[] = ["메타", "구글", "카카오", "틱톡"]
  return mediaTypes.map((media) => {
    const list = campaigns.filter((c) => c.media === media)
    const spend = list.reduce((s, c) => s + c.spend, 0)
    const dbCount = list.reduce((s, c) => s + c.dbCount, 0)
    const revenue = list.reduce((s, c) => s + c.revenue, 0)
    const roi = spend > 0 ? (revenue / spend) * 100 : 0
    const costPerDb = dbCount > 0 ? spend / dbCount : 0
    const statusText = mediaStatusLabels[media](list, roi, costPerDb)
    return {
      media,
      spend,
      dbCount,
      revenue,
      roi,
      costPerDb,
      campaignCount: list.length,
      statusText,
    }
  })
}

export function getChartData() {
  return [
    { day: "3/11", spend: 4200000, revenue: 5800000 },
    { day: "3/12", spend: 4500000, revenue: 6200000 },
    { day: "3/13", spend: 4100000, revenue: 5500000 },
    { day: "3/14", spend: 4800000, revenue: 6800000 },
    { day: "3/15", spend: 5200000, revenue: 7200000 },
    { day: "3/16", spend: 4900000, revenue: 6500000 },
    { day: "3/17", spend: 5100000, revenue: 7100000 },
  ]
}

export function getHomeIssueCounts() {
  return {
    warning: campaigns.filter((c) => c.status === "warning").length,
    syncError: campaigns.filter((c) => c.hasSyncError).length,
    ending: campaigns.filter((c) => c.status === "ending").length,
    pending: campaigns.filter((c) => c.status === "pending").length,
  }
}

export function getQuickLinkMetrics() {
  const problemCount = campaigns.filter(
    (c) =>
      c.status === "warning" ||
      c.status === "error" ||
      c.issueType !== null ||
      c.hasSyncError ||
      c.hasZeroDb
  ).length
  const myAdvertisers = new Set(
    campaigns.filter((c) => c.isMine).map((c) => c.advertiserName)
  ).size
  return {
    problemCount,
    newDbToday: 32,
    landingReview: 4,
    myAdvertisers: myAdvertisers || 5,
    syncErrorCount: campaigns.filter((c) => c.hasSyncError).length,
    endingCount: campaigns.filter((c) => c.status === "ending").length,
  }
}

export function getMediaRoiData() {
  const mediaTypes: MediaType[] = ["메타", "구글", "카카오", "틱톡"]
  return mediaTypes.map((media) => {
    const list = campaigns.filter((c) => c.media === media)
    const spend = list.reduce((s, c) => s + c.spend, 0)
    const revenue = list.reduce((s, c) => s + c.revenue, 0)
    const roi = spend > 0 ? (revenue / spend) * 100 : 0
    return { media, roi }
  })
}
