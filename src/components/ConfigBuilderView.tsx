import { Check, Copy, Download, FileCode2 } from 'lucide-react';
import { useMemo } from 'react';
import { STAGE_LABELS, UI_COPY } from '../data/i18n';
import { MCP_SERVERS } from '../data/mcpServers';
import { Locale, PipelineStage } from '../data/types';
import { buildMcpClientConfigJson, downloadTextFile } from '../utils/markdownCompiler';

interface ConfigBuilderViewProps {
  locale: Locale;
  selectedMcpIds: string[];
  onToggleMcp: (id: string) => void;
  onSetSelection: (ids: string[]) => void;
  onOpenCompiler: () => void;
  onNotify: (msg: string) => void;
}

const STAGE_ORDER: PipelineStage[] = [
  'screenwriting-memory',
  'visual-storyboard',
  'blender-comfyui-video',
  'audio-post-virtual'
];

export const RECOMMENDED_STACK_IDS = [
  'screenplaywriter-mcp',
  'scriptbreak',
  'obsidian-memory-mcp',
  'dramacanvas-mcp',
  'mcp-for-blender',
  'comfyui-mcp-artokun',
  'fal-mcp-server',
  'kling-official-mcp',
  'elevenlabs-mcp',
  'davinci-resolve-mcp'
];

export function ConfigBuilderView({
  locale,
  selectedMcpIds,
  onToggleMcp,
  onSetSelection,
  onOpenCompiler,
  onNotify
}: ConfigBuilderViewProps) {
  const copy = UI_COPY[locale];

  const jsonOutput = useMemo(
    () => buildMcpClientConfigJson(selectedMcpIds, false),
    [selectedMcpIds]
  );

  const handleCopyJson = async () => {
    await navigator.clipboard.writeText(jsonOutput);
    onNotify(copy.copiedToast);
  };

  const handleDownloadJson = () => {
    downloadTextFile('claude_desktop_config.json', jsonOutput, 'application/json;charset=utf-8');
    onNotify(copy.downloadedToast);
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#171B24] border border-[#293244] rounded-lg p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <h2 className="text-lg md:text-xl font-semibold text-[#EDF0F7]">{copy.builderTitle}</h2>
          <p className="text-sm text-[#9CA6BA] leading-relaxed">{copy.builderSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onSetSelection(RECOMMENDED_STACK_IDS)}
            className="px-3.5 py-2 rounded-md brand-gradient-bg text-[#0B0E14] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.selectRecommended}
          </button>
          <button
            type="button"
            onClick={() => onSetSelection(MCP_SERVERS.map((m) => m.id))}
            className="px-3.5 py-2 rounded-md bg-[#181E2A] hover:bg-[#222A3B] border border-[#293244] text-[#EDF0F7] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.selectAll}
          </button>
          <button
            type="button"
            onClick={() => onSetSelection([])}
            className="px-3.5 py-2 rounded-md text-[#9CA6BA] hover:text-[#EDF0F7] border border-[#293244] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copy.clearSelection}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Server Checklist by Stage */}
        <div className="lg:col-span-6 space-y-5">
          {STAGE_ORDER.map((stage) => {
            const items = MCP_SERVERS.filter((m) => m.stage === stage);
            return (
              <section
                key={stage}
                className="bg-[#171B24] border border-[#293244] rounded-lg overflow-hidden"
              >
                <div className="px-4 py-3 bg-[#131720] border-b border-[#293244] flex items-center justify-between gap-2">
                  <h3 className="text-xs font-semibold text-[#EDF0F7]">
                    {locale === 'fa' ? STAGE_LABELS[stage].fa : STAGE_LABELS[stage].en}
                  </h3>
                  <span className="text-xs font-mono text-[#6C778D] tabular-nums">
                    {items.filter((i) => selectedMcpIds.includes(i.id)).length}/{items.length}
                  </span>
                </div>

                <div className="divide-y divide-[#1E2533]">
                  {items.map((item) => {
                    const checked = selectedMcpIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onToggleMcp(item.id)}
                        className="w-full text-start px-4 py-3 hover:bg-[#161C28] transition-colors flex items-start gap-3 cursor-pointer"
                      >
                        <span
                          className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                            checked
                              ? 'bg-[#46D3F6] border-[#46D3F6] text-[#0B0E14]'
                              : 'border-[#334057] bg-[#11141A]'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3 stroke-[3]" />}
                        </span>
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-medium text-[#EDF0F7] truncate">
                              {item.name}
                            </span>
                            <span className="text-[11px] font-mono text-[#7F8BA3] shrink-0">
                              {item.transport}
                            </span>
                          </div>
                          <p className="text-xs font-mono text-[#6C778D] truncate" dir="ltr">
                            {item.repo}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        {/* Right: Live JSON Config Output */}
        <div className="lg:col-span-6 lg:sticky lg:top-20 bg-[#171B24] border border-[#293244] rounded-lg overflow-hidden">
          <div className="px-4 py-3 bg-[#131720] border-b border-[#293244] flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-xs font-mono text-[#EDF0F7]" dir="ltr">
                claude_desktop_config.json
              </p>
              <p className="text-[11px] text-[#7F8BA3] tabular-nums">
                {selectedMcpIds.length} {copy.selectedStackCount}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyJson}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#181E2A] hover:bg-[#222A3B] border border-[#293244] text-xs text-[#EDF0F7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copy.copyJson}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadJson}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#181E2A] hover:bg-[#222A3B] border border-[#293244] text-xs text-[#EDF0F7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{copy.downloadJson}</span>
              </button>
            </div>
          </div>

          <pre
            dir="ltr"
            className="p-5 text-xs font-mono text-[#D2DAE8] bg-[#11141A] overflow-auto max-h-[600px] leading-relaxed"
          >
            {jsonOutput}
          </pre>

          <div className="px-4 py-3 bg-[#131720] border-t border-[#293244] flex items-center justify-between gap-3">
            <span className="text-xs text-[#7F8BA3]">
              {locale === 'fa'
                ? 'این انتخاب به‌طور خودکار در بخش ۱۰ فایل MD نیز اعمال می‌شود.'
                : 'Selection syncs automatically into Section 10 of your compiled .md dossier.'}
            </span>
            <button
              type="button"
              onClick={onOpenCompiler}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md brand-gradient-bg text-[#0B0E14] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileCode2 className="w-3.5 h-3.5" />
              <span>{copy.openCompilerWithStack}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
