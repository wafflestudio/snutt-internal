/** 사이드 메뉴와 홈이 같이 쓰는 메뉴 목록. description 은 홈에만 나온다. */
export type NavSection = {
  href: string;
  label: string;
  description: string;
};

export const NAV_SECTIONS: NavSection[] = [
  { href: '/config', label: '컨피그', description: '앱 버전별 컨피그 조회, 수정, 삭제' },
  { href: '/push-notification', label: '푸시', description: '나 또는 전체 유저에게 알림 보내기' },
  { href: '/popup', label: '팝업', description: '앱에 띄울 이미지 팝업 추가, 제거' },
  { href: '/diary', label: '강의일기장 질문', description: '질문과 답변 보기 추가, 삭제' },
  { href: '/daily-class-type', label: 'Daily Class Type', description: '강의일기장 질문을 띄울 수업 유형' },
  { href: '/user-search', label: '유저 검색', description: '이메일로 계정과 로그인 수단 확인' },
  { href: '/mail-logs', label: '메일 발송 기록', description: '인증, 비밀번호 재설정, 아이디 찾기 메일' },
];

export const isSectionActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);
