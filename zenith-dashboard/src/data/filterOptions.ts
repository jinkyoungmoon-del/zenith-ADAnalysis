import { MANAGERS, ADVERTISERS } from './constants';

export const filterOptions = {
  managers: ['전체', ...MANAGERS],
  advertisers: ['전체', ...ADVERTISERS],
  media: ['전체', '구글', '네이버', '페이스북', '인스타그램', '카카오', '유튜브'],
  status: ['전체', '양호', '주의', '점검'],
  period: ['오늘', '어제', '최근 7일', '최근 30일', '직접 설정'],
};
