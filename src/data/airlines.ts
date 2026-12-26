// 항공사 비교 페이지(/airlines) 자료. 순위·점수가 새로 나오면 이 파일만 고치면 됩니다.
import type { L } from '../i18n';

export const updated = '2026-12-26';

export const text = {
  title: { ko: '항공사 비교', en: 'Airline Comparison' },
  metaTitle: 'World’s Best-Rated Airlines 2026 · 항공사 비교 — Seo Hyung Seok',
  metaDescription: 'Ten airlines passengers rate highest in 2026, compared on satisfaction, punctuality, claims handling, pros and cons. 2026년 승객 평가 상위 10개 항공사 장단점 비교.',
  lead: {
    ko: '승객 설문에서 가장 높은 평가를 받은 10개 항공사입니다. 종합 1위는 <b>싱가포르항공</b>, AirHelp 승객 평점 1위는 <b>카타르항공</b>입니다.',
    en: 'The ten airlines passengers rated highest. <b>Singapore Airlines</b> ranks first overall; <b>Qatar Airways</b> has the highest AirHelp passenger score.',
  },
  asOf: { ko: `${updated} 기준`, en: `As of ${updated}` },
  picks: { ko: '무엇을 우선하나요?', en: 'What matters most to you?' },
  table: { ko: '한눈에 비교', en: 'At a Glance' },
  tableHint: { ko: '열 제목을 누르면 그 기준으로 정렬됩니다. 굵은 값은 10곳 중 최고입니다.', en: 'Select a column heading to sort. Bold marks the best of the ten.' },
  detail: { ko: '항공사별 장단점', en: 'Pros and Cons' },
  pros: { ko: '장점', en: 'Pros' },
  cons: { ko: '단점', en: 'Cons' },
  method: { ko: '기준과 출처', en: 'Method and Sources' },
};

export const columns: { key: 'skytrax' | 'expert' | 'opinion' | 'ontime' | 'claims'; label: L; sub: L; low?: boolean }[] = [
  { key: 'skytrax', label: { ko: '승객 설문', en: 'Survey' }, sub: { ko: 'Skytrax 순위', en: 'Skytrax rank' }, low: true },
  { key: 'expert', label: { ko: '전문가', en: 'Experts' }, sub: { ko: 'AirlineRatings 순위', en: 'AirlineRatings rank' }, low: true },
  { key: 'opinion', label: { ko: '승객 평점', en: 'Flyer score' }, sub: { ko: 'AirHelp, 10점', en: 'AirHelp, of 10' } },
  { key: 'ontime', label: { ko: '정시 도착', en: 'On time' }, sub: { ko: 'AirHelp, %', en: 'AirHelp, %' } },
  { key: 'claims', label: { ko: '보상 처리', en: 'Claims' }, sub: { ko: 'AirHelp, 10점', en: 'AirHelp, of 10' } },
];

export const picks: { need: L; pick: L; why: L }[] = [
  { need: { ko: '이코노미석', en: 'Economy class' }, pick: { ko: '싱가포르항공', en: 'Singapore Airlines' }, why: { ko: 'Skytrax 이코노미석·기내식 1위. 좌석만 보면 대한항공이 1위', en: 'Skytrax winner for economy class and catering; Korean Air wins on the seat alone' } },
  { need: { ko: '비즈니스석', en: 'Business class' }, pick: { ko: '카타르항공', en: 'Qatar Airways' }, why: { ko: 'Skytrax 비즈니스석 1위', en: 'Skytrax winner for business class' } },
  { need: { ko: '정시 도착', en: 'Punctuality' }, pick: { ko: '싱가포르항공', en: 'Singapore Airlines' }, why: { ko: '정시 도착률 86%, 10곳 중 최고', en: '86% on time, best of the ten' } },
  { need: { ko: '문제 발생 시 보상', en: 'When things go wrong' }, pick: { ko: '카타르항공 · ANA', en: 'Qatar Airways · ANA' }, why: { ko: '보상 처리 7.0점과 6.9점', en: 'Claims scores of 7.0 and 6.9' } },
];

export type Airline = {
  name: L; home: L;
  skytrax: number; expert: number; opinion: number; ontime: number; claims: number;
  pros: L[]; cons: L[];
};

export const airlines: Airline[] = [
  {
    name: { ko: '싱가포르항공', en: 'Singapore Airlines' }, home: { ko: '싱가포르', en: 'Singapore' },
    skytrax: 1, expert: 3, opinion: 8.5, ontime: 86, claims: 4.3,
    pros: [
      { ko: '이코노미석과 이코노미 기내식 모두 Skytrax 1위', en: 'Skytrax winner for both economy class and economy catering' },
      { ko: '정시 도착률이 10곳 중 가장 높음', en: 'Most punctual of the ten' },
    ],
    cons: [
      { ko: '보상 처리 4.3점으로 서비스 평판에 비해 낮음', en: 'Claims score of 4.3 lags its service reputation' },
      { ko: '이코노미 좌석 간격 32인치로 JAL·ANA·에미레이트(최대 34인치)보다 좁음', en: '32-inch economy pitch, against up to 34 at JAL, ANA and Emirates' },
    ],
  },
  {
    name: { ko: '카타르항공', en: 'Qatar Airways' }, home: { ko: '카타르 도하', en: 'Doha, Qatar' },
    skytrax: 2, expert: 1, opinion: 8.9, ontime: 73, claims: 7.0,
    pros: [
      { ko: '승객 평점 8.9점, 조사 대상 118개사 중 1위', en: 'Passenger score of 8.9, highest of 118 airlines' },
      { ko: '비즈니스석과 기내 와이파이 Skytrax 1위', en: 'Skytrax winner for business class and onboard Wi-Fi' },
    ],
    cons: [
      { ko: '정시 도착률 73%로 10곳 중 두 번째로 낮음', en: '73% on time, second lowest of the ten' },
      { ko: '2026년 2월 말 영공 폐쇄로 운항이 멈춰 1만 6천여 명의 발이 묶임. 중동 정세 확인 필요', en: 'A February 2026 airspace closure stranded over 16,000 passengers; check the regional situation' },
    ],
  },
  {
    name: { ko: '캐세이퍼시픽', en: 'Cathay Pacific' }, home: { ko: '홍콩', en: 'Hong Kong' },
    skytrax: 3, expert: 2, opinion: 8.0, ontime: 75, claims: 4.8,
    pros: [
      { ko: '객실 승무원 Skytrax 1위', en: 'Skytrax winner for cabin crew' },
      { ko: '승객 설문 3위, 전문가 평가 2위로 고르게 상위권', en: 'Near the top with both passengers (3rd) and experts (2nd)' },
    ],
    cons: [
      { ko: '정시 도착률 75%로 중하위', en: '75% on time, in the lower half of the ten' },
      { ko: '이코노미 좌석 간격 32인치', en: '32-inch economy pitch' },
    ],
  },
  {
    name: { ko: 'ANA 전일본공수', en: 'ANA All Nippon Airways' }, home: { ko: '일본 도쿄', en: 'Tokyo, Japan' },
    skytrax: 4, expert: 15, opinion: 8.3, ontime: 80, claims: 6.9,
    pros: [
      { ko: 'AirHelp 종합 4위로 10곳 중 최고. 정시성·평점·보상이 고르게 좋음', en: '4th overall at AirHelp, best of the ten, with no weak score' },
      { ko: '공항 서비스 Skytrax 1위, 이코노미 좌석 간격 최대 34인치', en: 'Skytrax winner for airport services; economy pitch up to 34 inches' },
    ],
    cons: [
      { ko: '전문가 평가는 15위로 승객 평가와 차이가 큼', en: 'Experts place it only 15th' },
      { ko: '도쿄 환승 시 하네다·나리타가 달라질 수 있어 확인 필요', en: 'Tokyo connections may involve both Haneda and Narita' },
    ],
  },
  {
    name: { ko: '터키항공', en: 'Turkish Airlines' }, home: { ko: '튀르키예 이스탄불', en: 'Istanbul, Türkiye' },
    skytrax: 5, expert: 7, opinion: 8.1, ontime: 80, claims: 3.0,
    pros: [
      { ko: '비즈니스석 기내식 Skytrax 1위, 유럽 최고 항공사', en: 'Skytrax winner for business catering and best airline in Europe' },
      { ko: '이스탄불 허브의 폭넓은 환승 노선, 정시 도착률 80%', en: 'Broad Istanbul network and 80% on time' },
    ],
    cons: [
      { ko: '보상 처리 3.0점', en: 'Claims score of 3.0' },
      { ko: '노선에 따라 우회 거리가 길거나 환승 시간이 빠듯할 수 있음', en: 'Some routings mean long detours or tight connections' },
    ],
  },
  {
    name: { ko: '에미레이트항공', en: 'Emirates' }, home: { ko: 'UAE 두바이', en: 'Dubai, UAE' },
    skytrax: 6, expert: 8, opinion: 8.8, ontime: 70, claims: 2.6,
    pros: [
      { ko: '기내 엔터테인먼트 Skytrax 1위', en: 'Skytrax winner for in-flight entertainment' },
      { ko: '승객 평점 8.8점, 118개사 중 2위. 이코노미 좌석 간격 최대 34인치', en: 'Passenger score of 8.8, second of 118; economy pitch up to 34 inches' },
    ],
    cons: [
      { ko: '정시 도착률 70%로 10곳 중 가장 낮음', en: '70% on time, lowest of the ten' },
      { ko: '보상 처리 2.6점. 기종별 좌석 차이가 있고 2026년 중동 영공 폐쇄 때 감편', en: 'Claims score of 2.6; cabins vary by aircraft; schedule cut during the 2026 airspace closures' },
    ],
  },
  {
    name: { ko: '에어프랑스', en: 'Air France' }, home: { ko: '프랑스 파리', en: 'Paris, France' },
    skytrax: 7, expert: 19, opinion: 7.9, ontime: 74, claims: 6.0,
    pros: [
      { ko: '일등석 Skytrax 1위', en: 'Skytrax winner for first class' },
      { ko: '보상 처리 6.0점으로 10곳 중 3위', en: 'Claims score of 6.0, third of the ten' },
    ],
    cons: [
      { ko: '전문가 평가 19위로 10곳 중 가장 낮음', en: 'Ranked 19th by experts, lowest of the ten' },
      { ko: '승객 평점 7.9점, 정시 도착률 74%로 하위권', en: 'Passenger score (7.9) and punctuality (74%) trail most of the ten' },
    ],
  },
  {
    name: { ko: '하이난항공', en: 'Hainan Airlines' }, home: { ko: '중국 하이커우', en: 'Haikou, China' },
    skytrax: 8, expert: 14, opinion: 7.2, ontime: 84, claims: 1.7,
    pros: [
      { ko: '정시 도착률 84%, 10곳 중 2위', en: '84% on time, second of the ten' },
      { ko: '중국 최고 항공사, 비즈니스석 어메니티 Skytrax 1위', en: 'Skytrax winner for best airline in China and business-class amenities' },
    ],
    cons: [
      { ko: 'AirHelp 승객 평점 7.2점으로 10곳 중 가장 낮음', en: 'AirHelp passenger score of 7.2, lowest of the ten' },
      { ko: '보상 처리 1.7점', en: 'Claims score of 1.7' },
    ],
  },
  {
    name: { ko: '일본항공', en: 'Japan Airlines' }, home: { ko: '일본 도쿄', en: 'Tokyo, Japan' },
    skytrax: 9, expert: 6, opinion: 8.4, ontime: 79, claims: 3.9,
    pros: [
      { ko: '이코노미 좌석 간격 최대 34인치로 최상위권, Skytrax 이코노미 좌석 2위', en: 'Economy pitch up to 34 inches, among the widest anywhere; 2nd for economy seats at Skytrax' },
      { ko: '승객 평점 8.4점, 전문가 평가 6위', en: 'Passenger score of 8.4 and 6th with experts' },
    ],
    cons: [
      { ko: '보상 처리 3.9점으로 ANA(6.9점)와 차이가 큼', en: 'Claims score of 3.9, well below ANA’s 6.9' },
      { ko: '도쿄 환승 시 하네다·나리타가 달라질 수 있어 확인 필요', en: 'Tokyo connections may involve both Haneda and Narita' },
    ],
  },
  {
    name: { ko: '대한항공', en: 'Korean Air' }, home: { ko: '대한민국 서울', en: 'Seoul, South Korea' },
    skytrax: 10, expert: 4, opinion: 8.3, ontime: 82, claims: 0,
    pros: [
      { ko: '이코노미 좌석 Skytrax 1위, 전문가 평가 4위', en: 'Skytrax winner for economy seats; ranked 4th by experts' },
      { ko: '승객 평점 8.3점, 정시 도착률 82%로 모두 양호', en: 'Solid on both passenger score (8.3) and punctuality (82%)' },
    ],
    cons: [
      { ko: '보상 처리 0점. 118개사 중 0점은 15곳', en: 'Claims score of 0, one of 15 airlines out of 118' },
      { ko: '2026년 12월 아시아나와 통합. 아시아나 제휴 마일리지는 1대 0.82로 전환', en: 'Merged with Asiana in December 2026; Asiana partner-earned miles convert at 1 to 0.82' },
    ],
  },
];

export const method: L[] = [
  { ko: '선정: Skytrax 2026 상위 10곳. 2025년 9월~2026년 8월 승객 설문이며 300곳 이상이 대상입니다.', en: 'Selection: the Skytrax 2026 top ten, from a passenger survey run September 2025 to August 2026 covering 300+ airlines.' },
  { ko: '전문가 평가: AirlineRatings 2026 풀서비스 부문. 승객 투표가 아닌 자체 심사입니다.', en: 'Experts: AirlineRatings 2026 full-service ranking, judged by its own team rather than by public vote.' },
  { ko: '승객 평점·정시 도착·보상 처리: AirHelp Score 2026(118개사, 2026년 12월 발표). AirHelp는 보상 청구 대행사이고 보상 점수는 자사 접수 건을 바탕으로 하므로 참고 지표로 보는 것이 좋습니다.', en: 'Passenger score, punctuality and claims: AirHelp Score 2026 (118 airlines, published December 2026). AirHelp sells claims services and scores claims from its own cases, so treat that column as indicative.' },
  { ko: '좌석과 서비스는 노선·기종마다 다릅니다. 예약 전에 해당 편의 기종을 확인하세요. 안전 순위가 아닙니다.', en: 'Seats and service vary by route and aircraft, so check your flight before booking. This is not a safety ranking.' },
];

export const sources: { label: string; href: string }[] = [
  { label: 'Skytrax World Airline Awards 2026', href: 'https://skytraxratings.com/singapore-airlines-named-worlds-best-airline-at-2026-world-airline-awards' },
  { label: 'Business Insider / Yahoo — Skytrax 2026 category awards', href: 'https://travel.yahoo.com/flights/articles/20-best-airlines-world-ranked-120101541.html' },
  { label: 'Skytrax — A–Z of 2026 winners', href: 'https://www.worldairlineawards.com/a-z-airline-awards-winners-2026/' },
  { label: 'Simple Flying — Economy legroom and seat awards 2026', href: 'https://simpleflying.com/airlines-worlds-longest-economy-legroom-2026/' },
  { label: 'AirlineRatings — World’s Best Airlines 2026', href: 'https://www.airlineratings.com/articles/worlds-best-airlines-for-2026-by-airline-ratings' },
  { label: 'AirHelp Score 2026', href: 'https://www.airhelp.com/en-int/blog/best-airlines-in-the-world/' },
  { label: 'Visual Capitalist — AirHelp 2026, all 118 airlines', href: 'https://www.visualcapitalist.com/worlds-best-worst-airlines-in-2026/' },
  { label: 'Visual Capitalist — Economy legroom', href: 'https://www.visualcapitalist.com/airlines-with-the-most-legroom-in-economy-class/' },
  { label: 'The Traveler — Qatar Airways, February 2026 closure', href: 'https://www.thetraveler.org/qatar-airways-details-how-16-000-stranded-flyers-were-reaccommodated/' },
  { label: 'Skyscanner — 2026 airspace closures', href: 'https://www.skyscanner.ca/tips-and-inspiration/flights-disrupted-after-airspace-closures-dubai-doha-abu-dhabi-cancellations' },
  { label: 'Presda — Skytrax top 10 notes', href: 'https://presda.com/articles/best-airlines-2026-skytrax-top-10/' },
  { label: '뉴스핌 — 대한항공·아시아나 통합 마일리지', href: 'https://www.newspim.com/news/view/20261218001062' },
];
