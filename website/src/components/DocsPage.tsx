import React, { useState } from 'react';
import { REPO_META, SUPPORTED_FORMATS, GUARDRAIL_TIERS } from '../data/guardragData';

export interface DocSection {
  id: string;
  group: 'Getting Started' | 'Core Features' | 'Advanced & API';
  title: string;
  description: string;
  headings: { id: string; label: string }[];
  render: (copy: (id: string, text: string) => void, copiedId: string | null) => React.ReactNode;
}

const CodeBlock: React.FC<{
  id: string;
  title?: string;
  code: string;
  copy: (id: string, text: string) => void;
  copiedId: string | null;
}> = ({ id, title, code, copy, copiedId }) => (
  <div className="my-6 w-full overflow-hidden border border-zinc-200 bg-zinc-50 dark:border-white/[0.1] dark:bg-[#090a0e]">
    <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-100 px-4 py-2.5 dark:border-white/[0.08] dark:bg-[#0c0d12]">
      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        {title ?? 'bash'}
      </span>
      <button
        type="button"
        onClick={() => copy(id, code)}
        className="border border-zinc-300 bg-white px-3 py-1 font-mono text-xs font-semibold text-zinc-700 transition-colors hover:border-[#00b91e]/50 hover:text-zinc-950 dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:text-white"
      >
        {copiedId === id ? <span className="text-[#009918] dark:text-[#00b91e]">Copied!</span> : 'Copy'}
      </button>
    </div>
    <pre className="overflow-x-auto p-5 font-mono text-sm leading-7 text-zinc-800 dark:text-zinc-200">
      <code>{code}</code>
    </pre>
  </div>
);

const Callout: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="my-6 w-full border-l-2 border-[#00b91e] bg-[#00b91e]/[0.06] px-6 py-5 text-sm sm:text-base leading-relaxed text-zinc-700 dark:bg-[#00b91e]/[0.04] dark:text-zinc-300">
    <div className="mb-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#009918] dark:text-[#00b91e]">
      {label}
    </div>
    {children}
  </div>
);

export const DOC_SECTIONS: DocSection[] = [
  {
    id: 'introduction',
    group: 'Getting Started',
    title: 'Introduction',
    description:
      'Learn how GuardRAG works and why it provides complete confidentiality for sensitive documents.',
    headings: [
      { id: 'overview', label: 'System Overview' },
      { id: 'value-pillars', label: 'Core Pillars' },
      { id: 'architecture', label: 'Local Pipeline' },
      { id: 'problem-solved', label: 'Why Offline Matters' },
      { id: 'quick-comparison', label: 'Cloud AI vs GuardRAG' },
    ],
    render: () => (
      <div className="space-y-14 text-base leading-relaxed text-zinc-300">
        <div id="overview" className="scroll-mt-24 space-y-4">
          <p className="text-lg leading-relaxed text-zinc-200">
            <strong className="text-white font-semibold">GuardRAG</strong> is a 100% offline document intelligence workspace designed for individuals and teams who cannot upload confidential files to cloud AI tools.
          </p>
          <p className="text-zinc-400">
            Drop in legal agreements, financial spreadsheets, medical records, PowerPoint decks, or entire folders. GuardRAG indexes and analyzes them directly on your computer—delivering conversational answers with exact page citations and spoken audio briefings.
          </p>
        </div>

        {/* Clean Architectural 2x2 Hairline Grid — No Icons, No Rounded Boxes */}
        <div id="value-pillars" className="scroll-mt-24">
          <h3 className="mb-5 text-xl font-semibold tracking-tight text-white">Core Pillars</h3>
          <div className="grid grid-cols-1 border border-white/[0.08] sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
            <div className="p-6 border-b border-white/[0.08]">
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#00b91e]">
                01 · Air-Gapped
              </div>
              <h4 className="mt-2.5 text-lg font-semibold text-white">100% On-Device</h4>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Zero cloud uploads, zero telemetry, and zero third-party servers. Files stay on your physical drive.
              </p>
            </div>
            <div className="p-6 border-b border-white/[0.08]">
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#00b91e]">
                02 · Protection
              </div>
              <h4 className="mt-2.5 text-lg font-semibold text-white">Confidentiality Shield</h4>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Automatically detects and masks credit cards, passwords, emails, SSNs, and HIPAA data.
              </p>
            </div>
            <div className="p-6">
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#00b91e]">
                03 · Grounded
              </div>
              <h4 className="mt-2.5 text-lg font-semibold text-white">Verifiable Citations</h4>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Every answer links directly to exact page numbers and highlighted excerpts from your files.
              </p>
            </div>
            <div className="p-6 border-t sm:border-t-0 border-white/[0.08]">
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#00b91e]">
                04 · Voice
              </div>
              <h4 className="mt-2.5 text-lg font-semibold text-white">Offline Audio Briefings</h4>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Synthesizes spoken executive summaries in your browser with zero external cloud voice fees.
              </p>
            </div>
          </div>
        </div>

        {/* Clean 4-Step Pipeline Hairline Strip */}
        <div id="architecture" className="scroll-mt-24">
          <h3 className="mb-5 text-xl font-semibold tracking-tight text-white">Local Pipeline</h3>
          <div className="grid grid-cols-1 border border-white/[0.08] md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
            <div className="p-5">
              <div className="font-mono text-xs font-bold text-[#00b91e]">01</div>
              <div className="mt-2 font-semibold text-white">Native Ingest</div>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                Extracts clean text &amp; page metadata locally.
              </p>
            </div>
            <div className="p-5">
              <div className="font-mono text-xs font-bold text-[#00b91e]">02</div>
              <div className="mt-2 font-semibold text-white">Privacy Shield</div>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                4-tier filtering &amp; Luhn check redact sensitive data.
              </p>
            </div>
            <div className="p-5">
              <div className="font-mono text-xs font-bold text-[#00b91e]">03</div>
              <div className="mt-2 font-semibold text-white">Hybrid Search</div>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                Vector + BM25 retrieval merged via Reciprocal Rank.
              </p>
            </div>
            <div className="p-5">
              <div className="font-mono text-xs font-bold text-[#00b91e]">04</div>
              <div className="mt-2 font-semibold text-white">Ollama Stream</div>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                Streams local answers with citations &amp; audio.
              </p>
            </div>
          </div>
        </div>

        <div id="problem-solved" className="scroll-mt-24">
          <Callout label="Why Cloud AI Poses a Risk">
            When you upload private documents to public cloud AI tools, your files travel over external networks and may be retained or logged. GuardRAG eliminates this exposure by running parsing, indexing, and reasoning strictly on your local CPU.
          </Callout>
        </div>

        <div id="quick-comparison" className="scroll-mt-24">
          <h3 className="mb-4 text-xl font-semibold tracking-tight text-white">Cloud AI vs GuardRAG</h3>
          <div className="w-full overflow-x-auto border border-white/[0.08]">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="border-b border-white/[0.08] bg-[#090a0e] font-mono text-xs uppercase text-zinc-400">
                <tr>
                  <th className="px-5 py-3.5">Attribute</th>
                  <th className="px-5 py-3.5 text-[#00b91e]">GuardRAG</th>
                  <th className="px-5 py-3.5">Public Cloud AI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.08] text-zinc-300">
                <tr>
                  <td className="px-5 py-3.5 font-medium text-white">Data Storage</td>
                  <td className="px-5 py-3.5 text-[#00b91e] font-medium">100% Local Drive</td>
                  <td className="px-5 py-3.5 text-zinc-400">External Cloud Servers</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-medium text-white">PII Redaction</td>
                  <td className="px-5 py-3.5 text-[#00b91e] font-medium">Automatic 4-Tier</td>
                  <td className="px-5 py-3.5 text-zinc-400">None / Manual</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-medium text-white">Internet Required</td>
                  <td className="px-5 py-3.5 text-[#00b91e] font-medium">Air-Gapped (Zero)</td>
                  <td className="px-5 py-3.5 text-zinc-400">Always Online</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-medium text-white">Cost</td>
                  <td className="px-5 py-3.5 text-[#00b91e] font-medium">Free &amp; Open Source (MIT)</td>
                  <td className="px-5 py-3.5 text-zinc-400">Monthly Subscriptions</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'installation',
    group: 'Getting Started',
    title: 'Installation',
    description: 'Install GuardRAG and configure a free local model in under two minutes.',
    headings: [
      { id: 'step-1', label: '1. Install GuardRAG' },
      { id: 'step-2', label: '2. Start Local Model' },
      { id: 'hardware', label: 'Hardware Requirements' },
    ],
    render: (copy, copiedId) => (
      <div className="space-y-10 text-base leading-relaxed text-zinc-300">
        <p className="text-zinc-400">
          GuardRAG runs locally on Windows, macOS, and Linux. It requires <strong className="text-white">Python 3.9–3.12+</strong> and a free local model provider such as <strong className="text-white">Ollama</strong>.
        </p>

        <div id="step-1" className="scroll-mt-24">
          <h3 className="text-xl font-semibold text-white">Step 1: Install GuardRAG</h3>
          <CodeBlock
            id="install-pip"
            title="Terminal"
            code={`pip install guard-rag`}
            copy={copy}
            copiedId={copiedId}
          />
        </div>

        <div id="step-2" className="scroll-mt-24">
          <h3 className="text-xl font-semibold text-white">Step 2: Start a Free Local Model</h3>
          <p className="mt-2 text-sm text-zinc-400">
            Download Ollama from <a href="https://ollama.ai" target="_blank" rel="noopener noreferrer" className="text-[#00b91e] underline">ollama.ai</a>, then pull any model you prefer:
          </p>
          <CodeBlock
            id="install-ollama"
            title="Terminal"
            code={`ollama run llama3.2

# Lightweight alternatives
ollama pull gemma3:1b
ollama pull mistral`}
            copy={copy}
            copiedId={copiedId}
          />
        </div>

        <div id="hardware" className="scroll-mt-24">
          <Callout label="No GPU Required">
            Document vectorization runs locally on CPU using SIMD-accelerated FastEmbed ONNX (~60 MB RAM). No expensive GPU or CUDA setup is needed.
          </Callout>
        </div>
      </div>
    ),
  },
  {
    id: 'quickstart',
    group: 'Getting Started',
    title: 'Quickstart (Browser Studio)',
    description: 'Launch the local browser workspace, upload documents, and start asking questions.',
    headings: [
      { id: 'launch-cmd', label: 'Launch Command' },
      { id: 'studio-workflow', label: '3-Step Workflow' },
    ],
    render: (copy, copiedId) => (
      <div className="space-y-10 text-base leading-relaxed text-zinc-300">
        <div id="launch-cmd" className="scroll-mt-24">
          <p className="text-zinc-400">
            Open the private document studio in your default browser by running:
          </p>
          <CodeBlock
            id="qs-launch"
            title="Terminal"
            code={`guard-rag`}
            copy={copy}
            copiedId={copiedId}
          />
        </div>

        <div id="studio-workflow" className="scroll-mt-24">
          <h3 className="mb-4 text-xl font-semibold text-white">Studio Workflow</h3>
          <div className="grid grid-cols-1 border border-white/[0.08] lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]">
            <div className="p-6">
              <div className="font-mono text-xs font-bold text-[#00b91e]">01</div>
              <h4 className="mt-2.5 text-base font-semibold text-white">Choose Confidentiality Level</h4>
              <p className="mt-2 text-sm text-zinc-400">
                Select Public, Internal, Confidential, or Restricted depending on document sensitivity.
              </p>
            </div>
            <div className="p-6">
              <div className="font-mono text-xs font-bold text-[#00b91e]">02</div>
              <h4 className="mt-2.5 text-base font-semibold text-white">Drop in Your Files</h4>
              <p className="mt-2 text-sm text-zinc-400">
                Add PDFs, Word docs, Excel sheets, slides, or folders. Indexed locally in milliseconds.
              </p>
            </div>
            <div className="p-6">
              <div className="font-mono text-xs font-bold text-[#00b91e]">03</div>
              <h4 className="mt-2.5 text-base font-semibold text-white">Ask &amp; Verify</h4>
              <p className="mt-2 text-sm text-zinc-400">
                Ask questions in plain English, inspect exact page quotes, or listen to Audio Overview.
              </p>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'cli-reference',
    group: 'Core Features',
    title: 'Command Line Guide',
    description: 'Query documents headlessly or index entire folders directly from your terminal.',
    headings: [
      { id: 'cli-examples', label: 'Command Examples' },
      { id: 'cli-options', label: 'CLI Options' },
    ],
    render: (copy, copiedId) => (
      <div className="space-y-10 text-base leading-relaxed text-zinc-300">
        <div id="cli-examples" className="scroll-mt-24">
          <CodeBlock
            id="cli-examples-code"
            title="Terminal"
            code={`# Query a single document headlessly
guard-rag --file contracts/NDA.pdf \\
  --query "What are our non-disclosure obligations?" \\
  --sensitivity Confidential

# Recursively index and query an entire folder
guard-rag ./financial_reports/

# Launch the web studio on a custom port
guard-rag --port 8080`}
            copy={copy}
            copiedId={copiedId}
          />
        </div>

        <div id="cli-options" className="scroll-mt-24">
          <h3 className="mb-4 text-xl font-semibold text-white">Common CLI Options</h3>
          <div className="w-full overflow-x-auto border border-white/[0.08]">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead className="border-b border-white/[0.08] bg-[#090a0e] font-mono text-xs uppercase text-zinc-400">
                <tr>
                  <th className="px-5 py-3.5">Option</th>
                  <th className="px-5 py-3.5">Short</th>
                  <th className="px-5 py-3.5">Default</th>
                  <th className="px-5 py-3.5">Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.08] text-zinc-300">
                <tr>
                  <td className="px-5 py-3.5 font-mono text-[#00b91e]">--file &lt;path&gt;</td>
                  <td className="px-5 py-3.5 font-mono">-f</td>
                  <td className="px-5 py-3.5 font-mono text-zinc-500">None</td>
                  <td className="px-5 py-3.5">Document or directory path</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-mono text-[#00b91e]">--query &lt;text&gt;</td>
                  <td className="px-5 py-3.5 font-mono">-q</td>
                  <td className="px-5 py-3.5 font-mono text-zinc-500">Interactive</td>
                  <td className="px-5 py-3.5">Question to answer from documents</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-mono text-[#00b91e]">--sensitivity &lt;tier&gt;</td>
                  <td className="px-5 py-3.5 font-mono">-s</td>
                  <td className="px-5 py-3.5 font-mono text-zinc-500">Internal</td>
                  <td className="px-5 py-3.5">Public, Internal, Confidential, or Restricted</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-mono text-[#00b91e]">--model &lt;name&gt;</td>
                  <td className="px-5 py-3.5 font-mono">-m</td>
                  <td className="px-5 py-3.5 font-mono text-zinc-500">llama3.2</td>
                  <td className="px-5 py-3.5">Local Ollama model name</td>
                </tr>
                <tr>
                  <td className="px-5 py-3.5 font-mono text-[#00b91e]">--port &lt;int&gt;</td>
                  <td className="px-5 py-3.5 font-mono">-p</td>
                  <td className="px-5 py-3.5 font-mono text-zinc-500">8000</td>
                  <td className="px-5 py-3.5">Port for the web dashboard</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'supported-formats',
    group: 'Core Features',
    title: 'Supported File Formats',
    description: 'Native local parsing across contracts, spreadsheets, slide decks, and folders.',
    headings: [
      { id: 'native-engines', label: 'Native Parsers' },
      { id: 'folder-support', label: 'Batch Directory Ingestion' },
    ],
    render: () => (
      <div className="space-y-10 text-base leading-relaxed text-zinc-300">
        <div id="native-engines" className="scroll-mt-24">
          <div className="w-full overflow-x-auto border border-white/[0.08]">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead className="border-b border-white/[0.08] bg-[#090a0e] font-mono text-xs uppercase text-zinc-400">
                <tr>
                  <th className="px-5 py-3.5">Format</th>
                  <th className="px-5 py-3.5">Engine</th>
                  <th className="px-5 py-3.5">Capability</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.08] text-zinc-300">
                {SUPPORTED_FORMATS.map((fmt) => (
                  <tr key={fmt.ext}>
                    <td className="px-5 py-3.5 font-mono font-semibold text-[#00b91e]">{fmt.ext}</td>
                    <td className="px-5 py-3.5 font-mono text-zinc-300">{fmt.engine}</td>
                    <td className="px-5 py-3.5 text-zinc-400">{fmt.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div id="folder-support" className="scroll-mt-24">
          <Callout label="Batch Directory Ingestion">
            Run <code className="text-[#00b91e]">guard-rag ./my_folder/</code> to automatically traverse subdirectories and index all compatible documents into one local knowledge base.
          </Callout>
        </div>
      </div>
    ),
  },
  {
    id: 'safety-redaction',
    group: 'Core Features',
    title: 'Confidentiality Shield',
    description: 'Prevent accidental leaks with 4 custom sensitivity protection levels.',
    headings: [
      { id: 'sensitivity-tiers', label: '4 Protection Levels' },
      { id: 'python-redactor', label: 'Python Usage' },
    ],
    render: (copy, copiedId) => (
      <div className="space-y-10 text-base leading-relaxed text-zinc-300">
        <div id="sensitivity-tiers" className="scroll-mt-24">
          <h3 className="mb-4 text-xl font-semibold text-white">4 Protection Levels</h3>
          <div className="grid grid-cols-1 border border-white/[0.08] sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
            {GUARDRAIL_TIERS.map((tier, i) => (
              <div key={tier.id} className={`p-6 ${i < 2 ? 'border-b border-white/[0.08]' : ''}`}>
                <div className="flex items-center justify-between">
                  <span className="text-base font-semibold text-white">{tier.id}</span>
                  <span className="font-mono text-xs text-[#00b91e]">{tier.badge}</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{tier.summary}</p>
                <div className="mt-3 text-xs text-zinc-500">Best for: {tier.useCase}</div>
              </div>
            ))}
          </div>
        </div>

        <div id="python-redactor" className="scroll-mt-24">
          <h3 className="mb-2 text-xl font-semibold text-white">Programmatic Redaction</h3>
          <CodeBlock
            id="sdk-safety"
            title="python"
            code={`from guardrag.utils.safety import check_input_safety, sanitize_document_content
from guardrag.utils.redactor import redact_and_map

clean_text = sanitize_document_content(untrusted_document_text)
anonymized, mapping = redact_and_map("Contact Alice at alice@company.com")
is_safe, reason = check_input_safety(user_query, tier="Confidential")`}
            copy={copy}
            copiedId={copiedId}
          />
        </div>
      </div>
    ),
  },
  {
    id: 'offline-audio',
    group: 'Core Features',
    title: 'Offline Audio Overviews',
    description: 'Listen to spoken document briefings without sending audio to cloud voice APIs.',
    headings: [
      { id: 'how-audio-works', label: 'How It Works' },
      { id: 'audio-benefits', label: 'Benefits' },
    ],
    render: () => (
      <div className="space-y-10 text-base leading-relaxed text-zinc-300">
        <div id="how-audio-works" className="scroll-mt-24">
          <h3 className="mb-4 text-xl font-semibold text-white">How Offline Audio Works</h3>
          <ol className="space-y-3 border-l border-white/[0.12] pl-5 text-sm sm:text-base text-zinc-400">
            <li>Ingest any document (PDF, spreadsheet, or slide deck).</li>
            <li>Click <strong className="text-white">Audio Overview</strong> in the workspace header.</li>
            <li>Your browser&apos;s native speech engine (<code className="text-[#00b91e]">window.speechSynthesis</code>) plays the briefing locally.</li>
          </ol>
        </div>

        <div id="audio-benefits" className="scroll-mt-24 grid grid-cols-1 border border-white/[0.08] sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
          <div className="p-6">
            <div className="font-semibold text-white">Zero Cloud Voice Fees</div>
            <p className="mt-1.5 text-sm text-zinc-400">No ElevenLabs or external audio API subscriptions required.</p>
          </div>
          <div className="p-6">
            <div className="font-semibold text-white">Zero Data Egress</div>
            <p className="mt-1.5 text-sm text-zinc-400">Audio synthesis stays strictly inside your local browser.</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'lan-sharing',
    group: 'Core Features',
    title: 'Office LAN Collaboration',
    description: 'Share document Q&A across your office Wi-Fi with host-enforced access control.',
    headings: [
      { id: 'host-authority', label: 'Host vs Guest Access' },
      { id: 'guest-experience', label: 'Guest Experience' },
    ],
    render: () => (
      <div className="space-y-10 text-base leading-relaxed text-zinc-300">
        <div id="host-authority" className="scroll-mt-24">
          <h3 className="mb-4 text-xl font-semibold text-white">Host Authority Principle</h3>
          <div className="grid grid-cols-1 border border-white/[0.08] sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
            <div className="p-6">
              <div className="font-semibold text-white">Host Privileges (Your PC)</div>
              <ul className="mt-3 space-y-2 text-sm text-zinc-400">
                <li>✓ Ingest &amp; delete documents</li>
                <li>✓ Switch Ollama models &amp; confidentiality tiers</li>
                <li>✓ Control shared session access</li>
              </ul>
            </div>
            <div className="p-6">
              <div className="font-semibold text-white">Guest Privileges (Colleagues)</div>
              <ul className="mt-3 space-y-2 text-sm text-zinc-400">
                <li>✓ Query indexed documents in browser</li>
                <li>✓ View citations &amp; play audio summaries</li>
                <li>✕ Zero upload or host setting access</li>
              </ul>
            </div>
          </div>
        </div>

        <div id="guest-experience" className="scroll-mt-24">
          <Callout label="Zero Setup for Guests">
            Colleagues only need a standard browser on the same Wi-Fi—no Python, Ollama, or software installation required.
          </Callout>
        </div>
      </div>
    ),
  },
  {
    id: 'python-sdk',
    group: 'Advanced & API',
    title: 'Python SDK Integration',
    description: 'Embed local RAG pipelines and privacy filtering inside Python applications.',
    headings: [{ id: 'sdk-usage', label: 'build_rag_chain() Usage' }],
    render: (copy, copiedId) => (
      <div className="space-y-8 text-base leading-relaxed text-zinc-300">
        <div id="sdk-usage" className="scroll-mt-24">
          <CodeBlock
            id="sdk-code"
            title="python"
            code={`from guardrag.rag.core import build_rag_chain

db_id, chain = build_rag_chain(
    file_paths=["documents/partnership_agreement.pdf"],
    model="llama3.2",
    chunk_size=1000,
    chunk_overlap=200,
    redact_pii=True,
    storage_dir=".guardrag_storage",
)

response = chain.invoke({
    "input": "What are the intellectual property terms?",
    "chat_history": [],
})
print(response["answer"])`}
            copy={copy}
            copiedId={copiedId}
          />
        </div>
      </div>
    ),
  },
  {
    id: 'docker-tests',
    group: 'Advanced & API',
    title: 'Docker & Testing',
    description: 'Deploy containerized GuardRAG services or run automated pytest checks.',
    headings: [
      { id: 'docker-deploy', label: 'Docker Compose' },
      { id: 'pytest-suite', label: 'Automated Tests' },
    ],
    render: (copy, copiedId) => (
      <div className="space-y-10 text-base leading-relaxed text-zinc-300">
        <div id="docker-deploy" className="scroll-mt-24">
          <h3 className="text-xl font-semibold text-white">Docker Compose</h3>
          <CodeBlock
            id="docker-cmd"
            title="Terminal"
            code={`docker compose up --build`}
            copy={copy}
            copiedId={copiedId}
          />
        </div>

        <div id="pytest-suite" className="scroll-mt-24">
          <h3 className="text-xl font-semibold text-white">Automated Tests</h3>
          <CodeBlock
            id="pytest-cmd"
            title="Terminal"
            code={`pytest -v`}
            copy={copy}
            copiedId={copiedId}
          />
        </div>
      </div>
    ),
  },
];

const GROUPS: DocSection['group'][] = ['Getting Started', 'Core Features', 'Advanced & API'];

interface DocsPageProps {
  activeSectionId: string;
  onSelectSection: (id: string) => void;
  onBackHome: () => void;
}

export const DocsPage: React.FC<DocsPageProps> = ({
  activeSectionId,
  onSelectSection,
  onBackHome,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentIdx = Math.max(
    0,
    DOC_SECTIONS.findIndex((s) => s.id === activeSectionId)
  );
  const current = DOC_SECTIONS[currentIdx] ?? DOC_SECTIONS[0];
  const prev = currentIdx > 0 ? DOC_SECTIONS[currentIdx - 1] : null;
  const next = currentIdx < DOC_SECTIONS.length - 1 ? DOC_SECTIONS[currentIdx + 1] : null;

  const copy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const selectAndScroll = (id: string) => {
    onSelectSection(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="docs-shell min-h-screen w-full bg-[#fafafa] pt-14 text-zinc-900 dark:bg-[#060709] dark:text-zinc-200">
      {/* Edge-to-Edge 3-Column Architectural Docs Layout */}
      <div className="mx-auto flex w-full max-w-[1840px] flex-col lg:flex-row">
        {/* Mobile section selector */}
        <div className="border-b border-white/[0.08] px-6 py-4 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="flex w-full items-center justify-between border border-white/[0.1] bg-[#090a0e] px-4 py-2.5 text-xs font-medium text-white"
          >
            <span>
              <span className="text-zinc-500">{current.group} / </span>
              {current.title}
            </span>
            <span className="font-mono text-zinc-400">{mobileMenuOpen ? '−' : '+'}</span>
          </button>
          {mobileMenuOpen && (
            <nav className="mt-2 space-y-4 border border-white/[0.08] bg-[#090a0e] p-5">
              {GROUPS.map((group) => (
                <div key={group}>
                  <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    {group}
                  </div>
                  <div className="space-y-1">
                    {DOC_SECTIONS.filter((s) => s.group === group).map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => selectAndScroll(s.id)}
                        className={`block w-full px-3 py-2 text-left text-xs ${
                          s.id === current.id
                            ? 'border-l-2 border-[#00b91e] font-semibold text-[#00b91e]'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        {s.title}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </nav>
          )}
        </div>

        {/* Desktop Left Navigation Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-white/[0.08] px-6 py-12 lg:block xl:w-72">
          <div className="sticky top-24 space-y-8">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 border border-white/[0.1] bg-white/[0.03] px-3.5 py-2 font-mono text-xs text-zinc-300 transition-colors hover:border-[#00b91e]/50 hover:text-white"
            >
              <span aria-hidden="true">←</span>
              <span>Overview</span>
            </button>

            {GROUPS.map((group) => (
              <div key={group}>
                <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                  {group}
                </div>
                <ul className="space-y-1 border-l border-white/[0.08]">
                  {DOC_SECTIONS.filter((s) => s.group === group).map((s) => {
                    const active = s.id === current.id;
                    return (
                      <li key={s.id}>
                        <button
                          type="button"
                          onClick={() => selectAndScroll(s.id)}
                          className={`-ml-px block w-full border-l-2 py-2 pl-4 text-left text-sm transition-colors ${
                            active
                              ? 'border-[#00b91e] font-semibold text-[#00b91e]'
                              : 'border-transparent text-zinc-400 hover:border-white/25 hover:text-white'
                          }`}
                        >
                          {s.title}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </aside>

        {/* Main Docs Content */}
        <article className="min-w-0 flex-1 px-6 py-12 sm:px-12 lg:px-16">
          <div className="mx-auto max-w-4xl">
            <div className="mb-3 flex items-center gap-2 font-mono text-xs text-zinc-500">
              <span>Docs</span>
              <span>/</span>
              <span>{current.group}</span>
              <span>/</span>
              <span className="text-[#00b91e]">{current.title}</span>
            </div>

            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              {current.title}
            </h1>
            <p className="mt-4 border-b border-white/[0.08] pb-8 text-base sm:text-lg leading-relaxed text-zinc-400">
              {current.description}
            </p>

            <div className="pt-10">{current.render(copy, copiedId)}</div>

            {/* Clean Architectural Prev / Next Hairline Grid */}
            <div className="mt-16 grid grid-cols-1 border border-white/[0.08] sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
              {prev ? (
                <button
                  type="button"
                  onClick={() => selectAndScroll(prev.id)}
                  className="p-6 text-left transition-colors hover:bg-white/[0.02]"
                >
                  <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                    ← Previous
                  </div>
                  <div className="mt-1.5 text-base font-semibold text-white">{prev.title}</div>
                </button>
              ) : (
                <div className="hidden sm:block" />
              )}

              {next && (
                <button
                  type="button"
                  onClick={() => selectAndScroll(next.id)}
                  className="p-6 text-right transition-colors hover:bg-white/[0.02]"
                >
                  <div className="font-mono text-xs uppercase tracking-wider text-[#00b91e]">
                    Next →
                  </div>
                  <div className="mt-1.5 text-base font-semibold text-white">{next.title}</div>
                </button>
              )}
            </div>
          </div>
        </article>

        {/* Desktop Right Rail */}
        <aside className="hidden w-64 shrink-0 border-l border-white/[0.08] px-8 py-12 lg:block xl:w-72">
          <div className="sticky top-24 space-y-8">
            {current.headings && current.headings.length > 0 && (
              <div>
                <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                  On this page
                </div>
                <ul className="space-y-2.5 border-l border-white/[0.08] text-sm">
                  {current.headings.map((h) => (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        className="-ml-px block border-l-2 border-transparent pl-4 text-zinc-400 transition-colors hover:border-[#00b91e] hover:text-white"
                      >
                        {h.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="border-t border-white/[0.08] pt-6 text-sm">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                Resources
              </div>
              <ul className="mt-3 space-y-2.5 text-zinc-400">
                <li>
                  <a
                    href={REPO_META.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between hover:text-white"
                  >
                    <span>GitHub Repository</span>
                    <span>↗</span>
                  </a>
                </li>
                <li>
                  <a
                    href={REPO_META.pypiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between hover:text-white"
                  >
                    <span>PyPI Package</span>
                    <span>↗</span>
                  </a>
                </li>
                <li>
                  <a
                    href={REPO_META.architectureUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between hover:text-white"
                  >
                    <span>Architecture Guide</span>
                    <span>↗</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default DocsPage;
