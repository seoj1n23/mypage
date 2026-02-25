'use client';

import { useEffect, useRef, useState } from 'react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

const STATS = [
  { label: '경력', value: 5, suffix: '년+' },
  { label: '프로젝트', value: 30, suffix: '건+' },
  { label: '기술 스택', value: 20, suffix: '개+' },
];

function CountUp({ target, suffix, isVisible }: { target: number; suffix: string; isVisible: boolean }) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!isVisible) return;
    const duration = 1200;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isVisible, target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`py-24 bg-zinc-50 dark:bg-zinc-900 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* 섹션 헤더 */}
        <div className="mb-16 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            About Me
          </p>
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white sm:text-4xl">
            저를 소개합니다
          </h2>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* 왼쪽: 프로필 */}
          <div className="flex flex-col items-center lg:items-start">
            {/* 아바타 — 이미지 없이 이니셜로 표현 */}
            <div className="group relative mb-8">
              <div className="h-40 w-40 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 p-1 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-violet-500/30">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
                  <span className="text-5xl font-bold text-zinc-700 dark:text-zinc-200">K</span>
                </div>
              </div>
            </div>

            {/* 핵심 수치 */}
            <div className="grid w-full grid-cols-3 gap-4">
              {STATS.map(({ label, value, suffix }) => (
                <div
                  key={label}
                  className="rounded-xl border border-zinc-200 bg-white p-4 text-center dark:border-zinc-700 dark:bg-zinc-800"
                >
                  <p className="text-2xl font-bold text-violet-600 dark:text-violet-400">
                    <CountUp target={value} suffix={suffix} isVisible={isVisible} />
                  </p>
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 오른쪽: 텍스트 */}
          <div className="space-y-5 text-zinc-600 dark:text-zinc-300">
            <p className="text-lg leading-relaxed">
              안녕하세요, <strong className="text-zinc-900 dark:text-white">5년차 프론트엔드 개발자 김서진</strong>입니다.
              사용자가 실제로 쓰고 싶은 인터페이스를 만드는 것에 가장 큰 보람을 느낍니다.
            </p>
            <p className="leading-relaxed">
              Next.js와 TypeScript를 주력으로 사용하며, 성능 최적화와 접근성을 코드 작성 단계부터 고려합니다.
              디자인 시스템 구축 경험을 바탕으로 팀 전체의 개발 생산성을 높이는 일을 즐깁니다.
            </p>
            <p className="leading-relaxed">
              기술적 완성도만큼이나 비즈니스 맥락을 이해하고, 제품의 성공에 기여하는 개발자가 되고자 합니다.
              현재 새로운 도전을 찾고 있으며, 함께 성장할 팀을 기다리고 있습니다.
            </p>

            {/* 태그 */}
            <div className="flex flex-wrap gap-2 pt-2">
              {['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Supabase'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-violet-50 px-3 py-1 text-sm font-medium text-violet-700 dark:bg-violet-950/50 dark:text-violet-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
