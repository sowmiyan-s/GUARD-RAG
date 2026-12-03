import React from 'react';

interface ApplicationItem {
  title: string;
  description: string;
  image: string;
  alt: string;
}

const APPLICATIONS: ApplicationItem[] = [
  {
    title: 'Use Any Ollama Model Based on Requirement',
    description:
      'Switch effortlessly between lightweight, fast models for everyday summaries and larger reasoning models for complex legal or financial analysis—all running locally via Ollama.',
    image: './assets/feature-ollama.jpg',
    alt: 'Modular local Ollama AI model cartridges',
  },
  {
    title: 'Custom Controlling Confidentiality Level',
    description:
      'Adjust privacy enforcement dynamically to match your document sensitivity. Choose from baseline filtering up to strict PII, credential, and regulated compliance masking.',
    image: './assets/feature-confidentiality.jpg',
    alt: 'Precision multi-tier confidentiality control dial',
  },
  {
    title: 'Shared Across the Local Network',
    description:
      'Broadcast your private workspace over your office Wi-Fi or local LAN. Teammates can query indexed documents directly from their browser with zero external internet uploads.',
    image: './assets/feature-lan.jpg',
    alt: 'Private local network workstation nodes inside protective dome',
  },
  {
    title: 'Share With Access Control of the Chat Session',
    description:
      'Stay in full command of every shared session. Grant read-only query access to guests while keeping document uploads, system settings, and host controls strictly locked.',
    image: './assets/feature-access.jpg',
    alt: 'Cryptographic glass shield and hardware key for session access control',
  },
  {
    title: 'Completely Offline, No Internet Required',
    description:
      'Operates in 100% air-gapped environments. From document parsing and vector indexing to AI reasoning and voice synthesis, nothing ever leaves your machine.',
    image: './assets/feature-offline.jpg',
    alt: 'Air-gapped offline carbon-titanium cube inside emerald ring',
  },
];

export const ApplicationsSection: React.FC = () => {
  return (
    <section
      id="applications"
      className="relative border-t border-zinc-200 bg-[#fafafa] pt-20 sm:pt-28 dark:border-white/[0.08] dark:bg-[#060709]"
    >
      {/* Centered Section Header */}
      <div className="mx-auto mb-16 max-w-3xl px-6 text-center">
        <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Applications &amp; Control
        </div>
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-zinc-950 dark:text-white sm:text-5xl">
          Built for real-world control.
        </h2>
      </div>

      {/* Edge-to-Edge Alternating Split Rows */}
      <div className="w-full border-y border-zinc-200 divide-y divide-zinc-200 dark:border-white/[0.08] dark:divide-white/[0.08]">
        {APPLICATIONS.map((item, idx) => {
          const imageFirst = idx % 2 === 0;
          return (
            <div key={item.title} className="grid w-full grid-cols-1 lg:grid-cols-2">
              {/* Image Cell (framed cleanly in dark studio obsidian so 3D renders pop in both themes) */}
              <div
                className={`relative aspect-[16/10] w-full overflow-hidden bg-[#050608] ${
                  imageFirst
                    ? 'lg:order-1 lg:border-r lg:border-zinc-200 dark:lg:border-white/[0.08]'
                    : 'lg:order-2 lg:border-l lg:border-zinc-200 dark:lg:border-white/[0.08]'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              {/* Text Cell */}
              <div
                className={`flex flex-col justify-center bg-white px-8 py-14 sm:px-14 lg:px-20 xl:px-28 lg:py-20 dark:bg-[#060709] ${
                  imageFirst ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <h3 className="text-2xl font-semibold tracking-[-0.02em] text-zinc-950 dark:text-white sm:text-3xl lg:text-4xl leading-tight">
                  {item.title}
                </h3>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ApplicationsSection;
