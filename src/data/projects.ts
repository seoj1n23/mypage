export type ProjectCategory = '전체' | '웹' | '앱' | '기타';

export interface Project {
  id: number;
  title: string;
  description: string;
  detail: string;
  techs: string[];
  category: Exclude<ProjectCategory, '전체'>;
  githubUrl?: string;
  demoUrl?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce 플랫폼',
    description: '반응형 쇼핑몰 풀스택 개발',
    detail: 'Next.js App Router 기반의 SSR/ISR 쇼핑몰. 결제 연동, 재고 관리, 관리자 대시보드 포함.',
    techs: ['Next.js', 'TypeScript', 'Prisma', 'Stripe'],
    category: '웹',
    githubUrl: 'https://github.com',
    demoUrl: 'https://example.com',
  },
  {
    id: 2,
    title: '실시간 협업 툴',
    description: '팀 프로젝트 관리 SaaS',
    detail: 'WebSocket 기반 실시간 동기화, 드래그앤드롭 칸반 보드, 팀원 권한 관리 기능 구현.',
    techs: ['React', 'Socket.io', 'Node.js', 'PostgreSQL'],
    category: '웹',
    githubUrl: 'https://github.com',
  },
  {
    id: 3,
    title: '헬스케어 모바일 앱',
    description: '건강 데이터 트래킹 앱',
    detail: '운동 기록, 식단 관리, 수면 분석 기능을 갖춘 크로스플랫폼 모바일 앱.',
    techs: ['React Native', 'TypeScript', 'Supabase'],
    category: '앱',
    githubUrl: 'https://github.com',
    demoUrl: 'https://example.com',
  },
  {
    id: 4,
    title: '디자인 시스템',
    description: '사내 공용 UI 컴포넌트 라이브러리',
    detail: 'Storybook 기반 40+ 컴포넌트, 다크모드 지원, 접근성(WCAG 2.1 AA) 준수.',
    techs: ['React', 'TypeScript', 'Storybook', 'Tailwind'],
    category: '기타',
    githubUrl: 'https://github.com',
  },
  {
    id: 5,
    title: '대시보드 분석 툴',
    description: '데이터 시각화 BI 대시보드',
    detail: '대용량 로그 데이터를 실시간 차트로 시각화. 커스텀 필터, CSV 내보내기 지원.',
    techs: ['Next.js', 'D3.js', 'TypeScript', 'Redis'],
    category: '웹',
    githubUrl: 'https://github.com',
    demoUrl: 'https://example.com',
  },
  {
    id: 6,
    title: '여행 플래너 앱',
    description: '일정 자동 생성 여행 앱',
    detail: 'AI 기반 여행 일정 추천, 지도 연동, 오프라인 모드 지원 모바일 앱.',
    techs: ['React Native', 'OpenAI API', 'Mapbox'],
    category: '앱',
    demoUrl: 'https://example.com',
  },
];
