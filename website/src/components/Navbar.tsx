import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { REPO_META } from '../data/guardragData';
import type { ThemeMode } from '../App';

const NAV_LINKS = [
  { label: 'Overview', href: '#showcase' },
  { label: 'How It Works', href: '#story' },
  { label: 'Applications', href: '#applications' },
  { label: 'Comparison', href: '#comparison' },
];

interface NavbarProps {
  isDocs?: boolean;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenDocs: () => void;
  onGoHome: (anchor?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  isDocs = false,
  theme,
  onToggleTheme,
  onOpenDocs,
  onGoHome,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || isDocs
          ? 'border-zinc-200 bg-white/95 backdrop-blur-2xl dark:border-white/[0.1] dark:bg-[#060709]/95'
          : 'border-zinc-200/80 bg-white/80 backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#060709]/80'
      }`}
    >
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[#00b91e]"
      />

      <div className="mx-auto flex h-14 w-full max-w-[1840px] items-center justify-between px-6 sm:px-10 lg:px-14">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onGoHome();
          }}
          className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
        >
          <img
            src="./assets/logo.png"
            alt="GuardRAG"
            className="h-6 w-6 object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <span className="text-base sm:text-lg font-bold tracking-[-0.02em] text-zinc-950 dark:text-white shrink-0">
            Guard<span className="text-[#009918] dark:text-[#00b91e]">RAG</span>
          </span>
        </a>

        {/* Clean Architectural Navigation */}
        <nav className="hidden items-center gap-7 lg:flex shrink-0" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                if (isDocs) {
                  e.preventDefault();
                  onGoHome(link.href);
                }
              }}
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenDocs}
            className={`text-sm font-medium transition-colors whitespace-nowrap ${
              isDocs
                ? 'text-[#009918] dark:text-[#00b91e] font-semibold'
                : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
            }`}
          >
            Documentation
          </button>
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex shrink-0">
          {/* Light / Dark Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center border border-zinc-200 bg-zinc-50 text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-white/[0.12] dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white"
          >
            {theme === 'dark' ? (
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            ) : (
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                />
              </svg>
            )}
          </button>

          <a
            href={REPO_META.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-2 border border-zinc-200 bg-zinc-50 px-3.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-white/[0.12] dark:bg-white/[0.03] dark:text-zinc-200 dark:hover:border-white/25 dark:hover:text-white whitespace-nowrap"
          >
            <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
            <span>GitHub</span>
          </a>
          <a
            href="#quickstart"
            onClick={(e) => {
              if (isDocs) {
                e.preventDefault();
                onGoHome('#quickstart');
              }
            }}
            className="inline-flex h-9 items-center bg-[#00b91e] px-4 text-xs font-bold uppercase tracking-[0.1em] text-[#060709] transition-colors hover:bg-[#14cf32] whitespace-nowrap"
          >
            Get Started
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-zinc-200"
          >
            <span className="text-xs font-mono">{theme === 'dark' ? '☀' : '☾'}</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="inline-flex h-9 w-9 items-center justify-center border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-zinc-200"
          >
            <span className="font-mono text-sm">{mobileOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-zinc-200 bg-white/98 px-6 py-4 backdrop-blur-2xl dark:border-white/[0.08] dark:bg-[#060709]/98 lg:hidden">
          <div className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  setMobileOpen(false);
                  if (isDocs) {
                    e.preventDefault();
                    onGoHome(link.href);
                  }
                }}
                className="py-2 text-sm font-medium text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDocs();
              }}
              className={`py-2 text-left text-sm font-medium ${
                isDocs
                  ? 'text-[#009918] dark:text-[#00b91e]'
                  : 'text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white'
              }`}
            >
              Documentation
            </button>
            <div className="flex items-center gap-3 pt-3 border-t border-zinc-200 dark:border-white/[0.08]">
              <a
                href={REPO_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 border border-zinc-300 py-2.5 text-center text-xs font-semibold text-zinc-900 dark:border-white/[0.12] dark:text-white"
              >
                GitHub
              </a>
              <a
                href="#quickstart"
                onClick={() => setMobileOpen(false)}
                className="flex-1 bg-[#00b91e] py-2.5 text-center text-xs font-bold uppercase tracking-wider text-[#060709]"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
