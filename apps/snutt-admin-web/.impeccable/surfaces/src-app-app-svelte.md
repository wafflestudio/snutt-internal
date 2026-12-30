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

SNUTT 웹(snutt-web)의 세계를 물려받는다. 운영자가 바꾸는 것은 학생이 볼 앱 화면이므로, 푸시와 팝업과 질문은 앱에서 보일 모습으로 보여준다. 전광판 컨셉과 컨셉 없는 무채색 표 화면은 모두 2026-12-30 에 버렸다(전자는 과한 연출, 후자는 딱딱하다는 사용자 의견). 기준은 `DESIGN.md` 를 따른다.
