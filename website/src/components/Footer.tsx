import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { REPO_META } from '../data/guardragData';
import type { ThemeMode } from '../App';

export const Footer: React.FC<{
  theme?: ThemeMode;
  onOpenDocs?: (sectionId?: string) => void;
}> = ({ theme = 'dark', onOpenDocs }) => {
  const bannerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end end'],
  });
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [48, 0]);

  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-white/[0.08] dark:bg-[#060709]">
      {/* Brand CTA Banner */}
      <div
        ref={bannerRef}
        className="relative overflow-hidden bg-white pt-24 text-zinc-950 sm:pt-32 dark:bg-[#060709] dark:text-white"
      >
        {/* Subtle emerald ambient spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-full max-w-4xl -translate-x-1/2 -translate-y-1/3 rounded-full bg-[#00b91e]/[0.1] blur-[150px] dark:bg-[#00b91e]/[0.12]"
        />

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-zinc-950 dark:text-white sm:text-5xl">
            Private AI starts now.
          </h2>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#quickstart"
              className="inline-flex items-center justify-center bg-[#00b91e] px-9 py-4 text-xs font-bold uppercase tracking-[0.16em] text-[#060709] shadow-[0_0_32px_rgba(0,185,30,0.25)] transition-all duration-200 hover:scale-[1.03] hover:bg-[#14cf32]"
            >
              Get Started
            </a>
            <button
              type="button"
              onClick={() => onOpenDocs?.('introduction')}
              className="inline-flex items-center justify-center border border-zinc-300 bg-zinc-50 px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-zinc-800 transition-colors hover:border-[#00b91e]/50 hover:text-zinc-950 dark:border-white/[0.15] dark:bg-white/[0.03] dark:text-zinc-200 dark:hover:text-white"
            >
              Documentation
            </button>
          </div>
        </div>

        {/* Giant Scroll-Sliding Cropped Brand Wordmark */}
        <motion.div
          style={{ y: wordmarkY }}
          className="relative z-10 mt-12 sm:mt-16 w-full overflow-hidden select-none text-center"
          aria-hidden="true"
        >
          <div
            className="text-[19vw] font-bold leading-[0.74] tracking-[-0.055em] translate-y-[6%]"
            style={{
              WebkitTextFillColor: 'transparent',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              backgroundImage:
                theme === 'dark'
                  ? 'linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(0,185,30,0.28) 65%, rgba(0,185,30,0.03) 100%)'
                  : 'linear-gradient(180deg, rgba(9,9,11,0.14) 0%, rgba(0,153,24,0.26) 65%, rgba(0,185,30,0.04) 100%)',
            }}
          >
            GuardRAG
          </div>
        </motion.div>
      </div>

      {/* Ultra-Minimalist Single-Row Footer Bar */}
      <div className="border-t border-zinc-200 dark:border-white/[0.08]">
        <div className="mx-auto flex w-full max-w-[1840px] flex-col items-center justify-between gap-4 px-6 py-7 text-xs text-zinc-600 dark:text-zinc-400 sm:flex-row sm:px-12">
          {/* Left Links */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="#showcase" className="transition-colors hover:text-zinc-950 dark:hover:text-white">
              Overview
            </a>
            <button
              type="button"
              onClick={() => onOpenDocs?.('introduction')}
              className="transition-colors hover:text-zinc-950 dark:hover:text-white"
            >
              Documentation
            </button>
            <a
              href={REPO_META.securityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-950 dark:hover:text-white"
            >
              Security Policy
            </a>
          </div>

          {/* Center Copyright */}
          <div className="text-zinc-500">
            © {new Date().getFullYear()} GuardRAG · Built by{' '}
            <a
              href={REPO_META.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-800 transition-colors hover:text-[#009918] dark:text-zinc-300 dark:hover:text-[#00b91e]"
            >
              {REPO_META.author}
            </a>
          </div>

          {/* Right Icon Links */}
          <div className="flex items-center gap-4">
            <a
              href={REPO_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Repository"
              className="flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 bg-zinc-50 text-zinc-700 transition-colors hover:border-[#00b91e]/50 hover:text-[#009918] dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-white dark:hover:text-[#00b91e]"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </a>
            <a
              href={REPO_META.pypiUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="PyPI Package"
              className="flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 bg-zinc-50 font-mono text-[10px] font-bold text-zinc-700 transition-colors hover:border-[#00b91e]/50 hover:text-[#009918] dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-white dark:hover:text-[#00b91e]"
            >
              PyPI
            </a>
            <a
              href={REPO_META.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Author Portfolio"
              className="flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 bg-zinc-50 text-zinc-700 transition-colors hover:border-[#00b91e]/50 hover:text-[#009918] dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-white dark:hover:text-[#00b91e]"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
