import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PRODUCT_SCREENSHOTS } from '../data/guardragData';
import SpotlightCard from './SpotlightCard';

export const ProductShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTab = PRODUCT_SCREENSHOTS[activeIndex] ?? PRODUCT_SCREENSHOTS[0];

  const selectScreenshot = (index: number) => {
    setActiveIndex((index + PRODUCT_SCREENSHOTS.length) % PRODUCT_SCREENSHOTS.length);
  };

  return (
    <section
      id="showcase"
      className="relative isolate overflow-hidden border-y border-zinc-200 bg-[#fafafa] py-20 transition-colors duration-300 dark:border-white/[0.08] dark:bg-[#060709] sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[22rem] -z-10 h-[30rem] w-[min(90vw,76rem)] -translate-x-1/2 rounded-full bg-[#00b91e]/[0.07] blur-[150px] dark:bg-[#00b91e]/[0.09]"
      />

      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <div className="mb-5 inline-flex items-center gap-2 border border-zinc-200 bg-white px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.17em] text-zinc-600 shadow-sm dark:border-white/[0.1] dark:bg-[#111219] dark:text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-[#00b91e]" />
            Interface preview
          </div>
          <h2 className="text-3xl font-semibold leading-[1.08] tracking-[-0.045em] text-zinc-950 dark:text-white sm:text-5xl lg:text-6xl">
            Explore the workspace.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
            Preview document intake, Q&amp;A, safety controls, and local team sharing.
          </p>
          <a
            href="#story"
            className="mt-7 inline-flex h-10 items-center gap-2 rounded-full bg-[#00b91e] px-5 text-xs font-bold uppercase tracking-[0.12em] text-[#060709] transition-colors hover:bg-[#14cf32]"
          >
            See how it works
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 22, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto max-w-6xl"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-5 -inset-y-8 -z-10 rounded-[40px] bg-[#00b91e]/[0.07] blur-3xl dark:bg-[#00b91e]/[0.09]"
          />

          <SpotlightCard
            theme="dark"
            spotlightColor="#00b91e"
            intensity={0.2}
            spotlightSize={360}
            borderGlow={0.35}
            proximity={110}
            className="!rounded-[20px] !p-0"
          >
            <div className="relative z-0 overflow-hidden rounded-[19px] border border-white/[0.12] bg-[#060709] shadow-[0_32px_100px_-30px_rgba(0,0,0,0.55)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060709] sm:aspect-[16/9]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeTab.id}
                    src={activeTab.src}
                    alt={activeTab.title}
                    initial={{ opacity: 0, scale: 1.025 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/25" />

                <div className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#060709]/75 px-3 py-2 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-white shadow-lg backdrop-blur-md sm:left-5 sm:top-5 sm:text-[10px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00b91e] shadow-[0_0_10px_#00b91e]" />
                  100% local
                </div>

                <div className="absolute right-3 top-3 max-w-[52%] truncate rounded-full border border-white/15 bg-[#060709]/75 px-3 py-2 font-mono text-[9px] text-zinc-200 shadow-lg backdrop-blur-md sm:right-5 sm:top-5 sm:max-w-none sm:text-[10px]">
                  {activeTab.badge}
                </div>

                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/[0.14] bg-[#08090c]/90 px-2.5 py-2 shadow-[0_12px_36px_rgba(0,0,0,0.38)] backdrop-blur-xl sm:bottom-5 sm:gap-3 sm:px-3">
                  <button
                    type="button"
                    aria-label="Show previous screenshot"
                    onClick={() => selectScreenshot(activeIndex - 1)}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
                      <path d="m10 3.5-4.5 4.5 4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <div className="flex items-center gap-1.5" role="group" aria-label="Choose product screenshot">
                    {PRODUCT_SCREENSHOTS.map((tab, index) => (
                      <button
                        key={tab.id}
                        type="button"
                        aria-label={`Show ${tab.label} screenshot`}
                        aria-pressed={index === activeIndex}
                        onClick={() => selectScreenshot(index)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${index === activeIndex ? 'w-6 bg-[#00b91e]' : 'w-1.5 bg-white/40 hover:bg-white/75'}`}
                      />
                    ))}
                  </div>
                  <span className="max-w-28 truncate text-[10px] font-medium text-zinc-200 sm:max-w-none sm:text-xs">
                    {activeTab.label}
                  </span>
                  <span className="min-w-[2.5rem] text-center font-mono text-[10px] text-zinc-400">
                    {String(activeIndex + 1).padStart(2, '0')} / {String(PRODUCT_SCREENSHOTS.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    aria-label="Show next screenshot"
                    onClick={() => selectScreenshot(activeIndex + 1)}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
                      <path d="m6 3.5 4.5 4.5L6 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </SpotlightCard>

        </motion.div>
      </div>
    </section>
  );
};

export default ProductShowcase;
