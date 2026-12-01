# 변경 이력

확인 가능한 프로젝트 변경만 날짜순으로 누적한다. 기록이 없는 과거 작업은 추측해 추가하지 않는다. 시간은 한국 표준시(KST)다.

## 2026-11-27

### 프로필 페이지 구현 (10:50~10:56 KST)

- 빈 저장소에 FigJam 프로필 프레임 2개를 표현하는 `index.html`, `styles.css`, `script.js`를 추가함.
- `이미지주소.md`에 제공된 두 CDN 주소를 배경 이미지와 인물 사진의 소스로 적용함.
- 데스크톱 프레임의 위치와 인물 사진 크롭을 맞추고 모바일 레이아웃을 추가함.
- GSAP 및 ScrollTrigger로 접속 시 페이드 업과 스크롤 시 좌우 슬라이드를 구현함.
- 브라우저에서 이미지 로딩, 레이아웃 가로 넘침, 스크롤 동작을 확인함.

### 작업 기록 관리 시작 (12:13 KST)

- `docs/PROMPT_HISTORY.md`에 이 프로젝트에서 확인된 사용자 명령어와 결과를 기록함.
- `docs/CHANGELOG.md`를 생성하고 확인된 코드 변경을 요약함.
- `AGENTS.md`에 향후 명령어 및 작업 결과의 누적 기록 규칙을 추가함.
- 기존 기능과 디자인 코드는 변경하지 않음.

## 2026-11-29

### 최신 프로필 시안 및 애니메이션 반영 (00:09~00:18 KST)

- 프로필(11/28) 시안의 About me., 사진·소개 문구와 Education, Training, Certificate, Skills 영역을 HTML/CSS로 구현함.
- Figma와 동일한 사진 크롭, 데스크톱 간격·글꼴·아이콘 크기를 적용하고 모바일·태블릿 레이아웃을 추가함.
- 기존 좌우 슬라이드를 GSAP·ScrollTrigger의 줄 단위 텍스트 리빌로 변경하고 접속 시 페이드 업을 적용함. jQuery로 DOM 구성과 이미지 로딩 이벤트를 처리함.
- 동작 줄이기 설정 및 라이브러리 로딩 실패 시에도 내용을 읽을 수 있도록 구성함.
- 자격증 배지 3개와 Figma·HTML5·CSS3 원본 아이콘을 assets에 저장함. 배경과 인물 사진은 사용자 지정 이미지주소.md의 CDN 주소를 사용함.
- 데스크톱 화면 대조, 320~1920px 반응형 범위, 이미지 로딩, 리빌 전후 상태, 동작 줄이기 설정, JS 문법 및 브라우저 콘솔 오류 없음을 확인함.

### 추가 프레임 및 레퍼런스 애니메이션 구현 (11:09~11:28 KST)

- Figma 시안2의 확장된 프레임을 읽고 기존 히어로·프로필 뒤에 작업물 목업 3개와 엔딩을 순서대로 추가함.
- 원본 목업 3개와 유기적 형태 5개를 로컬 자산으로 저장하고 Figma의 이미지 크롭, 상대 위치, 회전, 크기를 반영함.
- Scroll Lab 레퍼런스(https://khjsbs324.github.io/scroll-animation-lab/)의 페이드 업·줄 마스크 리빌·레이어별 패럴랙스·단어 색상 하이라이트 방식을 적용함.
- 데스크톱 목업은 ScrollTrigger 고정 가로 이동과 키보드 탐색, 모바일은 직접 가로 스크롤로 구성함. 동작 줄이기 설정에서는 목업을 세로 배치하고 모든 애니메이션을 해제함.
- 최초 접속 효과가 반응형 구간 변경 때 재실행되지 않도록 보완하고 글꼴 로딩 후 스크롤 위치를 측정함. 명세용 메모는 웹에 포함하지 않음.
- 320~1920px 화면의 가로 넘침, 16개 이미지 로딩, 리빌 완료, 목업 마지막 카드 도달, 패럴랙스·하이라이트 끝 상태, 키보드 탐색, 실시간 동작 줄이기 설정 변경, JS 문법 및 diff 검사를 확인함.

### 시안2 최신 Hero 및 전체 CDN 이미지 연결 (12:38~13:06 KST)

- 이미지주소.md에 추가된 원본 CDN 주소를 확인하고 페이지의 이미지 27개를 해당 URL로 연결함. 파일에 등록된 commit 고정 URL도 그대로 유지함.
- 시안2의 새 Hero를 배경·리본·상하 유기적 형태·물방울4개 독립 요소와 이름·2027·Design Portfolio.·소개 텍스트로 구현함. 원본 Figma는 수정하지 않음.
- 중앙 1440px 그리드, 1920×950 데스크톱 프레임, Figma의 Inter/Noto Sans KR·크기·여백·이미지 배치를 반영하고 모바일에서는 그래픽을 제목 아래에 배치함.
- GSAP 타임라인으로 접속 페이드 업·이미지 마스크 리빌·텍스트 리빌·순차 등장을 구현함. 이미지별 별도 래퍼에 ScrollTrigger 패럴랙스를 연결하고 작은 화면의 이동 거리를 줄임.
- 기존 프로필→모니터 목업→엔딩 순서와 스크롤 효과를 유지함. 코드 주요 기능에 한국어 주석을 추가하고 제목 구조를 h1 Hero/h2 프로필로 정리함.
- 27개 이미지 로딩과 URL 목록 일치, 320~1920px 가로 넘침, 접속 효과, 이미지별 패럴랙스, 프로필 리빌·목업 끝 카드·엔딩 하이라이트 및 동작 줄이기 설정을 검수함. 구현 파일 문법·공백 검사와 브라우저 JS 오류 없음을 확인함.

### 첫 화면 제목 속도 및 최신 글자 크기 반영 (2026-11-29 13:30:55 KST)

- Figma에서 변경된 Hero 제목의 128px 크기·148px 행간·6px 줄 간격을 반영하고 제목 정렬과 소개 문구 간격을 조정함. 반응형 제목의 최대 크기도 맞춤.
- 제목의 각 줄 등장 시간을 1.6초, 줄 사이 지연을 0.25초로 늘리고 power2.out 이징을 적용함.
- 320~1920px의 여섯 화면 크기에서 제목 배치·가로 넘침·Hero 이미지 로딩과 애니메이션 종료를 확인함. JavaScript 문법 및 diff 검사 통과.

### Certificate·Skills 제목과 아이콘 동시 리빌 (2026-11-29 13:34:56 KST)

- 각 영역의 제목과 아이콘을 하나의 래퍼로 묶어 스크롤 시 함께 위로 올라오는 마스크 리빌을 적용함(1.1초, power3.out).
- 데스크톱·모바일에서 제목과 아이콘의 동시 이동, 이미지 로딩, 동작 줄이기 설정 및 JS 문법·diff 검사를 확인함.

### 마지막 목업 이미지의 풋터 전환 여유 조정 (2026-11-29 13:36:38 KST)

- 데스크톱 가로 이동 스크롤 거리를 35% 늘리고 마지막 이미지 도달 후 화면 높이 85%의 스크롤 유지 구간을 추가함. scrub 지연을 1초에서 0.6초로 조정함.
- 반응형 재계산 및 키보드 탐색 위치를 새 구간에 맞춤. PC 두 화면 크기에서 세 번째 이미지 유지·풋터 전환과 End 키 동작, 모바일 직접 스크롤을 확인함. JS 오류·문법·diff 검사 통과.

## 2026-12-01

### 프로젝트 팝업 고정 크기와 flex 정렬 (10:42 KST)

- `styles.css`의 프로젝트 팝업에 1440×1000px 크기, 요청한 4방향 padding, 오른쪽 정렬과 세로 중앙 정렬을 적용함. `dialog`가 열렸을 때만 flex로 표시함.
- `script.js`에서 더 이상 사용하지 않는 `.back` 크기 동기화 코드를 제거함.
- 브라우저에서 팝업 표시 크기 1440×1000px와 계산된 padding·정렬을 확인함. JavaScript 문법 및 Git diff 검사 통과. Git 반영 전.

### 프로젝트 팝업 고정 크기 변경 취소 (10:44 KST)

- 사용자 요청으로 직전 1440×1000px 크기와 큰 padding·flex 설정을 취소함. 이전 `.back` 크기 동기화 및 뷰포트 크기 제한 방식을 복구함.
- `styles.css`와 `script.js`의 관련 규칙을 대조하고 JavaScript 문법 및 Git diff 검사를 통과함. Git 반영 전.

### 프로젝트 팝업 본문 글자 제거 (10:46 KST)

- `index.html`에서 팝업 제목과 안내 문구를 제거하고 `script.js`의 제목 변경 코드와 `styles.css`의 미사용 본문 규칙을 정리함.
- 닫기 버튼 ×와 접근성 이름을 유지함. 브라우저에서 팝업 표시 텍스트가 ×뿐이며 열기·닫기와 크기가 유지됨을 확인함. Git 반영 전.

### 프로젝트 팝업 이미지 영역 추가 (11:31 KST)

- `index.html`의 팝업 안에 빈 이미지 영역을 추가하고 `styles.css`에 영역 배경·여백·이미지 비율 유지 규칙을 설정함. 닫기 버튼이 영역 위에 표시되도록 함.
- 브라우저에서 영역 표시, 이미지 0개, 기존 팝업 크기와 열기·닫기 동작 확인. Git 반영 전.

### 팝업 이미지 자리 빨간 테두리 표시 (11:32 KST)

- 이미지 자리 요소를 추가하고 2px 빨간 테두리를 적용함. 브라우저에서 빨간 테두리, 기존 팝업 크기와 닫기 버튼 표시를 확인함. Git 반영 전.

### CSS 연결 오류 수정 (2026-12-01 16:27 KST)

- index2.html 16행에서 존재하지 않는 styles2.css 대신 실제 style2.css를 연결함. 수정 파일: 이 폴더 `index2.html`, `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`, 저장소 루트 `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. 확인 근거: 수정된 링크 및 대상 파일 존재 확인, script2.js 문법 검사 통과. Git 반영 전.

### 상단 배너 효과 제거 (2026-12-01 16:32 KST)

- `script.js`의 Hero 등장 애니메이션과 스크롤 패럴랙스 및 배너 전용 mobile 미디어 조건 제거. 수정 파일: `script.js`, `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md` (이 폴더 기준), 저장소 루트 `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. 확인 근거: JavaScript 문법 검사, 변경 diff 및 `git diff --check` 통과. 브라우저 검증 미수행. Git 반영 전.

### 허용 목록 외 애니메이션 제거 (2026-12-01 16:42 KST)

- 엔딩 도형 패럴랙스·문구 색상 변화·엔딩 고정, 가로 이동 후 추가 고정, 버튼 색상 전환 애니메이션 삭제. 프로필 Scroll Reveal을 28px 이동·페이드로 정리하고 고정형 가로 스크롤 유지. 미구현 효과는 추가하지 않음. 수정 파일: `script.js`, `styles.css`, `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md` (이 폴더 기준), 저장소 루트 `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. 확인 근거: 브라우저 PC·모바일 전환, 엔딩 트리거 0개, 팝업, 실행 오류 없음 확인 및 JavaScript 문법 검사·git diff 검사. Git 반영 전.

### 기능 유지 코드 가독성 정리 (2026-12-01 17:20 KST)

- HTML 중첩 구조·긴 속성 줄, CSS 선택자·구획 주석, JavaScript 이벤트 콜백·애니메이션 옵션·조건식과 기능별 구획 정리. 삭제된 효과를 설명하던 주석 정정. 기능·값·클래스·CSS 순서 유지. 수정 파일: `index.html`, `styles.css`, `script.js`, `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md` (이 폴더 기준), 저장소 루트 `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. 확인 근거: 공백·주석 제외 코드 비교, JavaScript 문법 검사, 브라우저 PC·모바일 전후 DOM·문구·영역 크기·트리거 수·팝업 동작 동일 및 실행 오류 없음. Git 반영 전.

- 2026-12-01 18:26 KST: 신규 이미지 새배경.png의 CDN 주소를 `2프로필/이미지주소.md`에 추가. 기존 주소 33개 보존. 근거: 로컬 이미지 파일명과 주소 목록 비교, git fetch origin 후 origin/main 경로 부재, CDN HEAD HTTP 404 확인. GitHub 업로드 대기 상태 명시. 제품 코드 및 이미지 원본 변경 없음. 수정 파일: `2프로필/이미지주소.md`, 루트 및 2프로필의 `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. Git 반영 전.
- 2026-12-01 18:28 KST: 새배경.png CDN 재확인 완료. GitHub main에 이미지 존재 및 로컬·원격 blob 해시 일치 확인. CDN HEAD HTTP 200 OK, image/png, 1,394,897바이트 확인하여 이미지주소.md에 사용 가능 상태 갱신 추가. 이전 18:26의 404 기록은 당시 확인 이력으로 보존. 동일 원문 재입력은 루트 PH-122 및 프로젝트 16번 항목에 누적. 수정 파일: `2프로필/이미지주소.md`, 루트와 2프로필의 `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. 제품 코드 변경 없음. Git 반영 전.
- 2026-12-01 18:30 KST: 새배경.png를 프로필 섹션의 중앙 배경으로 적용. CSS 표시 크기 1440×950px 기준, 좁은 화면에서 너비 축소 및 반복 없음 설정. 이미지 원본 유지. 수정 파일: `2프로필/styles.css`, 루트 및 2프로필의 `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. 확인 근거: 브라우저 CDN 이미지 decode 성공(원본 1672×941), 1536px 화면 스크린샷에서 중앙 1440×950 배경 표시, 1440px·390px에서 가로 넘침 없음. 모바일은 높이 약 1587px 섹션 상단 950px에 배경 표시. Git 반영 전.
- 2026-12-01 18:34 KST: 사용자 취소 요청(PH-180)에 따라 PH-179의 프로필 배경 이미지 적용을 되돌림. styles.css에서 직전 추가한 배경 속성 4개와 주석 제거. 이미지 파일과 CDN 주소 기록 유지. 수정 파일: `2프로필/styles.css`, 루트 및 2프로필의 `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. 확인 근거: `git diff --exit-code -- 2프로필/styles.css` 통과로 적용 전 코드와 일치 확인. 과거 적용 이력은 보존. Git 반영 전.
- 2026-12-01 18:37 KST: 사진이 들어 있는 클래스 위치 안내(PH-181) 기록. 확인 근거: `2프로필/index.html` 63행 .profile__portrait 및 36행 .hero__background 내부 img 직접 확인. 제품 코드 변경 없음. 수정 파일: 루트 및 2프로필의 `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. Git 반영 전.
- 2026-12-01 18:38 KST: 인물 사진 뒤 배경의 클래스 구분 안내(PH-182) 기록. 확인 근거: index.html의 .profile > .profile__inner 내부 사진 구조 및 styles.css 228행 .profile__portrait의 background 확인. 제품 코드 변경 없음. 수정 파일: 루트 및 2프로필의 `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. Git 반영 전.
- 2026-12-01 18:42 KST: ending__canvas를 파스텔 그라데이션·둥근 테두리·중앙 문구 구성으로 개선(PH-183). 기존 장식 5개를 가장자리로 재배치하고 감사 문구 및 보조 문장 추가. 모바일 크기와 간격 조정. 수정 파일: `2프로필/index.html`, `2프로필/styles.css`, 루트와 2프로필의 `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. 확인 근거: 브라우저 1440·390·320px 텍스트 영역 내 표시, 이미지 5개 decode 성공, PC 스크린샷 확인, 안정화 후 가로 넘침 없음, 콘솔 오류 0개 및 git diff --check 통과. 추가 재확인 도중 브라우저 종료로 마지막 시도는 실패했으며 앞선 완료 검증을 근거로 기록. Git 반영 전.
- 2026-12-01 18:53 KST: ending__canvas 모서리를 직각으로 변경(PH-184). 기본 border-radius를 0으로 변경하고 모바일의 24px 재정의 제거. 수정 파일: `2프로필/styles.css`, 루트 및 2프로필의 `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. 확인 근거: 기본·모바일 CSS 규칙 및 변경 diff 확인, git diff --check 통과. Git 반영 전.
- 2026-12-01 19:47 KST: 모니터 카드 이미지 삽입 요청(PH-185)의 대상 구조 확인 및 이미지 지정 대기 기록. 근거: `2프로필/index.html` 106행 빈 li와 styles.css 582행 이미지 규칙, 이미지주소.md의 모니터 이미지 3개 확인. 사용할 이미지 미지정으로 제품 코드 변경 없음. 수정 파일: 루트 및 2프로필의 `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. Git 반영 전.
- 2026-12-01 19:51 KST: CDN 주소 미기록 이미지 3개(View 1.png, VIiew2.png, View3.png)를 이미지주소.md에 추가(PH-186). 기존 주소 보존, 총 37개. 근거: 로컬 image 30개와 주소 목록 비교, git fetch origin 후 원격 main의 파일 3개 확인, CDN HEAD 모두 HTTP 200 및 image/png, 응답 크기와 로컬 크기 일치. 실제 파일명 VIiew2.png 유지. 제품 코드 변경 없음. 수정 파일: `2프로필/이미지주소.md`, 루트 및 2프로필의 `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. Git 반영 전.
- 2026-12-01 19:53 KST: 모니터 카드에 두 번째 신규 작업물 VIiew2.png의 CDN 이미지 적용(PH-187). 이미지 원본 3000×2000 크기 속성 및 lazy loading 지정, 기존 확대·음수 위치 규칙을 카드 너비·높이 100%와 object-fit contain으로 변경하여 전체 이미지 비율 유지. 수정 파일: `2프로필/index.html`, `2프로필/styles.css`, 루트 및 2프로필의 `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. 근거: 브라우저 1440·390px 카드와 이미지 상자 크기 일치, decode 성공, 가로 넘침 없음, 스크린샷 시각 검증 및 git diff --check 통과. Git 반영 전.
- 2026-12-01 19:56 KST: 모바일 카드에 요청한 View2.png에 해당하는 실제 파일 VIiew2.png CDN 이미지 추가(PH-188). 파일명 차이를 안내하고 원본 3000×2000 크기 속성, lazy loading 및 object-fit contain 적용. 수정 파일: `2프로필/index.html`, `2프로필/styles.css`, 루트 및 2프로필의 `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. 근거: 브라우저 1440·390px에서 이미지 decode 성공, 카드·이미지 상자 크기 일치 및 가로 넘침 없음, git diff --check 통과. Git 반영 전.
- PH-188 검증 정정: 도구에 지정한 창 크기는 1440·390px이지만 브라우저가 반환한 실제 CSS viewport는 2880·780px이었음. 검증된 카드·이미지 상자는 각각 1160×781px 및 약 664×447px로 일치했고 이미지 로딩·contain·가로 넘침 없음 확인. 위 1440·390px 표기는 창 크기 요청값이며 실제 CSS viewport 검증값과 구분함. 근거: browser_run_code 반환값.
- 2026-12-01 19:59 KST: 모바일 카드 이미지를 View 1.png로 교체(PH-189). CDN 경로에 공백 인코딩 View%201.png 사용, 원본 크기 4500×3000 및 대체 텍스트 갱신. 수정 파일: `2프로필/index.html`, 루트 및 2프로필의 `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. 확인 근거: 모바일 카드 img와 이미지주소.md URL 대조, 직전 확인한 원본 크기, git diff --check 통과. Git 반영 전.
- 2026-12-01 20:03 KST: back에 View3.png CDN 배경 적용(PH-190). 중앙 정렬·contain·반복 없음 및 버튼 뒤 하단 그라데이션 설정. 수정 파일: `2프로필/styles.css`, 루트 및 2프로필의 `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. 근거: 브라우저 배경 decode·CSS 속성·버튼 3개와 WEB 팝업 열기 확인, git diff --check 통과. Git 반영 전.
- 2026-12-01 20:07 KST: 모바일 카드의 현재 VIiew2.png를 요청한 View1.png에 해당하는 실제 파일 View 1.png로 변경(PH-191). CDN 경로 View%201.png, 원본 크기 4500×3000 및 대체 텍스트 적용. 수정 파일: `2프로필/index.html`, 루트 및 2프로필의 `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. 근거: 작업 시작 시 src 직접 확인, 로컬 파일명 및 변경 HTML 대조, git diff --check 통과. Git 반영 전.
- 2026-12-01 20:08 KST: 2프로필 코드 검토(PH-192) 결과 기록. 큰 높이의 CSS viewport 1440×1800에서 showcase 종료 지점(4913px)이 문서 최대 스크롤(4697.6px)을 넘어 마지막 카드 오른쪽 약 119.6px 잘리는 오류 재현. 팝업 이미지 미삽입 및 버튼별 콘텐츠 미분기는 미완성 기능으로 구분. 근거: 브라우저 진행률 0.9285·경계 좌표, 이미지 26개와 배경 decode, JS 오류 없음, ID·ARIA 참조 확인, 1440·768·390·320px 너비에서 문서 가로 넘침 없음, 팝업·Esc·초기화 및 reduced-motion 동작 확인, node --check 및 git diff --check 통과. 제품 코드 변경 없음. 수정 파일: 루트 및 2프로필의 `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. Git 반영 전.
- 2026-12-01 20:15 KST: 가로 스크롤의 end를 clamp(+=거리)로 제한해 높은 화면에서 마지막 카드가 잘리는 오류만 수정(PH-193). 미완성 팝업 기능 유지. 수정 파일: `2프로필/script.js`, 루트 및 2프로필의 `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. 근거: GSAP 공식 ScrollTrigger end clamp 문서, 1440×1800 및 1440×900 브라우저 진행률 100%·카드 잘림 0px, refresh 3회·End 키·390px 모바일 확인, node --check 및 git diff --check 통과. Git 반영 전.
- 2026-12-01 20:19 KST: VIiew2.png → View2.png 이름 변경(PH-194). 원본 blob 해시 일치로 내용 보존 확인. 현재 HTML 기존 이름 참조 2개를 새 로컬 경로로 갱신하고 이미지주소.md에 새 CDN 주소와 업로드 대기 상태 추가. 근거: 원격 main에는 이전 이름만 존재, 신규 CDN HEAD HTTP 404, 두 카드의 로컬 이미지 decode 및 3000×2000 로딩 성공, git diff --check 통과. 수정 파일: 이미지 이름 변경 전후 경로, `2프로필/index.html`, `2프로필/이미지주소.md`, 루트 및 2프로필의 `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. Git 반영 전.
- 2026-12-01 20:21 KST: 반복된 사용자 지정에 따라 모바일 카드 이미지를 View 1.png로 복원(PH-195). PH-194에서 모바일까지 View2.png로 연결한 범위 오류를 정정. 모니터 View2.png 유지. 수정 파일: `2프로필/index.html`, 루트 및 2프로필의 `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. 근거: 브라우저 모바일 CDN View%201.png decode 성공 및 4500×3000 확인, 모니터 ./image/View2.png 유지 확인, git diff --check 통과. Git 반영 전.