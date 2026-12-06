// 사이트 문구는 이 파일에서 고칩니다. 영문(en)·국문(ko)을 나란히 보여주는 구조입니다.

export const links = {
  scholar: 'https://scholar.google.com/citations?user=pczk6zgAAAAJ&hl=en',
  hufs: 'https://sport.hufs.ac.kr/profl/sport/71/4585/artclView.do',
  instagram: 'https://instagram.com/seo.hyeongseok',
  emailWork: 'esports@hufs.ac.kr',
  emailPersonal: 'snupe96@gmail.com',
};

// 상단 메뉴. children이 있으면 드롭다운(모바일에서는 해당 페이지 상단의 하위 메뉴)으로 보입니다.
export const nav: { label: string; href: string; children?: { label: string; href: string }[] }[] = [
  { label: 'About', href: '/#about' },
  { label: 'Journey', href: '/#journey' },
  { label: 'Research & Publication', href: '/#research' },
  {
    label: 'Teaching',
    href: '/teaching/',
    children: [
      { label: 'Courses', href: '/teaching/' },
      { label: 'QA Hub', href: '/teaching/qahub/' },
      { label: 'T1A PTE 101', href: '/teaching/pte101/' },
    ],
  },
  { label: 'Contact', href: '/#contact' },
];

export const meta = {
  title: 'Seo Hyung Seok (Henry Seo) 서형석 — From E to F: Esports to Future Sport',
  description:
    'Adjunct professor at Hankuk University of Foreign Studies and an esports practitioner since 2002 across coaching, league operations, association strategy, and international events. 한국외국어대학교 겸임교수 서형석.',
};

export const hero = {
  tagline: 'From E to F',
  tagline2: ': Esports to Future Sport',
};

// <b>…</b> 로 강조할 부분을 감쌉니다.
export const intro = {
  en: [
    'I am Seo Hyung Seok (Henry Seo), an adjunct professor in the Division of Global Sports Industry at Hankuk University of Foreign Studies (HUFS), and <b>an esports practitioner since 2002</b>, with experience across coaching, league operations, association strategy, international business and international events.',
    'My work focuses on <b>esports governance, tournament operations, ecosystems, business management and facility/technology standards</b>.',
  ],
  ko: [
    '한국외국어대학교 글로벌스포츠산업학부 겸임교수 서형석입니다. <b>2002년부터 e스포츠 현장</b>에서 코칭, 리그 운영, 협회 전략, 국제 비즈니스와 국제대회를 거쳐 왔습니다.',
    '<b>e스포츠 거버넌스, 대회 운영, 생태계, 비즈니스 경영, 시설·기술 표준</b>을 연구하고 가르칩니다.',
  ],
};

// 경력: 한국외대 교수 프로필(sport.hufs.ac.kr) 기준. 최신순.
export const career: { date: string; ko: string; en: string; sub?: { date: string; ko: string; en: string }[] }[] = [
  { date: '2024.03 –', ko: '한국외국어대학교 글로벌스포츠산업학부 겸임교수', en: 'Adjunct Professor, Division of Global Sports Industry, HUFS' },
  { date: '2023.01 –', ko: '사단법인 한국대학e스포츠발전협의회 이사', en: 'Board Member, Korea University Esports Development Council' },
  { date: '2023.01 –', ko: '재단법인 꿈나무육성테니스재단 이사', en: 'Board Member, Kkumnamu Youth Tennis Foundation' },
  { date: '2018.03 –', ko: 'FEG 파트너', en: 'Partner, FEG' },
  {
    date: '2008.04 – 2020',
    ko: '한국e스포츠협회(KeSPA) — 국내·해외사업 총괄 및 대관 담당',
    en: 'Korea e-Sports Association (KeSPA) — domestic & international business, government relations',
    sub: [
      { date: '2018 – 2020', ko: '이사', en: 'Board Director' },
      { date: '2017.01 – 2018.02', ko: '전략사업국장', en: 'Director, Strategic Business' },
      { date: '2016.01 – 2018.02', ko: 'Properties 이사', en: 'Director, KeSPA Properties' },
      { date: '2016.01 – 2016.12', ko: '사업국장', en: 'Director, Business' },
      { date: '2013.01 – 2015.12', ko: '사업팀장', en: 'Head of Business Team' },
      { date: '2011.12 – 2012.12', ko: '경기국장', en: 'Director, Competition' },
      { date: '2008.04 – 2011.07', ko: '경기국 과장', en: 'Manager, Competition Department' },
    ],
  },
  { date: '2013.02 – 2013.07', ko: '2013 인천 실내무도아시아경기대회 e스포츠 종목 기술위원장', en: 'Technical Committee Chair for Esports, Incheon 2013 Asian Indoor & Martial Arts Games' },
  { date: '2008, 2010', ko: 'IEF 국가대표팀 감독', en: 'Head Coach, Korean National Team at IEF' },
  { date: '2005.04 – 2008.03', ko: 'SK텔레콤 T1 e스포츠팀 수석코치', en: 'Chief Coach, SK Telecom T1' },
  { date: '2002.08 – 2005.03', ko: 'POS e스포츠팀 전략코치', en: 'Strategy Coach, POS esports team' },
];

// 학력·자격: 영문(en)과 국문(ko)을 한 줄씩 짝지어 씁니다.
export const education: { en: string; ko: string }[] = [
  { en: 'Ph.D. Program (in progress), Department of Global Sports, HUFS', ko: '한국외국어대학교 글로벌스포츠학과 박사과정 재학' },
  { en: 'M.S., Department of Global Sports, HUFS', ko: '한국외국어대학교 글로벌스포츠학과 석사' },
  { en: 'B.A., Seoul National University', ko: '서울대학교 학사' },
  { en: 'Secondary School Teacher Certificate in Physical Education, Grade 2 (Ministry of Education)', ko: '2급 체육 정교사 자격 (교육부)' },
  { en: 'Sports Management Certificate (Ministry of Culture, Sports and Tourism)', ko: '스포츠경영관리사 자격 (문화체육관광부)' },
  {
    en: "Minister's Commendation, Ministry of Culture, Sports and Tourism — for contributing to the founding of the Korea Disabled Esports Federation",
    ko: '문화체육관광부 장관 표창 (대한장애인e스포츠연맹 설립 기여)',
  },
];

// 연구 실적. 최신순. year가 없으면 비워 둡니다(화면에 표시 안 됨).
type Pub = { year?: string; title: string; en?: string; by?: string; venue?: string };
export const publications: { label: string; ko: string; items: Pub[] }[] = [
  {
    label: 'Journal Articles',
    ko: '논문',
    items: [
      { year: '2024', title: 'Stacey의 의사결정 이론에 근거한 e스포츠 교육커리큘럼 발전 방안', by: '박성희, 서형석, 박세진' },
      { year: '2023', title: 'e스포츠의 지속발전을 위한 교육 커리큘럼 제안: 한국과 미국의 비교를 중심으로', by: '박성희, 서형석, 황주희' },
      { title: '한국 e스포츠 이해관계자의 관계변화에 대한 탐색적 연구', en: 'An exploratory study of changing relationships among Korean esports stakeholders' },
      {
        title: 'Promoting Stretching Engagement through Health Belief Model-Based Nudges: The Effectiveness of Threat vs. Benefit-Based Nudge Messages',
        by: 'Lee, Y. H., Seo, H., Park, S., & Hwang, J. H.',
      },
    ],
  },
  {
    label: 'Research Projects',
    ko: '연구 용역',
    items: [
      { year: '2025', title: '국제 e스포츠 대회 개최·운영 지침 연구 및 ISO 표준 개발', venue: '(사)한국e스포츠협회' },
      { year: '2024', title: '디지털 세대 도래에 따른 중고교 내 이스포츠 활동 도입 타당성 조사 및 전략 수립 연구', venue: '(사)한국e스포츠협회' },
    ],
  },
  {
    label: 'Presentations',
    ko: '학회 발표',
    items: [
      {
        year: '2025',
        title: 'An Exploratory Study of Changing Relationships Among Korean Esports Stakeholders',
        by: 'Seo Hyung Seok',
        venue: 'World Congress on Kinesiology & Sport Science',
      },
      { year: '2023.12', title: 'e스포츠산업의 발전과제와 전망', by: '서형석', venue: '한국융합과학회 국제학술대회' },
    ],
  },
  {
    label: 'Translated Book',
    ko: '역서',
    items: [{ title: 'Esports Business Management', by: 'Rick Smith; Eds. David P. Hedlund, Gil Fried', venue: '번역 박성희, 서형석' }],
  },
];

export const focus = {
  headline: 'Experiment. Production. Education.',
  sub: 'Three applied strands guide my research and collaboration.',
  items: [
    {
      title: 'Experimental Research',
      ko: 'e스포츠 실험 연구',
      bullets: [
        'Performance & decision-making metrics',
        'Experimental & quasi-experimental design',
        'Behavioral logs + brief surveys',
        'Ethics & reproducibility',
      ],
      href: '/experimental/',
    },
    {
      title: 'Game Design & Production',
      ko: 'e스포츠 게임 디자인·제작',
      bullets: [
        'Student-built esports/game prototypes',
        'QA hub & playtesting',
        'Iteration and deployment workflows',
        'AI-assisted production',
      ],
      href: '/teaching/qahub/',
    },
    {
      title: 'Education & Curriculum',
      ko: 'e스포츠 교육·커리큘럼 개발',
      bullets: [
        'Undergraduate curriculum design',
        'Practicum & studio courses',
        'Talent development',
        'Industry-aligned learning outcomes',
      ],
      href: '/teaching/',
    },
  ],
};
