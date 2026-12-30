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

컨셉 없는 담백한 사내 도구. 공항 출발 안내판·탑승권 컨셉은 2026-12-30에 걷어냈다(사용자 결정). 기준은 `DESIGN.md`를 따른다.
