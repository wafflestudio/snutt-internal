---
name: SNUTT Admin
description: 운영 기록을 공항 출발 안내판처럼 읽는 SNUTT 팀 내부 어드민
colors:
  shell: "#121417"
  panel: "#1b1e22"
  panel-2: "#22262b"
  panel-hover: "#262a30"
  text: "#f1f1ec"
  text-muted: "#a3a9af"
  text-dim: "#868c93"
  line: "#3a3f45"
  line-2: "#2a2e33"
  line-strong: "#5a6068"
  brand: "#eb8f58"
  brand-hover: "#f2a274"
  brand-active: "#d97c45"
  brand-ink: "#f0a070"
  brand-contrast: "#121417"
  attention: "#ffb000"
  attention-ink: "#ffb000"
  attention-contrast: "#121417"
  attention-bg: "#1f1d17"
  danger: "#ff6f61"
  danger-hover: "#ff8a7f"
  danger-ink: "#ff8a7f"
  danger-contrast: "#121417"
  danger-bg: "#2a1a19"
  success: "#7fcf95"
  success-ink: "#8fd8a3"
  success-bg: "#18241c"
  info: "#8ab4f8"
  info-ink: "#a5c4f8"
  info-bg: "#18202c"
  cell: "#2a2e33"
  cell-text: "#d4d8d2"
  focus: "#f1f1ec"
typography:
  page-title:
    fontFamily: "'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  board-time:
    fontFamily: "'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
    fontFeature: "'tnum' 1"
  dialog-title:
    fontFamily: "'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  body:
    fontFamily: "'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  board-cell:
    fontFamily: "'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "'tnum' 1"
  caption:
    fontFamily: "'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.25
  label:
    fontFamily: "'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif"
    fontSize: "0.65625rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0.12em"
  mono-id:
    fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: "3px"
  md: "6px"
  lg: "10px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "7": "28px"
  "8": "32px"
  "10": "40px"
  "12": "48px"
components:
  button-primary:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.brand-contrast}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "36px"
  button-primary-hover:
    backgroundColor: "{colors.brand-hover}"
  button-primary-active:
    backgroundColor: "{colors.brand-active}"
  button-third:
    backgroundColor: "transparent"
    textColor: "{colors.text-muted}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "36px"
  button-third-hover:
    backgroundColor: "{colors.panel-hover}"
    textColor: "{colors.text}"
  button-danger:
    backgroundColor: "transparent"
    textColor: "{colors.danger-ink}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "36px"
  button-danger-hover:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.danger-contrast}"
  button-danger-solid:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.danger-contrast}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "36px"
  button-danger-solid-hover:
    backgroundColor: "{colors.danger-hover}"
  input:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: "36px"
  filter-strip:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.lg}"
    height: "68px"
  filter-strip-submit:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.brand-contrast}"
    padding: "0 32px"
  board:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.text}"
    typography: "{typography.board-cell}"
    rounded: "{rounded.lg}"
  board-row-held:
    backgroundColor: "{colors.attention-bg}"
    height: "56px"
  status-cell-ok:
    backgroundColor: "{colors.cell}"
    textColor: "{colors.cell-text}"
    rounded: "{rounded.sm}"
    padding: "5px 8px"
  status-cell-hold:
    backgroundColor: "{colors.attention}"
    textColor: "{colors.attention-contrast}"
    rounded: "{rounded.sm}"
    padding: "5px 8px"
  badge:
    textColor: "{colors.text-muted}"
    rounded: "{rounded.sm}"
    padding: "0 7px"
    height: "20px"
  nav-item-active:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.text}"
    padding: "9px 12px"
  confirm-dialog:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    padding: "24px"
    width: "min(440px, calc(100vw - 32px))"
---

# Design System: SNUTT Admin

## Overview

**Creative North Star: "공항 출발 안내판"**

운영 기록을 출발 안내판처럼 읽는다. 어두운 셸 위에 고정 열 보드가 놓이고, 시각과 상태가 먼저 보인다. 평소에는 무채색으로 조용하다가 실패했거나 바로 앱에 닿는 행에만 앰버 불이 켜진다. 가끔 들어온 팀원이 조건을 넣고, 훑고, 실수 없이 끝내고 나가는 화면이다.

조회 조건은 탑승권처럼 점선으로 나뉜 한 줄 띠에 넣고, 주 행동은 띠의 오른쪽 끝에 둔다. 다크가 기본 테마다. 라이트는 같은 구조를 탑승권 종이로 옮긴 것이고, 네온은 숨겨 둔 형광 터미널이다. 세 테마의 배치와 크기는 같고, 네온에만 번짐과 버튼 효과를 더한다.

카드와 그라데이션으로 꾸민 범용 SaaS 어드민은 이 시스템이 아니다. 재미는 네온에만 둔다.

**Key Characteristics:**

- 무채색 셸과 패널, 오렌지와 앰버에 하나씩 맡긴 역할
- 56px 행과 고정 열로 된 보드 테이블
- 점선 세그먼트로 나뉜 68px 탑승권 띠
- 크고 숫자 폭이 일정한 시각, ID와 코드에만 쓰는 고정폭 글꼴
- 대상을 요약해 보여 주는 확인창

## Colors

차가운 무채색 바탕에 와플 오렌지와 앰버만 뜻을 갖고 켜진다. 머리말의 값은 기본 테마인 다크 기준이다. 라이트 값은 아래 표에, 네온을 포함한 전체 값은 `.impeccable/design.json`의 `extensions.themes`에 있다. 코드의 원본은 `src/app/theme.css`다.

### Primary

- **와플 오렌지** (`brand`, #eb8f58): 주 버튼과 띠의 조회 버튼 바탕, 내비의 현재 항목 표시줄, 포커스된 세그먼트의 밑줄, 푸시 대상에서 지금 고른 항목. 위에 얹는 글자는 `brand-contrast`를 쓴다.
- **오렌지 잉크** (`brand-ink`, #f0a070): 오렌지를 글자로 쓸 때의 색. 본문 안의 이동 링크, 필수 표시(`*`), 이동 가능한 행의 호버 화살표에 쓴다. 라이트에서는 본색이 패널 위 글자로 읽히지 않으므로 반드시 이 색을 쓴다.

### Secondary

- **안내판 앰버** (`attention`, #ffb000): 실패, 되돌릴 수 없는 변경, 확인이 필요한 상태. `hold` 상태 셀의 바탕과 보드 행의 왼쪽 inset에 쓴다.
- **앰버 잉크와 바탕** (`attention-ink` #ffb000, `attention-bg` #1f1d17): 주의 문구와 주의 행의 바탕.

### Tertiary

- **위험 빨강** (`danger`, #ff6f61): 삭제, 전체 발송처럼 실행하면 되돌릴 수 없는 버튼과 요청 실패 안내, 입력값 오류.
- **성공 초록** (`success`, #7fcf95)과 **정보 파랑** (`info`, #8ab4f8): 인라인 안내(Notice)와 Badge의 톤으로만 정의되어 있다. 보드의 정상 상태를 초록으로 칠하지 않는다.

### Neutral

- **셸** (`shell`, #121417): 앱 배경, 상단 바, 내비.
- **패널** (`panel`, #1b1e22): 보드, 띠, 입력, 확인창.
- **패널 2** (`panel-2`, #22262b): 테이블 머리, 코드 블록, 비활성 컨트롤.
- **패널 호버** (`panel-hover`, #262a30): 이동 가능한 행과 외곽선 버튼의 호버.
- **글자 세 단계** (`text` #f1f1ec, `text-muted` #a3a9af, `text-dim` #868c93): 값, 보조 설명, 라벨과 부가 정보.
- **선 세 단계** (`line` #3a3f45, `line-2` #2a2e33, `line-strong` #5a6068): 컨테이너 외곽선, 행 구분선, 컨트롤 호버 외곽선.
- **보드 셀** (`cell` #2a2e33, `cell-text` #d4d8d2): 정상 상태 셀.

### 라이트 테마

| 토큰 | 값 | 토큰 | 값 |
| --- | --- | --- | --- |
| `shell` | #e8eaec | `attention` | #ffb000 |
| `panel` | #f8f9f9 | `attention-ink` | #8a5800 |
| `panel-2` | #eef0f1 | `attention-contrast` | #141619 |
| `panel-hover` | #e9ecee | `attention-bg` | #fff6df |
| `text` | #141619 | `danger` | #c8372d |
| `text-muted` | #4f555c | `danger-hover` | #b02e25 |
| `text-dim` | #646a71 | `danger-ink` | #b02e25 |
| `line` | #c4c9ce | `danger-contrast` | #ffffff |
| `line-2` | #dcdfe2 | `danger-bg` | #fbeceb |
| `line-strong` | #8d939a | `success` | #2f7d45 |
| `brand` | #eb8f58 | `success-ink` | #2a6f3e |
| `brand-hover` | #e47f43 | `success-bg` | #e9f4ec |
| `brand-active` | #d06d33 | `info` | #2a5fb0 |
| `brand-ink` | #a9521d | `info-ink` | #24539b |
| `brand-contrast` | #141619 | `info-bg` | #eaf0fa |
| `cell` | #e2e5e8 | `cell-text` | #23272b |
| `focus` | #141619 | | |

### 네온 테마

팀이 남기기로 한 이스터 에그다. 검은 셸(#000000), 형광 초록 글자(#85fb85)와 선(#00ff00)을 쓴다. 이 테마에서는 오렌지 역할을 초록(#39ff14)이, 앰버 역할을 마젠타(#ff00ff)가 맡는다. `Button`의 일반 변형은 노란 네온관(#fff352)으로 바뀌고 호버하면 노란 면이 회전하며 차오른다. `danger`와 `danger-solid`는 이 효과에서 빠져 위험색(#ff3b3b)을 유지한다.

### Named Rules

**The 오렌지는 행동과 위치 Rule.** 오렌지는 누를 주 행동과 지금 있는 위치를 가리킨다. 상태 셀에는 쓰지 않는다.

**The 앰버는 주의 Rule.** 앰버는 주의, 실패, 변경에만 켠다. 장식이나 평범한 강조에 쓰면 진짜 실패 행이 묻힌다.

**The 네온에서도 위험은 위험 Rule.** 네온은 이스터 에그지만 위험 버튼은 장난의 대상이 아니다. 어떤 테마에서도 위험색을 유지한다.

## Typography

**Display Font:** 따로 두지 않는다. 제목도 Pretendard를 쓴다.
**Body Font:** Pretendard Variable (Pretendard, 시스템 글꼴 순으로 대체)
**Label/Mono Font:** 라벨은 Pretendard, ID와 코드는 JetBrains Mono (ui-monospace, SFMono-Regular, Menlo 순으로 대체)

한 가족으로 화면 전체를 짜고 크기보다 굵기와 색으로 위계를 만든다. 단계는 10.5, 12, 13, 14, 16, 19, 22px이며 화면 폭에 따라 변하지 않는다.

### Hierarchy

- **Page title** (700, 1.375rem, 1.25, -0.02em): 페이지의 h1. 컨피그 상세는 컨피그 이름이 제목이므로 고정폭 글꼴을 쓴다.
- **Board time** (600, 1.1875rem, 1.25, -0.01em): 보드의 시각. 날짜는 바로 아래 12px로 붙인다.
- **Dialog title** (700, 1rem, 1.25, -0.015em): 확인창과 추가 창의 h2. 같은 16px을 500으로 쓰면 띠 안의 입력값, 600으로 쓰면 결과 건수와 빈 상태 제목이다.
- **Body** (400, 0.875rem, 1.5): 기본 본문과 입력값. 페이지 설명은 13px이며 최대 72ch다.
- **Board cell** (400, 0.8125rem, 1.5): 보드 셀 값. 숫자 폭을 고정한다.
- **Caption** (400, 0.75rem, 1.25): 힌트와 부가 정보. 오류 문구는 같은 크기에 500을 쓴다.
- **Label** (600, 0.65625rem, 1.25, 0.12em, 대문자): 입력 라벨, 테이블 머리, 확인창 요약의 항목명, 내비 그룹명. 값의 이름표로만 쓴다.
- **Mono ID** (400, 0.75rem): ID, 컨피그 키, JSON, 버전.

### Named Rules

**The 고정폭은 데이터 Rule.** JetBrains Mono는 ID, 코드, 버전, 측정값처럼 글자 하나가 중요한 값에만 쓴다. 분위기를 내려고 쓰지 않는다.

**The 숫자는 줄을 맞춘다 Rule.** 시각, 건수, 일수에는 `tabular-nums`를 적용해 세로로 비교할 수 있게 한다.

## Layout

앱 셸은 56px 상단 바와 232px 좌측 내비, 스크롤되는 본문으로 나뉜다. 상단 바에는 로고, 이름, 환경 배지, 로그아웃이 있고 내비 아래쪽에는 테마 전환이 있다. 본문 여백은 위 28px, 좌우 32px, 아래 48px이다.

모든 페이지의 폭은 `app.css`의 `.page` 하나로 정한다(최대 1280px, 왼쪽 정렬). 메뉴를 옮겨도 보드의 오른쪽 끝이 움직이지 않게 하려는 것이다. 폼처럼 좁아야 하는 내용은 페이지 폭을 바꾸지 말고 안쪽 열에서 줄인다. 푸시 폼의 입력 열이 최대 640px, 요약 열이 380px인 것이 그 예다.

조회 페이지는 제목과 설명, 탑승권 띠, 건수와 범례 줄, 보드 순으로 쌓는다. 띠는 제목에서 20px 또는 24px 떨어지고 건수 줄은 위 24px, 아래 12px 간격을 둔다. 간격은 4px 배수로 된 토큰에서 고른다.

| 경계 | 변화 |
| --- | --- |
| 1200px 이하 | 홈 보드에서 경로 열을 숨긴다 |
| 1080px 이하 | 푸시의 입력 열과 요약 열을 한 열로 쌓는다 |
| 760px 이하 | 내비가 상단 바 아래 가로 스크롤 한 줄이 되고, 본문 여백이 20px 16px 40px로 줄어든다 |
| 720px 이하 | 탑승권 띠의 세그먼트를 세로로 쌓고 점선을 아래로 옮긴다. 조회 버튼은 높이 44px 이상으로 맨 아래에 온다 |
| 640px 이하 | 팝업과 강의일기 질문 추가 창의 두 열을 한 열로 쌓는다 |

좁은 화면의 내비는 줄바꿈하지 않는다. 현재 항목은 왼쪽 3px 대신 아래쪽 3px 오렌지로 표시하고, 화면 밖에 있으면 가운데로 스크롤해 보여 준다. 보드는 열을 접지 않고 컨테이너 안에서 가로로 스크롤한다.

### Named Rules

**The 폭은 하나 Rule.** 페이지마다 `max-width`를 새로 정하지 않는다. 페이지 루트에 `.page`를 붙이고 끝낸다.

## Elevation & Depth

평면이다. 깊이는 셸, 패널, 패널 2의 명도 차이와 1px 선으로 만든다. 보드, 띠, 입력에는 그림자가 없고 화면 위에 뜨는 창에만 그림자를 쓴다. 아래의 inset 두 가지는 높이가 아니라 상태 표시다.

### Shadow Vocabulary

- **shadow-pop** (`0 12px 32px rgb(0 0 0 / 0.45), 0 2px 6px rgb(0 0 0 / 0.3)`): 확인창과 추가 창. 라이트에서는 `0 12px 32px rgb(20 22 25 / 0.18), 0 2px 6px rgb(20 22 25 / 0.1)`이다.
- **held-inset** (`inset 4px 0 0 var(--color-attention)`): 주의가 필요한 보드 행의 첫 셀. 비활성 행은 같은 자리에 `line-2`를 쓴다.
- **segment-focus** (`inset 0 -2px 0 var(--color-brand)`): 포커스가 들어온 띠 세그먼트.

네온에서는 창 그림자가 마젠타 테두리와 초록 번짐으로 바뀌고 보드와 띠에도 초록 번짐이 생긴다. 네온 밖에서는 번짐을 쓰지 않는다.

### Named Rules

**The 앰버 inset은 의도된 예외 Rule.** 굵은 색 띠를 한쪽에 두르는 장식은 쓰지 않지만 보드 행의 4px 앰버 inset은 예외다. 안내판에서 불이 켜진 줄을 뜻하므로 지우지 말고, 카드나 안내문으로 옮기지도 않는다.

## Shapes

모서리는 요소가 커질수록 조금씩 둥글어진다. 상태 셀과 배지는 3px, 버튼과 입력은 6px, 보드와 띠와 창은 10px이다. 알약 모양은 쓰지 않는다.

실선과 점선의 뜻이 다르다. 실선(1px)은 컨테이너의 경계와 행 구분이고, 점선(1px)은 탑승권의 절취선이다. 띠의 세그먼트 사이, 로그인 패스의 위아래 경계, 확인창의 대상 요약, 추가 창의 하단 버튼 줄, 푸시의 대상 선택에 점선을 쓴다. 상태 셀의 점선 외곽은 정상보다 못한 상태(`warn`)를 뜻한다.

아이콘은 24 격자에 1.75 두께, 끝이 둥근 선으로 그린 한 벌만 쓴다. 새 아이콘은 `Icon.svelte`에 경로로 추가한다.

## Components

### Buttons

짧고 단단한 조작부다. 역할은 색으로 구분하고 크기로 과장하지 않는다.

- **Shape:** 6px 모서리, 1px 외곽선 자리. 높이는 `sm` 30px, `md` 36px, `lg` 44px이고 좌우 여백은 차례로 12px, 16px, 24px이다. 글자는 600이다.
- **Primary:** 오렌지 바탕에 어두운 글자. 호버는 `brand-hover`, 누름은 `brand-active`.
- **Third (`secondary`는 같은 모양의 별칭):** 투명 바탕에 `line` 외곽선. 호버하면 외곽선이 `line-strong`, 바탕이 `panel-hover`가 된다. 취소, 로그아웃, 다시 시도에 쓴다.
- **Ghost:** 외곽선 없는 보조 조작. 보드 행 안의 "본문 보기" 등에 쓴다.
- **Danger:** 빨간 외곽선이며 호버하면 채워진다. 행 단위 삭제 버튼이다.
- **Danger solid:** 빨간 바탕. 확인창의 최종 실행과 전체 유저 푸시 발송 버튼이다.
- **States:** 포커스는 2px 외곽선을 2px 띄운다. 누르면 1px 내려간다. 비활성은 `panel-2` 바탕에 `text-dim` 글자다. 로딩 중에는 14px 회전 표시를 붙이고 클릭을 막는다. 상태 전환은 150ms다.

### Chips

보드에 끼운 작은 판이다. 상태를 색 대신 채움과 선의 형태로도 구분한다.

- **StatusCell:** 최소 폭 88px, 3px 모서리, 13px 600, 여백 5px 8px. `compact`는 최소 폭 없이 12px, 여백 2px 6px이다.
  - `ok`: 중립 채움. 정상, 활성, 발송.
  - `hold`: 앰버 채움. 실패, 되돌릴 수 없음.
  - `warn`: 점선 외곽. 정상보다 못한 상태.
  - `mute`: 실선 외곽. 비활성, 미설정, 결과 미확인, 조회 전용.
  - `struck`: 취소선. 취소되거나 삭제된 항목용으로 준비되어 있으며 아직 쓰는 페이지는 없다.
- **Badge:** 높이 20px, 3px 모서리, 외곽선만 있는 꼬리표. 현재 화면에서는 중립 톤으로 환경, 관리자, 질문 대상 유형을 표시한다.

### Cards / Containers

- **Corner Style:** 10px 모서리와 1px `line` 외곽선, 그림자 없음.
- **Paper:** 단순 패널이며 안쪽 여백은 0, 16px, 24px 중에서 고른다. 겹쳐 쓰지 않는다.
- **로그인 패스:** 최대 400px 폭의 패널을 점선 두 줄로 머리, 입력, 실행 구역으로 나눈 탑승권이다.

### Inputs / Fields

라벨이 항상 보이는 차분한 입력이다. 힌트와 오류는 입력 바로 아래 12px로 표시한다.

- **Style:** 높이 36px, 6px 모서리, `panel` 바탕, `line` 외곽선. 라벨은 위에 6px 띄운다. Textarea는 최소 높이 96px이고 세로로만 늘어난다. ID와 코드 입력은 `mono`를 켠다.
- **Focus:** 2px `focus` 외곽선을 1px 띄운다.
- **Error / Disabled:** 오류는 `danger` 외곽선과 `danger-ink` 문구, 비활성은 `panel-2` 바탕과 `text-dim` 글자다.
- **띠 안에서:** 상자를 벗고 라벨 아래 16px 500 값만 남는다. 포커스는 세그먼트 전체의 바탕과 오렌지 밑줄로 보여 준다.
- **Checkbox:** 16px 기본 컨트롤에 오렌지 `accent-color`를 쓰고, 힌트는 라벨 아래에 둔다.

### Navigation

메뉴 이름만 늘어놓은 조용한 목록이다. 14px 글자, 여백 9px 12px, 왼쪽 3px 투명 표시줄을 쓴다. 호버하면 `panel` 바탕이 깔리고, 현재 항목은 `panel` 바탕, 600 굵기, 오렌지 표시줄을 함께 쓴다. `aria-current="page"`를 붙인다. 760px 이하에서는 가로 스크롤 한 줄로 바뀐다.

### Board Table

출발 안내판이다. `DataTable`로 만들고 불러오는 중, 실패, 빈 결과를 같은 틀 안에서 보여 준다.

- **머리:** 높이 38px, `panel-2` 바탕, 라벨 글꼴. 보드 안에서 스크롤할 때 위에 고정된다.
- **행:** 최소 높이 56px, 여백 8px 16px, `line-2` 구분선.
- **`is-held`:** 앰버 바탕과 4px 앰버 inset. 시각도 앰버 잉크가 된다.
- **`is-muted`:** 중립 4px inset. 비활성이거나 결과를 알 수 없는 행.
- **`is-link`:** 행 전체를 눌러 이동하며 호버하면 바탕이 바뀐다. 행 안에 실제 링크를 함께 둬 키보드로도 이동할 수 있게 한다.
- **빈 결과와 실패:** 빈 결과는 점선 상자 아이콘과 다음에 할 일을, 실패는 앰버 상자 아이콘과 원인, 다시 시도 버튼을 보여 준다.

### Boarding-pass Strip

조회 조건을 넣는 한 줄 폼이다(`FilterBar` + `Segment`). 최소 높이 68px, 10px 모서리, 세그먼트 사이 점선, 오른쪽 끝에 높이를 꽉 채운 오렌지 조회 버튼을 둔다. 세그먼트 여백은 8px 20px이고 버튼은 16px 700이다. 버튼의 포커스는 안쪽으로 5px 들여 그린다.

### Confirm Dialog

위험한 작업 앞의 마지막 확인이다(`ConfirmRequiredButton`, `ConfirmPopup`). 제목은 무엇을 할지 묻고, 설명은 결과를 알리고, 점선 상자는 대상을 이름, ID, 사라지는 값 등으로 요약한다. 확인 버튼에는 "확인" 대신 "질문 삭제", "전체 발송"처럼 실행할 일을 적는다.

- 폭은 최대 440px, 안쪽 여백은 24px이다. 200ms 동안 6px 올라오며 나타난다.
- 삭제와 전체 발송은 빨간 표시와 `danger-solid` 버튼을, 추가 작업은 앰버 표시와 오렌지 버튼을 쓴다.
- 운영 환경에서는 화면에 나온 6자리 코드를 그대로 입력해야 실행할 수 있다.
- 푸시를 "나에게만" 보낼 때는 확인창을 띄우지 않는다. 전체 발송 전에 시험하는 단계이기 때문이다.
- 컨피그 상세는 OS별 항목을 조회·수정·삭제한다. 수정은 편집 창에서 입력하고, 변경 전후를 비교하는 확인창을 거쳐 저장한다.

### Notice

관련된 대상 바로 옆에 두는 인라인 안내다. 토스트는 쓰지 않는다. 6px 모서리, 여백 12px 16px, 18px 아이콘에 `info`, `success`, `warning`, `danger` 톤이 있다. 되돌릴 수 없다는 경고는 `warning`, 요청 실패는 `danger`를 쓴다.

## Do's and Don'ts

### Do:

- **Do** 화면마다 오렌지(#eb8f58)를 주 행동과 현재 위치에만 쓰고, 글자로 쓸 때는 `brand-ink`를 고른다.
- **Do** 실패, 되돌릴 수 없는 변경에 앰버(#ffb000)를 켠다.
- **Do** 모든 페이지 루트에 `.page`(최대 1280px)를 쓴다.
- **Do** 삭제와 전체 발송 전에 대상을 요약한 확인창을 띄운다.
- **Do** 확인 버튼에 실행할 일을 그대로 적는다.
- **Do** 760px 이하에서 내비를 가로 스크롤 한 줄로 유지한다.
- **Do** 새 색은 다크, 라이트, 네온 세 테마에 모두 정의하고 컴포넌트에서는 토큰으로만 참조한다.
- **Do** 상태를 색과 함께 글자, 채움, 선 모양으로 구분한다.
- **Do** `prefers-reduced-motion`에서 회전과 깜빡임을 멈춘다.

### Don't:

- **Don't** 상태 셀에 오렌지를 쓰지 않는다. 정상은 중립 채움(`ok`), 주의는 앰버(`hold`)다.
- **Don't** 앰버를 장식, 선택 표시, 일반 강조에 쓰지 않는다.
- **Don't** 보드 행의 4px 앰버 inset을 지우거나 다른 컴포넌트에 옮겨 쓰지 않는다.
- **Don't** 네온의 노란 버튼 효과를 `danger`와 `danger-solid`에 적용하지 않는다.
- **Don't** 네온의 번짐과 회전 효과를 다크와 라이트에 가져오지 않는다.
- **Don't** 페이지별로 다른 최대 폭을 정하지 않는다.
- **Don't** 컨피그 저장을 확인창 없이 실행하지 않는다. OS, 조건 ID, 변경 전후 값을 보여 준다.
- **Don't** 라벨 글꼴(10.5px 대문자)을 제목 위 장식 문구로 쓰지 않는다. 값의 이름표에만 쓴다.
- **Don't** 카드 그리드와 그라데이션으로 화면을 채우지 않는다. 목록은 보드로 보여 준다.
