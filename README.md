# 정원정 포트폴리오 템플릿

흰 배경, 검정 버튼, 초록 포인트와 터미널 카드를 사용한 반응형 포트폴리오입니다.
본문은 배치 확인용 안내 문구입니다. 실제 경력이나 성과를 임의로 채우지 않았습니다.

## 가장 먼저 수정할 파일

`content.js` 한 파일에서 이름, 소개, 연락처, 경험, 교육, 프로젝트, 기술, 수상 내역을 바꿀 수 있습니다. 개발 서버나 패키지 설치가 필요하지 않습니다.

| 파일 | 역할 |
| --- | --- |
| `content.js` | 포트폴리오에 들어갈 모든 내용 |
| `styles.css` | 색상, 크기, 여백, 모바일/인쇄 스타일 |
| `index.html` | 섹션 순서와 제목 |
| `app.js` | 내용 표시, 프로젝트 필터/상세, 메뉴, 주소 복사 |
| `assets/` | 프로필 사진, 프로젝트 이미지, 이력서 PDF |

1. `content.js`를 VS Code 같은 편집기로 엽니다.
2. 따옴표 안의 안내 문구를 내 내용으로 바꿉니다. 따옴표, 쉼표, 대괄호는 유지합니다.
3. `index.html`을 브라우저로 열고 새로고침하면 변경 사항을 확인할 수 있습니다.

파일을 더블클릭해도 주요 기능은 작동합니다. 주소 복사는 HTTPS로 배포하거나 localhost에서 열었을 때 사용할 수 있습니다. VS Code의 Live Server를 사용해도 됩니다.

## GitHub Pages 배포

기존 GitHub 계정을 그대로 사용하세요. 새 계정은 필요하지 않습니다.

1. https://github.com/new 에서 **Public** 저장소를 만듭니다.
2. 저장소 이름을 정확히 **`wonjeongjeong.github.io`**로 정합니다.
3. ZIP 압축을 풉니다. 이 README와 **같은 위치의 모든 파일과 `assets` 폴더**를 저장소 최상위에 올립니다. ZIP 자체나 상위 폴더를 올리지 마세요.
4. 커밋한 뒤 **Settings → Pages → Build and deployment**로 이동합니다.
5. **Source: Deploy from a branch**, **Branch: main**, **Folder: / (root)**를 선택하고 **Save**를 누릅니다.
6. 배포가 완료되면 **https://wonjeongjeong.github.io/** 에서 확인합니다.

배포 후에는 `content.js`의 `profile.siteUrl`에 위 주소를 넣을 수 있습니다. 내용 변경은 파일을 수정해 다시 커밋하면 반영됩니다. 처음 업로드할 때 `index.html`이 저장소 최상위에 있어야 합니다. `.nojekyll` 파일도 함께 올리면 됩니다.

터미널에서 올리고 싶다면 이 폴더에서 다음 명령을 실행합니다. 먼저 같은 이름의 GitHub 저장소를 만들어야 합니다.

```sh
git init
git add .
git commit -m "Add portfolio starter"
git branch -M main
git remote add origin https://github.com/wonjeongjeong/wonjeongjeong.github.io.git
git push -u origin main
```

명령이 인증을 요청하면 GitHub에서 제공하는 로그인 방법을 사용하세요. 비밀번호나 토큰을 소스 파일에 넣지 마세요.

## 프로필 사진 넣기

1. 사진을 `assets/profile.jpg`로 저장합니다. 정사각형으로 잘라 두면 좋습니다.
2. `content.js`에서 아래 두 값을 바꿉니다.

```js
photo: "assets/profile.jpg",
photoAlt: "정원정 프로필 사진",
```

기존 임시 이미지는 그대로 두어도 됩니다. 입력한 사진을 불러오지 못하면 임시 이미지로 표시합니다.

## 프로젝트 편집하기

`projects` 배열에서 객체 한 개가 카드 한 장입니다. 객체를 복사하면 프로젝트를 추가할 수 있고, 지우면 카드도 사라집니다.

- `category`: AI / Service / Data 등 원하는 분야. 필터는 자동 생성됩니다.
- `image`: `assets/project-01.png`처럼 실제 이미지 경로. 빈 문자열이면 기본 도형이 나옵니다.
- `imageAlt`: 이미지 설명.
- `cover`: 기본 도형의 종류. `ai`, `app`, `data` 중 선택.
- `details`: 상세 보기 안의 소제목과 설명. 원하는 만큼 추가할 수 있습니다.
- `links`: GitHub, 실제 서비스, 문서 주소. 비워둔 링크는 표시하지 않습니다. 문서는 상대 경로 PDF도 가능합니다.

이미지를 교체할 때 기존 파일명을 유지하면 경로를 바꿀 필요가 없습니다. 파일명의 대소문자도 정확히 맞춰주세요.

## 섹션 숨기기 / 순서 바꾸기

예를 들어 경험을 아직 넣지 않으려면 `experience: []`로 바꾸세요. 해당 섹션과 메뉴가 자동으로 숨겨집니다. 교육, 프로젝트, 기술, 수상도 동일합니다.

섹션 순서는 `index.html`의 `<section>` 블록을 옮겨 바꿀 수 있습니다. 메뉴 순서는 같은 파일의 `<nav>` 안 링크 순서를 바꾸세요. 현재 구성은 소개 → 경험 → 교육 → 프로젝트 → 기술 → 수상·활동 → 연락처입니다.

## 이메일과 이력서

- `profile.email`: 실제 주소를 넣으면 이메일 보내기와 복사 버튼이 표시됩니다. 빈 값이면 안내 문구만 표시합니다.
- `profile.resume`: 비어 있으면 **PDF로 저장** 버튼이 브라우저 인쇄 창을 엽니다. 저장 대상을 PDF로 선택하세요. 이 기능은 현재 웹페이지를 인쇄하며 별도 이력서를 생성하지 않습니다.
- 기존 이력서를 연결하려면 `assets/resume.pdf`를 넣고 `resume: "assets/resume.pdf"`로 바꿉니다. 버튼이 **이력서 보기**로 바뀝니다.
- 실제 이력서 PDF는 기본 제공하지 않습니다.

## 디자인 바꾸기

`styles.css` 첫 줄의 `:root` 변수를 수정합니다. 초록색 포인트는 `--accent`와 검정 터미널 위의 `--accent-bright`입니다. `--width`는 본문의 최대 너비입니다. 외부 폰트 없이 OS 기본 한글 폰트를 사용합니다.

## 구현된 동작

모바일 메뉴, 스크롤 위치 메뉴 표시, 프로젝트 분야 필터, 프로젝트 상세 모달, Escape/배경 클릭 닫기, 키보드 포커스 복귀, 이메일 복사와 실패 안내, 인쇄 스타일, 동작 줄이기 설정 대응을 포함합니다. 내용은 HTML로 실행하지 않고 텍스트로 표시합니다.

## 참고

디자인 참고: https://github.com/shahsagarm/sagarshah.dev

정보 구성 참고: https://min-hyuk.com/

두 사이트의 코드를 복사하지 않고 HTML/CSS/JavaScript로 새로 구현했습니다. 서버, API 키, 유료 서비스 없이 GitHub Pages에서 실행할 수 있습니다.
