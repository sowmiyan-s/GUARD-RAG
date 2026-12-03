import React from 'react';

const STEPS = [
  {
    num: '01',
    tag: 'Local Ingestion',
    title: 'Drop Any File',
    description:
      'Add PDFs, spreadsheets, slide decks, or entire folders. Indexed locally on your drive in milliseconds with zero cloud uploads.',
  },
  {
    num: '02',
    tag: 'Private Reasoning',
    title: 'Ask in Plain English',
    description:
      'Query your documents naturally with answers streamed directly from free, open local AI models inside your computer’s memory.',
  },
  {
    num: '03',
    tag: 'Source Grounded',
    title: 'Verify or Listen',
    description:
      'Inspect exact page citations and highlighted excerpts from your files, or listen to an instant offline spoken audio briefing.',
  },
];

export const ProductStorySection: React.FC = () => {
  return (
    <section
      id="story"
      className="relative border-t border-zinc-200 bg-[#fafafa] pt-20 sm:pt-28 dark:border-white/[0.08] dark:bg-[#060709]"
    >
      {/* Centered Section Header */}
      <div className="mx-auto mb-14 max-w-3xl px-6 text-center">
        <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          How It Works
        </div>
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-zinc-950 dark:text-white sm:text-5xl">
          Private intelligence, simplified.
        </h2>
        <p className="mt-4 text-base text-zinc-600 dark:text-zinc-400 sm:text-lg">
          No cloud uploads, zero telemetry, and zero subscriptions.
        </p>
      </div>

      {/* Edge-to-Edge 3-Column Architectural Step Grid */}
      <div className="w-full border-y border-zinc-200 dark:border-white/[0.08]">
        <div className="grid w-full grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-zinc-200 dark:divide-white/[0.08]">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="group relative bg-white px-8 py-14 sm:px-12 lg:px-16 lg:py-18 transition-colors hover:bg-zinc-50 dark:bg-[#060709] dark:hover:bg-white/[0.015]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00b91e]/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-2xl font-bold tracking-tight text-[#009918] dark:text-[#00b91e]">
                  {step.num}
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  {step.tag}
                </span>
              </div>
              <h3 className="mt-8 text-2xl font-semibold tracking-[-0.02em] text-zinc-950 dark:text-white sm:text-3xl">
                {step.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductStorySection;
