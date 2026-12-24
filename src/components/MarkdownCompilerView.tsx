import { Check, Copy, Download, Eye, FileCode2, FolderCode } from 'lucide-react';
import { motion } from 'motion/react';
import { Fragment, ReactNode, useMemo, useState } from 'react';
import {
  COMPILER_PRESET_LABELS,
  COMPILER_SECTION_LABELS,
  UI_COPY
} from '../data/i18n';
import {
  CompilerOptions,
  CompilerPresetId,
  CompilerSectionId,
  Locale
} from '../data/types';
import {
  ALL_SECTIONS_ENABLED,
  PRESET_SECTION_MAP,
  compileAiReadyMarkdown,
  computeMarkdownMetrics,
  downloadTextFile
} from '../utils/markdownCompiler';
import { safeCopyToClipboard } from '../utils/projectHandoffCompiler';
import { SubTabTransition } from './BrandMotion';
import { ProjectHandoffPanel } from './ProjectHandoffPanel';

interface MarkdownCompilerViewProps {
  locale: Locale;
  options: CompilerOptions;
  selectedMcpIds: string[];
  onChangeOptions: (next: CompilerOptions) => void;
  onNotify: (msg: string) => void;
}

const SECTION_ORDER: CompilerSectionId[] = [
  'frontmatter',
  'ai_directives',
  'executive_architecture',
  'mcp_screenwriting_memory',
  'mcp_visual_storyboard',
  'mcp_blender_comfyui_video',
  'mcp_audio_post_virtual',
  'pro_tools_matrix',
  'reddit_field_notes',
  'character_consistency_sop',
  'reference_pipelines',
  'mcp_json_config'
];

const PRESET_ORDER: CompilerPresetId[] = [
  'full_zero_omission',
  'screenwriting_memory',
  'visual_consistency',
  'blender_comfyui_video'
];

function renderInlineFormatting(text: string): ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded bg-[#181E2A] text-[#7CE0FA] font-mono text-[12px]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[#EDF0F7]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

function SafeMarkdownPreview({ markdown }: { markdown: string }) {
  const blocks = useMemo(() => {
    const lines = markdown.split('\n');
    const elements: ReactNode[] = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // YAML Frontmatter block
      if (i === 0 && line.trim() === '---') {
        const fmLines: string[] = [];
        i++;
        while (i < lines.length && lines[i].trim() !== '---') {
          fmLines.push(lines[i]);
          i++;
        }
        i++;
        elements.push(
          <pre
            key={`fm-${i}`}
            className="bg-[#11141A] border border-[#293244] rounded-md p-4 text-xs font-mono text-[#9CA6BA] overflow-x-auto"
          >
            {fmLines.join('\n')}
          </pre>
        );
        continue;
      }

      // Fenced code block (supports dynamic 3+ backtick lengths for nested markdown)
      const fenceMatch = line.trim().match(/^(`{3,})(.*)$/);
      if (fenceMatch) {
        const fenceStr = fenceMatch[1];
        const lang = fenceMatch[2].trim();
        const closePattern = new RegExp(`^\\s*${fenceStr}\\s*$`);
        const codeLines: string[] = [];
        i++;
        while (i < lines.length && !closePattern.test(lines[i])) {
          codeLines.push(lines[i]);
          i++;
        }
        i++;
        elements.push(
          <div key={`code-${i}`} className="border border-[#293244] rounded-md overflow-hidden">
            {lang && (
              <div className="px-3 py-1 bg-[#141925] border-b border-[#293244] text-[11px] font-mono text-[#7F8BA3]">
                {lang}
              </div>
            )}
            <pre className="bg-[#11141A] p-4 text-xs font-mono text-[#D2DAE8] overflow-x-auto leading-relaxed">
              {codeLines.join('\n')}
            </pre>
          </div>
        );
        continue;
      }

      // Markdown table
      if (line.trim().startsWith('|') && i + 1 < lines.length && lines[i + 1].includes('---')) {
        const headerCells = line
          .trim()
          .split('|')
          .slice(1, -1)
          .map((c) => c.trim());
        i += 2;
        const rows: string[][] = [];
        while (i < lines.length && lines[i].trim().startsWith('|')) {
          rows.push(
            lines[i]
              .trim()
              .split('|')
              .slice(1, -1)
              .map((c) => c.trim())
          );
          i++;
        }
        elements.push(
          <div key={`tbl-${i}`} className="overflow-x-auto border border-[#293244] rounded-md">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#141925] border-b border-[#293244] text-[#9CA6BA]">
                  {headerCells.map((h, hi) => (
                    <th key={hi} className="py-2.5 px-3 font-semibold whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E2533]">
                {rows.map((r, ri) => (
                  <tr key={ri} className="hover:bg-[#141925]/60">
                    {r.map((cell, ci) => (
                      <td key={ci} className="py-2.5 px-3 text-[#C7D0E0] align-top">
                        {renderInlineFormatting(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        continue;
      }

      // Headings
      if (line.startsWith('# ')) {
        elements.push(
          <h1 key={`h1-${i}`} className="text-2xl font-semibold text-[#EDF0F7] pt-2">
            {line.slice(2)}
          </h1>
        );
        i++;
        continue;
      }
      if (line.startsWith('## ')) {
        elements.push(
          <h2
            key={`h2-${i}`}
            className="text-lg font-semibold text-[#7CE0FA] pt-6 pb-2 border-b border-[#293244]"
          >
            {line.slice(3)}
          </h2>
        );
        i++;
        continue;
      }
      if (line.startsWith('### ')) {
        elements.push(
          <h3 key={`h3-${i}`} className="text-base font-semibold text-[#EDF0F7] pt-4">
            {line.slice(4)}
          </h3>
        );
        i++;
        continue;
      }

      // Blockquote
      if (line.startsWith('> ')) {
        elements.push(
          <blockquote
            key={`bq-${i}`}
            className="bg-[#151A25] border border-[#293244] rounded-md p-4 text-sm text-[#C7D0E0] leading-relaxed"
          >
            {renderInlineFormatting(line.slice(2))}
          </blockquote>
        );
        i++;
        continue;
      }

      // Bullet list
      if (line.trimStart().startsWith('- ')) {
        const items: { indent: boolean; text: string }[] = [];
        while (i < lines.length && lines[i].trimStart().startsWith('- ')) {
          items.push({
            indent: lines[i].startsWith('  '),
            text: lines[i].trimStart().slice(2)
          });
          i++;
        }
        elements.push(
          <ul key={`ul-${i}`} className="space-y-1.5 text-sm text-[#B8C1D4] list-disc ps-5">
            {items.map((item, idx) => (
              <li
                key={idx}
                className={`leading-relaxed ${item.indent ? 'ms-5 text-[#9CA6BA]' : ''}`}
              >
                {renderInlineFormatting(item.text)}
              </li>
            ))}
          </ul>
        );
        continue;
      }

      // Numbered list
      if (/^\d+\.\s/.test(line.trim())) {
        const items: string[] = [];
        while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
          items.push(lines[i].trim().replace(/^\d+\.\s/, ''));
          i++;
        }
        elements.push(
          <ol key={`ol-${i}`} className="space-y-1.5 text-sm text-[#B8C1D4] list-decimal ps-5">
            {items.map((item, idx) => (
              <li key={idx} className="leading-relaxed">
                {renderInlineFormatting(item)}
              </li>
            ))}
          </ol>
        );
        continue;
      }

      if (line.trim() === '') {
        i++;
        continue;
      }

      elements.push(
        <p key={`p-${i}`} className="text-sm text-[#B8C1D4] leading-relaxed">
          {renderInlineFormatting(line)}
        </p>
      );
      i++;
    }

    return elements;
  }, [markdown]);

  return (
    <div dir="ltr" className="p-6 md:p-8 space-y-4 bg-[#0D1017] overflow-y-auto max-h-[760px]">
      {blocks}
    </div>
  );
}

export function MarkdownCompilerView({
  locale,
  options,
  selectedMcpIds,
  onChangeOptions,
  onNotify
}: MarkdownCompilerViewProps) {
  const copy = UI_COPY[locale];
  const [compilerMode, setCompilerMode] = useState<'dossier' | 'handoff'>('dossier');
  const [viewMode, setViewMode] = useState<'raw' | 'preview'>('raw');

  const compiledMd = useMemo(
    () => compileAiReadyMarkdown(options, selectedMcpIds),
    [options, selectedMcpIds]
  );

  const metrics = useMemo(() => computeMarkdownMetrics(compiledMd), [compiledMd]);

  const isZeroOmission =
    Object.values(options.sections).every(Boolean) &&
    options.includeAllMcpSnippets &&
    options.includeSystemPrompt &&
    options.includeSelectedJsonConfig;

  const applyPreset = (preset: CompilerPresetId) => {
    onChangeOptions({
      ...options,
      preset,
      sections: { ...PRESET_SECTION_MAP[preset] },
      includeSystemPrompt: true,
      includeSelectedJsonConfig: true,
      includeAllMcpSnippets: preset === 'full_zero_omission' ? true : options.includeAllMcpSnippets
    });
  };

  const toggleSection = (sectionId: CompilerSectionId) => {
    const nextSections = {
      ...options.sections,
      [sectionId]: !options.sections[sectionId]
    };
    const allEnabled = Object.values(nextSections).every(Boolean);
    onChangeOptions({
      ...options,
      preset: allEnabled ? 'full_zero_omission' : options.preset,
      sections: nextSections
    });
  };

  const restoreFullZeroOmission = () => {
    onChangeOptions({
      ...options,
      preset: 'full_zero_omission',
      sections: { ...ALL_SECTIONS_ENABLED },
      includeSystemPrompt: true,
      includeSelectedJsonConfig: true,
      includeAllMcpSnippets: true
    });
  };

  const handleCopy = async () => {
    const ok = await safeCopyToClipboard(compiledMd);
    onNotify(
      ok
        ? copy.copiedToast
        : locale === 'fa'
          ? 'کپی خودکار مسدود شد؛ از دکمه دانلود استفاده کنید'
          : 'Clipboard blocked; please use the Download button'
    );
  };

  const handleDownload = () => {
    const suffix =
      options.preset === 'full_zero_omission' ? 'master-dossier' : options.preset.replace(/_/g, '-');
    downloadTextFile(`exorift-ai-filmmaking-${suffix}.md`, compiledMd);
    onNotify(copy.downloadedToast);
  };

  return (
    <div className="space-y-6">
      {/* Studio Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#293244] pb-4">
        <div
          role="tablist"
          aria-label={locale === 'fa' ? 'حالت کامپایلر' : 'Compiler mode'}
          className="inline-flex items-center gap-1 p-1 bg-[#171B24] border border-[#293244] rounded-lg"
        >
          <button
            type="button"
            role="tab"
            aria-selected={compilerMode === 'dossier'}
            onClick={() => setCompilerMode('dossier')}
            className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              compilerMode === 'dossier' ? 'text-[#0B0E14]' : 'text-[#A1ACC4] hover:text-[#EDF1FA]'
            }`}
          >
            {compilerMode === 'dossier' && (
              <motion.span
                layoutId="compiler-mode-pill"
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 rounded-md brand-gradient-bg"
              />
            )}
            <FileCode2 className="relative z-10 w-4 h-4 shrink-0" />
            <span className="relative z-10">
              {locale === 'fa' ? 'مستند تحقیقاتی MCP' : 'MCP Research Dossier'}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={compilerMode === 'handoff'}
            onClick={() => setCompilerMode('handoff')}
            className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              compilerMode === 'handoff' ? 'text-[#0B0E14]' : 'text-[#A1ACC4] hover:text-[#EDF1FA]'
            }`}
          >
            {compilerMode === 'handoff' && (
              <motion.span
                layoutId="compiler-mode-pill"
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 rounded-md brand-gradient-bg"
              />
            )}
            <FolderCode className="relative z-10 w-4 h-4 shrink-0" />
            <span className="relative z-10">
              {locale === 'fa' ? 'تحویل کامل پروژه ExOrifT' : 'Full Project Handoff'}
            </span>
          </button>
        </div>

        <span className="text-xs text-[#7F8BA3] font-mono">
          {compilerMode === 'handoff' ? 'exorift-full-project-handoff.md' : 'exorift-ai-filmmaking-master-dossier.md'}
        </span>
      </div>

      <SubTabTransition tabKey={compilerMode}>
        {compilerMode === 'handoff' ? (
          <ProjectHandoffPanel
            locale={locale}
            onNotify={onNotify}
            renderPreview={(md) => <SafeMarkdownPreview markdown={md} />}
          />
        ) : (
          <div className="space-y-6">
      {/* Compiler Header */}
      <section className="bg-[#171B24] border border-[#293244] rounded-lg p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className={isZeroOmission ? 'text-[#22C55E] font-medium' : 'text-[#46D3F6] font-medium'}>
              {isZeroOmission ? copy.zeroOmissionActive : copy.customSubsetActive}
            </span>
            <span aria-hidden="true" className="text-[#3A455C]">·</span>
            <span className="text-[#9CA6BA] font-mono">en-US · UTF-8 Markdown (.md)</span>
          </div>
          <h2 className="text-lg md:text-xl font-semibold text-[#EDF0F7]">{copy.compilerTitle}</h2>
          <p className="text-sm text-[#9CA6BA] leading-relaxed">{copy.compilerSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#181E2A] hover:bg-[#222A3B] border border-[#293244] text-sm font-medium text-[#EDF0F7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Copy className="w-4 h-4" />
            <span>{copy.copyMarkdown}</span>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md brand-gradient-bg text-[#0B0E14] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{copy.downloadMarkdown}</span>
          </button>
        </div>
      </section>

      {/* Main Split: Controls + Output Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar Controls */}
        <aside className="lg:col-span-4 space-y-5">
          {/* Presets */}
          <div className="bg-[#171B24] border border-[#293244] rounded-lg p-5 space-y-3">
            <h3 className="text-xs font-semibold text-[#9CA6BA]">{copy.presetHeading}</h3>
            <div className="space-y-2">
              {PRESET_ORDER.map((pId) => {
                const active = options.preset === pId && (pId !== 'full_zero_omission' || isZeroOmission);
                const meta = COMPILER_PRESET_LABELS[pId];
                return (
                  <button
                    key={pId}
                    type="button"
                    onClick={() => applyPreset(pId)}
                    className={`w-full text-start p-3 rounded-md border transition-colors cursor-pointer space-y-1 ${
                      active
                        ? 'bg-[#181E2A] border-[#46D3F6]/60'
                        : 'bg-[#0E121A] border-[#1E2533] hover:border-[#334057]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-xs font-semibold ${
                          active ? 'text-[#7CE0FA]' : 'text-[#EDF0F7]'
                        }`}
                      >
                        {locale === 'fa' ? meta.fa : meta.en}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#7F8BA3] leading-relaxed">
                      {locale === 'fa' ? meta.descFa : meta.descEn}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Target Host & Switches */}
          <div className="bg-[#171B24] border border-[#293244] rounded-lg p-5 space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="target-host-select" className="block text-xs font-semibold text-[#9CA6BA]">
                {copy.targetModelLabel}
              </label>
              <select
                id="target-host-select"
                value={options.targetModelHint}
                onChange={(e) =>
                  onChangeOptions({
                    ...options,
                    targetModelHint: e.target.value as CompilerOptions['targetModelHint']
                  })
                }
                className="w-full bg-[#11141A] border border-[#293244] rounded-md px-3 py-2 text-xs text-[#EDF0F7] outline-none focus:border-[#46D3F6] cursor-pointer"
                dir="ltr"
              >
                <option value="Universal LLM (Claude / GPT / Gemini)">
                  Universal LLM (Claude / GPT / Gemini)
                </option>
                <option value="Claude Code / Claude Desktop">Claude Code / Claude Desktop</option>
                <option value="Cursor / Coding Agent">Cursor / Coding Agent</option>
              </select>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-[#1E2533]">
              {(
                [
                  ['includeSystemPrompt', copy.includeSystemPromptLabel],
                  ['includeAllMcpSnippets', copy.includePerMcpSnippetsLabel],
                  ['includeSelectedJsonConfig', copy.includeCombinedJsonLabel]
                ] as const
              ).map(([key, label]) => {
                const checked = options[key];
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onChangeOptions({ ...options, [key]: !checked })}
                    className="w-full text-start flex items-start gap-2.5 cursor-pointer group"
                  >
                    <span
                      className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                        checked
                          ? 'bg-[#46D3F6] border-[#46D3F6] text-[#0B0E14]'
                          : 'bg-[#11141A] border-[#334057]'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <span className="text-xs text-[#C7D0E0] group-hover:text-[#EDF0F7] leading-relaxed">
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section Checkboxes */}
          <div className="bg-[#171B24] border border-[#293244] rounded-lg p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-semibold text-[#9CA6BA]">{copy.sectionsHeading}</h3>
              {!isZeroOmission && (
                <button
                  type="button"
                  onClick={restoreFullZeroOmission}
                  className="text-[11px] text-[#46D3F6] hover:text-[#7CE0FA] font-medium cursor-pointer shrink-0"
                >
                  {copy.selectAll}
                </button>
              )}
            </div>

            <div className="space-y-2">
              {SECTION_ORDER.map((sId) => {
                const checked = options.sections[sId];
                const meta = COMPILER_SECTION_LABELS[sId];
                return (
                  <button
                    key={sId}
                    type="button"
                    onClick={() => toggleSection(sId)}
                    className="w-full text-start flex items-center gap-2.5 py-1 cursor-pointer group"
                  >
                    <span
                      className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                        checked
                          ? 'bg-[#46D3F6] border-[#46D3F6] text-[#0B0E14]'
                          : 'bg-[#11141A] border-[#334057]'
                      }`}
                    >
                      {checked && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <span className="text-xs text-[#C7D0E0] group-hover:text-[#EDF0F7]">
                      {locale === 'fa' ? meta.fa : meta.en}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right Output Inspector */}
        <div className="lg:col-span-8 bg-[#171B24] border border-[#293244] rounded-lg overflow-hidden">
          {/* Metrics + Mode Switch Bar */}
          <div className="px-4 py-3 bg-[#131720] border-b border-[#293244] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-0.5 bg-[#11141A] border border-[#293244] rounded-md">
              <button
                type="button"
                onClick={() => setViewMode('raw')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'raw'
                    ? 'bg-[#1E2432] text-[#EDF0F7]'
                    : 'text-[#7F8BA3] hover:text-[#EDF0F7]'
                }`}
              >
                <FileCode2 className="w-3.5 h-3.5" />
                <span>{copy.rawTab}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('preview')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'preview'
                    ? 'bg-[#1E2432] text-[#EDF0F7]'
                    : 'text-[#7F8BA3] hover:text-[#EDF0F7]'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{copy.previewTab}</span>
              </button>
            </div>

            {/* Exact Tabular Metrics */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#9CA6BA] tabular-nums">
              <span>
                {metrics.lines.toLocaleString()} {copy.linesLabel}
              </span>
              <span aria-hidden="true" className="text-[#334057]">·</span>
              <span>
                {metrics.words.toLocaleString()} {copy.wordsLabel}
              </span>
              <span aria-hidden="true" className="text-[#334057]">·</span>
              <span className="text-[#46D3F6]">
                ~{metrics.estimatedTokens.toLocaleString()} {copy.tokensLabel}
              </span>
              <span aria-hidden="true" className="text-[#334057]">·</span>
              <span>{metrics.kb} KB</span>
            </div>
          </div>

          <div className="px-4 py-2 bg-[#141925] border-b border-[#293244] text-xs text-[#9CA6BA]">
            {copy.compilerNotice}
          </div>

          {viewMode === 'raw' ? (
            <pre
              dir="ltr"
              className="p-5 text-xs font-mono text-[#D2DAE8] bg-[#11141A] overflow-auto max-h-[760px] leading-relaxed whitespace-pre-wrap break-words"
            >
              {compiledMd}
            </pre>
          ) : (
            <SafeMarkdownPreview markdown={compiledMd} />
          )}
        </div>
      </div>
          </div>
        )}
      </SubTabTransition>
    </div>
  );
}
