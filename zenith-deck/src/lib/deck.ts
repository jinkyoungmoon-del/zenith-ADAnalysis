export type DeckSlide = {
  id: string;
  tabLabel: string;
  title: string;
  subtitle?: string;
  badges?: Array<{ label: string; variant?: "default" | "secondary" | "outline" }>;
  mermaid: Array<{ code: string; caption?: string }>;
  cards?: Array<{ kicker?: string; title: string; body: string }>;
};

export const deckSlides: DeckSlide[] = [
  {
    id: "s1",
    tabLabel: "01 타이틀",
    title: "Zenith 시스템 리뉴얼 방향",
    subtitle: "Zenith System Renewal Strategy",
    badges: [
      { label: "Version 1.0", variant: "outline" },
      { label: "Author: Product Owner", variant: "secondary" },
      { label: "Date: 2026-03-12", variant: "secondary" },
    ],
    mermaid: [
      {
        code: `flowchart LR
  A[사용자 · 운영팀]:::u --> B((Zenith)):::core
  B --> C[광고 운영]:::mod
  B --> D[랜딩 / 이벤트]:::mod
  B --> E[리드 관리]:::mod
  B --> F[정산 관리]:::mod
  B --> G[계정/권한]:::mod

  classDef core fill:#2563eb,stroke:#1d4ed8,color:#fff,stroke-width:2px;
  classDef mod fill:#ffffff,stroke:#e2e8f0,color:#0f172a;
  classDef u fill:#f8fafc,stroke:#e2e8f0,color:#475569;`,
        caption: "단일 SaaS 코어를 기준으로 도메인 모듈을 명확히 정렬합니다.",
      },
    ],
  },
  {
    id: "s2",
    tabLabel: "02 개요",
    title: "Product Overview",
    subtitle:
      "Zenith는 광고 운영 → 랜딩 → 리드 → 성과 → 정산까지 이어지는 운영 흐름을 하나의 SaaS로 통합 관리합니다.",
    badges: [
      { label: "Clean SaaS Deck", variant: "outline" },
      { label: "Workflow-driven", variant: "secondary" },
      { label: "Architecture-first", variant: "secondary" },
    ],
    mermaid: [
      {
        code: `flowchart TB
  Z((Zenith SaaS)) --> O[운영 흐름]
  O --> C[광고 캠페인]
  O --> L[랜딩 페이지]
  O --> R[리드(DB)]
  O --> A[광고 자동화]
  O --> P[성과 분석]
  O --> S[정산]`,
        caption: "기능을 ‘업무 흐름’ 하나로 묶어, 제품 구조 = 사용자 인지 모델이 되게 만듭니다.",
      },
    ],
    cards: [
      { kicker: "CM", title: "광고 캠페인 관리", body: "캠페인/소재 운영, 상태 관리, 운영 기록을 표준화합니다." },
      { kicker: "LP", title: "랜딩 페이지 관리", body: "템플릿 기반 생성/운영으로 개발 의존을 줄입니다." },
      { kicker: "DB", title: "리드(DB) 관리", body: "리드 수집·정제·상담 단계 관리로 전환 추적을 강화합니다." },
      { kicker: "AU", title: "광고 자동화", body: "반복 운영을 규칙/워크플로우로 자동화합니다." },
      { kicker: "BI", title: "광고 성과 분석", body: "성과 지표를 표준화하고 의사결정 속도를 높입니다." },
      { kicker: "$$", title: "광고비 정산", body: "정산 흐름을 분리·명확화하여 재무 혼합 문제를 해소합니다." },
    ],
  },
  {
    id: "s3",
    tabLabel: "03 문제",
    title: "Zenith Current Problems",
    subtitle:
      "AS-IS는 목적·메뉴·권한·제작 프로세스가 혼재되어 운영 비용이 증가하고 확장성이 제한됩니다.",
    badges: [
      { label: "UX Friction", variant: "outline" },
      { label: "Operational Overhead", variant: "outline" },
      { label: "Security Gaps", variant: "outline" },
    ],
    mermaid: [
      {
        code: `flowchart LR
  A[시스템 목적 혼합] --> X((복잡도 증가))
  B[메뉴 구조 불일치] --> X
  C[랜딩 개발 의존] --> X
  D[권한 구조 미흡] --> X
  E[재무 기능 혼합] --> X
  X --> R[느린 실행 · 높은 리스크]`,
        caption: "문제는 개별 이슈가 아니라, 복잡도(Complexity)로 수렴합니다.",
      },
    ],
    cards: [
      { kicker: "01", title: "시스템 목적 혼합", body: "운영/관리/재무가 같은 흐름에 섞여 책임 경계가 모호합니다." },
      { kicker: "02", title: "메뉴 구조 불일치", body: "업무 흐름과 정보 구조가 맞지 않아 사용성이 떨어집니다." },
      { kicker: "03", title: "랜딩 개발 의존", body: "랜딩 제작이 개발 병목이 되어 실행 속도가 느립니다." },
      { kicker: "04", title: "권한 구조 미흡", body: "조직 단위 격리와 세분화 권한이 부족해 보안 리스크가 큽니다." },
      { kicker: "05", title: "재무 기능 혼합", body: "정산이 운영 기능과 뒤섞여 정합성·감사 추적이 어렵습니다." },
    ],
  },
  {
    id: "s4",
    tabLabel: "04 AS-IS",
    title: "AS-IS System Structure",
    subtitle: "현재는 기능이 한 덩어리로 묶인 구조로, 도메인 경계가 약하고 변경 영향이 큽니다.",
    mermaid: [
      {
        code: `flowchart TB
  Z((Zenith)) --> A[광고관리]
  Z --> B[DB관리]
  Z --> C[이벤트관리]
  Z --> D[회계관리]
  Z --> E[회원관리]`,
        caption: "AS-IS: 기능 트리 구조(도메인 혼재).",
      },
      {
        code: `flowchart LR
  subgraph Shared[Shared Data & UI]
    UI[Single Menu / UI Shell] --> DB[(Single DB)]
  end
  A[Ads] --> DB
  B[Leads] --> DB
  C[Events] --> DB
  D[Accounting] --> DB
  E[Members] --> DB`,
        caption: "여러 도메인이 단일 DB/단일 UI를 공유하면 ‘변경 폭발 반경(Blast Radius)’이 커집니다.",
      },
    ],
  },
  {
    id: "s5",
    tabLabel: "05 워크플로",
    title: "Actual Workflow",
    subtitle: "업무 흐름을 기준으로 모듈을 재정렬하면, 제품 구조가 사용자 인지 모델과 일치합니다.",
    mermaid: [
      {
        code: `flowchart LR
  A[광고 운영] --> B[랜딩 페이지]
  B --> C[고객 정보 입력]
  C --> D[리드 생성]
  D --> E[상담 진행]
  E --> F[광고 성과 분석]
  F --> G[정산 처리]`,
        caption: "E2E 운영 흐름(TO-BE의 최상위 조직 원칙).",
      },
    ],
    cards: [
      { kicker: "1", title: "Operate", body: "캠페인·소재 운영 단일화." },
      { kicker: "2", title: "Convert", body: "랜딩 제작·배포 속도 개선." },
      { kicker: "3", title: "Manage", body: "리드·상담 단계 표준화." },
      { kicker: "4", title: "Measure & Settle", body: "성과→정산 연결을 추적 가능하게 분리." },
    ],
  },
  {
    id: "s6",
    tabLabel: "06 TO-BE",
    title: "TO-BE System Architecture",
    subtitle: "대시보드 중심 모듈화로 도메인 경계를 명확히 하고, 변경 영향을 최소화합니다.",
    badges: [
      { label: "Modular", variant: "outline" },
      { label: "Dashboard-centric", variant: "secondary" },
      { label: "Scalable", variant: "secondary" },
    ],
    mermaid: [
      {
        code: `flowchart TB
  U[Users]:::u --> UI[Dashboard / UI Shell]:::ui
  UI --> M1[광고 운영]:::m
  UI --> M2[랜딩 / 이벤트]:::m
  UI --> M3[리드 관리]:::m
  UI --> M4[정산 관리]:::m
  UI --> M5[계정 관리]:::m

  M1 --> S1[(Ads Data)]:::db
  M2 --> S2[(Landing Content)]:::db
  M3 --> S3[(Lead CRM)]:::db
  M4 --> S4[(Settlement Ledger)]:::db
  M5 --> S5[(Org / IAM)]:::db

  classDef ui fill:#2563eb,stroke:#1d4ed8,color:#fff,stroke-width:2px;
  classDef m fill:#ffffff,stroke:#e2e8f0,color:#0f172a;
  classDef db fill:#f8fafc,stroke:#e2e8f0,color:#334155;
  classDef u fill:#ffffff,stroke:#e2e8f0,color:#64748b;`,
        caption: "TO-BE: 대시보드 중심의 모듈화 + 도메인 데이터 분리.",
      },
      {
        code: `sequenceDiagram
  autonumber
  participant User as User
  participant Dash as Dashboard
  participant Landing as Landing/Event
  participant Lead as Lead Mgmt
  participant BI as Performance
  participant Settle as Settlement
  User->>Dash: 캠페인 운영
  Dash->>Landing: 랜딩 배포
  Landing->>Lead: 리드 수집
  Lead->>BI: 성과 귀속/분석
  BI->>Settle: 정산 항목 생성`,
        caption: "모듈 간 상호작용(경계는 유지하되, 흐름은 연결).",
      },
    ],
  },
  {
    id: "s7",
    tabLabel: "07 권한",
    title: "Permission Architecture",
    subtitle: "권한을 ‘조직 단위’로 확장해 멀티테넌시와 세분화 권한을 동시에 만족합니다.",
    badges: [
      { label: "AS-IS: User → Role", variant: "outline" },
      { label: "TO-BE: Org → User → Role → Permission", variant: "secondary" },
    ],
    mermaid: [
      {
        code: `flowchart TB
  subgraph ASIS[AS-IS]
    U1[User] --> R1[Role]
  end

  subgraph TOBE[TO-BE]
    O[Organization] --> U2[User]
    U2 --> R2[Role]
    R2 --> P[Permission]
  end`,
        caption: "조직(Organization) 추가로 테넌트 격리와 권한 구조를 동시에 강화합니다.",
      },
      {
        code: `flowchart LR
  O1[Org A]:::org --> U[User]:::u --> R[Role: Operator]:::r --> P1[Operate Campaign]:::p
  R --> P2[Publish Landing]:::p
  R --> P3[View Performance]:::p
  O2[Org B]:::org -. isolation .- U

  classDef org fill:#f8fafc,stroke:#e2e8f0,color:#0f172a;
  classDef u fill:#ffffff,stroke:#e2e8f0,color:#334155;
  classDef r fill:rgba(37,99,235,.08),stroke:rgba(37,99,235,.35),color:#1d4ed8;
  classDef p fill:rgba(22,163,74,.08),stroke:rgba(22,163,74,.35),color:#16a34a;`,
        caption: "정책 그래프: 역할(Role)이 권한(Permission) 집합을 소유합니다.",
      },
    ],
  },
  {
    id: "s8",
    tabLabel: "08 랜딩",
    title: "Landing Automation",
    subtitle: "랜딩 제작을 ‘요청-개발’에서 ‘템플릿-콘텐츠’로 전환하여 속도와 품질을 동시에 확보합니다.",
    mermaid: [
      {
        code: `flowchart TB
  subgraph ASIS[AS-IS]
    a1[영업 요청] --> a2[디자인 제작] --> a3[개발 제작] --> a4[배포]
  end
  subgraph TOBE[TO-BE]
    b1[템플릿 선택] --> b2[콘텐츠 입력] --> b3[랜딩 자동 생성] --> b4[즉시 배포]
  end`,
        caption: "제작 병목을 Self-Serve로 전환합니다.",
      },
      {
        code: `flowchart LR
  Editor[템플릿 에디터]:::ui --> Render[렌더러]:::svc --> CDN[정적 호스팅/CDN]:::svc
  Form[리드 폼]:::svc --> API[Lead API]:::svc --> CRM[(Lead Store)]:::db

  classDef ui fill:#2563eb,stroke:#1d4ed8,color:#fff,stroke-width:2px;
  classDef svc fill:#ffffff,stroke:#e2e8f0,color:#0f172a;
  classDef db fill:#f8fafc,stroke:#e2e8f0,color:#334155;`,
        caption: "랜딩 서브시스템 제안(에디터→배포, 리드 수집→저장).",
      },
    ],
  },
  {
    id: "s9",
    tabLabel: "09 로드맵",
    title: "Renewal Roadmap",
    subtitle: "분석 → UX 리뉴얼 → 기능 개선 → 자동화 순으로 리스크를 줄이며 단계적으로 고도화합니다.",
    mermaid: [
      {
        code: `flowchart LR
  Q1[1Q 시스템 분석] --> Q2[2Q UI/UX 리뉴얼] --> Q3[3Q 기능 개선] --> Q4[4Q 랜딩 자동화]`,
        caption: "의존성과 가치 전달을 고려한 단계적 로드맵.",
      },
    ],
    cards: [
      { kicker: "1Q", title: "시스템 분석", body: "AS-IS 진단, 도메인/데이터/권한 모델 설계." },
      { kicker: "2Q", title: "UI/UX 리뉴얼", body: "대시보드/메뉴 구조 정렬, 핵심 흐름 우선 개선." },
      { kicker: "3Q", title: "기능 개선", body: "리드/성과/정산 분리, 운영 자동화 기반 정리." },
      { kicker: "4Q", title: "랜딩 자동화", body: "템플릿·콘텐츠 기반 생성, 즉시 배포 고도화." },
    ],
  },
  {
    id: "s10",
    tabLabel: "10 임팩트",
    title: "Expected Impact",
    subtitle: "리뉴얼은 UI 개선을 넘어, 구조 재편과 자동화로 비즈니스 속도를 높입니다.",
    mermaid: [
      {
        code: `flowchart TB
  A[모듈형 아키텍처] --> B[명확한 경계]
  B --> C[변경 리스크 감소]
  C --> D[전달 속도 향상]
  D --> E[비즈니스 성과 개선]`,
        caption: "아키텍처 명확성 → 속도 → 성과로 이어지는 임팩트 체인.",
      },
    ],
    cards: [
      { kicker: "↑", title: "운영 효율 향상", body: "반복 업무 자동화와 표준화로 운영 비용을 절감합니다." },
      { kicker: "UX", title: "사용자 경험 개선", body: "업무 흐름 기반 IA로 학습 비용을 낮춥니다." },
      { kicker: "⛓", title: "시스템 확장성 확보", body: "도메인 분리로 변경 영향 범위를 줄입니다." },
      { kicker: "BI", title: "데이터 기반 운영", body: "성과-정산 연결로 의사결정/감사 추적을 강화합니다." },
    ],
  },
];

