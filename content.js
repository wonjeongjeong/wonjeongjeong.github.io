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
    headline: "사람의 이야기를 듣고,\n기술을 이해하기 쉽게 풀어냅니다.", // \n은 줄바꿈
    intro: "여러 산업에 관심이 있으며 현장의 문제를 SW와 AI로 해결해나가고 싶습니다. 소프트웨어를 전공하고 AI를 공부하며 기술이 실제 현장에서 어떻게 쓰이는지에 관심을 키웠습니다. 사람들과 이야기할 때는 가벼운 웃음으로 분위기를 풀고, 상대가 어디에서 막혔는지 먼저 묻는 편입니다. 이런 소통 방식을 살려 처음 배우는 사람도 편하게 질문하고 직접 실습해볼 수 있는 AI 교육 콘텐츠를 만들고 싶습니다.",
    photo: "assets/profile.jpg", // 예: assets/profile.jpg
    photoAlt: "프로필 사진을 넣을 자리",
    email: "wj3714@naver.com", // 이메일을 넣으면 연락/주소 복사 버튼이 표시됩니다.
    github: "https://github.com/wonjeongjeong",
    blog: "", // 사용하지 않는 링크는 빈 문자열로 유지
    resume: "", // 예: assets/resume.pdf. 비워두면 웹페이지 인쇄/PDF 저장
    siteUrl: "", // 배포 완료 후 https://wonjeongjeong.github.io/ 입력 가능
    keywords: ["눈높이", "경청", "피드백"],
    terminalTitle: "wonjeong@portfolio",
    terminal: [
      { key: "focus", value: "society" },
      { key: "love", value: "people" },
      { key: "now", value: "data engineering" }
    ],
    contactMessage: "궁금한 점이 있다면 편하게 연락해주세요.",
    footerLine: "배우고, 만들고, 기록합니다."
  },
  experience: [
    {
      period: "2026.08 — 현재",
      organization: "삼성 청년 SW·AI 아카데미",
      title: "SSAFY 기자단 영상 담당",
      instagram: "https://www.instagram.com/ssafycial16_wj?gwpx=cWIwcW91cXl2NjFx",
      instagramHandle: "@ssafycial16_wj",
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
      title: "AI프로그래밍 과목조교",
      type: "교육",
      description:
        "AI자율주행시스템공학과 2학년 학생 37명을 대상으로 수업 복습용 퀴즈를 출제하고 채점했습니다.",
      highlights: [
        "대학원생 조교와 출제 내용을 협의하며 주차별 퀴즈 제작",
        "PyTorch 텐서 연산, Computational Graph, Backpropagation 등 수업에서 다룬 개념을 문제로 구성",
        "학생들이 꼭 이해해야 할 개념과 교수님이 강조한 내용을 중심으로 출제",
        "Positional Encoding 빈칸 문제에서 의도했던 정답보다 간단한 풀이로 풀림을 확인해 출제 오류라 판단해 해당 풀이도 정답으로 인정",
        "문제 출제 시 의도된 정답만을 작성할 수 있도록 출제 방식 개선"
      ],
      tags: ["Python", "PyTorch"]
    },
    {
      period: "2025.03 — 2025.05",
      organization: "한국항공대학교",
      title: "비교과엑스포 홍보단",
      gallery: [
        {
          title: "포스터 제작",
          images: [
            { src: "assets/비교과엑스포 포스터1.jpg", caption: "행사 일정과 프로그램을 담은 안내 포스터" },
            { src: "assets/비교과엑스포 포스터2.jpg", caption: "참여 혜택을 소개하는 홍보 포스터" },
            { src: "assets/비교과엑스포 포스터3.jpg", caption: "항공기 이미지로 구성한 홍보 포스터" }
          ]
        },
        {
          title: "현수막 제작과 설치",
          images: [
            { src: "assets/비교과엑스포 현수막.jpg", caption: "행사명과 일시·장소를 담은 현수막 디자인" },
            { src: "assets/홍보단 현수막 실제로 달린 사진.jpg", caption: "교내 게시대에 설치된 현수막" }
          ]
        },
        {
          title: "행사 현장 운영",
          images: [
            { src: "assets/홍보단 스태프 행사 스탠바이.jpg", caption: "행사 시작 전 준비를 마친 부스" },
            { src: "assets/홍보단 행사 이후 뒷정리 사진.jpg", caption: "행사 종료 후 정리와 원상복구" },
            { src: "assets/홍보단 스태프 셀카.jpg", caption: "엑스포 스태프 명찰" },
            { src: "assets/홍보단 단체사진.jpg", caption: "홍보단 단체사진" }
          ]
        }
      ],
      type: "홍보·운영",
      description:
        "비교과엑스포 홍보 기획에 참여하고 현수막·포스터 제작과 행사 현장 운영을 담당했습니다.",
      highlights: [
        "Figma를 이용해 행사 홍보를 위한 현수막과 포스터 제작",
        "행사 당일 스태프로 활동"
      ],
      tags: ["Figma", "디자인", "행사 운영", "홍보"]
    },
    {
      period: "2024.03 — 2024.11",
      organization: "한국항공대학교",
      title: "멋쟁이사자처럼 12기 부회장",
      proof: { image: "assets/proof-likelion.webp", pdf: "assets/멋쟁이사자처럼 수료증.pdf" },
      type: "교육",
      description: "부회장으로 활동하며 아기사자들을 대상으로 프론트엔드 세션을 진행했습니다.",
      highlights: [
        "HTML5, CSS, JavaScript의 문법 개념 세션 진행",
        "반응형 웹 제작 세션 진행"
      ],
      tags: ["프론트엔드", "HTML5", "CSS", "JavaScript", "기술 교육"]
    },
    {
      period: "2024.05 — 2024.06",
      organization: "한국항공대학교",
      title: "교내 1:1 SW 멘토링",
      galleryLabel: "보고서 보기",
      gallery: [
        {
          title: "SW 멘토링 활동 결과 보고서",
          layout: "pages",
          images: Array.from({ length: 10 }, (_, index) => ({
            src: `assets/sw-mentoring-report-${String(index + 1).padStart(2, "0")}.webp`,
            caption: `활동 결과 보고서 ${index + 1} / 10쪽`
          }))
        }
      ],
      type: "교육",
      description:
        "코딩입문 과목을 수강하는 공학계열 학생을 대상으로 총 6회, 12시간의 멘토링을 진행했습니다.",
      highlights: [
        "온라인 3회·오프라인 3회에 걸쳐 Python 개념 설명 진행",
        "과제의 정답 노출과 출력 순서 문제를 짚고, 함수 분리와 실행 흐름을 설명한 피드백 제공",
        "다음 학기 학습을 위한 C 기초 설명과 코드 실행 시연",
        "멘티가 코딩입문 과목에서 A+ 취득"
      ],
      tags: ["Python", "C", "Notion"]
    },
    {
      period: "2024.01.03 — 2024.01.05",
      organization: "한국항공대학교",
      title: "겨울 항공우주캠프 초등부 멘토",
      galleryLabel: "활동 사진 보기",
      galleryVideo: { youtubeId: "kziCNzihHSs", title: "항공우주캠프 스케치 영상" },
      gallery: [
        {
          title: "멘토 활동 현장",
          images: [
            { src: "assets/항공우주캠프_멘토활동사진.jpg", caption: "초등부 프로그램 진행을 돕는 모습" },
            { src: "assets/항공우주캠프_명찰.jpg", caption: "캠프에서 착용한 ‘우리별’ 반 명찰" }
          ]
        },
        {
          title: "참가 학생과 운영진",
          images: [
            { src: "assets/항공우주캠프_우리반 아이들 단체사진.jpg", caption: "항공기 앞에서 촬영한 담당 반 단체사진" },
            { src: "assets/항공우주캠프_멘토들과 스태프들 단체사진.jpg", caption: "함께 캠프를 운영한 멘토와 스태프" }
          ]
        }
      ],
      type: "교육·운영",
      description:
        "초등학교 6학년 학생들을 담당하며 2박 3일간 수업·실습 보조와 기숙사 생활 지도를 맡았습니다.",
      highlights: [
        "고무 동력기를 사전에 직접 제작해 과정을 익히고 학생들의 제작 실습 지원",
        "강사님의 수업 진행 보조 및 생활 지도"
      ],
      tags: ["실습 보조", "생활 지도"]
    },
    {
      period: "2021 — 2022",
      organization: "한국항공대학교",
      title: "공학계열 학생회 홍보부",
      type: "콘텐츠 제작",
      description:
        "2021년에는 공학계열 1대 학생회 홍보부원으로, 2022년에는 2대 학생회 홍보부장으로 활동하며 학과 학생회 인스타그램 콘텐츠를 제작하고 게시했습니다.",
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
      proof: { image: "assets/proof-boostcamp.webp", pdf: "assets/부스트캠프 AI Tech 7기 수료증.pdf" },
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
      id: "kkujun",
      title: "꾸준: 느려도 괜찮아",
      category: "Service",
      cover: "app",
      image: "assets/찐표지.png",
      imageAlt: "꾸준 프로젝트 발표 표지",
      subtitle: "경계선 지능인의 자립을 위한 AI 학습 앱",
      period: "2025.03 — 2025.06",
      role: "프론트엔드 · AI 개발",
      tags: ["Kotlin", "Retrofit", "Flask", "Gemini API", "Elastic Beanstalk", "Redis OSS"],
      links: { github: "https://github.com/GreenSnail-kau" },
      demoVideo: { src: "assets/꾸준_시연영상.mp4", title: "꾸준 시연 영상" },
      summary: "경계선 지능인이 자기 속도로 글의 문맥을 파악하고 일상 대화를 연습할 수 있도록 만든 Android 앱입니다. 저는 Gemini 기반 학습 기능과 Android 화면을 개발하고 Flask AI 서버의 배포를 맡았습니다.",
      details: [
        {
          title: "개요",
          body: "경계선 지능인 학습자는 일반 교육과정에서 수업 속도를 따라가거나 또래 관계를 맺는 데 어려움을 겪을 수 있습니다. 성인이 된 뒤에는 취업과 자립을 준비하는 데도 지원이 필요하지만, 지적장애 기준에 해당하지 않아 일부 장애인 지원 제도를 이용하기 어렵습니다. 교육부는 IQ 분포를 바탕으로 경계선 지능인이 전체 인구의 약 13.6%, 약 700만 명에 해당할 수 있다고 추정했습니다.\n\n꾸준은 이런 지원 공백에 주목해 학습자가 단어와 글의 문맥을 자기 속도로 익히고, 카페에서 주문받기나 길 안내하기 같은 일상 대화를 반복해서 연습할 수 있도록 기획한 앱입니다."
        },
        {
          title: "기술 스택",
          body: "Android 화면은 Kotlin Fragment로 구성하고 Retrofit으로 Spring Boot 백엔드와 Flask AI 서버를 호출했습니다. 인증과 학습 기록은 Spring Boot와 RDS MySQL에서 관리했고, 대화 중 바뀌는 상태는 Redis OSS에 저장했습니다. 한국어 학습 데이터 구축과 모델 학습에 제약이 있었고 유료 API 지원도 어려워, 무료로 사용할 수 있던 Gemini 1.5 Flash를 선택했습니다.",
          image: "assets/GS  architecture.drawio-4.png",
          imageAlt: "Android 앱, Spring Boot 백엔드, Flask AI 서버와 AWS 인프라의 연결 구조",
          caption: "꾸준 서비스 아키텍처"
        },
        {
          title: "내 역할",
          body: "상황극 선택·미션 확인·채팅·학습 결과 화면과 챗봇 채팅 화면을 구현했습니다. 상황극과 챗봇의 응답, 문장 요약과 일기 피드백을 생성하는 프롬프트를 설계했습니다. 챗봇 대화 기록과 요약·일기 결과를 백엔드로 보내도록 연동했으며, EC2에서 구동하던 Flask 서버를 Elastic Beanstalk로 옮겼습니다."
        },
        {
          title: "트러블슈팅 · Elastic Beanstalk 배포",
          body: "배포 명령을 반복해도 실행 버전이 표시되지 않고 환경 상태가 No Data로 남았습니다. EB CLI에 배포 대상 환경이 연결되어 있지 않아 eb use <환경 이름>으로 대상을 지정했습니다. 이후 Degraded 상태에서는 Flask 실행 설정과 의존성을 점검했습니다. Procfile을 다시 작성해 Gunicorn이 application:application을 실행하도록 하고, 누락된 sentence-transformers는 인스턴스 메모리 부족으로 설치할 수 없어 해당 라이브러리를 사용하는 RDASS 평가 경로를 잠시 비활성화했습니다. 이 과정을 거쳐 Flask AI 서버를 Elastic Beanstalk에 배포했습니다."
        },
        {
          title: "트러블슈팅 · 배포 후 대화 세션 유지",
          body: "배포 후에는 Flask 프로세스의 딕셔너리에 저장하던 대화 상태를 요청 간에 유지하는 문제가 생겼습니다. 상황극과 챗봇의 진행 중 상태를 Redis OSS로 옮기고, session_id를 키로 대화 내역과 미션 달성 여부를 저장했습니다. 챗봇 대화가 끝나면 전체 기록을 JSON으로 백엔드에 저장하고, 새 대화를 시작할 때는 저장된 최근 5개 세션을 요약해 프롬프트에 넣었습니다."
        },
        {
          title: "AI 활용 · 대화와 요약 피드백 설계",
          body: "상황극에서는 AI에 손님이나 행인의 역할을 주고, 사용자 응답을 바탕으로 미션 달성 여부와 대화 총평을 생성했습니다. 문장 요약은 사실성·완전성·간결성·응집성·관련성을 점수로 제공하고, 다음 연습에서 고칠 부분을 쉬운 말로 설명하는 종합 피드백을 바로 보여주도록 수정했습니다. 챗봇은 공감하는 말투로 3문장 이내로 답하고, 설명이 부족하면 이해하기 쉬운 추가 질문을 하도록 설계했습니다. 위험 신호가 감지되면 전문 상담 기관을 안내하도록 프롬프트에 지침도 넣었습니다."
        },
        {
          title: "QA · 시스템 바와 키보드 겹침 해결",
          body: "하단 내비게이션을 숨기면 Fragment가 시스템 바 뒤까지 확장됐고, 키보드를 열면 채팅 입력창이 가려졌습니다. WindowInsetsCompat으로 시스템 바와 키보드 영역의 높이를 측정해 화면별 하단 여백을 조정하고, 키보드가 닫히면 입력창의 추가 여백을 초기화했습니다."
        },
        {
          title: "결과와 배운 점",
          body: "Android 앱과 AI 서버를 연동해 주요 학습 기능을 시연했고, 산학프로젝트에서 1위를 수상했습니다. 백엔드 팀원과 배포 문제를 함께 점검하면서 실행 설정, 인스턴스 메모리, 세션 저장 위치까지 개발 초기에 확인해야 한다는 점을 배웠습니다."
        }
      ]
    },
    {
      id: "hand-bone-segmentation",
      title: "Hand Bone Segmentation",
      category: "AI",
      cover: "ai",
      image: "assets/image (16).png",
      imageAlt: "Hand Bone Segmentation 프로젝트 대표 이미지",
      subtitle: "손 X-ray에서 29개 손뼈 영역을 분할하는 컴퓨터 비전 프로젝트",
      period: "2024.11",
      role: "모델 실험 · 결과 시각화 · 검증 설계",
      team: "부스트캠프 AI Tech 7기 · CV 19팀 · 6인",
      tags: ["PyTorch", "Segmentation Models PyTorch", "DeepLabV3+", "Albumentations", "Streamlit"],
      links: { github: "https://github.com/boostcampaitech7/level2-cv-semanticsegmentation-cv-19-lv3" },
      summary: "손 X-ray에서 손가락뼈, 손등뼈, 손목뼈를 픽셀 단위로 분할했습니다. 저는 DeepLabV3+ 모델 실험, Streamlit 예측 결과 시각화, Stratified Group K-fold 구현을 맡았습니다.",
      details: [
        {
          title: "개요",
          body: "손 X-ray에서 서로 겹쳐 보이는 손가락뼈·손등뼈·손목뼈의 위치와 경계를 구분하기 위해 29개 클래스의 픽셀 단위 마스크를 예측했습니다."
        },
        {
          title: "기술 스택",
          body: "PyTorch와 Segmentation Models PyTorch로 분할 모델을 학습하고, Albumentations로 증강 조건을 비교했습니다. Streamlit은 팀원이 원본 X-ray와 예측 마스크를 빠르게 대조하는 데 사용했습니다."
        },
        {
          title: "내 역할",
          body: "MobileNet 백본의 DeepLabV3+ 실험을 담당했습니다. 제출용 CSV의 RLE를 픽셀 마스크로 복원해 Streamlit에서 클래스별 오버레이를 표시했고, 같은 사람의 좌우 손과 손목 각도를 고려하는 Stratified Group K-fold를 구현했습니다."
        },
        {
          title: "트러블슈팅 · 검증 Dice 0.9656 → 0.9714",
          body: "X-ray를 살펴보며 손목이 꺾인 사례, 반지나 철심이 함께 찍힌 이미지, 손목뼈가 다른 뼈와 겹치는 사례를 확인했습니다. MobileNet 백본의 DeepLabV3+를 사용하고 좌우 반전을 기본으로 두었습니다. 손목 각도 차이에 대응하기 위한 회전과 뼈 경계를 구분하기 위한 선명도 조정 등 증강을 하나씩 적용해 효과를 비교했습니다. 학습률과 스케줄러도 조정해 담당 모델의 검증 Dice를 0.9656에서 0.9714로 높였습니다."
        },
        {
          title: "AI 활용",
          body: "DeepLabV3+로 뼈 클래스별 마스크를 예측하고, Streamlit에서 원본과 예측을 겹쳐 경계 오류를 확인했습니다. 최종 팀 모델은 서로 다른 분할 모델의 픽셀별 예측을 Hard Voting으로 결합했습니다."
        },
        {
          title: "Stratified Group K-fold 구현",
          body: "같은 사람의 좌우 손이 학습과 검증 세트로 갈라지지 않도록 실험에 Group K-fold를 사용했습니다. 손목이 꺾인 사례가 특정 fold에 몰리는 문제를 줄이기 위해, 메타데이터에 손목 꺾임 여부를 추가하고 이를 층화 기준으로 쓰는 Stratified Group K-fold를 구현했습니다. 대회 기간에는 구현까지 마쳤습니다."
        },
        {
          title: "팀 최종 결과 · Public",
          body: "팀은 여러 분할 모델의 픽셀별 예측을 Hard Voting으로 결합했습니다. 최종 Public Dice는 0.9756으로 23팀 중 3위였습니다.",
          image: "assets/public_score.png",
          imageAlt: "Public 리더보드 3위, Dice 0.9756",
          caption: "Public 리더보드 · 3위 / 23팀 · Dice 0.9756"
        },
        {
          title: "팀 최종 결과 · Private",
          body: "최종 Private Dice는 0.9767로 23팀 중 4위였습니다.",
          image: "assets/private_score.png",
          imageAlt: "Private 리더보드 4위, Dice 0.9767",
          caption: "Private 리더보드 · 4위 / 23팀 · Dice 0.9767"
        }
      ]
    },
    {
      id: "multilingual-receipt-ocr",
      title: "다국어 영수증 OCR",
      category: "AI",
      cover: "ai",
      image: "assets/(출처_ [Data-Centric CV] (3강) OCR Tasks).png",
      imageAlt: "OCR 작업 예시 이미지 · 부스트캠프 Data-Centric CV OCR Tasks 강의",
      subtitle: "중국어·일본어·태국어·베트남어 영수증의 텍스트 영역 검출",
      role: "W&B Sweep 구축 · 온라인 데이터 증강",
      team: "부스트캠프 AI Tech 7기 · CV 24팀 · 5인",
      tags: ["Weights & Biases", "CVAT", "Text Detection", "Augmentation"],
      links: { github: "https://github.com/boostcampaitech7/level2-cv-datacentric-cv-24" },
      summary: "4개 언어로 작성된 영수증 JPG에서 글자가 있는 위치를 검출했습니다. 학습 이미지 400장과 테스트 이미지 120장을 사용했고, 검출한 영역의 좌표를 UFO 형식으로 출력했습니다.",
      details: [
        {
          title: "개요",
          body: "중국어·일본어·태국어·베트남어 영수증을 자동으로 읽기 위한 첫 단계로 글자 위치를 검출했습니다. 학습 이미지 400장과 테스트 이미지 120장을 사용하고, 텍스트 박스 좌표를 UFO 형식으로 출력했습니다."
        },
        {
          title: "기술 스택",
          body: "CVAT으로 텍스트 박스를 검수·수정하고, Weights & Biases Sweep으로 증강 파라미터를 바꾸면서 실험별 F1을 비교했습니다."
        },
        {
          title: "내 역할 · W&B Sweep 구축",
          body: "Weights & Biases Sweep을 학습 코드에 연결해 데이터 증강 파라미터를 바꿔 실행하고 실험별 F1 점수를 비교할 수 있도록 했습니다. 프로젝트 후반에 구현을 마쳐 팀 전체가 활용할 수 있는 실험 시간은 제한적이었습니다."
        },
        {
          title: "트러블슈팅 · 구분선 오검출과 학습 데이터 부족",
          body: "일부 영수증의 구분선이 텍스트 박스로 라벨링되어 모델이 글자가 없는 영역도 검출했습니다. 팀원들과 CVAT에서 구분선 표기를 제거하고 글자 범위를 벗어난 박스를 수정했습니다. 잘못된 박스를 제거한 실험의 F1은 0.8757이었습니다. 별도 실험에서는 원본에 선명도 조정·노이즈 제거 버전을 더해 학습 데이터를 세 배로 늘렸고, 이 모델의 Public F1은 0.9112였습니다."
        },
        {
          title: "AI 활용 · 텍스트 검출과 온라인 데이터 증강",
          body: "영수증 이미지에서 글자 위치를 찾도록 텍스트 검출 모델을 학습했습니다. 촬영 조건의 차이를 반영하기 위해 학습 중 흑백 변환, ISO 노이즈, 노이즈 제거를 실험했고, 정규화와 밝기 조정, CLAHE, ISO 노이즈의 파라미터를 조정했습니다."
        },
        {
          title: "팀 최종 결과 · Public",
          body: "Public 리더보드에서 F1 0.9112로 9위를 기록했습니다. Precision은 0.9385, Recall은 0.8855였습니다.",
          image: "assets/ocr_public.png",
          imageAlt: "OCR Public 리더보드 9위, F1 0.9112",
          caption: "Public 리더보드 · 9위 · F1 0.9112"
        },
        {
          title: "팀 최종 결과 · Private",
          body: "Private 리더보드에서 F1 0.9040으로 9위를 기록했습니다. Precision은 0.9390, Recall은 0.8716이었습니다.",
          image: "assets/ocr_private.png",
          imageAlt: "OCR Private 리더보드 9위, F1 0.9040",
          caption: "Private 리더보드 · 9위 · F1 0.9040"
        }
      ]
    }
  ],
  skills: [
    {
      category: "Languages",
      items: ["Python", "SQL", "Kotlin"]
    },
    {
      category: "AI & Data",
      items: [
        "PyTorch", "Gemini API", "Pandas", "NumPy", "Albumentations",
        "Weights & Biases", "PySpark"
      ]
    },
    {
      category: "Development",
      groups: [
        { label: "프레임워크", items: ["Flask", "Streamlit"] },
        { label: "데이터베이스", items: ["MySQL"] }
      ]
    },
    {
      category: "Tools & Cloud",
      groups: [
        { label: "협업 도구", items: ["GitHub", "Notion"] },
        { label: "클라우드", items: ["AWS"] }
      ]
    }
  ],
  awards: [
    { year: "2026", title: "교통사고 영상 AI 모델 개발 경진대회", organization: "DACON", description: "원본과 재촬영 영상을 구분하는 Stage 1에서 재촬영 데이터 수집과 모델 실험을 진행했습니다. 같은 모니터를 휴대폰 기종만 바꿔 찍은 600개 영상으로는 0.66점대였고, 무작위 분할 실험에서는 0.83점대였습니다. 촬영 조건이 비슷하다는 가설을 세워 휴대폰·태블릿 등 재생 화면과 촬영 기기 조합을 바꾼 영상 300개를 추가해 0.9663점을 기록했습니다. 이후 학습률을 조정해 최종 0.97008점을 달성했습니다.", badge: "참가", proof: { image: "assets/데이콘_리더보드.png" } },
    { year: "2025", title: "산학프로젝트 1위", organization: "한국항공대학교", description: "느린 학습자의 학습과 자립을 지원하는 Android 앱 ‘꾸준: 느려도 괜찮아’로 1위를 수상했습니다.", badge: "1위", proof: { image: "assets/proof-capstone.webp", pdf: "assets/산학프로젝트 상장.pdf" } },
    {
      year: "2024",
      title: "제1회 한진 × 항공대 아이디어 허브 공모전",
      organization: "㈜한진 · 한국항공대학교",
      description: "41개 팀 중 4위로 우수상을 받았습니다. 직구 플랫폼 ‘훗타운’에 블로그형 SNS 기능을 제안하고, 기존 앱의 이용 흐름을 분석해 개선 화면을 Figma 목업으로 제작했습니다.",
      badge: "우수상",
      proof: {
        image: "assets/proof-hanjin.webp",
        pdf: "assets/24한진 참가확인서_정원정.pdf",
        project: {
          details: [
            { title: "훗타운 UX 개선 제안", body: "해외 구매대행 앱 훗타운에서 이용자가 ‘사줘요·팔아요’ 기능을 더 쉽게 발견하고 이용할 수 있는 방법을 제안했습니다. 팀은 키덜트와 서브컬처에 관심이 뚜렷한 이용자를 주요 대상으로 잡고, 취향을 공유하는 블로그형 커뮤니티에서 상품 탐색과 거래로 이어지는 흐름을 설계했습니다." },
            { title: "내 역할", body: "기존 앱의 이용 흐름을 분석하고, 주요 기능을 찾고 이용하는 과정이 드러나도록 개선 화면을 Figma 목업으로 제작했습니다." }
          ],
          gallery: [
            {
              title: "Figma 목업",
              images: [
                { src: "assets/hoottown-home.webp", caption: "메인 화면 · 탐색 흐름 재구성 및 환율 기능" },
                { src: "assets/hoottown-story.webp", caption: "스토리 탭 · 관심사와 취향을 공유하는 피드" },
                { src: "assets/hoottown-support.webp", caption: "고객센터 · 앱 안에서 서비스 안내와 문의에 접근" }
              ]
            }
          ]
        }
      }
    }
  ]
};
