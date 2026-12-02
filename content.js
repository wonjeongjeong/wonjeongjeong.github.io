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
    headline: "나를 소개하는\n한 문장을 적어주세요.", // \n은 줄바꿈
    intro: "어떤 문제에 관심이 있고, 어떤 개발을 하고 싶은지 소개해주세요. 나의 경험과 생각을 두세 문장으로 담을 공간입니다.",
    photo: "assets/profile-placeholder.svg", // 예: assets/profile.jpg
    photoAlt: "프로필 사진을 넣을 자리",
    email: "", // 이메일을 넣으면 연락/주소 복사 버튼이 표시됩니다.
    github: "https://github.com/wonjeongjeong",
    blog: "", // 사용하지 않는 링크는 빈 문자열로 유지
    resume: "", // 예: assets/resume.pdf. 비워두면 웹페이지 인쇄/PDF 저장
    siteUrl: "", // 배포 완료 후 https://wonjeongjeong.github.io/ 입력 가능
    keywords: ["관심 분야", "나의 강점", "개발 키워드"],
    terminalTitle: "wonjeong@portfolio",
    terminal: [
      { key: "focus", value: "관심 있는 개발 분야" },
      { key: "love", value: "개발하며 즐거운 순간" },
      { key: "now", value: "지금 배우고 있는 것" }
    ],
    contactMessage: "궁금한 점이 있다면 편하게 연락해주세요.",
    footerLine: "배우고, 만들고, 기록합니다."
  },
  experience: [
    {
      period: "YYYY.MM — YYYY.MM", organization: "기관 또는 활동명",
      title: "담당한 역할을 입력하세요", type: "활동 유형",
      description: "어떤 활동인지, 어떤 역할로 참여했는지 간단히 소개해주세요.",
      highlights: ["직접 수행한 업무와 기여 내용을 작성해주세요.", "어떤 문제를 어떻게 해결했는지 작성해주세요."],
      tags: ["사용 기술", "협업 도구"]
    },
    {
      period: "YYYY.MM — YYYY.MM", organization: "또 다른 경험",
      title: "직무 또는 역할", type: "활동 유형",
      description: "인턴, 동아리, 멘토링 등 소개하고 싶은 경험을 적어주세요.",
      highlights: ["내가 맡은 일과 그 결과를 구체적으로 적어주세요."],
      tags: []
    }
  ],
  education: [
    {
      period: "YYYY.MM — YYYY.MM", organization: "교육기관명",
      title: "과정 또는 전공 이름", type: "수료 / 졸업",
      description: "무엇을 배웠고, 어떻게 적용했는지 적어주세요.",
      highlights: ["대표 학습 내용이나 프로젝트를 작성해주세요."],
      tags: ["핵심 학습 내용", "프로젝트"]
    },
    {
      period: "YYYY.MM — YYYY.MM", organization: "학교 또는 교육기관명",
      title: "전공 또는 교육과정", type: "수료 / 졸업",
      description: "교육 내용과 기억에 남는 경험을 소개해주세요.",
      highlights: [], tags: []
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
