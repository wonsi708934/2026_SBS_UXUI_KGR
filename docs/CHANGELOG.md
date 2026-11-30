# 주요 변경 이력

이 문서는 확인된 Git 커밋을 기준으로 주요 변경을 요약합니다. 커밋 시각과 Codex 작업 시각이 같다는 이유만으로 변경 주체를 추정하지 않습니다. 새 기록은 아래에 누적합니다.

## 2026-11-27

- Codex 작업 기록 관리 체계 구축: `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`, `AGENTS.md` 작성. Git 반영 전.
- `2프로필/image/backimage1.jpg`, `2프로필/image/KGR.jpg` 추가 및 `2프로필/이미지주소.md`에 CDN 주소 기록. 근거: `b7f691e`, `fecaaa1`, `bba570a`, `d975431`.

## 2026-11-26

- `1코딩/블루보틀/`에 HTML·CSS와 이미지·아이콘 파일 추가. 근거: `47f36b7`.
- `JS/`에 수업 실습 파일을 추가·이동·정리하고 `JS/과제/`의 HTML·CSS·JavaScript 파일 추가. 근거: `3ef46ec`, `d67267b`, `677c7ba`, `d985183`.

## 2026-11-03 ~ 2026-11-10

- `블루보틀/index.html`, `블루보틀/style.css`를 여러 차례 수정하고 제품·배너 이미지 및 아이콘을 추가. 근거: `d6b725f`, `80d4265`, `dc4de89`, `a34ce4f`, `f2197a2`, `017b24d`, `5e5e4d7`, `618b796`, `e953ebd`.

## 2026-10-26 ~ 2026-10-29

- `1코딩/모나미/`에 섹션별 HTML·CSS, 통합 페이지, 이미지·폰트를 추가하고 스타일을 수정. 재구현 및 강사님 코드 파일도 추가·수정. 근거: `4c42ef4`, `7a8385f`, `50cd852`, `d434d98`, `181ad8a`.

## 2026-10-19 ~ 2026-10-22

- `1코딩/재구현/마켓컬리/`의 HTML·CSS와 관련 이미지·아이콘을 추가·수정하고, 와이어프레임 메모와 `README.md`를 정리. 근거: `d625601`, `c06c4d4`, `62f2ee5`, `c104775`, `1070807`, `c998692`, `7312289`.

## 2026-10-14 ~ 2026-10-16

- 저장소와 `README.md`를 만들고 `1코딩/HTML기초/`의 HTML·CSS 및 Git 학습 문서를 추가. 근거: `51f7576`, `10e7ffa`, `067f4f7`, `8835a93`, `09297c6`.

## 2026-11-28

- `2프로필/` 작업 시작 요청과 폴더 확인 결과를 `docs/PROMPT_HISTORY.md`에 추가. 기록 문서만 수정. 근거: 폴더 목록 확인 및 `git diff --stat` 대조. Git 반영 전.
- 원격 저장소 및 추적 브랜치 확인 결과를 `docs/PROMPT_HISTORY.md`에 추가. 근거: `git remote -v`, `git branch -vv`, `git rev-parse --show-toplevel`. 기록 문서만 수정, Git 반영 전.
- `2프로필/` 이미지의 CDN 주소 기록 현황 확인 결과 추가: 원격 이미지 2장 모두 기록됨, 로컬 미추적 이미지 10장 미기록. 근거: 원격 갱신 후 `git ls-tree`, `git ls-files --others --exclude-standard`, `2프로필/이미지주소.md` 대조. 수정 파일: `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. Git 반영 전.
- 이미지 현황 재확인 및 정정: 현재 원격 `2프로필/image/`에 12장이 있으며 CDN 주소 기록은 2건으로, 미기록 이미지는 10장. 직전 확인과 원격 이미지 현황이 달라 현재 결과를 추가 기록함. 근거: 원격 재갱신 후 `git ls-tree origin/main`과 `git show origin/main:2프로필/이미지주소.md` 대조. 수정 파일: `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. Git 반영 전.
- 이미지 10장의 jsDelivr CDN 주소를 `2프로필/이미지주소.md`에 추가(기존 2건 포함 총 12건). 근거: 추가한 10개 주소 모두 HTTP HEAD 200 및 image/png 또는 image/jpeg 응답 확인. 수정 파일: `2프로필/이미지주소.md`, `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. Git 반영 전.
- CDN 주소 10건 표시 요청과 수행 결과를 `docs/PROMPT_HISTORY.md`에 기록. 근거: `2프로필/이미지주소.md` 대조. 기록 문서만 수정(`docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`). Git 반영 전.
- CDN 주소 기록 여부 확인: 로컬 `2프로필/이미지주소.md`에 총 12건 존재. 이전 대화 기록 누락 3건을 대화 내용 근거로 보완(정확한 수신 시각 확인 불가 명시). 수정 파일: `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. 이미지 주소 파일은 변경 없음. Git 반영 전.

## 2026-11-29

- 동일 요청의 재확인 결과를 `docs/PROMPT_HISTORY.md` PH-121에 누적: 원격 이미지 12장 모두 CDN 주소 기록됨(미기록 0장). 로컬 미추적 이미지 7장은 원격에 없음. 근거: `git fetch origin` 후 `git ls-tree origin/main`, `git status --short`, `2프로필/이미지주소.md` 대조. 수정 파일: `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. Git 반영 전.
- 이미지 현황 재확인: 원격 이미지 19장, CDN 주소 기록 12건, 미기록 7장. 직전 확인에서 로컬에만 있던 7장도 현재 원격에 존재하여 결과 정정. 근거: 원격 재갱신 후 `git ls-tree origin/main`과 `2프로필/이미지주소.md` 대조. 수정 파일: `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. Git 반영 전.
- 이미지 7장의 jsDelivr CDN 주소를 `2프로필/이미지주소.md`에 추가(총 19건). 근거: 7개 주소 모두 HTTP HEAD 200 및 image/png 3건, image/jpeg 4건 응답 확인. 수정 파일: `2프로필/이미지주소.md`, `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. Git 반영 전.
- CDN 주소 7건 표시 요청을 `docs/PROMPT_HISTORY.md` PH-124에 누적 기록. 근거: `2프로필/이미지주소.md`의 마지막 7건 대조. 수정 파일: `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. Git 반영 전.

- `2프로필/이미지주소.md`에 누락된 유기적 형태 PNG 5개의 jsDelivr CDN 주소 추가(기존 19개 포함 총 24개). 근거: `git fetch origin` 후 `git ls-tree origin/main`과 주소 목록 대조, 추가 5개 모두 HTTP HEAD 200 및 image/png 확인. 유기적 형태5.png는 main 주소 404로 정상 응답한 커밋 16514c9b729037c992622bd8575e830adb9804c6 고정 주소 사용. 사용자 제공 기록 규칙 및 요청은 `docs/PROMPT_HISTORY.md` PH-131~132에 기록. 수정 파일: `2프로필/이미지주소.md`, `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. Git 반영 전.
- 2026-11-29 10:59:34 KST: CDN 주소 기록 여부 재확인 결과를 `docs/PROMPT_HISTORY.md` PH-128에 누적. 근거: 로컬 `2프로필/이미지주소.md` 직접 확인, 최근 추가 5개 포함 총 24개 주소 존재. 주소 문서 자체는 변경 없음. 이번 수정 파일: `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. Git 반영 전.

- 2026-11-29: `2프로필/이미지주소.md`에 신규 이미지 9개(bubble-01~04.png, hero-background.webp, hero_assets_preview.png, organic-lower.png, organic-ribbon.png, organic-upper.png)의 jsDelivr CDN 주소 추가(총 33개). 근거: `git fetch origin` 후 원격 커밋 abf17da4813b6cca1a8432ec534c4920e9305198의 이미지 목록과 기존 주소 대조, 추가 주소 9개 모두 HTTP HEAD 200 및 image/png 8개·image/webp 1개 확인. 동일 사용자 요청은 PH-132에 누적. 수정 파일: `2프로필/이미지주소.md`, `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. Git 반영 전.
- 2026-11-29 11:54:53 KST: CDN 주소 기록 재확인 결과를 `docs/PROMPT_HISTORY.md` PH-128에 누적. 근거: 로컬 `2프로필/이미지주소.md`의 신규 9개 전체 URL 문자열 존재 확인, 총 33개 주소 집계. 주소 문서 변경 없음. 이번 수정 파일: `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. Git 반영 전.

## 2026-11-30

- 엔딩 고정 영역(`pin-spacer pin-spacer-ending-highlight`)의 장식 이미지 5개 및 빈 이미지 래퍼 제거. 전용 CSS와 패럴랙스 코드 정리. 엔딩 문구와 스크롤 하이라이트 설정 유지. 수정 파일: `2프로필/index.html`, `2프로필/styles.css`, `2프로필/script.js`, `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. 근거: Git diff 대조, 엔딩 footer 내 이미지 0개와 문구 존재 확인, `node --check 2프로필/script.js` 통과. 브라우저 시각 검증 미실시. 사용자 제공 기록 규칙은 PH-131에 재입력 사실 누적, 이미지 제거 요청은 PH-133에 기록. Git 반영 전.
- 사용자 요청 “삭제 취소”에 따라 직전 엔딩 이미지 제거를 취소하고 이미지 5개, 전용 스타일 및 패럴랙스 코드를 복원. 앞선 삭제 기록은 작업 이력으로 보존하며 현재 제품 상태는 삭제 이전과 동일. 이번 복원 파일: `2프로필/index.html`, `2프로필/styles.css`, `2프로필/script.js`. 기록 파일: `docs/PROMPT_HISTORY.md`(PH-134), `docs/CHANGELOG.md`. 근거: 세 제품 파일의 `git diff --exit-code` 통과(HEAD 대비 차이 없음), `node --check 2프로필/script.js` 통과. 기록 변경은 Git 반영 전.
- `showcase__track` 내부의 데스크톱·모니터·모바일 목업 이미지 3개 제거. 카드 및 레이아웃 구조 유지, 접근성 설명 갱신. 수정 파일: `2프로필/index.html`, `docs/PROMPT_HISTORY.md`(PH-135), `docs/CHANGELOG.md`. 근거: HTML 대상 영역 내 img 0개, 엔딩 영역 이미지 5개 유지 및 Git diff 대조. 브라우저 시각 검증 미실시. Git 반영 전.
- 클래스 위치 안내 요청(PH-136) 기록: `rg -n`으로 `2프로필/index.html` 83행의 `li.showcase__card.showcase__card--desktop` 확인. 이번 요청에서는 제품 코드 변경 없음. 수정 파일: `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. Git 반영 전.
- `back` 요소 배치 원인 안내(PH-137): HTML 83~84행에서 `</li>` 뒤에 `.back`이 있어 카드 내부가 아닌 형제 요소로 배치됨을 확인. 올바른 중첩 구조 안내. 제품 코드 변경 없음. 수정 파일: `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. 근거: HTML 및 `.showcase__track`의 flex 스타일 확인. Git 반영 전.
- web-btn 클릭 코드 위치 안내(PH-138): 기존 jQuery 준비 콜백 시작 부분에 핸들러를 넣고 `.web-btn.active` CSS 선택자를 사용하도록 설명. 근거: `2프로필/script.js` 6행 및 `2프로필/styles.css` 78행 확인. 제품 코드 변경 없음. 수정 파일: `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. Git 반영 전.
- 버튼 색상 코드 검토(PH-140): `2프로필/script.js`의 클래스 선택자 점 누락 확인, 클릭 대상에 active를 추가하는 코드 안내. JavaScript 구문 검사 통과, CSS active 규칙 정상 확인. HTML의 중복 li 닫는 태그도 안내. 제품 코드 변경 없음. 중단된 WEB 입력(PH-139)은 정확한 수신 시각 확인 불가로 누락 기록 보완. 수정 파일: `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. Git 반영 전.
- 팝업 HTML 위치 안내(PH-141): 현재 `2프로필/index.html` 106~107행 사이(main 바깥, body 내부)에 dialog 배치 예시 제시. 버튼 위치는 유지하고 JavaScript 클릭 연결 필요성을 설명. 근거: 현재 HTML 닫는 태그 위치 확인. 제품 코드 변경 없음. 수정 파일: `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. Git 반영 전.
- button 사용 질문(PH-142) 기록: HTML 85행의 기존 WEB button을 팝업 열기 용도로 사용 가능함과 dialog 및 JavaScript 연결 관계 안내. 제품 코드 변경 없음. 수정 파일: `docs/PROMPT_HISTORY.md`, `docs/CHANGELOG.md`. 근거: 현재 web-btn 마크업 확인. Git 반영 전.