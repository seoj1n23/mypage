'use client';

import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { skillCategories } from '@/data/skills';

export default function Skills() {
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>();

  return (
    <section
      id="skills"
      ref={ref}
      className={`py-24 bg-white dark:bg-zinc-950 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            Skills
          </p>
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white sm:text-4xl">
            기술 스택
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {skillCategories.map(({ category, skills }) => (
            <div
              key={category}
              className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                {category}
              </h3>
              <ul className="space-y-5">
                {skills.map(({ name, level, icon }) => (
                  <li key={name}>
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-violet-500 to-cyan-400 text-xs font-bold text-white">
                          {icon}
                        </span>
                        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
                          {name}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-violet-600 dark:text-violet-400">
                        {isVisible ? level : 0}%
                      </span>
                    </div>
                    {/* 숙련도 바 */}
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-1000 ease-out"
                        style={{ width: isVisible ? `${level}%` : '0%' }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
