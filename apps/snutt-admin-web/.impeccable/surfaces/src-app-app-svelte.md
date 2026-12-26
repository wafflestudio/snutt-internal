---
version: 1
slug: "src-app-app-svelte"
primary_target: "src/app/App.svelte"
related_targets: []
---

# Surface brief: SNUTT Admin (전체 앱 셸 + 전 페이지)

- Scope: src/app 전체 (셸, 디자인 시스템, 로그인, 모든 페이지). 기능·API·라우트 불변.
- Mode: Operate
- Audience/job: SNUTT 팀 개발자가 가끔 들어와 푸시·컨피그·팝업·강의일기 관리와 유저/메일 조회(CS)를 실수 없이 빠르게 끝낸다.
- Constraints: Svelte 4, 자체 design-system, light/dark/neon 테마 유지(neon은 이스터 에그), 와플 오렌지 #eb8f58, 로고 유지.

## Direction contract

THESIS: 운영 기록은 공항 출발 안내판처럼 읽힌다. 시각이 모든 것을 정렬하고, 주의가 필요한 행(실패, 변경, 위험 작업)은 앰버 불이 켜진 채 남는다. 카드와 그라데이션으로 꾸민 범용 SaaS 어드민을 거부한다.

OWN-WORLD: 다크 셸 #121417, 패널 #1b1e22/#22262b, 텍스트 #f1f1ec, 구분선 #3a3f45/#2a2e33, 앰버 #ffb000는 주의·변경 전용, 와플 오렌지 #eb8f58는 주 행동과 현재 위치 전용. light 테마는 같은 구조를 탑승권 종이(밝은 회백 패널, 검정 잉크, 같은 앰버)로 번역. 대문자 트래킹 라벨, 점선 세그먼트로 나뉜 탑승권 띠 폼, 고정 열 그리드 보드 테이블, 시각은 크고 tabular, 상태는 보드 셀(채움/외곽선/점선/취소선). Pretendard 한 가족 + 수치·ID에만 JetBrains Mono.

STORY: 들어오면 좌측 메뉴에서 작업을 고르고, 상단 탑승권 띠에서 조건을 넣고, 보드에서 시각순 결과를 훑는다. 실패·위험 행은 앰버로 즉시 눈에 띈다. 푸시 발송·컨피그 저장·삭제는 대상을 요약한 확인 단계를 거친다.

FIRST VIEWPORT: 56px 상단 바(로고, SNUTT Admin, env 배지, 로그아웃), 232px 좌측 내비(현재 항목은 오렌지 좌측 바+패널 배경), 본문은 h1(22px)+설명, 68px 탑승권 띠 폼과 오렌지 조회 버튼, 그 아래 건수/범례 줄과 보드 테이블. 주 행동은 띠 오른쪽 끝.

FORM: challenger 'vernacular-ephemera-boarding-pass-and-gate-board' (competitive, 사용자 선택), seed:94027754783b6a87

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
