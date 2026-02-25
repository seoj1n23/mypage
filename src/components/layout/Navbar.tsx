'use client';

import { useState } from 'react';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useDarkMode } from '@/hooks/useDarkMode';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { label: '소개', href: '#about' },
  { label: '기술', href: '#skills' },
  { label: '프로젝트', href: '#projects' },
  { label: '경력', href: '#experience' },
  { label: '연락처', href: '#contact' },
];

const SECTION_IDS = ['about', 'skills', 'projects', 'experience', 'contact'];

export default function Navbar() {
  const progress = useScrollProgress();
  const activeId = useActiveSection(SECTION_IDS);
  const { isDark, toggle, isMounted } = useDarkMode();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isScrolled = progress > 2;

  return (
    <>
      {/* 스크롤 진행 바 */}
      <div
        className="fixed top-0 left-0 z-[60] h-[2px] bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-100"
        style={{ width: `${progress}%` }}
      />

      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md shadow-sm'
            : 'bg-transparent'
        )}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          {/* 로고 */}
          <a
            href="#hero"
            className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 text-sm font-bold text-white">
              K
            </span>
            <span className="ml-2 hidden sm:inline">김서진</span>
          </a>

          {/* 데스크탑 메뉴 */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map(({ label, href }) => {
              const sectionId = href.replace('#', '');
              const isActive = activeId === sectionId;
              return (
                <li key={href}>
                  <a
                    href={href}
                    className={cn(
                      'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                      isActive
                        ? 'text-violet-600 dark:text-violet-400'
                        : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                    )}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            {/* 다크모드 토글 */}
            {isMounted && (
              <button
                onClick={toggle}
                aria-label="다크모드 토글"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
              >
                {isDark ? (
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4.22 1.78a1 1 0 011.42 1.42l-.71.7a1 1 0 11-1.41-1.41l.7-.71zM18 9a1 1 0 110 2h-1a1 1 0 110-2h1zM5.64 5.64a1 1 0 010 1.41l-.7.71A1 1 0 113.52 6.35l.71-.71a1 1 0 011.41 0zM10 15a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zm6.36-1.64a1 1 0 011.41 1.41l-.7.71a1 1 0 11-1.42-1.42l.71-.7zM3 11a1 1 0 110-2H2a1 1 0 110 2h1zm13.07 3.07a1 1 0 010-1.41l.71-.71a1 1 0 111.41 1.42l-.7.7a1 1 0 01-1.42 0zM10 7a3 3 0 100 6 3 3 0 000-6z" />
                  </svg>
                ) : (
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                )}
              </button>
            )}

            {/* 모바일 햄버거 */}
            <button
              onClick={() => setIsMenuOpen((v) => !v)}
              aria-label="메뉴 열기"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800 md:hidden"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {/* 모바일 드로어 */}
        {isMenuOpen && (
          <div className="border-t border-zinc-200 bg-white/95 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/95 md:hidden">
            <ul className="flex flex-col px-6 py-4 gap-1">
              {NAV_ITEMS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block rounded-md px-3 py-3 text-base font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>
    </>
  );
}
