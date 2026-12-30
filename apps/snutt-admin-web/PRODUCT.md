# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

와플스튜디오 SNUTT 팀 개발자. 상시 운영 인력이 아니라, 필요할 때 들어와 운영 작업을 처리하고 나간다. 데스크톱 브라우저에서 사용한다.

## Product Purpose

SNUTT(서울대 시간표 앱) 서버의 운영 데이터를 다루는 내부 어드민. 앱 동작을 바꾸는 컨피그 수정, 전체 유저 대상 푸시 발송, 앱 내 팝업과 강의일기장 질문 관리, CS 대응을 위한 유저·메일 발송 기록 조회를 한 곳에서 한다. 성공은 "실수 없이, 빠르게 끝내고 나가는 것".

## Positioning

SNUTT 백엔드(`@si/snutt-backend`) 전용 어드민. 범용 어드민 템플릿이 아니라 이 팀의 운영 작업만 담는다.

## Operating Context

- 모든 작업(푸시 발송, 컨피그 수정, 팝업·강의일기 관리, 유저·메일 조회)이 중요하다. 푸시와 컨피그는 되돌리기 어렵거나 즉시 앱에 반영된다.
- dev(`snutt-api-dev`) / prod 환경이 있으며 헤더에 APP_ENV를 표시한다. 현재 수준의 표시로 충분하다(확인됨).
- 로컬은 `yarn dev`(vite `localDev` 모드, `/api` 프록시 → dev 서버).

## Capabilities and Constraints

- Svelte 4 + svelte-routing + @tanstack/svelte-query, Vite. 외부 UI 라이브러리 없이 자체 `src/app/design-system` 컴포넌트를 쓴다.
- 페이지: 컨피그(목록/상세), 푸시, 팝업, 강의일기장 질문, Daily Class Type, 유저 검색, 메일 발송 기록, 로그인.
- 테마 토글: light / dark / neon. neon은 팀이 유지하기로 한 이스터 에그다.
- 기존 기능·API 호출·라우트는 바꾸지 않는다.

## Brand Commitments

- 이름 "SNUTT Admin", 로고(`src/assets/logo.png`), 와플 오렌지 `#eb8f58`.
- 장난스러운 이스터 에그(neon 테마 등)는 남긴다(사용자 확인).

## Product Principles

1. 위험한 작업은 위험해 보이게: 푸시 발송·컨피그 수정·삭제는 대상과 결과를 확인한 뒤 실행한다.
2. 가끔 오는 사람도 바로 쓸 수 있게: 익숙한 어드민 패턴과 일관된 컴포넌트를 쓴다.
3. 데이터가 주인공: 조회 화면은 스캔하기 쉬운 밀도를 우선한다.
4. 진지한 도구, 숨은 장난: 기본 화면은 차분하게 두고 재미는 이스터 에그에만 넣는다.
