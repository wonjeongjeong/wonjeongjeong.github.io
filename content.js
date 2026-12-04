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
    headline: "배우던 날의 막막함을\n기억합니다.", // \n은 줄바꿈
    intro: "여러 산업에 관심이 있으며 현장의 문제를 SW와 AI로 해결해나가고 싶습니다. 웃음으로 분위기를 편하게 만들고 상대방의 입장을 이해하는 커뮤니케이션 능력을 바탕으로 교육 컨텐츠를 개발하겠습니다.",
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
      type: "교육",
      description:
        "코딩입문 과목을 수강하는 공학계열 학생을 대상으로 총 6회, 12시간의 멘토링을 진행했습니다.",
      highlights: [
        "온라인 3회·오프라인 3회에 걸쳐 Python 개념 설명 진행",
        "과제의 정답 노출과 출력 순서 문제를 짚고, 함수 분리와 실행 흐름을 설명한 피드백 제공",
        "다음 학기 학습을 위한 C++ 기초 설명과 코드 실행 시연",
        "멘티가 코딩입문 과목에서 A+ 취득"
      ],
      tags: ["Python", "C++", "Notion"]
    },
    {
      period: "2024.01.03 — 2024.01.05",
      organization: "한국항공대학교",
      title: "겨울 항공우주캠프 초등부 멘토",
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
      subtitle: "경계선 지능인과 느린 학습자를 위한 AI 학습·자립 지원 앱",
      period: "2025.03 — 2025.06",
      role: "프론트엔드 · AI 개발",
      tags: ["Kotlin", "Flask", "Gemini API", "AWS", "MySQL"],
      links: { github: "https://github.com/GreenSnail-kau" },
      summary: "학습 속도에 맞춰 기초 문해력과 일상 대화를 반복해서 연습할 수 있는 Android 앱입니다. 경계선 지능인도 사회에서 사람들과 어우러질 수 있는 환경을 만드는 데 초점을 맞췄습니다.",
      details: [
        {
          title: "개요",
          body: "느린 학습자가 학교 밖에서 기초 문해력과 일상 대화를 자신의 속도로 반복해 연습할 수 있는 환경을 만들고자 했습니다. 문맥 이해를 연습할 수 있도록 단어 학습, 글 요약, 일상 상황극을 구성했습니다."
        },
        {
          title: "기술 스택",
          body: "Kotlin으로 Android 앱을 개발하고, Spring Boot는 인증과 학습 기록, Flask와 Gemini API는 학습 피드백 및 상황극 처리에 사용했습니다. AWS Elastic Beanstalk에 배포하고 RDS MySQL에 서비스 데이터를 저장했습니다.",
          image: "assets/GS  architecture.drawio-4.png",
          imageAlt: "Android 앱, Spring Boot 백엔드, Flask AI 서버와 AWS 인프라의 연결 구조",
          caption: "꾸준 서비스 아키텍처"
        },
        {
          title: "내 역할",
          body: "Kotlin으로 Android 화면을 개발하고 Gemini API 기반 AI 기능을 구현했습니다. 단어 학습, 문장 요약, 일기 피드백, 챗봇과 상황별 대화 연습에 맞춰 프롬프트를 조정했습니다. 사용자 입력에 따라 이해하기 쉬운 표현으로 피드백을 제공하고, 상황극에서는 대화를 이어가며 반복해서 연습할 수 있도록 했습니다. Flask AI 서버를 AWS Elastic Beanstalk에 배포해 앱과 연동했습니다."
        },
        {
          title: "트러블슈팅",
          body: "요약 연습에서 학습자가 무엇을 고쳐야 하는지 알 수 있도록 피드백 형식을 구체화했습니다. 원문과 기준 요약, 사용자 요약, RDASS 점수를 입력으로 주고 사실성·완전성·간결성·응집성·관련성 5개 항목에 각각 10점 만점 점수와 개선 의견을 반환하도록 설계했습니다."
        },
        {
          title: "느린 학습자 이해와 기능 설계 근거",
          body: "느린 학습자의 학습 방법을 다룬 논문을 찾아봤지만 참고할 만한 내용이 많지 않았습니다. 대신 배우는 데는 오래 걸리지만 한 번 익히면 잘 해내는 느린 학습자들이 운영하는 식당 영상 등을 보며 이들의 특성을 이해하려 했습니다. 느린 학습자가 불편해하는 부분이 일상 대화라는 점에서 문맥을 이해하는 연습이 필요하다고 판단했고, 이를 기능으로 옮겼습니다. 기초가 되는 단어 학습을 넣고, 긴 소설의 일부를 읽은 뒤 요약하게 했습니다. 요약은 정답과 비교해 간결성 등 5가지 항목으로 점수와 피드백을 제공해 어느 부분이 부족한지 확인할 수 있게 했습니다. 카페 아르바이트생 되어 보기, 길을 묻는 낯선 사람 만나기 같은 상황을 AI와 미리 연습하는 시나리오 대화도 추가했습니다. 미리 연습해 두면 실제 상황에서 도움이 되리라 보았기 때문입니다."
        },
        {
          title: "팀이 구현한 주요 기능",
          body: "하루 10개 단어 학습을 퀴즈·오답노트와 연결하고, 글 요약 연습에는 AI 피드백을 제공했습니다. 카페 아르바이트 같은 일상 시나리오에서 AI와 대화하며 상황에 맞는 표현을 연습할 수 있도록 했습니다. 달력 기반 학습 진도, 연령별 자가 점검, 챗봇과 일기 피드백, 커뮤니티, 지원 기관 안내도 구현했습니다."
        },
        {
          title: "AI 활용 · 프롬프트 설계와 안전",
          body: "모든 기능의 프롬프트에 사용자가 경계선 지능인이라는 전제를 두되, 응답에는 ‘경계선 지능인’이라는 단어를 절대 언급하지 않도록 조건을 넣었습니다. 챗봇은 공감적이고 부드러운 어투로 3문장 이내로 답하고, 사용자의 말이 미흡하면 추가 질문으로 돕게 했습니다. 폭력·자해·혐오 발언은 하지 않게 하고, 자해 충동이나 위험 신호가 감지되면 전문 상담 기관 안내를 포함해 권고하도록 했습니다. 요약 연습 피드백은 원문, 기준 요약, 사용자 요약과 RDASS 점수를 함께 주고 사실성·완전성·간결성·응집성·관련성 5가지 기준별로 10점 만점 점수와 피드백을 받도록 했습니다. 잘한 경우에는 칭찬을, 노력이 필요한 경우에는 응원과 격려를 짧게 덧붙이게 했습니다. 시나리오 대화 총평은 칭찬할 점과 개선할 점을 균형 있게 3~5문장으로, 일기에는 1~3문장의 공감 응답으로 길이를 제한했습니다."
        },
        {
          title: "사용자 요구 조사와 결과",
          body: "팀은 공무원과 사회복지사를 인터뷰해 공공 서비스 연계 방안과 감정 표현 연습의 필요성을 조사했습니다. 산학협력 프로젝트에서 1위를 기록했습니다."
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
      items: ["Python", "SQL", "Kotlin", "C++", "JavaScript", "HTML5/CSS"]
    },
    {
      category: "AI & Data",
      items: [
        "PyTorch", "TensorFlow", "MMDetection/MMSegmentation", "Albumentations",
        "Weights & Biases", "LangGraph", "Gemini/Claude API", "Pandas", "NumPy",
        "PySpark", "Spark", "Kafka", "Flink", "Matplotlib", "Tableau"
      ]
    },
    {
      category: "Development",
      groups: [
        { label: "프레임워크", items: ["FastAPI", "Flask", "Streamlit"] },
        { label: "데이터베이스", items: ["MySQL"] }
      ]
    },
    {
      category: "Tools & Cloud",
      groups: [
        { label: "협업 도구", items: ["GitHub", "Notion", "Slack", "Mattermost"] },
        { label: "클라우드", items: ["AWS", "Docker"] }
      ]
    }
  ],
  awards: [
    { year: "2026", title: "교통사고 영상 AI 모델 개발 경진대회", organization: "DACON", description: "교통사고 영상 전처리와 모델 학습·추론을 담당했습니다. 원본과 재촬영 영상을 구분하는 Stage 1에서 0.9701을 기록했습니다.", badge: "참가" },
    { year: "2025", title: "산학프로젝트 1위", organization: "한국항공대학교", description: "느린 학습자의 학습과 자립을 지원하는 Android 앱 ‘꾸준: 느려도 괜찮아’로 1위를 수상했습니다.", badge: "1위" },
    { year: "2024", title: "제1회 한진 × 항공대 아이디어 허브 공모전", organization: "㈜한진 · 한국항공대학교", description: "41개 팀 중 4위로 우수상을 받았습니다. 직구 플랫폼 ‘후타운’에 블로그형 SNS 기능을 제안하고, 기존 앱의 이용 흐름을 분석해 개선 화면을 Figma 목업으로 제작했습니다.", badge: "우수상" }
  ]
};
