export interface Experience {
  id: number;
  company: string;
  role: string;
  period: string;
  tasks: string[];
}

export const experiences: Experience[] = [
  {
    id: 1,
    company: '테크스타트 주식회사',
    role: 'Senior Frontend Engineer',
    period: '2022.03 — 현재',
    tasks: [
      'Next.js App Router 기반 B2B SaaS 플랫폼 설계 및 개발 주도',
      '디자인 시스템 구축으로 개발 생산성 40% 향상',
      '코드 리뷰 문화 정착 및 주니어 개발자 멘토링',
      'Core Web Vitals LCP 4.2s → 1.1s 개선',
    ],
  },
  {
    id: 2,
    company: '디지털에이전시 코퍼레이션',
    role: 'Frontend Developer',
    period: '2020.07 — 2022.02',
    tasks: [
      '기업 홈페이지 및 쇼핑몰 20+ 프로젝트 프론트엔드 개발',
      'React + TypeScript 도입으로 팀 코드 품질 표준화',
      'Webpack → Vite 마이그레이션으로 빌드 시간 70% 단축',
    ],
  },
  {
    id: 3,
    company: '스타트업 인큐베이터 랩',
    role: 'Web Developer (인턴)',
    period: '2019.12 — 2020.06',
    tasks: [
      'React 기반 MVP 프로덕트 3건 개발 참여',
      'REST API 연동 및 반응형 UI 구현',
    ],
  },
];
