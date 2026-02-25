'use client';

import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { experiences } from '@/data/experience';
import { cn } from '@/lib/utils';

export default function Experience() {
  const { ref, isVisible } = useIntersectionObserver<HTMLElement>();

  return (
    <section
      id="experience"
      ref={ref}
      className={`py-24 bg-white dark:bg-zinc-950 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-16 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            Experience
          </p>
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white sm:text-4xl">
            경력 사항
          </h2>
        </div>

        {/* 타임라인 */}
        <div className="relative">
          {/* 중앙 세로선 */}
          <div className="absolute left-4 top-0 h-full w-px bg-zinc-200 dark:bg-zinc-800 md:left-1/2" />

          <div className="space-y-12">
            {experiences.map((exp, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={exp.id}
                  className={cn(
                    'relative flex items-start gap-8 md:items-center',
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  )}
                >
                  {/* 타임라인 도트 */}
                  <div className="absolute left-4 flex h-3 w-3 -translate-x-1/2 items-center justify-center md:left-1/2">
                    <div className="h-3 w-3 rounded-full border-2 border-violet-500 bg-white dark:bg-zinc-950" />
                  </div>

                  {/* 카드 */}
                  <div
                    className={cn(
                      'ml-10 w-full rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900 md:ml-0 md:w-[calc(50%-2rem)]',
                      isLeft ? 'md:mr-auto' : 'md:ml-auto'
                    )}
                  >
                    {/* 기간 */}
                    <span className="mb-3 inline-block rounded-md bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">
                      {exp.period}
                    </span>

                    <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                      {exp.company}
                    </h3>
                    <p className="mb-4 text-sm font-medium text-violet-600 dark:text-violet-400">
                      {exp.role}
                    </p>

                    <ul className="space-y-2">
                      {exp.tasks.map((task, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                          <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-violet-400" />
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
