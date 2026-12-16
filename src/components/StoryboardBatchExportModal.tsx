import { Copy, Download, FileCode2, FileJson2, Sparkles, Terminal, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { Locale } from '../data/types';
import { computeMarkdownMetrics, downloadTextFile } from '../utils/markdownCompiler';
import {
  BatchExportFormat,
  BatchExportSettings,
  StoryboardProjectState,
  createDefaultBatchSettings,
  extractLoraFromAnchor,
  generateBatchExportContent,
  getFluxResolution,
  getMidjourneyAspect
} from '../utils/storyboardBatchExporter';

interface StoryboardBatchExportModalProps {
  locale: Locale;
  project: StoryboardProjectState;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

const FORMAT_TABS: {
  id: BatchExportFormat;
  labelEn: string;
  labelFa: string;
  icon: typeof FileJson2;
}[] = [
  { id: 'unified-json', labelEn: 'Unified JSON (ComfyUI + MJ)', labelFa: 'JSON جامع (ComfyUI + MJ)', icon: FileJson2 },
  { id: 'comfyui-api-json', labelEn: 'ComfyUI API JSON', labelFa: 'JSON آماده ComfyUI API', icon: Terminal },
  { id: 'midjourney-batch', labelEn: 'Midjourney Batch', labelFa: 'پرامپت دسته‌ای Midjourney', icon: Sparkles },
  { id: 'markdown-dossier', labelEn: 'Markdown Snippet (.md)', labelFa: 'سند کامل Markdown (.md)', icon: FileCode2 }
];

export function StoryboardBatchExportModal({
  locale,
  project,
  onClose,
  onNotify
}: StoryboardBatchExportModalProps) {
  const [settings, setSettings] = useState<BatchExportSettings>(() =>
    createDefaultBatchSettings(project.characterAnchor)
  );

  // Sync extracted LoRA filename when modal opens for a different preset
  useEffect(() => {
    const parsed = extractLoraFromAnchor(project.characterAnchor);
    setSettings((prev) => ({
      ...prev,
      comfyLoraFile: parsed.file,
      comfyLoraStrength: parsed.strength
    }));
  }, [project.characterAnchor]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const exported = useMemo(
    () => generateBatchExportContent(project, settings),
    [project, settings]
  );

  const metrics = useMemo(
    () => computeMarkdownMetrics(exported.content),
    [exported.content]
  );

  const fluxRes = getFluxResolution(project.aspectRatio);
  const mjAr = getMidjourneyAspect(project.aspectRatio);

  const handleVersionChange = (nextVersion: 'v7' | 'v6.1') => {
    setSettings((prev) => ({
      ...prev,
      mjVersion: nextVersion,
      mjRefWeight: nextVersion === 'v7' ? 250 : 85
    }));
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(exported.content);
    onNotify(
      locale === 'fa'
        ? 'خروجی دسته‌ای در کلیپ‌بورد کپی شد'
        : 'Batch export copied to clipboard'
    );
  };

  const handleDownload = () => {
    downloadTextFile(exported.filename, exported.content, exported.mimeType);
    onNotify(
      locale === 'fa'
        ? `فایل ${exported.filename} دانلود شد`
        : `Downloaded ${exported.filename}`
    );
  };

  const showMidjourneyControls = settings.format !== 'comfyui-api-json';
  const showComfyControls = settings.format !== 'midjourney-batch';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16 }}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="ComfyUI and Midjourney Batch Prompt Exporter"
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 8 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[1260px] max-h-[92vh] bg-[#131720] border border-[#293244] rounded-lg flex flex-col overflow-hidden"
      >
        {/* Top Modal Header */}
        <div className="px-5 py-4 bg-[#171B24] border-b border-[#293244] flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#7F8BA3]">
              <span className="text-[#46D3F6] font-medium">
                {locale === 'fa' ? 'خروجی دسته‌ای همه فریم‌ها' : 'Batch Frame Prompt Exporter'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {project.shots.length} {locale === 'fa' ? 'فریم' : 'frames'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">
                Flux {fluxRes.width}x{fluxRes.height} / MJ --ar {mjAr}
              </span>
            </div>
            <h2 className="text-base md:text-lg font-semibold text-[#EDF0F7]">
              {locale === 'fa'
                ? 'صادرات ساختاری پرامپت‌های استوری‌بورد برای ComfyUI و Midjourney'
                : 'Structured ComfyUI (Flux/LoRA API) & Midjourney Batch Export'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={locale === 'fa' ? 'بستن' : 'Close'}
            className="p-2 rounded-md text-[#9CA6BA] hover:text-[#EDF0F7] hover:bg-[#181E2A] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Format Selector Tabs */}
        <div className="px-5 py-3 bg-[#0D1017] border-b border-[#293244] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {FORMAT_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = settings.format === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSettings((prev) => ({ ...prev, format: tab.id }))}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'brand-gradient-bg text-[#0B0E14] font-semibold'
                      : 'bg-[#151A25] text-[#9CA6BA] hover:text-[#EDF0F7] border border-[#293244]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{locale === 'fa' ? tab.labelFa : tab.labelEn}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#181E2A] hover:bg-[#222A3B] border border-[#293244] text-xs font-medium text-[#EDF0F7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{locale === 'fa' ? 'کپی خروجی' : 'Copy Snippet'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-md brand-gradient-bg text-[#0B0E14] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{locale === 'fa' ? 'دانلود فایل' : 'Download'}</span>
            </button>
          </div>
        </div>

        {/* Body Split: Export Parameters (Left) + Live Code Output (Right) */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          {/* Parameters Column */}
          <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-e border-[#293244] bg-[#11151E] p-5 overflow-y-auto space-y-5">
            {/* Seed & Continuity Policy */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-[#9CA6BA]">
                {locale === 'fa' ? 'تنظیمات Seed و پیوستگی' : 'Seed & Continuity Policy'}
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-[11px] text-[#7F8BA3]">
                    {locale === 'fa' ? 'Seed پایه' : 'Base Seed'}
                  </label>
                  <input
                    type="number"
                    value={settings.baseSeed}
                    onChange={(e) =>
                      setSettings((s) => ({
                        ...s,
                        baseSeed: Math.max(0, Number.parseInt(e.target.value, 10) || 0)
                      }))
                    }
                    className="w-full bg-[#11141A] border border-[#293244] rounded-md px-2.5 py-1.5 text-xs font-mono tabular-nums text-[#EDF0F7] outline-none focus:border-[#46D3F6]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] text-[#7F8BA3]">
                    {locale === 'fa' ? 'حالت Seed فریم‌ها' : 'Per-Shot Seed'}
                  </label>
                  <select
                    value={settings.seedMode}
                    onChange={(e) =>
                      setSettings((s) => ({
                        ...s,
                        seedMode: e.target.value as 'locked' | 'incremental'
                      }))
                    }
                    className="w-full bg-[#11141A] border border-[#293244] rounded-md px-2.5 py-1.5 text-xs font-mono text-[#EDF0F7] outline-none"
                  >
                    <option value="locked">Locked (Same)</option>
                    <option value="incremental">Incremental (+1)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Midjourney Parameters */}
            {showMidjourneyControls && (
              <div className="space-y-3 pt-4 border-t border-[#1E2533]">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs font-semibold text-[#46D3F6]">
                    {locale === 'fa' ? 'پارامترهای Midjourney' : 'Midjourney Parameters'}
                  </h3>
                  <div className="inline-flex items-center p-0.5 bg-[#11141A] border border-[#293244] rounded-md">
                    <button
                      type="button"
                      onClick={() => handleVersionChange('v7')}
                      className={`px-2 py-0.5 rounded text-[11px] font-mono cursor-pointer ${
                        settings.mjVersion === 'v7'
                          ? 'bg-[#1D2434] text-[#7CE0FA]'
                          : 'text-[#7F8BA3] hover:text-[#EDF0F7]'
                      }`}
                    >
                      V7 (--oref)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleVersionChange('v6.1')}
                      className={`px-2 py-0.5 rounded text-[11px] font-mono cursor-pointer ${
                        settings.mjVersion === 'v6.1'
                          ? 'bg-[#1D2434] text-[#7CE0FA]'
                          : 'text-[#7F8BA3] hover:text-[#EDF0F7]'
                      }`}
                    >
                      V6.1 (--cref)
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] text-[#7F8BA3]">
                    {settings.mjVersion === 'v7'
                      ? 'Omni-Reference URL (--oref)'
                      : 'Character Ref URL (--cref)'}
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={settings.mjRefUrl}
                    onChange={(e) => setSettings((s) => ({ ...s, mjRefUrl: e.target.value }))}
                    className="w-full bg-[#11141A] border border-[#293244] rounded-md px-2.5 py-1.5 text-xs font-mono text-[#EDF0F7] outline-none focus:border-[#46D3F6]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-[11px] text-[#7F8BA3]">
                      {settings.mjVersion === 'v7' ? 'Omni Weight (--ow 0-1000)' : 'Char Weight (--cw 0-100)'}
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={settings.mjVersion === 'v7' ? 1000 : 100}
                      value={settings.mjRefWeight}
                      onChange={(e) =>
                        setSettings((s) => ({
                          ...s,
                          mjRefWeight: Number.parseInt(e.target.value, 10) || 0
                        }))
                      }
                      className="w-full bg-[#11141A] border border-[#293244] rounded-md px-2.5 py-1.5 text-xs font-mono tabular-nums text-[#EDF0F7] outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[11px] text-[#7F8BA3]">Style Weight (--sw)</label>
                    <input
                      type="number"
                      min={0}
                      max={1000}
                      value={settings.mjSwWeight}
                      onChange={(e) =>
                        setSettings((s) => ({
                          ...s,
                          mjSwWeight: Number.parseInt(e.target.value, 10) || 0
                        }))
                      }
                      className="w-full bg-[#11141A] border border-[#293244] rounded-md px-2.5 py-1.5 text-xs font-mono tabular-nums text-[#EDF0F7] outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] text-[#7F8BA3]">
                    Style Reference URL or Code (--sref)
                  </label>
                  <input
                    type="text"
                    dir="ltr"
                    value={settings.mjSrefUrl}
                    onChange={(e) => setSettings((s) => ({ ...s, mjSrefUrl: e.target.value }))}
                    className="w-full bg-[#11141A] border border-[#293244] rounded-md px-2.5 py-1.5 text-xs font-mono text-[#EDF0F7] outline-none focus:border-[#46D3F6]"
                  />
                </div>

                <div className="space-y-2 pt-1">
                  <label className="flex items-center gap-2 text-xs text-[#C7D0E0] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.mjRawMode}
                      onChange={(e) => setSettings((s) => ({ ...s, mjRawMode: e.target.checked }))}
                      className="accent-[#46D3F6] w-3.5 h-3.5 cursor-pointer"
                    />
                    <span>
                      {locale === 'fa'
                        ? 'حالت فوتوگرافیک --raw (جلوگیری از ظاهر مصنوعی)'
                        : 'Force photographic --raw mode (reduces AI gloss)'}
                    </span>
                  </label>
                  <label className="flex items-center gap-2 text-xs text-[#C7D0E0] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.mjDoubleReinforce}
                      onChange={(e) =>
                        setSettings((s) => ({ ...s, mjDoubleReinforce: e.target.checked }))
                      }
                      className="accent-[#46D3F6] w-3.5 h-3.5 cursor-pointer"
                    />
                    <span>
                      {locale === 'fa'
                        ? 'تکرار دوگانه ویژگی شخصیت (تکنیک حرفه‌ای ردیت)'
                        : 'Double text reinforcement (prevents trait drop)'}
                    </span>
                  </label>
                </div>
              </div>
            )}

            {/* ComfyUI Flux & LoRA Parameters */}
            {showComfyControls && (
              <div className="space-y-3 pt-4 border-t border-[#1E2533]">
                <h3 className="text-xs font-semibold text-[#22C55E]">
                  {locale === 'fa'
                    ? 'پارامترهای ComfyUI (Flux + LoRA API)'
                    : 'ComfyUI Flux + LoRA API Parameters'}
                </h3>

                <div className="space-y-1">
                  <label className="block text-[11px] text-[#7F8BA3]">LoRA File (.safetensors)</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={settings.comfyLoraFile}
                    onChange={(e) => setSettings((s) => ({ ...s, comfyLoraFile: e.target.value }))}
                    className="w-full bg-[#11141A] border border-[#293244] rounded-md px-2.5 py-1.5 text-xs font-mono text-[#EDF0F7] outline-none focus:border-[#46D3F6]"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="space-y-1">
                    <label className="block text-[11px] text-[#7F8BA3]">LoRA Str.</label>
                    <input
                      type="number"
                      step={0.05}
                      min={0}
                      max={1.5}
                      value={settings.comfyLoraStrength}
                      onChange={(e) =>
                        setSettings((s) => ({
                          ...s,
                          comfyLoraStrength: Number.parseFloat(e.target.value) || 0.85
                        }))
                      }
                      className="w-full bg-[#11141A] border border-[#293244] rounded-md px-2 py-1.5 text-xs font-mono tabular-nums text-[#EDF0F7] outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[11px] text-[#7F8BA3]">Guidance</label>
                    <input
                      type="number"
                      step={0.5}
                      min={1}
                      max={10}
                      value={settings.comfyFluxGuidance}
                      onChange={(e) =>
                        setSettings((s) => ({
                          ...s,
                          comfyFluxGuidance: Number.parseFloat(e.target.value) || 3.5
                        }))
                      }
                      className="w-full bg-[#11141A] border border-[#293244] rounded-md px-2 py-1.5 text-xs font-mono tabular-nums text-[#EDF0F7] outline-none focus:border-[#46D3F6]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[11px] text-[#7F8BA3]">Steps</label>
                    <input
                      type="number"
                      min={4}
                      max={60}
                      value={settings.comfySteps}
                      onChange={(e) =>
                        setSettings((s) => ({
                          ...s,
                          comfySteps: Number.parseInt(e.target.value, 10) || 28
                        }))
                      }
                      className="w-full bg-[#11141A] border border-[#293244] rounded-md px-2 py-1.5 text-xs font-mono tabular-nums text-[#EDF0F7] outline-none focus:border-[#46D3F6]"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] text-[#7F8BA3]">ComfyUI API Endpoint</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={settings.comfyServerUrl}
                    onChange={(e) => setSettings((s) => ({ ...s, comfyServerUrl: e.target.value }))}
                    className="w-full bg-[#11141A] border border-[#293244] rounded-md px-2.5 py-1.5 text-xs font-mono text-[#EDF0F7] outline-none focus:border-[#46D3F6]"
                  />
                </div>

                <label className="flex items-center gap-2 text-xs text-[#C7D0E0] cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={settings.comfyIncludeControlNetRefs}
                    onChange={(e) =>
                      setSettings((s) => ({ ...s, comfyIncludeControlNetRefs: e.target.checked }))
                    }
                    className="accent-[#46D3F6] w-3.5 h-3.5 cursor-pointer"
                  />
                  <span>
                    {locale === 'fa'
                      ? 'درج مسیرهای ControlNet Depth/OpenPose و شیت کاراکتر'
                      : 'Map Depth/OpenPose ControlNet & character sheet paths'}
                  </span>
                </label>
              </div>
            )}
          </aside>

          {/* Live Compiled Snippet Viewport */}
          <div className="lg:col-span-8 flex flex-col min-h-0 bg-[#11141A]">
            <div className="px-4 py-2.5 bg-[#131720] border-b border-[#293244] flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#9CA6BA] tabular-nums">
              <span className="text-[#EDF0F7]" dir="ltr">
                {exported.filename}
              </span>
              <div className="flex items-center gap-2">
                <span>{exported.languageLabel}</span>
                <span aria-hidden="true" className="text-[#334057]">·</span>
                <span>{metrics.lines.toLocaleString()} lines</span>
                <span aria-hidden="true" className="text-[#334057]">·</span>
                <span className="text-[#46D3F6]">~{metrics.estimatedTokens.toLocaleString()} tok</span>
                <span aria-hidden="true" className="text-[#334057]">·</span>
                <span>{metrics.kb} KB</span>
              </div>
            </div>

            <pre
              dir="ltr"
              className="flex-1 p-5 text-xs font-mono text-[#D2DAE8] overflow-auto leading-relaxed whitespace-pre-wrap break-words"
            >
              {exported.content}
            </pre>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
