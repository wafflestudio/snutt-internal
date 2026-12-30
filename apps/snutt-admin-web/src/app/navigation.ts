import type { IconName } from './design-system/Icon.svelte';

/** 좌측 바와 홈이 같이 쓰는 메뉴. 하는 일에 따라 묶는다. description 은 홈에만 나온다. */
export type NavSection = {
  href: string;
  label: string;
  icon: IconName;
  description: string;
};

export const NAV_GROUPS: { label: string; sections: NavSection[] }[] = [
  {
    label: '앱에 보이는 것',
    sections: [
      { href: '/push-notification', label: '푸시', icon: 'bell', description: '나 또는 전체 유저에게 알림 보내기' },
      { href: '/popup', label: '팝업', icon: 'popup', description: '앱에 띄울 이미지 추가, 제거' },
      { href: '/diary', label: '강의일기장 질문', icon: 'diary', description: '질문과 답변 보기 추가, 삭제' },
      { href: '/daily-class-type', label: '수업 유형', icon: 'tag', description: '강의일기장 질문을 띄울 수업 유형' },
    ],
  },
  {
    label: '앱 설정',
    sections: [{ href: '/config', label: '컨피그', icon: 'config', description: '앱 버전별 값 조회, 수정, 삭제' }],
  },
  {
    label: '문의 대응',
    sections: [
      { href: '/user-search', label: '유저 검색', icon: 'person', description: '이메일로 계정과 로그인 수단 확인' },
      { href: '/mail-logs', label: '메일 발송 기록', icon: 'mail', description: '인증, 비밀번호 재설정, 아이디 찾기' },
    ],
  },
];

export const isSectionActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);
