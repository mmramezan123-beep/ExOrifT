import { Check, Copy, ExternalLink, Plus, RotateCcw, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { STAGE_LABELS, UI_COPY } from '../data/i18n';
import { MCP_SERVERS } from '../data/mcpServers';
import { Locale, McpServerEntry, McpTransport, PipelineStage } from '../data/types';

interface McpRegistryViewProps {
  locale: Locale;
  initialStageFilter: PipelineStage | 'all';
  selectedMcpIds: string[];
  onToggleMcpInStack: (id: string) => void;
  onNotify: (msg: string) => void;
}

const TRANSPORTS: McpTransport[] = [
  'Local stdio',
  'Hosted OAuth / HTTP',
  'Editor Plugin + MCP',
  'Hybrid (Local + Cloud)'
];

const STAGES: PipelineStage[] = [
  'screenwriting-memory',
  'visual-storyboard',
  'blender-comfyui-video',
  'audio-post-virtual'
];

export function McpRegistryView({
  locale,
  initialStageFilter,
  selectedMcpIds,
  onToggleMcpInStack,
  onNotify
}: McpRegistryViewProps) {
  const copy = UI_COPY[locale];
  const [query, setQuery] = useState('');
  const [stageFilter, setStageFilter] = useState<PipelineStage | 'all'>(initialStageFilter);
  const [transportFilter, setTransportFilter] = useState<McpTransport | 'all'>('all');
  const [inspected, setInspected] = useState<McpServerEntry | null>(null);

  useEffect(() => {
    setStageFilter(initialStageFilter);
  }, [initialStageFilter]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspected(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MCP_SERVERS.filter((m) => {
      if (stageFilter !== 'all' && m.stage !== stageFilter) return false;
      if (transportFilter !== 'all' && m.transport !== transportFilter) return false;
      if (!q) return true;
      const haystack = [
        m.name,
        m.repo,
        m.category.en,
        m.category.fa,
        m.summary.en,
        m.summary.fa,
        m.workflowRoleEn,
        m.workflowRoleFa,
        ...m.exposedToolsExample,
        ...m.coreCapabilitiesEn
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, stageFilter, transportFilter]);

  const resetFilters = () => {
    setQuery('');
    setStageFilter('all');
    setTransportFilter('all');
  };

  const copySnippet = async (entry: McpServerEntry) => {
    const snippet = JSON.stringify({ mcpServers: { [entry.configKey]: entry.configSnippet } }, null, 2);
    await navigator.clipboard.writeText(snippet);
    onNotify(copy.copiedToast);
  };

  return (
    <div className="space-y-6">
      {/* Toolbar: Search + Stage Filter + Transport Filter */}
      <section className="bg-[#171B24] border border-[#293244] rounded-lg p-4 space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-xl">
            <Search className="w-4 h-4 text-[#6C778D] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              className="w-full bg-[#11141A] border border-[#293244] focus:border-[#46D3F6] rounded-md py-2 ps-10 pe-3 text-sm text-[#EDF0F7] placeholder:text-[#6C778D] outline-none transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label={copy.allTransports}
              value={transportFilter}
              onChange={(e) => setTransportFilter(e.target.value as McpTransport | 'all')}
              className="bg-[#11141A] border border-[#293244] rounded-md px-3 py-2 text-xs text-[#EDF0F7] outline-none focus:border-[#46D3F6] cursor-pointer"
            >
              <option value="all">{copy.allTransports}</option>
              {TRANSPORTS.map((tr) => (
                <option key={tr} value={tr}>
                  {tr}
                </option>
              ))}
            </select>

            {(query || stageFilter !== 'all' || transportFilter !== 'all') && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs text-[#9CA6BA] hover:text-[#EDF0F7] border border-[#293244] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{copy.resetFilters}</span>
              </button>
            )}
          </div>
        </div>

        {/* Stage Segmented Filter Bar */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#1E2533]">
          <button
            type="button"
            onClick={() => setStageFilter('all')}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              stageFilter === 'all'
                ? 'brand-gradient-bg text-[#0B0E14] font-semibold'
                : 'bg-[#181E2A] text-[#9CA6BA] hover:text-[#EDF0F7]'
            }`}
          >
            {copy.allStages} ({MCP_SERVERS.length})
          </button>
          {STAGES.map((st) => {
            const count = MCP_SERVERS.filter((m) => m.stage === st).length;
            const active = stageFilter === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStageFilter(st)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'brand-gradient-bg text-[#0B0E14] font-semibold'
                    : 'bg-[#181E2A] text-[#9CA6BA] hover:text-[#EDF0F7]'
                }`}
              >
                {locale === 'fa' ? STAGE_LABELS[st].shortFa : STAGE_LABELS[st].shortEn} ({count})
              </button>
            );
          })}
        </div>
      </section>

      {/* Results List or Empty State */}
      {filtered.length === 0 ? (
        <div className="bg-[#171B24] border border-[#293244] rounded-lg p-12 text-center space-y-3">
          <h3 className="text-base font-semibold text-[#EDF0F7]">{copy.emptySearchTitle}</h3>
          <p className="text-sm text-[#9CA6BA] max-w-md mx-auto">{copy.emptySearchBody}</p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md brand-gradient-bg text-[#0B0E14] font-semibold text-xs font-semibold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{copy.resetFilters}</span>
          </button>
        </div>
      ) : (
        <div className="border border-[#293244] rounded-lg bg-[#171B24] divide-y divide-[#1E2533]">
          {filtered.map((entry) => {
            const isSelected = selectedMcpIds.includes(entry.id);
            return (
              <article
                key={entry.id}
                className="p-5 md:p-6 hover:bg-[#161B26] transition-colors flex flex-col lg:flex-row lg:items-start justify-between gap-5"
              >
                <div className="space-y-2.5 flex-1 min-w-0">
                  {/* Quiet Unboxed Metadata Line (Zero-Pill Discipline) */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#7F8BA3]">
                    <span className="text-[#46D3F6]">
                      {locale === 'fa' ? STAGE_LABELS[entry.stage].shortFa : STAGE_LABELS[entry.stage].shortEn}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.transport}</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.maturity}</span>
                  </div>

                  {/* Title & Exact GitHub Repo */}
                  <div className="space-y-1">
                    <h3 className="text-base md:text-lg font-semibold text-[#EDF0F7]">
                      {entry.name}
                    </h3>
                    <p className="text-xs font-mono text-[#9CA6BA] break-all" dir="ltr">
                      {entry.repo}
                    </p>
                  </div>

                  {/* Summary */}
                  <p className="text-sm text-[#B8C1D4] leading-relaxed max-w-[74ch]">
                    {locale === 'fa' ? entry.summary.fa : entry.summary.en}
                  </p>

                  {/* Exposed tools inline monospace */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-[#6C778D] pt-1" dir="ltr">
                    {entry.exposedToolsExample.slice(0, 4).map((tool, i) => (
                      <span key={tool} className="inline-flex items-center gap-2">
                        <span className="text-[#9CA6BA]">{tool}()</span>
                        {i < Math.min(entry.exposedToolsExample.length, 4) - 1 && (
                          <span aria-hidden="true">/</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-row lg:flex-col items-center lg:items-end gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleMcpInStack(entry.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#46D3F6]/15 text-[#7CE0FA] border border-[#46D3F6]/40'
                        : 'bg-[#181E2A] hover:bg-[#222A3B] text-[#EDF0F7] border border-[#293244]'
                    }`}
                  >
                    {isSelected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    <span>{isSelected ? copy.inStack : copy.addToStack}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setInspected(entry)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-medium text-[#9CA6BA] hover:text-[#EDF0F7] hover:bg-[#181E2A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{copy.inspectDetails}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Technical Spec Inspector Drawer */}
      <AnimatePresence>
        {inspected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-[2px] flex justify-end"
            onClick={() => setInspected(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={inspected.name}
              initial={{ x: locale === 'fa' ? -36 : 36, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: locale === 'fa' ? -24 : 24, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[#131720] border-s border-[#293244] h-full overflow-y-auto p-6 md:p-8 space-y-6"
            >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#293244]">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#7F8BA3]">
                  <span className="text-[#46D3F6]">{inspected.transport}</span>
                  <span aria-hidden="true">·</span>
                  <span>{inspected.maturity}</span>
                </div>
                <h2 className="text-xl font-semibold text-[#EDF0F7]">{inspected.name}</h2>
                <a
                  href={inspected.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#9CA6BA] hover:text-[#46D3F6] transition-colors"
                  dir="ltr"
                >
                  <span>{inspected.repo}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <button
                type="button"
                onClick={() => setInspected(null)}
                aria-label={copy.closeDrawer}
                className="p-2 rounded-md text-[#9CA6BA] hover:text-[#EDF0F7] hover:bg-[#181E2A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-5 text-sm">
              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold text-[#9CA6BA]">{copy.workflowRoleLabel}</h3>
                <p className="text-[#EDF0F7] leading-relaxed">
                  {locale === 'fa' ? inspected.workflowRoleFa : inspected.workflowRoleEn}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-semibold text-[#9CA6BA]">{copy.capabilitiesLabel}</h3>
                <ul className="space-y-2 text-[#C7D0E0] list-disc ps-5">
                  {(locale === 'fa' ? inspected.coreCapabilitiesFa : inspected.coreCapabilitiesEn).map((c) => (
                    <li key={c} className="leading-relaxed">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-semibold text-[#9CA6BA]">{copy.exposedToolsLabel}</h3>
                <div className="bg-[#11141A] border border-[#293244] rounded-md p-3.5 font-mono text-xs text-[#46D3F6] leading-relaxed" dir="ltr">
                  {inspected.exposedToolsExample.join('  ·  ')}
                </div>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold text-[#D97706]">{copy.caveatsLabel}</h3>
                <p className="text-[#C7D0E0] leading-relaxed">
                  {locale === 'fa' ? inspected.caveatsFa : inspected.caveatsEn}
                </p>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xs font-semibold text-[#9CA6BA]">{copy.pairingLabel}</h3>
                <p className="text-xs font-mono text-[#EDF0F7]" dir="ltr">
                  {inspected.recommendedPairing.join('  +  ')}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs font-semibold text-[#9CA6BA]">{copy.configSnippetLabel}</h3>
                  <button
                    type="button"
                    onClick={() => copySnippet(inspected)}
                    className="inline-flex items-center gap-1.5 text-xs text-[#46D3F6] hover:text-[#7CE0FA] cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copy.copySnippet}</span>
                  </button>
                </div>
                <pre
                  dir="ltr"
                  className="bg-[#11141A] border border-[#293244] rounded-md p-4 text-xs font-mono text-[#D2DAE8] overflow-x-auto"
                >
                  {JSON.stringify({ mcpServers: { [inspected.configKey]: inspected.configSnippet } }, null, 2)}
                </pre>
              </div>

              <div className="pt-3 border-t border-[#293244] flex items-center justify-between gap-3">
                <span className="text-xs text-[#6C778D] font-mono" dir="ltr">
                  {inspected.sources.join(' · ')}
                </span>
                <button
                  type="button"
                  onClick={() => onToggleMcpInStack(inspected.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 ${
                    selectedMcpIds.includes(inspected.id)
                      ? 'bg-[#1E2432] text-[#7CE0FA] border border-[#46D3F6]/40'
                      : 'brand-gradient-bg text-[#0B0E14]'
                  }`}
                >
                  {selectedMcpIds.includes(inspected.id) ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{copy.inStack}</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span>{copy.addToStack}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
