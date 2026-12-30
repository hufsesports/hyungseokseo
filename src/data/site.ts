// 사이트 문구는 이 파일에서 고칩니다. 국문(ko)·영문(en)을 함께 적고, 화면에는 상단 KO/EN 버튼으로 고른 언어만 보입니다.
import type { L, Text } from '../i18n';

// 강의 섹션에 거는 작업물 링크(학생 결과물·수업 중 만든 게임 등).
type Work = { label: Text; href: string; note?: L };

export const links = {
  scholar: 'https://scholar.google.com/citations?user=pczk6zgAAAAJ&hl=en',
  hufs: 'https://sport.hufs.ac.kr/profl/sport/71/4585/artclView.do',
  instagram: 'https://instagram.com/seo.hyeongseok',
  emailWork: 'esports@hufs.ac.kr',
  emailPersonal: 'snupe96@gmail.com',
};

// 상단 메뉴 (모두 홈의 섹션으로 이동)
export const nav: { label: L; href: string }[] = [
  { label: { ko: '소개', en: 'About' }, href: '/#about' },
  { label: { ko: '발자취', en: 'Journey' }, href: '/#journey' },
  { label: { ko: '연구·프로젝트', en: 'Research & Project' }, href: '/#research' },
  { label: { ko: '연구 실적', en: 'Publication' }, href: '/#publication' },
  { label: { ko: '강의', en: 'Teaching' }, href: '/#teaching' },
  { label: { ko: '연락처', en: 'Contact' }, href: '/#contact' },
];

// 홈 섹션 제목·짧은 문구
export const ui = {
  about: { ko: '소개', en: 'About' },
  career: { ko: '경력', en: 'Career' },
  present: { ko: '현재', en: 'Present' },
  education: { ko: '학력·자격', en: 'Education & Credentials' },
  journey: { ko: '발자취', en: 'Journey' },
  journeyIntro: {
    ko: '코칭, 리그 운영, 협회 전략, 교육, 국제 표준화에 이르는 주요 순간들.',
    en: 'Selected moments across coaching, league operations, strategy, education, and international standardization.',
  },
  research: { ko: '연구·프로젝트', en: 'Research & Project' },
  focusTitle: { ko: '연구 분야', en: 'Research Focus' },
  projects: { ko: '프로젝트', en: 'Projects' },
  publication: { ko: '연구 실적', en: 'Publication' },
  teaching: { ko: '강의', en: 'Teaching' },
  contact: { ko: '연락처', en: 'Contact' },
  email: { ko: '이메일', en: 'Email' },
  linksTitle: { ko: '링크', en: 'Links' },
  hufsProfile: { ko: '한국외대 교수 프로필', en: 'HUFS Faculty Profile' },
} satisfies Record<string, L>;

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
// 날짜가 '–'로 끝나면(진행 중) 화면에서 '현재' 한 칸에 자동으로 묶입니다.
export const career: { date: string; ko: string; en: string; sub?: { date: string; ko: string; en: string }[] }[] = [
  { date: '2024.03 –', ko: '한국외국어대학교 글로벌스포츠산업학부 겸임교수', en: 'Adjunct Professor, Division of Global Sports Industry, HUFS' },
  { date: '2023.01 –', ko: '사단법인 한국대학e스포츠발전협의회 이사', en: 'Board Member, Korea University Esports Development Council' },
  { date: '2023.01 –', ko: '재단법인 꿈나무육성테니스재단 이사', en: 'Board Member, Kkumnamu Youth Tennis Foundation' },
  { date: '2018.03 –', ko: 'FEG 파트너', en: 'Partner, FEG' },
  { date: '2008.04 – 2020', ko: '한국e스포츠협회(KeSPA) 이사 (경기국장·사업국장·전략사업국장 역임)', en: 'Board Director, Korea e-Sports Association (KeSPA); formerly Director of Competition, Business and Strategic Business' },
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

// 연구 분야 (연구·프로젝트 섹션)
export const focus = {
  headline: { ko: '실험. 제작. 교육.', en: 'Experiment. Production. Education.' },
  sub: { ko: '세 갈래의 응용 연구가 연구와 협업의 중심입니다.', en: 'Three applied strands guide my research and collaboration.' },
  items: [
    {
      title: { ko: 'e스포츠 실험 연구', en: 'Experimental Research' },
      bullets: [
        { ko: '경기력·의사결정 지표', en: 'Performance & decision-making metrics' },
        { ko: '실험·준실험 설계', en: 'Experimental & quasi-experimental design' },
        { ko: '행동 로그와 간단한 설문', en: 'Behavioral logs + brief surveys' },
        { ko: '연구 윤리와 재현성', en: 'Ethics & reproducibility' },
      ],
    },
    {
      title: { ko: 'e스포츠 게임 디자인·제작', en: 'Game Design & Production' },
      bullets: [
        { ko: '학생 제작 e스포츠·게임 프로토타입', en: 'Student-built esports/game prototypes' },
        { ko: 'QA 허브와 플레이테스트', en: 'QA hub & playtesting' },
        { ko: '반복 개선과 배포 워크플로', en: 'Iteration and deployment workflows' },
        { ko: 'AI 활용 제작', en: 'AI-assisted production' },
      ],
    },
    {
      title: { ko: 'e스포츠 교육·커리큘럼 개발', en: 'Education & Curriculum' },
      bullets: [
        { ko: '학부 커리큘럼 설계', en: 'Undergraduate curriculum design' },
        { ko: '실습·스튜디오 수업', en: 'Practicum & studio courses' },
        { ko: '인재 육성', en: 'Talent development' },
        { ko: '산업 연계 학습 성과', en: 'Industry-aligned learning outcomes' },
      ],
    },
  ],
};

// 프로젝트 (연구·프로젝트 섹션). 최신순.
export const projects: { year: string; title: L; org: L }[] = [
  {
    year: '2026 –',
    title: { ko: '글로벌스포츠 리더십과정(Global Sport Leadership) 운영', en: 'Global Sport Leadership (GSL) Program — Operation' },
    org: {
      ko: '문화체육관광부 · 서울올림픽국민체육진흥공단 주관',
      en: 'Organized by the Ministry of Culture, Sports and Tourism and the Korea Sports Promotion Foundation',
    },
  },
  {
    year: '2025',
    title: {
      ko: '국제 e스포츠 대회 개최·운영 지침 연구 및 ISO 표준 개발',
      en: 'Guidelines for Hosting and Operating International Esports Competitions and ISO Standard Development',
    },
    org: { ko: '(사)한국e스포츠협회 연구 용역', en: 'Research commissioned by the Korea e-Sports Association (KeSPA)' },
  },
  {
    year: '2024',
    title: {
      ko: '디지털 세대 도래에 따른 중고교 내 이스포츠 활동 도입 타당성 조사 및 전략 수립 연구',
      en: 'Feasibility and Strategy for Introducing Esports Activities in Middle and High Schools for the Digital Generation',
    },
    org: { ko: '(사)한국e스포츠협회 연구 용역', en: 'Research commissioned by the Korea e-Sports Association (KeSPA)' },
  },
];

// 연구 실적 (Google Scholar 프로필 기준). 최신순. 제목·저자·학술지는 발표된 원문 표기 그대로(두 언어 공통).
// en: 영문 화면에서만 보이는 영문 제목. note: 언어별 보충 설명.
type Pub = { year: string; title: string; en?: string; by?: string; venue?: string; note?: L };
export const publications: { label: L; items: Pub[] }[] = [
  {
    label: { ko: '학술지 논문', en: 'Journal Articles' },
    items: [
      {
        year: '2026',
        title: 'Effectiveness of a Six-Week Mobile-Based Stretching Intervention on Depression and Self-Efficacy in Young Adults: A Quasi-Experimental Study',
        by: 'Hwang, J., Park, S., Seo, H. S., Jin, X., & Lee, Y. H.',
        venue: 'International Journal of Mental Health Promotion, 28(11), 4',
      },
      {
        year: '2025',
        title: 'Promoting Stretching Engagement through Health Belief Model-Based Nudges: The Effectiveness of Threat vs. Benefit-Based Nudge Messages',
        by: 'Lee, Y. H., Seo, H., Park, S., & Hwang, J. H.',
        venue: 'Iranian Journal of Public Health, 54(7), 1482',
      },
      {
        year: '2024',
        title: 'Stacey의 의사결정 이론에 근거한 e스포츠 교육커리큘럼 발전 방안',
        by: '박성희, 서형석, 박세진',
        venue: '한국융합과학회지, 13(1), 79–99',
      },
      {
        year: '2023',
        title: 'e스포츠의 지속발전을 위한 교육 커리큘럼 제안: 한국과 미국의 비교를 중심으로',
        by: '박성희, 서형석, 황주희',
        venue: '한국융합과학회지, 12(12), 33–49',
      },
    ],
  },
  {
    label: { ko: '학위논문', en: 'Thesis' },
    items: [
      {
        year: '2025',
        title: '한국 e스포츠 이해관계자의 관계변화에 대한 탐색적 연구',
        en: 'An Exploratory Study of Changing Relationships among Korean Esports Stakeholders',
        by: '서형석',
        note: { ko: '석사학위논문, 한국외국어대학교 대학원', en: "Master's thesis, Graduate School, Hankuk University of Foreign Studies" },
      },
    ],
  },
  {
    label: { ko: '역서', en: 'Translated Book' },
    items: [
      {
        year: '2025',
        title: 'Esports Business Management',
        by: 'Rick Smith (Eds. David P. Hedlund, Gil Fried)',
        note: { ko: '번역 박성희, 서형석', en: 'Korean translation by Park Seong-Hee & Seo Hyung Seok' },
      },
    ],
  },
  {
    label: { ko: '학회 발표', en: 'Conference Presentations' },
    items: [
      {
        year: '2025',
        title: 'An Exploratory Study of Changing Relationships Among Korean Esports Stakeholders',
        by: 'Seo Hyung Seok',
        venue: 'World Congress on Kinesiology & Sport Science',
      },
      {
        year: '2023',
        title: 'e스포츠산업의 발전과제와 전망',
        by: '서형석',
        venue: '한국융합과학회 국제학술대회',
      },
    ],
  },
];

// 강의 — 홈에 과목 이름만 간단히
export const teaching = {
  intro: {
    ko: '한국외국어대학교 글로벌스포츠산업학부에서 개념 강의부터 현장 실습, 스튜디오 제작까지 이어지는 e스포츠 과목을 설계하고 가르칩니다.',
    en: 'At the Division of Global Sports Industry, HUFS, I design and teach esports courses that run from conceptual lectures through fieldwork to studio production.',
  },
  groups: [
    {
      title: { ko: '이론 과목', en: 'Foundations' },
      courses: [
        { ko: '글로벌 e스포츠 거버넌스', en: 'Global Esports Governance' },
        { ko: '글로벌 e스포츠 미디어 산업과 중계권', en: 'Global Esports Media Industry & Broadcasting Rights' },
        { ko: '글로벌 e스포츠 산업론', en: 'Global Esports Industry Theory' },
        { ko: '글로벌 e스포츠 시설 경영', en: 'Global Esports Facility Management' },
      ],
    },
    {
      title: { ko: '실습 과목', en: 'Applied Studios' },
      courses: [
        { ko: '글로벌 e스포츠 실기 실습', en: 'Global Esports Practice Practicum' },
        {
          ko: 'e스포츠 게임 디자인·제작 실습',
          en: 'Esports Game Design & Production Practicum',
          works: [
            {
              label: { ko: 'QA Hub · 학생 게임 QA·피드백 허브', en: 'QA Hub · Student Game QA & Feedback Hub' },
              href: '/qahub',
              note: { ko: '수강생 게임을 플레이하고 QA 피드백을 남기는 허브', en: 'Play student games and leave QA feedback' },
            },
            {
              label: 'Break Duel',
              href: 'https://hufsesports.github.io/retro-breakout-duel/',
              note: { ko: '세상에서 가장 쉬운 e스포츠 — 70년대 감성 브레이크아웃 듀얼', en: 'The easiest esport — a 70s-style breakout duel' },
            },
            {
              label: { ko: '경기 로드파인더', en: 'Gyeonggi Roadfinder' },
              href: 'https://gyeonggi-roadfinder.onrender.com/',
              note: { ko: '2026년 2학기 — 로드뷰로 경기도 명소의 위치를 맞히는 1:1 대전', en: 'Fall 2026 — a 1v1 duel to pinpoint Gyeonggi landmarks from street view' },
            },
          ],
        },
        { ko: 'e스포츠 이벤트 기획·운영 실습', en: 'Esports Event Planning & Operations Practicum' },
        { ko: '글로벌 e스포츠 융합', en: 'Global Esports Convergence', note: { ko: 'e스포츠 실험 연구', en: 'Esports Experimental Research' } },
      ],
    },
  ] as { title: L; courses: (L & { note?: L; works?: Work[] })[] }[],
};
