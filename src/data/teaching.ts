// Teaching(강의) 페이지 문구. 국문(ko)·영문(en)을 함께 적습니다. 과목 추가는 courses 배열에 한 항목 추가.
import type { L } from '../i18n';

type Course = {
  name: L;
  tags: L[];
  body: L;
  outcomes: L[];
  /** 과목 페이지 링크(선택) */
  link?: { label: L; href: string };
  /** 이 과목에서 운영하는 허브 등 — 이름만 표시 */
  note?: { label: L; value: L };
};

export const teaching = {
  title: { ko: '강의', en: 'Teaching' },
  tagline: { ko: '학부 e스포츠 커리큘럼 포트폴리오', en: 'Undergraduate Esports Curriculum Portfolio.' },
  courseMap: { ko: '커리큘럼 구성', en: 'Course Map' },
  intro: {
    ko: '한국외국어대학교(HUFS)에서 설계·운영하는 현장 기반 강의들로, 거버넌스와 중계권, 산업과 시설, 경기력 훈련, 제작과 이벤트, 실험 연구를 아우릅니다.',
    en: 'A set of practice-informed courses designed and delivered at Hankuk University of Foreign Studies (HUFS), spanning governance and media rights, industry and facilities, performance training, production and events, and experimental research.',
  },
  approach: {
    ko: '포트폴리오는 하나의 응용 경로로 짜여 있습니다. 강의 중심 분석으로 개념적 기초를 다지고, 현장 실습과 운영 모델링으로 산업 연계 역량을 기르며, 스튜디오 수업에서는 학생들이 실무 수준의 제약 속에서 보고서·프로토타입·이벤트·연구 결과물을 완성합니다.',
    en: 'The portfolio is structured as an applied pathway: conceptual foundations through lecture-based analysis, industry-aligned competencies through fieldwork and operational modeling, and studio-based production where students ship artifacts (reports, prototypes, events, and research outputs) under professional constraints.',
  },
  stages: [
    {
      no: '01',
      title: { ko: '개념적 기초', en: 'Conceptual foundations' },
      body: {
        ko: '강의 중심의 프레임워크와 사례 분석으로 거버넌스, 중계권, 산업 구조, 시설에 관한 공통의 언어를 만듭니다.',
        en: 'Lecture-driven frameworks and case analysis to build shared language (governance, media rights, industry structure, facilities).',
      },
    },
    {
      no: '02',
      title: { ko: '산업 연계 역량', en: 'Industry-aligned competencies' },
      body: {
        ko: '현장 실습과 운영 모델링으로 개념을 의사결정, 업무 흐름, 경기력 루틴으로 옮깁니다.',
        en: 'Fieldwork and operational modeling that translate concepts into decisions, workflows, and performance routines.',
      },
    },
    {
      no: '03',
      title: { ko: '스튜디오 결과물', en: 'Studio outputs' },
      body: {
        ko: '학생들이 실무 수준의 제약 속에서 프로토타입, 이벤트 결과물, 실험 연구 결과물을 완성합니다.',
        en: 'Students ship artifacts under professional constraints: prototypes, event deliverables, and experimental research outputs.',
      },
    },
  ],
  groups: [
    {
      title: { ko: '기초 과목', en: 'Foundations' },
      courses: [
        {
          name: { ko: '글로벌 e스포츠 거버넌스', en: 'Global Esports Governance' },
          tags: [{ ko: '강의', en: 'Lecture' }, { ko: '정책·제도', en: 'Policy & institutions' }],
          body: {
            ko: '퍼블리셔, 리그, 협회, 방송사, 공공기관의 역할을 포함한 e스포츠 거버넌스 구조를 살펴봅니다. 실제 사례로 거버넌스 쟁점을 해석하고, 권한 다툼·규제·공정성·이해관계자 조정에 대응하는 전략을 세웁니다.',
            en: 'Examines governance architectures in esports, including the roles of publishers, leagues, associations, broadcasters, and public institutions. Students interpret governance dilemmas through real cases and develop strategies for addressing contested authority, regulation, integrity, and stakeholder coordination.',
          },
          outcomes: [
            { ko: '국내외 맥락에서 거버넌스 주체와 이해관계자의 역할을 정리한다.', en: 'Map governing bodies and stakeholder roles across domestic and international contexts.' },
            { ko: '정당성, 규제, 공정성, 분쟁 해결 등 구조화된 틀로 거버넌스 쟁점을 분석한다.', en: 'Analyze governance issues using structured frameworks (legitimacy, regulation, integrity, dispute resolution).' },
            { ko: '근거에 기반한 짧은 정책 메모나 거버넌스 사례 브리프를 작성한다.', en: 'Produce a short policy memo or governance case brief grounded in evidence.' },
          ],
        },
        {
          name: { ko: '글로벌 e스포츠 미디어 산업과 중계권', en: 'Global Esports Media Industry & Broadcasting Rights' },
          tags: [{ ko: '강의', en: 'Lecture' }, { ko: '미디어 플랫폼·중계권', en: 'Media platforms & rights' }],
          body: {
            ko: 'e스포츠 미디어 가치사슬, 플랫폼 전략, 유통 모델, 중계권 협상을 다룹니다. 스트리밍 워크플로, 데이터·측정, 새로운 포맷이 수익화와 시장 구조에 미치는 영향을 전략적으로 분석하는 데 중점을 둡니다.',
            en: 'Surveys the esports media value chain, platform strategies, distribution models, and rights negotiations. The course emphasizes strategic analysis of streaming workflows, data/measurement, emerging formats, and their implications for monetization and market structure.',
          },
          outcomes: [
            { ko: '중계권의 경제학, 계약 구조, 플랫폼의 유인을 이해한다.', en: 'Understand broadcasting-rights economics, deal structures, and platform incentives.' },
            { ko: '기술이 제작, 시청 행태, 미디어 수익화를 어떻게 바꾸는지 평가한다.', en: 'Evaluate how technology reshapes production, audience behavior, and media monetization.' },
            { ko: '중계권 사례 분석과 전략 제언 브리프를 제출한다.', en: 'Deliver a rights-case analysis and a strategic recommendation brief.' },
          ],
        },
        {
          name: { ko: '글로벌 e스포츠 산업론', en: 'Global Esports Industry Theory' },
          tags: [{ ko: '강의', en: 'Lecture' }, { ko: '생태계·비즈니스', en: 'Ecosystem & business' }],
          body: {
            ko: 'e스포츠 생태계의 역사, 이해관계자, 비즈니스 모델, 전통 스포츠와의 관계 변화를 소개합니다. 가치 창출, 대회 포맷, 지역별 시장 차이를 설명하는 분석의 틀을 갖춥니다.',
            en: 'Introduces the esports ecosystem—industry history, stakeholders, business models, and the evolving relationship between esports and traditional sport. Students build an analytical lens for explaining value creation, competition formats, and regional market differences.',
          },
          outcomes: [
            { ko: '생태계의 핵심 주체, 수익원, 가치 창출 구조를 설명한다.', en: 'Explain key ecosystem actors, revenue streams, and value-creation mechanisms.' },
            { ko: '지역과 종목에 따른 시장 동향과 전략적 포지셔닝을 평가한다.', en: 'Assess market trends and strategic positioning across regions and titles.' },
            { ko: '산업 지형 보고서를 쓰고 스포츠 경영에 주는 시사점을 발표한다.', en: 'Produce an industry landscape report and present implications for sport management.' },
          ],
        },
        {
          name: { ko: '글로벌 e스포츠 시설 경영', en: 'Global Esports Facility Management' },
          tags: [{ ko: '강의', en: 'Lecture' }, { ko: '현장 실습', en: 'Fieldwork' }, { ko: '시설·운영', en: 'Facilities & operations' }],
          body: {
            ko: 'e스포츠 경기장과 훈련 환경을 하나의 운영 시스템으로 바라봅니다. 시설 유형, 공간 계획, 기술 인프라, 대회 준비도, 안전·유지관리, 지속가능성을 다루며, 주요 국내 e스포츠 시설 방문과 사례 평가를 함께 진행합니다.',
            en: 'Focuses on esports venues and training environments as operational systems. Topics include facility typologies, space programming, technology infrastructure, event-readiness, safety/maintenance, and sustainability. The course typically includes visits to major domestic esports facilities and case-based evaluations.',
          },
          outcomes: [
            { ko: '경기장 설계와 인프라가 경기 공정성과 제작 품질에 미치는 영향을 설명한다.', en: 'Explain how venue design and infrastructure shape competitive integrity and production quality.' },
            { ko: '인력, 유지관리, 위험, 예산, 이해관계자 조정 등 운영 요건을 모델링한다.', en: 'Model operational requirements (staffing, maintenance, risk, budgeting, stakeholder coordination).' },
            { ko: '시설 방문 보고서나 근거 기반 개선안을 담은 운영 진단을 완성한다.', en: 'Complete a facility visit report or operational audit with evidence-based recommendations.' },
          ],
        },
      ] as Course[],
    },
    {
      title: { ko: '실습 스튜디오', en: 'Applied Studios' },
      courses: [
        {
          name: { ko: '글로벌 e스포츠 실기 실습', en: 'Global Esports Practice Practicum' },
          tags: [{ ko: '강의 + 실습', en: 'Lecture + practice' }, { ko: '경기력 훈련', en: 'Performance training' }],
          body: {
            ko: '전술 이론과 체계적인 연습을 결합합니다. 경기 기본기, 팀워크와 소통, 프로 훈련 방법론을 배우고 팀 단위 세션에 적용합니다. 리플레이 분석과 피드백 루프로 측정 가능한 경기력 향상을 이끕니다.',
            en: 'Combines tactical theory with structured practice. Students study match fundamentals, teamwork/communication, and professional training methodologies while applying them in team-based sessions. Replay analysis and feedback loops are used to support measurable performance improvement.',
          },
          outcomes: [
            { ko: '전략적 사고, 역할 정립, 팀 소통 프로토콜을 기른다.', en: 'Develop strategic thinking, role clarity, and team communication protocols.' },
            { ko: '목표 설정–훈련 설계–리뷰–조정의 훈련 사이클을 적용해 경기력을 높인다.', en: 'Apply training cycles (goal-setting, practice design, review, adjustment) to improve performance.' },
            { ko: '경기 분석 노트와 개인·팀 성장 계획을 작성한다.', en: 'Produce match analysis notes and an individual/team development plan.' },
          ],
        },
        {
          name: { ko: 'e스포츠 게임 디자인·제작 실습', en: 'Esports Game Design & Production Practicum' },
          tags: [{ ko: '스튜디오', en: 'Studio' }, { ko: '프로토타입 → 출시', en: 'Prototype → publish' }],
          body: {
            ko: 'e스포츠 게임 구조를 바탕으로 플레이 가능한 웹·모바일 게임을 기획하고 만드는 프로젝트형 스튜디오입니다. 게임 기획서(GDD)를 쓰고, AI 활용 코딩으로 프로토타입을 개발하며, 사용자 페르소나와 피드백으로 개선한 뒤 빌드를 공개하고 회고(포스트모템)를 작성합니다.',
            en: 'A project-based studio where students design and build playable web or mobile games informed by esports game structures. Students write a Game Design Document (GDD), develop prototypes with AI-assisted coding, iterate with user personas and feedback, publish the build, and complete a postmortem.',
          },
          outcomes: [
            { ko: '게임플레이 목표를 시스템, 규칙, UX 흐름, 일관된 GDD로 옮긴다.', en: 'Translate gameplay goals into systems, rules, UX flows, and a coherent GDD.' },
            { ko: '반복 테스트와 피드백 반영으로 플레이 가능한 프로토타입을 완성한다.', en: 'Build and ship a playable prototype with iterative testing and feedback integration.' },
            { ko: '최종 빌드를 공개하고 제작 회고와 함께 발표한다.', en: 'Publish and present the final build alongside a production postmortem.' },
          ],
          note: { label: { ko: 'QA Hub', en: 'QA Hub' }, value: { ko: '학생 게임 QA·피드백 허브', en: 'Student Game QA & Feedback Hub' } },
        },
        {
          name: { ko: 'e스포츠 이벤트 기획·운영 실습', en: 'Esports Event Planning & Operations Practicum' },
          tags: [{ ko: '스튜디오', en: 'Studio' }, { ko: '기획 → 실행', en: 'Plan → execute' }],
          body: {
            ko: '콘셉트와 이해관계자 조율부터 운영, 제작, 사후 평가까지 e스포츠 이벤트의 전 과정을 경험합니다. 지역의 대표 행사로 성장할 수 있는 이벤트를 한 번 이상 직접 열며, 실무 워크플로와 실행 규율을 강조합니다.',
            en: 'Guides students through the full lifecycle of an esports event—from concept and stakeholder alignment to operations, production, and post-event evaluation. Students deliver one (or more) events intended to grow into a recognizable local initiative, emphasizing professional workflows and execution discipline.',
          },
          outcomes: [
            { ko: '범위, 일정, 역할, 예산, 위험 관리를 담은 운영 계획을 세운다.', en: 'Build an operations plan (scope, timeline, roles, budget, and risk controls).' },
            { ko: '대회 당일 경기, 중계, 참가자 경험 전반의 운영을 맡는다.', en: 'Run event-day operations across competition, broadcast, and participant experience.' },
            { ko: '평가 지표와 개선 과제를 담은 사후 보고서를 제출한다.', en: 'Submit a post-event report with evaluation metrics and improvement actions.' },
          ],
        },
        {
          name: { ko: '글로벌 e스포츠 융합', en: 'Global Esports Convergence' },
          tags: [{ ko: '연구 스튜디오', en: 'Research studio' }, { ko: '실험 설계', en: 'Experimental design' }],
          body: {
            ko: 'e스포츠 맥락에서 실현 가능한 실험(또는 준실험)을 직접 설계하고 수행하는 실습 수업입니다. 간단한 게임이나 게이미피케이션 도구를 만들거나 고쳐 처치·통제 조건을 설정하고, 정확도·반응 시간·성공률·완료 시간 같은 수행 지표를 수집한 뒤, 연구 윤리를 지키며 재현 가능한 보고서를 작성합니다.',
            en: 'A hands-on course where students design and execute feasible experiments (or quasi-experiments) in esports contexts. Students build or adapt a simple game/gamified tool, set up treatment/control conditions, collect performance metrics (accuracy, reaction time, success rate, completion time), and write a reproducible report while following research ethics.',
          },
          outcomes: [
            { ko: 'e스포츠 관련 개념을 측정 가능한 변수와 절차로 조작화한다.', en: 'Operationalize esports-relevant constructs into measurable variables and procedures.' },
            { ko: '피드백·정보·제약 등 통제된 처치를 구현하고 데이터를 안정적으로 수집한다.', en: 'Implement controlled manipulations (feedback, information, constraints) and collect data reliably.' },
            { ko: '윤리, 데이터 관리, 재현 메모를 포함한 간결한 연구 보고서를 쓴다.', en: 'Produce a concise research report with ethics, data management, and replication notes.' },
          ],
          link: { label: { ko: '과목 페이지', en: 'Course page' }, href: '/experimental/' },
        },
      ] as Course[],
    },
  ],
};
