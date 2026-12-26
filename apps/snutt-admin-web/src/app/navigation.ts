/**
 * Admin sections, in nav order. Shared by the side nav and the home "departure board".
 * actions: what can be done on that page. caution: lit amber on the home board.
 */
export type NavSection = {
  href: string;
  label: string;
  description: string;
  actions: string;
  caution?: boolean;
};

export const NAV_SECTIONS: NavSection[] = [
  {
    href: '/config',
    label: '컨피그',
    description: '앱 컨피그 값을 버전 조건별로 관리합니다.',
    actions: '조회·수정·삭제',
    caution: true,
  },
  {
    href: '/push-notification',
    label: '푸시',
    description: '유저에게 푸시 알림을 보냅니다.',
    actions: '발송',
    caution: true,
  },
  { href: '/popup', label: '팝업', description: '앱 팝업을 추가하고 제거합니다.', actions: '추가·제거' },
  {
    href: '/diary',
    label: '강의일기장 질문',
    description: '강의일기장 질문 목록을 만들고 삭제합니다.',
    actions: '추가·삭제',
  },
  {
    href: '/daily-class-type',
    label: 'Daily Class Type',
    description: '강의일기장 수업 유형을 추가하고 제거합니다.',
    actions: '추가·제거',
  },
  {
    href: '/user-search',
    label: '유저 검색',
    description: '이메일로 유저를 찾아 계정 정보를 확인합니다.',
    actions: '조회',
  },
  {
    href: '/mail-logs',
    label: '메일 발송 기록',
    description: '인증·비밀번호 재설정 메일의 발송 결과를 조회합니다.',
    actions: '조회',
  },
];

export const isSectionActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);
