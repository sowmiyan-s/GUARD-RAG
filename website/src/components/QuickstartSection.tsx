import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQS = [
  {
    num: '01',
    q: 'Does any file or text ever leave my computer?',
    a: 'No. GuardRAG is 100% offline and air-gapped. File extraction, vector search, AI reasoning, and audio generation happen exclusively on your local machine with zero cloud telemetry.',
  },
  {
    num: '02',
    q: 'Do I need an OpenAI key or monthly cloud subscription?',
    a: 'Never. GuardRAG connects directly to free local models running on your machine via Ollama (such as Llama 3.2, Gemma 3, or Mistral). There are zero subscriptions or API bills.',
  },
  {
    num: '03',
    q: 'What document types are supported?',
    a: 'Drop in PDFs, Word files (.docx), Excel spreadsheets (.xlsx), PowerPoint slides (.pptx), HTML pages, CSV, JSON, markdown, or entire folders at once.',
  },
  {
    num: '04',
    q: 'Can colleagues on my office Wi-Fi view the documents?',
    a: 'Yes. Broadcast a secure session link over your local Wi-Fi. Teammates can query your documents in their browser while host controls and uploads remain strictly locked.',
  },
];

export const QuickstartSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const copyInstall = () => {
    navigator.clipboard.writeText('pip install guard-rag');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="quickstart"
      className="relative border-t border-zinc-200 bg-[#fafafa] py-24 sm:py-32 dark:border-white/[0.08] dark:bg-[#060709]"
    >
      <div className="mx-auto w-full max-w-5xl px-6 sm:px-10">
        {/* Compact Quick Install Command Bar */}
        <div className="mb-20 flex flex-col items-center justify-between gap-6 border-b border-[#00b91e]/35 pb-12 sm:flex-row">
          <div>
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#009918] dark:text-[#00b91e]">
              Quick Start
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-zinc-950 dark:text-white sm:text-3xl">
              Install &amp; launch in seconds.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-3 border border-zinc-200 bg-white px-4 py-3 font-mono text-xs sm:text-sm dark:border-white/[0.12] dark:bg-[#0c0d12]">
              <span className="text-[#009918] dark:text-[#00b91e]">$</span>
              <span className="text-zinc-900 dark:text-white">pip install guard-rag &amp;&amp; guard-rag</span>
              <button
                type="button"
                onClick={copyInstall}
                className="ml-2 border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-semibold text-zinc-700 transition-colors hover:border-[#00b91e]/50 hover:text-zinc-950 dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-zinc-200 dark:hover:text-white"
              >
                {copied ? <span className="text-[#009918] dark:text-[#00b91e]">Copied!</span> : 'Copy'}
              </button>
            </div>
          </div>
        </div>

        {/* Numbered Hairline FAQ List */}
        <div className="border-t border-[#00b91e]/35">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.num} className="border-b border-[#00b91e]/35">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="group flex w-full items-center justify-between gap-6 py-8 text-left transition-colors focus:outline-none sm:py-10"
                >
                  <div className="flex items-baseline gap-8 sm:gap-14">
                    <span className="font-mono text-sm font-medium text-zinc-400 transition-colors group-hover:text-[#009918] dark:group-hover:text-[#00b91e]">
                      {faq.num}
                    </span>
                    <span className="text-xl font-medium tracking-[-0.02em] text-zinc-950 transition-transform duration-300 group-hover:translate-x-2 dark:text-white sm:text-2xl lg:text-3xl">
                      {faq.q}
                    </span>
                  </div>

                  <span
                    className={`shrink-0 text-[#009918] dark:text-[#00b91e] transition-transform duration-300 ${
                      isOpen
                        ? 'rotate-90 scale-110'
                        : 'group-hover:translate-x-1.5 group-hover:-translate-y-1.5'
                    }`}
                  >
                    <svg className="h-6 w-6 sm:h-7 sm:w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0, y: -6 }}
                      animate={{ height: 'auto', opacity: 1, y: 0 }}
                      exit={{ height: 0, opacity: 0, y: -6 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pl-12 pr-10 text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:pl-20 sm:text-lg">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default QuickstartSection;
