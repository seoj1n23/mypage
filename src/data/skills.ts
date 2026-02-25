export interface Skill {
  name: string;
  level: number; // 0~100
  icon: string;  // 텍스트 약어 (이미지 없이 표현)
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React / Next.js', level: 95, icon: 'Re' },
      { name: 'TypeScript', level: 90, icon: 'TS' },
      { name: 'Tailwind CSS', level: 88, icon: 'Tw' },
      { name: 'HTML / CSS', level: 95, icon: 'H5' },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', level: 80, icon: 'No' },
      { name: 'PostgreSQL', level: 75, icon: 'PG' },
      { name: 'Supabase', level: 82, icon: 'Sb' },
      { name: 'REST / GraphQL', level: 78, icon: 'GQ' },
    ],
  },
  {
    category: 'DevOps & Tools',
    skills: [
      { name: 'Git / GitHub', level: 92, icon: 'Gt' },
      { name: 'Vercel / CI-CD', level: 85, icon: 'Vc' },
      { name: 'Docker', level: 70, icon: 'Dk' },
      { name: 'Figma', level: 80, icon: 'Fg' },
    ],
  },
];
