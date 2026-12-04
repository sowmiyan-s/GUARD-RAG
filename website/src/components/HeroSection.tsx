import React, { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { REPO_META } from '../data/guardragData';
import GradientASCII from './GradientASCII';
const SplitText = lazy(() => import('./SplitText'));

const EASE = [0.16, 1, 0.3, 1] as const;

export const HeroSection: React.FC<{ onOpenDocs?: () => void }> = ({ onOpenDocs }) => {
  const [copied, setCopied] = useState(false);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  useEffect(() => {
    const obs = new MutationObserver(() => setDark(document.documentElement.classList.contains('dark')));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);

  const copyCommand = () => {
    navigator.clipboard.writeText('pip install guard-rag');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#fafafa] pt-28 text-zinc-950 transition-colors duration-300 dark:bg-[#060709] dark:text-white sm:pt-36">
      <GradientASCII
        className="absolute inset-0 z-0"
        colors={dark ? ['#0fab00', '#f6f8ff', '#bbff9e', '#12ff00'] : ['#d1fad7', '#009918', '#bbff9e', '#00b91e']}
        shape="horizon"
        characters=" =+xX0S8#@"
        cellSize={18}
        density={0.16}
        glyphOpacity={0.28}
        gradientOpacity={0.12}
        glow={0.04}
        lightMode={!dark}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background: dark
            ? 'radial-gradient(ellipse at center, rgba(6,7,9,0.98) 0%, rgba(6,7,9,0.9) 42%, rgba(6,7,9,0.5) 78%, rgba(6,7,9,0.25) 100%)'
            : 'radial-gradient(ellipse at center, rgba(250,250,250,0.98) 0%, rgba(250,250,250,0.93) 46%, rgba(250,250,250,0.72) 80%, rgba(250,250,250,0.54) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1840px] px-6 sm:px-12 lg:px-16 2xl:px-20">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          {/* Announcement Badge */}
          <motion.a
            href={REPO_META.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="mb-8 inline-flex items-center gap-2.5 border border-zinc-300 bg-white px-4 py-2 font-mono text-[11px] font-medium text-zinc-700 shadow-sm transition-colors hover:border-[#009918]/50 hover:text-zinc-950 dark:border-white/[0.12] dark:bg-[#111219] dark:text-zinc-300 dark:hover:text-white"
          >
            <span className="flex h-2 w-2 rounded-full bg-[#00b91e] animate-pulse" />
            <span>Runs locally</span>
            <span className="text-zinc-400 dark:text-zinc-600">·</span>
            <span className="font-semibold text-[#009918] dark:text-[#00b91e]">
              Free &amp; Open Source ↗
            </span>
          </motion.a>

          {/* Master Headline */}
          <h1 className="flex w-full max-w-4xl flex-col items-center text-3xl font-semibold leading-[1.08] tracking-[-0.045em] text-zinc-950 dark:text-white sm:text-6xl lg:text-7xl">
            <Suspense
              fallback={
                <>
                  <span className="w-full">Ask your documents.</span>
                  <span className="mt-2 w-full text-[#009918] dark:text-[#12ff00]">Get cited answers.</span>
                </>
              }
            >
              <SplitText
                text="Ask your documents."
                tag="span"
                splitType="words"
                effect="fade"
                trigger="load"
                delay={55}
                duration={0.85}
                className="w-full"
              />
              <SplitText
                text="Get cited answers."
                tag="span"
                splitType="words"
                effect="fade"
                trigger="load"
                delay={65}
                duration={0.95}
                className="mt-2 w-full text-[#009918] dark:text-[#12ff00]"
              />
            </Suspense>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-lg"
          >
            Search PDFs, Word, Excel, PowerPoint, and code with local AI. Your files stay on your device.
          </motion.p>

          {/* Architectural Call to Action Row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: EASE }}
            className="mt-9 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row"
          >
            <a
              href="#quickstart"
              className="inline-flex h-12 w-full items-center justify-center gap-2 bg-[#00b91e] px-8 text-xs font-bold uppercase tracking-[0.14em] text-[#060709] shadow-[0_0_28px_rgba(0,185,30,0.22)] transition-all hover:bg-[#14cf32] sm:w-auto"
            >
              <span>Get Started Free</span>
              <span aria-hidden="true">→</span>
            </a>

            <button
              type="button"
              onClick={onOpenDocs}
              className="inline-flex h-12 w-full items-center justify-center gap-2 border border-zinc-300 bg-white px-8 text-xs font-bold uppercase tracking-[0.14em] text-zinc-800 transition-colors hover:border-[#009918]/60 hover:text-zinc-950 dark:border-white/[0.15] dark:bg-[#111219] dark:text-zinc-200 dark:hover:border-[#00b91e]/50 dark:hover:text-white sm:w-auto"
            >
              <span>Documentation</span>
              <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-500">
                ↗
              </span>
            </button>
          </motion.div>

          {/* Clean Quick-Copy Install Bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26, ease: EASE }}
            className="mt-6 flex items-center justify-center"
          >
            <div className="inline-flex items-center gap-3 border border-zinc-300 bg-white px-4 py-2 font-mono text-xs shadow-sm sm:text-sm dark:border-white/[0.12] dark:bg-[#111219]">
              <span className="text-[#009918] dark:text-[#00b91e]">$</span>
              <span className="text-zinc-900 dark:text-zinc-200">pip install guard-rag</span>
              <button
                type="button"
                onClick={copyCommand}
                className="ml-2 border border-zinc-300 bg-zinc-100 px-2.5 py-1 text-xs font-semibold text-zinc-700 transition-colors hover:border-[#009918]/50 hover:text-zinc-950 dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-zinc-300 dark:hover:text-white"
              >
                {copied ? <span className="text-[#009918] dark:text-[#00b91e]">Copied!</span> : 'Copy'}
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Edge-to-Edge Architectural Key Value Strip */}
      <div className="relative z-10 mt-16 w-full border-y border-zinc-200 bg-white dark:border-white/[0.08] dark:bg-[#060709] sm:mt-20">
        <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 dark:divide-white/[0.08]">
          <div className="flex flex-col items-center text-center sm:items-start sm:text-left px-8 py-10 sm:px-12 lg:px-14">
            <div className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl whitespace-nowrap">
              0 Bytes
            </div>
            <div className="mt-2 text-base font-semibold text-[#009918] dark:text-emerald-400">
              Never Uploaded
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Files stay strictly on your local drive.
            </p>
          </div>

          <div className="flex flex-col items-center text-center sm:items-start sm:text-left px-8 py-10 sm:px-12 lg:px-14">
            <div className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl whitespace-nowrap">
              100% Local
            </div>
            <div className="mt-2 text-base font-semibold text-[#009918] dark:text-emerald-400">
              Fast Execution
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Runs on free Ollama models on your CPU.
            </p>
          </div>

          <div className="flex flex-col items-center text-center sm:items-start sm:text-left px-8 py-10 sm:px-12 lg:px-14">
            <div className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl whitespace-nowrap">
              Universal
            </div>
            <div className="mt-2 text-base font-semibold text-[#009918] dark:text-emerald-400">
              9+ Formats
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              PDFs, Excel, Word, slides, and whole folders.
            </p>
          </div>

          <div className="flex flex-col items-center text-center sm:items-start sm:text-left px-8 py-10 sm:px-12 lg:px-14">
            <div className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl whitespace-nowrap">
              Free
            </div>
            <div className="mt-2 text-base font-semibold text-[#009918] dark:text-emerald-400">
              Open Source MIT
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Self-hosted with zero accounts or fees.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
