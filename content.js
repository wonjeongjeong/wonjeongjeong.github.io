/*
 * 이 파일에서 포트폴리오 내용을 수정하세요.
 * 문자열은 따옴표 안에, 여러 항목은 배열 [ ... ] 안에 넣습니다.
 * 아래 문구/기술은 배치를 확인하기 위한 예시입니다. 실제 내용으로 교체하세요.
 * 필요 없는 항목은 배열에서 지우세요. 빈 배열인 섹션은 자동으로 숨겨집니다.
 * 사진과 프로젝트 이미지는 assets 폴더에 넣고 상대 경로를 적어주세요.
 */
window.PORTFOLIO = {
  profile: {
    name: "정원정",
    brand: "wonjeong.dev", // 표시용 이름입니다. 실제 도메인을 뜻하지 않습니다.
    role: "Software · AI · Data",
    headline: "많은 이의 대나무숲\n개발자 정원정입니다.", // \n은 줄바꿈
    intro: "여러 산업에 관심이 있으며 현장의 문제를 SW와 AI로 해결해나가고 싶습니다. 아이들이 잘 성장 할 수 있도록 어른들이 그 앞을 닦아놓고자 합니다.",
    photo: "assets/profile.jpg", // 예: assets/profile.jpg
    photoAlt: "프로필 사진을 넣을 자리",
    email: "wj3714@naver.com", // 이메일을 넣으면 연락/주소 복사 버튼이 표시됩니다.
    github: "https://github.com/wonjeongjeong",
    blog: "", // 사용하지 않는 링크는 빈 문자열로 유지
    resume: "", // 예: assets/resume.pdf. 비워두면 웹페이지 인쇄/PDF 저장
    siteUrl: "", // 배포 완료 후 https://wonjeongjeong.github.io/ 입력 가능
    keywords: ["물류, 교육 등", "공감 능력", "눈치빠름"],
    terminalTitle: "wonjeong@portfolio",
    terminal: [
      { key: "focus", value: "society" },
      { key: "love", value: "Error" },
      { key: "now", value: "Bigdata" }
    ],
    contactMessage: "궁금한 점이 있다면 편하게 연락해주세요.",
    footerLine: "배우고, 만들고, 기록합니다."
  },
    experience: [
    {
      period: "8월 — 현재",
      organization: "삼성 청년 SW·AI 아카데미",
      title: "SSAFY 기자단 영상 담당",
      type: "콘텐츠 제작",
      description:
        "SSAFY 지원을 고려하는 예비 17기에게 교육 생활을 소개하기 위해 인스타그램 릴스를 제작했습니다.",
      highlights: [
        "동기 인터뷰와 SSAFY 생활 브이로그 등 릴스 5편 제작",
        "콘텐츠 기획부터 촬영, 편집, 업로드까지 담당",
        "CapCut으로 영상을 편집하고 AI 영상 제작에 Dreamina 활용",
        "직접 제작한 동료 인터뷰 영상 조회수 3.3만 회 기록"
      ],
      tags: ["CapCut", "Dreamina", "영상 기획", "촬영·편집"]
    },
    {
      period: "2025.03 — 2025.06",
      organization: "한국항공대학교",
      title: "AI프로그래밍 조교",
      type: "교육",
      description:
        "AI자율주행시스템공학과 2학년 학생 37명을 대상으로 수업 복습용 퀴즈를 출제하고 채점했습니다.",
      highlights: [
        "대학원생 조교와 출제 내용을 협의하며 주차별 퀴즈 제작",
        "PyTorch 텐서 연산, Computational Graph, Backpropagation 등 수업에서 다룬 개념을 문제로 구성",
        "학생들이 꼭 이해해야 할 개념과 교수님이 강조한 내용을 중심으로 출제",
        "채점 과정에서 학생들의 답안을 확인하며 퀴즈 난이도 조정"
      ],
      tags: ["Python", "PyTorch"]
    },
    {
      period: "2025.03 — 2025.05",
      organization: "한국항공대학교 비교과엑스포",
      title: "홍보단",
      type: "홍보·운영",
      description:
        "비교과엑스포 홍보 기획에 참여하고 현수막·포스터 제작과 행사 현장 운영을 담당했습니다.",
      highlights: [
        "Figma를 이용해 행사 홍보를 위한 현수막과 포스터 제작",
        "행사 당일 스태프로 활동",
        "행사 전 부스 설치·장식과 종료 후 철거·원상복구 참여"
      ],
      tags: ["Figma", "디자인", "행사 운영", "홍보"]
    },
    {
      period: "2024.05 — 2024.06",
      organization: "한국항공대학교",
      title: "교내 1:1 SW 멘토링",
      type: "교육",
      description:
        "코딩입문 과목을 수강하는 공학계열 학생을 대상으로 총 6회, 12시간의 멘토링을 진행했습니다.",
      highlights: [
        "온라인 3회·오프라인 3회에 걸쳐 Python 개념 설명 진행",
        "과제의 정답 노출과 출력 순서 문제를 짚고, 함수 분리와 실행 흐름을 설명한 피드백 제공",
        "다음 학기 학습을 위한 C언어 기초 설명과 코드 실행 시연",
        "멘티가 코딩입문 과목에서 A+ 취득"
      ],
      tags: ["Python", "C", "Notion"]
    },
    {
      period: "2024.01.03 — 2024.01.05",
      organization: "한국항공대학교 겨울 항공우주캠프",
      title: "초등부 멘토",
      type: "교육·운영",
      description:
        "초등학교 6학년 학생들을 담당하며 2박 3일간 수업·실습 보조와 기숙사 생활 지도를 맡았습니다.",
      highlights: [
        "고무 동력기를 사전에 직접 제작해 과정을 익히고 학생들의 제작 실습 지원",
        "강사님의 수업 진행 보조 및 학부모 전달용 활동 사진 촬영",
        "교내 기숙사에서 세면·취침·기상 등 생활 지도"
      ],
      tags: ["실습 보조", "생활 지도"]
    },
    {
      period: "2021 — 2022",
      organization: "한국항공대학교 학과 학생회",
      title: "홍보부원 · 홍보부장",
      type: "콘텐츠 제작",
      description:
        "2021년에는 홍보부원으로, 2022년에는 홍보부장으로 활동하며 학과 학생회 인스타그램 콘텐츠를 제작하고 게시했습니다.",
      highlights: [
        "학과 행사·이벤트와 학생회 회계 내역을 카드뉴스로 제작",
        "홍보부장으로서 신입 부원 OT에서 콘텐츠 제작에 필요한 PPT 기능 교육",
        "부원별 제작 업무를 배분하고 완성된 콘텐츠를 검토한 뒤 게시"
      ],
      tags: ["PowerPoint", "카드뉴스"]
    }
    
  ],
  education: [
    {
      period: "2021.03 - 2026.08", // 입학 연월 — 졸업 연월
      organization: "한국항공대학교",
      title: "소프트웨어학과 (주전공), AI융합물류전공 (융합전공)",
      type: "졸업",
      description: "Grade : 3.82 / 4.5",
      highlights: [],
      tags: []
    },
    {
      period: "2017.03 - 2020.02", // 입학 연월 — 졸업 연월
      organization: "예문여자고등학교 (부산)",
      title: "",
      type: "졸업",
      description: "",
      highlights: [],
      tags: []
    }
  ],
  training: [
    {
      period: "2026.07 - 현재", // 정확한 교육 기간 입력
      organization: "삼성 청년 SW·AI 아카데미",
      title: "SSAFY 16기 Data Track",
      type: "교육 중",
      description:
        "Python과 알고리즘을 학습하고, AI 모델 활용 및 데이터 처리 실습을 진행하고 있습니다.",
      highlights: [
        "DFS·BFS, 완전탐색, 백트래킹 등 알고리즘 학습",
        "Qwen3-VL 기반 VQA 프로젝트에서 추론·평가 파이프라인 구현 및 QLoRA 실험",
        "VQA 개발 데이터 기준 정확도 90.48%에서 91.67%로 개선",
        "Kafka, Flink, Spark, Airflow를 활용한 데이터 처리 학습·실습"
      ],
      tags: ["Python", "AI", "Data Engineering", "알고리즘"]
    },
    {
      period: "2024.08 - 2025.02", // 정확한 교육 기간 입력
      organization: "네이버 커넥트재단",
      title: "부스트캠프 AI Tech 7기 · Computer Vision",
      type: "수료",
      description:
        "6개월간 AI를 학습하며 이미지 분류, 객체 탐지, OCR, Segmentation 등 4개의 Computer Vision 프로젝트를 진행했습니다.",
      highlights: [
        "데이터 전처리부터 모델 학습, 실험 및 성능 평가까지 경험",
        "재활용 객체 탐지 프로젝트에서 이미지 4,871장의 라벨을 팀과 함께 전수 검수·수정",
        "손뼈 Segmentation 프로젝트에서 예측 결과를 확인하는 Streamlit 시각화 도구 제작",
        "손뼈 Segmentation 최종 Public Dice 0.9756, 3위 기록"
      ],
      tags: ["Python", "PyTorch", "Computer Vision", "모델 학습·평가"]
    }
  ],
  // 분야 필터는 projects의 category를 읽어 자동으로 만듭니다.
  projects: [
    {
      id: "project-ai", title: "프로젝트 이름을 입력하세요",
      category: "AI", subtitle: "프로젝트를 한 줄로 소개해주세요.",
      period: "YYYY.MM — YYYY.MM", role: "내 역할", team: "팀 규모",
      image: "", imageAlt: "", // 예: assets/project-ai.png
      cover: "ai", // 이미지가 없을 때 쓸 도형: ai / app / data
      tags: ["기술 스택", "프레임워크", "도구"],
      summary: "어떤 사용자의 어떤 문제를 해결한 프로젝트인지 적어주세요.",
      details: [
        { title: "프로젝트 소개", body: "프로젝트 배경과 해결하려던 문제를 작성해주세요." },
        { title: "나의 역할과 기여", body: "팀의 전체 작업보다 내가 직접 맡아서 한 일을 중심으로 작성해주세요." },
        { title: "문제 해결 과정", body: "발생한 문제, 원인, 시도한 방법과 선택 이유를 적어주세요." },
        { title: "결과와 배운 점", body: "확인할 수 있는 결과와 다음에 개선하고 싶은 점을 정리해주세요." }
      ],
      links: { github: "", demo: "", document: "" }
    },
    {
      id: "project-service", title: "서비스 프로젝트 이름",
      category: "Service", subtitle: "사용자에게 어떤 가치를 주는 서비스인가요?",
      period: "YYYY.MM — YYYY.MM", role: "내 역할", team: "팀 규모",
      image: "", imageAlt: "", cover: "app",
      tags: ["기술 스택", "프레임워크"],
      summary: "서비스의 목적과 직접 구현한 핵심 기능을 간단히 소개해주세요.",
      details: [
        { title: "프로젝트 소개", body: "프로젝트의 배경과 주요 기능을 작성해주세요." },
        { title: "나의 역할과 기여", body: "어떤 기능을 담당하고 어떻게 구현했는지 작성해주세요." },
        { title: "문제 해결과 결과", body: "어려웠던 점과 해결 과정, 그 결과를 작성해주세요." }
      ], links: { github: "", demo: "", document: "" }
    },
    {
      id: "project-data", title: "데이터 프로젝트 이름",
      category: "Data", subtitle: "데이터로 해결한 문제를 소개해주세요.",
      period: "YYYY.MM — YYYY.MM", role: "내 역할", team: "팀 규모",
      image: "", imageAlt: "", cover: "data",
      tags: ["기술 스택", "데이터 도구"],
      summary: "어떤 데이터를 다루고 어떤 흐름으로 처리했는지 소개해주세요.",
      details: [
        { title: "프로젝트 소개", body: "다룬 데이터와 프로젝트의 목표를 작성해주세요." },
        { title: "나의 역할과 기여", body: "직접 설계하거나 구현한 부분을 작성해주세요." },
        { title: "문제 해결과 결과", body: "문제를 확인하고 개선한 과정과 결과를 작성해주세요." }
      ], links: { github: "", demo: "", document: "" }
    }
  ],
  skills: [
    { category: "Languages", description: "사용한 언어를 정리해주세요.", items: ["언어 이름", "언어 이름"] },
    { category: "AI & Data", description: "학습·분석·처리에 사용한 기술.", items: ["프레임워크", "라이브러리"] },
    { category: "Development", description: "서비스 개발에 사용한 기술.", items: ["프레임워크", "데이터베이스"] },
    { category: "Tools & Cloud", description: "함께 만들고 배포하는 도구.", items: ["협업 도구", "클라우드"] }
  ],
  awards: [
    { year: "YYYY", title: "수상 또는 활동명", organization: "주최기관", description: "수상 내역이나 활동 내용을 적어주세요.", badge: "수상" },
    { year: "YYYY", title: "또 다른 수상 또는 활동명", organization: "주최기관", description: "어떤 도전이었는지 간단히 소개해주세요.", badge: "활동" }
  ]
};
