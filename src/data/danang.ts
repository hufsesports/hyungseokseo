// 다낭 항공편 페이지(/danang/) 데이터. 시간표가 바뀌면 이 파일만 고치고 checked 날짜를 갱신합니다.
import type { L } from '../i18n';

export const checked = { ko: '2026년 12월 26일', en: '26 December 2026' };

// 항공사 공식 사이트
const site = {
  KE: 'https://www.koreanair.com/',
  '7C': 'https://www.jejuair.net/',
  LJ: 'https://www.jinair.com/',
  TW: 'https://www.trinityairways.com/',
  ZE: 'https://main.eastarjet.com/',
  RS: 'https://flyairseoul.com/',
  BX: 'https://www.airbusan.com/',
  RF: 'https://www.aerok.com/',
  WE: 'https://www.parataair.com/',
  VJ: 'https://www.vietjetair.com/ko',
  VN: 'https://www.vietnamairlines.com/',
};
const name: Record<keyof typeof site, L> = {
  KE: { ko: '대한항공', en: 'Korean Air' },
  '7C': { ko: '제주항공', en: 'Jeju Air' },
  LJ: { ko: '진에어', en: 'Jin Air' },
  TW: { ko: '트리니티항공 (구 티웨이)', en: 'Trinity Airways (formerly T’way)' },
  ZE: { ko: '이스타항공', en: 'Eastar Jet' },
  RS: { ko: '에어서울', en: 'Air Seoul' },
  BX: { ko: '에어부산', en: 'Air Busan' },
  RF: { ko: '에어로케이', en: 'Aero K' },
  WE: { ko: '파라타항공', en: 'Parata Air' },
  VJ: { ko: '비엣젯항공', en: 'VietJet Air' },
  VN: { ko: '베트남항공', en: 'Vietnam Airlines' },
};
type Code = keyof typeof site;
// 출발·도착은 각각 현지 시각. next: 다음 날 도착. no: 확인된 편명만 적음.
const f = (code: Code, dep: string, arr: string, o: { no?: string; next?: boolean; note?: L } = {}) =>
  ({ airline: name[code], url: site[code], dep, arr, ...o });

// nonstop: 검색 링크에 '직항' 필터를 겁니다(대구·청주는 필터를 걸면 구글이 노선을 못 여는 경우가 있어 끔).
export const airports = [
  {
    code: 'ICN', nonstop: true, name: { ko: '인천', en: 'Incheon' },
    flights: [
      f('VJ', '07:00', '10:05', { no: 'VJ879' }),
      f('TW', '07:45', '10:55'),
      f('7C', '10:05', '13:05', { no: '7C2211' }),
      f('VN', '10:10', '13:15', { no: 'VN431' }),
      f('KE', '11:10', '14:15', { no: 'KE457' }),
      f('LJ', '17:30', '20:45'),
      f('WE', '18:15', '21:15', { no: 'WE201', note: { ko: '구글 검색에 안 나옴 — 공식 사이트에서 확인', en: 'Not in Google results — check the official site' } }),
      f('KE', '18:40', '21:40', { no: 'KE459' }),
      f('TW', '19:00', '22:20', { no: 'TW11' }),
      f('RS', '20:55', '23:40'),
      f('ZE', '20:55', '00:20', { no: 'ZE593', next: true }),
      f('7C', '21:20', '00:30', { next: true }),
      f('VJ', '23:50', '02:55', { next: true }),
      f('VN', '23:55', '03:00', { next: true }),
    ],
  },
  {
    code: 'PUS', nonstop: true, name: { ko: '부산', en: 'Busan' },
    flights: [
      f('VJ', '08:30', '11:00'),
      f('LJ', '20:55', '23:55'),
      f('BX', '21:10', '23:50', { no: 'BX773' }),
      f('LJ', '21:15', '00:05', { no: 'LJ111', next: true }),
      f('KE', '22:10', '01:00', { next: true }),
    ],
  },
  {
    code: 'TAE', nonstop: false, name: { ko: '대구', en: 'Daegu' },
    flights: [f('TW', '18:55', '22:00', { no: 'TW29' })],
  },
  {
    code: 'CJJ', nonstop: false, name: { ko: '청주', en: 'Cheongju' },
    flights: [
      f('TW', '21:10', '00:10', { no: 'TW25', next: true, note: { ko: '일부 요일만 운항', en: 'Selected days only' } }),
      f('RF', '22:05', '00:45', { no: 'RF531', next: true, note: { ko: '매일, 2027년 3월 27일까지', en: 'Daily until 27 March 2027' } }),
    ],
  },
];
