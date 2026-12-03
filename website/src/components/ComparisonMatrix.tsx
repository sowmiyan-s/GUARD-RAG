import React from 'react';
import { COMPARISON_ROWS } from '../data/guardragData';

const StatusCell: React.FC<{ text: string; status: 'yes' | 'warn' | 'no'; highlight?: boolean }> = ({
  text,
  status,
  highlight = false,
}) => {
  if (status === 'yes') {
    return (
      <div className="flex items-center gap-3">
        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
            highlight
              ? 'bg-[#00b91e]/15 text-[#009918] ring-1 ring-[#00b91e]/40 dark:bg-[#00b91e]/20 dark:text-[#00b91e]'
              : 'bg-zinc-100 text-zinc-700 dark:bg-white/[0.06] dark:text-zinc-300'
          }`}
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </span>
        <span
          className={`text-sm sm:text-base leading-snug ${
            highlight
              ? 'font-semibold text-zinc-950 dark:text-white'
              : 'font-medium text-zinc-800 dark:text-zinc-200'
          }`}
        >
          {text}
        </span>
      </div>
    );
  }

  if (status === 'warn') {
    return (
      <div className="flex items-center gap-3">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 ring-1 ring-amber-500/30 dark:bg-amber-500/10 dark:text-amber-400/80 dark:ring-amber-500/25">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500 dark:bg-amber-400/90" />
        </span>
        <span className="text-sm sm:text-base leading-snug text-zinc-600 dark:text-zinc-400">{text}</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-400 ring-1 ring-zinc-200 dark:bg-white/[0.03] dark:text-zinc-600 dark:ring-white/[0.08]">
        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </span>
      <span className="text-sm sm:text-base leading-snug text-zinc-500">{text}</span>
    </div>
  );
};

export const ComparisonMatrix: React.FC = () => {
  return (
    <section
      id="comparison"
      className="relative border-t border-zinc-200 bg-[#fafafa] pt-20 sm:pt-28 dark:border-white/[0.08] dark:bg-[#060709]"
    >
      {/* Centered Section Header */}
      <div className="mx-auto mb-14 max-w-3xl px-6 text-center">
        <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Private Alternative to Cloud AI
        </div>
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-zinc-950 dark:text-white sm:text-5xl">
          How GuardRAG compares.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
          Built for complete ownership, privacy control, and zero cloud dependency.
        </p>
      </div>

      {/* Edge-to-Edge Architectural Comparison Grid */}
      <div className="w-full overflow-x-auto border-y border-zinc-200 bg-white dark:border-white/[0.08] dark:bg-[#060709]">
        <table className="w-full min-w-[780px] border-collapse text-left">
          <thead>
            <tr className="border-b border-zinc-200 bg-zinc-50 dark:border-white/[0.08] dark:bg-[#08090d]">
              <th className="w-[26%] px-8 py-6 text-xs font-mono font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 sm:px-12 lg:px-16">
                Feature
              </th>
              <th className="relative w-[26%] border-x border-[#00b91e]/30 bg-gradient-to-b from-[#00b91e]/[0.1] to-[#00b91e]/[0.03] px-8 py-6 sm:px-10 dark:from-[#00b91e]/[0.12] dark:to-[#00b91e]/[0.04]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#00b91e] to-transparent"
                />
                <div className="flex items-center gap-3">
                  <img src="./assets/logo.png" alt="GuardRAG" className="h-6 w-6 object-contain" />
                  <div>
                    <div className="text-base font-bold text-zinc-950 dark:text-white">GuardRAG</div>
                    <div className="font-mono text-[11px] font-medium text-[#009918] dark:text-[#00b91e]">
                      100% Offline Engine
                    </div>
                  </div>
                </div>
              </th>
              <th className="w-[24%] border-r border-zinc-200 px-8 py-6 sm:px-10 dark:border-white/[0.06]">
                <div className="text-base font-semibold text-zinc-800 dark:text-zinc-200">
                  Cloud AI Assistants
                </div>
                <div className="font-mono text-[11px] text-zinc-500">NotebookLM · Claude · ChatGPT</div>
              </th>
              <th className="w-[24%] px-8 py-6 sm:px-10">
                <div className="text-base font-semibold text-zinc-800 dark:text-zinc-200">
                  DIY / Self-Hosted
                </div>
                <div className="font-mono text-[11px] text-zinc-500">Custom LangChain · Scripts</div>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-zinc-200 dark:divide-white/[0.08]">
            {COMPARISON_ROWS.map((row) => (
              <tr
                key={row.capability}
                className="group transition-colors hover:bg-zinc-50/70 dark:hover:bg-white/[0.015]"
              >
                <td className="px-8 py-6 text-base font-semibold text-zinc-950 dark:text-white sm:px-12 lg:px-16">
                  {row.capability}
                </td>
                <td className="border-x border-[#00b91e]/25 bg-[#00b91e]/[0.04] px-8 py-6 sm:px-10 transition-colors group-hover:bg-[#00b91e]/[0.07] dark:bg-[#00b91e]/[0.035] dark:group-hover:bg-[#00b91e]/[0.06]">
                  <StatusCell text={row.guardrag.text} status={row.guardrag.status} highlight />
                </td>
                <td className="border-r border-zinc-200 px-8 py-6 sm:px-10 dark:border-white/[0.06]">
                  <StatusCell text={row.cloud.text} status={row.cloud.status} />
                </td>
                <td className="px-8 py-6 sm:px-10">
                  <StatusCell text={row.diy.text} status={row.diy.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default ComparisonMatrix;
