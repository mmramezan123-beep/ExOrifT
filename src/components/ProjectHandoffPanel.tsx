import { AlertCircle, Check, Copy, Download, Eye, FileCode2, RefreshCw } from 'lucide-react';
import { ReactNode, useEffect, useMemo, useState } from 'react';
import { Locale } from '../data/types';
import { computeMarkdownMetrics, downloadTextFile } from '../utils/markdownCompiler';
import {
  ALL_CATEGORIES_ENABLED,
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  DEFAULT_HANDOFF_OPTIONS,
  HANDOFF_FILENAME,
  HANDOFF_PRESET_MAP,
  HandoffOptions,
  HandoffPresetId,
  ProjectSnapshot,
  SnapshotFileCategory,
  compileProjectHandoffMarkdown,
  loadProjectSnapshot,
  safeCopyToClipboard
} from '../utils/projectHandoffCompiler';

interface ProjectHandoffPanelProps {
  locale: Locale;
  onNotify: (msg: string) => void;
  renderPreview: (markdown: string) => ReactNode;
}

const PRESET_ORDER: HandoffPresetId[] = ['full_project', 'architecture_and_ui', 'data_and_engines'];

const PRESET_COPY: Record<HandoffPresetId, { en: string; fa: string; descEn: string; descFa: string }> = {
  full_project: {
    en: 'Full Project (Zero-Omission)',
    fa: 'پروژه کامل (بدون حذف)',
    descEn: 'Architecture docs + all config, UI, data & engine source files verbatim.',
    descFa: 'مستند معماری + کد کامل و دست‌نخورده تمام فایل‌های پروژه.'
  },
  architecture_and_ui: {
    en: 'Architecture & UI Focus',
    fa: 'تمرکز بر معماری و رابط کاربری',
    descEn: 'Specs, configs, styles & UI components (excludes large data registries).',
    descFa: 'مستندات، تنظیمات، استایل و کامپوننت‌ها (بدون دیتاست‌های حجیم).'
  },
  data_and_engines: {
    en: 'Data & Export Engines',
    fa: 'لایه داده و موتورهای خروجی',
    descEn: 'Typed schemas, datasets, i18n copy & Markdown/batch export utilities.',
    descFa: 'تایپ‌ها، دیتاست‌ها، ترجمه‌ها و موتورهای کامپایل و خروجی.'
  }
};

const DOC_SECTION_TOGGLES: Array<{
  key: keyof Pick<
    HandoffOptions,
    | 'includeAiDirectives'
    | 'includeArchitectureDiagram'
    | 'includeDesignSystem'
    | 'includeDataContracts'
    | 'includeAssetInventory'
    | 'includeFileIndex'
  >;
  en: string;
  fa: string;
}> = [
  { key: 'includeAiDirectives', en: 'AI Engineering Guardrails', fa: 'قوانین و دستورالعمل‌های هوش مصنوعی' },
  { key: 'includeArchitectureDiagram', en: 'System Architecture Diagram', fa: 'دیاگرام معماری و جریان داده' },
  { key: 'includeDesignSystem', en: 'Design Tokens & Motion Specs', fa: 'توکن‌های طراحی، پالت و حرکت' },
  { key: 'includeDataContracts', en: 'Dependencies & Storage Keys', fa: 'وابستگی‌ها و کلیدهای ذخیره‌سازی' },
  { key: 'includeAssetInventory', en: 'Static & Binary Asset Inventory', fa: 'فهرست دارایی‌های تصویری و استاتیک' },
  { key: 'includeFileIndex', en: 'Source File Index Table', fa: 'جدول نقشه و نقش فایل‌ها' }
];

export function ProjectHandoffPanel({ locale, onNotify, renderPreview }: ProjectHandoffPanelProps) {
  const [snapshot, setSnapshot] = useState<ProjectSnapshot | null>(null);
  const [loadState, setLoadState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [options, setOptions] = useState<HandoffOptions>(DEFAULT_HANDOFF_OPTIONS);
  const [viewMode, setViewMode] = useState<'raw' | 'preview'>('raw');

  const fetchSnapshot = () => {
    setLoadState('loading');
    loadProjectSnapshot()
      .then((data) => {
        setSnapshot(data);
        setLoadState('ready');
      })
      .catch(() => {
        setLoadState('error');
      });
  };

  useEffect(() => {
    fetchSnapshot();
  }, []);

  const fileCountsByCategory = useMemo(() => {
    const counts: Record<SnapshotFileCategory, { count: number; kb: string }> = {
      config: { count: 0, kb: '0.0' },
      core: { count: 0, kb: '0.0' },
      components: { count: 0, kb: '0.0' },
      data: { count: 0, kb: '0.0' },
      utils: { count: 0, kb: '0.0' }
    };
    if (!snapshot) return counts;
    const byteSums: Record<SnapshotFileCategory, number> = {
      config: 0,
      core: 0,
      components: 0,
      data: 0,
      utils: 0
    };
    for (const f of snapshot.files) {
      counts[f.category].count += 1;
      byteSums[f.category] += f.bytes;
    }
    for (const cat of CATEGORY_ORDER) {
      counts[cat].kb = (byteSums[cat] / 1024).toFixed(1);
    }
    return counts;
  }, [snapshot]);

  const compiled = useMemo(() => {
    if (!snapshot) {
      return {
        markdown: '',
        includedFilesCount: 0,
        includedSourceBytes: 0,
        includedSourceLines: 0
      };
    }
    return compileProjectHandoffMarkdown(snapshot, options);
  }, [snapshot, options]);

  const metrics = useMemo(() => computeMarkdownMetrics(compiled.markdown), [compiled.markdown]);

  const isZeroOmission =
    CATEGORY_ORDER.every((cat) => options.categories[cat]) &&
    options.includeAiDirectives &&
    options.includeArchitectureDiagram &&
    options.includeDesignSystem &&
    options.includeDataContracts &&
    options.includeAssetInventory &&
    options.includeFileIndex;

  const applyPreset = (presetId: HandoffPresetId) => {
    const presetConfig = HANDOFF_PRESET_MAP[presetId];
    setOptions((prev) => ({
      ...prev,
      ...presetConfig,
      categories: { ...(presetConfig.categories ?? ALL_CATEGORIES_ENABLED) }
    }));
  };

  const toggleCategory = (cat: SnapshotFileCategory) => {
    setOptions((prev) => {
      const nextCategories = { ...prev.categories, [cat]: !prev.categories[cat] };
      const allOn = CATEGORY_ORDER.every((c) => nextCategories[c]);
      return {
        ...prev,
        preset: allOn ? 'full_project' : prev.preset,
        categories: nextCategories
      };
    });
  };

  const toggleDocSection = (
    key: (typeof DOC_SECTION_TOGGLES)[number]['key']
  ) => {
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCopy = async () => {
    if (!compiled.markdown) return;
    const ok = await safeCopyToClipboard(compiled.markdown);
    onNotify(
      ok
        ? locale === 'fa'
          ? 'بسته کامل پروژه در کلیپ‌بورد کپی شد'
          : 'Full project handoff copied to clipboard'
        : locale === 'fa'
          ? 'کپی خودکار مسدود شد؛ از دکمه دانلود استفاده کنید'
          : 'Clipboard blocked; please use the Download button'
    );
  };

  const handleDownload = () => {
    if (!compiled.markdown) return;
    downloadTextFile(HANDOFF_FILENAME, compiled.markdown);
    onNotify(
      locale === 'fa'
        ? 'فایل تحویل پروژه ExOrifT دانلود شد'
        : 'ExOrifT project handoff downloaded'
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="bg-[#171B24] border border-[#293244] rounded-lg p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className={isZeroOmission ? 'text-[#22C55E] font-medium' : 'text-[#46D3F6] font-medium'}>
              {isZeroOmission
                ? locale === 'fa'
                  ? 'حالت کامل پروژه بدون حذف'
                  : 'Full Zero-Omission Snapshot'
                : locale === 'fa'
                  ? 'خروجی انتخابی پروژه'
                  : 'Custom Project Subset'}
            </span>
            <span aria-hidden="true" className="text-[#3A455C]">·</span>
            <span className="text-[#9CA6BA] font-mono">en-US · Live Build Snapshot (.md)</span>
          </div>
          <h2 className="text-lg md:text-xl font-semibold text-[#EDF0F7]">
            {locale === 'fa'
              ? 'خروجی کامل پروژه ExOrifT برای تحویل به هوش مصنوعی'
              : 'ExOrifT Full Project AI Handoff Compiler'}
          </h2>
          <p className="text-sm text-[#9CA6BA] leading-relaxed">
            {locale === 'fa'
              ? 'تمام فایل‌های کد، تنظیمات، توکن‌های طراحی و دیاگرام معماری به‌صورت زنده و بدون حذف در یک فایل Markdown انگلیسی تخصصی بسته‌بندی می‌شوند تا هوش مصنوعی بعدی تغییرات را دقیق و بدون خطا اعمال کند.'
              : 'Packages live architecture specs, design tokens, AI guardrails, asset metadata, and verbatim source code into a single technical English Markdown file ready for any AI coding assistant.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            disabled={loadState !== 'ready'}
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#181E2A] hover:bg-[#222A3B] disabled:opacity-50 border border-[#293244] text-sm font-medium text-[#EDF0F7] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
          >
            <Copy className="w-4 h-4" />
            <span>{locale === 'fa' ? 'کپی کامل MD' : 'Copy Full MD'}</span>
          </button>

          <button
            type="button"
            disabled={loadState !== 'ready'}
            onClick={handleDownload}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md brand-gradient-bg disabled:opacity-50 text-[#0B0E14] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
          >
            <Download className="w-4 h-4" />
            <span>{locale === 'fa' ? 'دانلود پروژه (.md)' : 'Download Project .md'}</span>
          </button>
        </div>
      </section>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls Sidebar */}
        <aside className="lg:col-span-4 space-y-5">
          {/* Optional Change Brief */}
          <div className="bg-[#171B24] border border-[#293244] rounded-lg p-5 space-y-2.5">
            <label
              htmlFor="handoff-change-brief"
              className="block text-xs font-semibold text-[#9CA6BA]"
            >
              {locale === 'fa'
                ? 'توضیح تغییر مدنظر برای هوش مصنوعی (اختیاری)'
                : 'Target Change Brief for Next AI (Optional)'}
            </label>
            <textarea
              id="handoff-change-brief"
              rows={3}
              value={options.targetChangeBrief}
              onChange={(e) =>
                setOptions((prev) => ({ ...prev, targetChangeBrief: e.target.value }))
              }
              placeholder={
                locale === 'fa'
                  ? 'مثلاً: یک تب جدید برای مقایسه هزینه رندر مدل‌های ویدیویی اضافه کن...'
                  : 'e.g., Add a new tab comparing rendering costs across Kling, Runway, and ComfyUI...'
              }
              className="w-full rounded-md bg-[#11141A] border border-[#293244] focus:border-[#46D3F6] px-3 py-2 text-xs text-[#EDF1FA] placeholder:text-[#5F6C87] outline-none resize-y leading-relaxed"
            />
          </div>

          {/* Presets */}
          <div className="bg-[#171B24] border border-[#293244] rounded-lg p-5 space-y-3">
            <h3 className="text-xs font-semibold text-[#9CA6BA]">
              {locale === 'fa' ? 'پروفایل بسته‌بندی' : 'Handoff Profile'}
            </h3>
            <div className="space-y-2">
              {PRESET_ORDER.map((pId) => {
                const active =
                  options.preset === pId && (pId !== 'full_project' || isZeroOmission);
                const meta = PRESET_COPY[pId];
                return (
                  <button
                    key={pId}
                    type="button"
                    onClick={() => applyPreset(pId)}
                    className={`w-full text-start p-3 rounded-md border transition-colors cursor-pointer space-y-1 ${
                      active
                        ? 'bg-[#181E2A] border-[#46D3F6]/60'
                        : 'bg-[#11141A] border-[#222938] hover:border-[#334057]'
                    }`}
                  >
                    <div className="text-xs font-semibold text-[#EDF0F7]">
                      {locale === 'fa' ? meta.fa : meta.en}
                    </div>
                    <p className="text-xs text-[#8E9BB5] leading-relaxed">
                      {locale === 'fa' ? meta.descFa : meta.descEn}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Source Code Layers */}
          <div className="bg-[#171B24] border border-[#293244] rounded-lg p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-semibold text-[#9CA6BA]">
                {locale === 'fa' ? 'لایه‌های کد منبع (کامل)' : 'Verbatim Source Layers'}
              </h3>
              <button
                type="button"
                onClick={() => applyPreset('full_project')}
                className="text-xs text-[#46D3F6] hover:text-[#7CE0FA] cursor-pointer whitespace-nowrap shrink-0"
              >
                {locale === 'fa' ? 'انتخاب همه' : 'Select All'}
              </button>
            </div>

            <div className="space-y-2">
              {CATEGORY_ORDER.map((cat) => {
                const checked = options.categories[cat];
                const meta = CATEGORY_LABELS[cat];
                const stats = fileCountsByCategory[cat];
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    className="w-full text-start flex items-center justify-between gap-2 py-1 cursor-pointer group"
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                          checked
                            ? 'bg-[#46D3F6] border-[#46D3F6] text-[#0B0E14]'
                            : 'bg-[#11141A] border-[#334057]'
                        }`}
                      >
                        {checked && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>
                      <span className="text-xs text-[#C7D0E0] group-hover:text-[#EDF0F7] truncate">
                        {locale === 'fa' ? meta.fa : meta.en}
                      </span>
                    </span>
                    <span className="text-[11px] font-mono text-[#7F8BA3] tabular-nums shrink-0">
                      {stats.count} · {stats.kb} KB
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Spec Sections */}
          <div className="bg-[#171B24] border border-[#293244] rounded-lg p-5 space-y-3">
            <h3 className="text-xs font-semibold text-[#9CA6BA]">
              {locale === 'fa' ? 'بخش‌های مستند معماری' : 'Documentation Sections'}
            </h3>
            <div className="space-y-2">
              {DOC_SECTION_TOGGLES.map((sec) => {
                const checked = options[sec.key];
                return (
                  <button
                    key={sec.key}
                    type="button"
                    onClick={() => toggleDocSection(sec.key)}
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
                      {locale === 'fa' ? sec.fa : sec.en}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right Output Inspector */}
        <div className="lg:col-span-8 bg-[#171B24] border border-[#293244] rounded-lg overflow-hidden">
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
                <span>{locale === 'fa' ? 'متن خام Markdown' : 'Raw Markdown'}</span>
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
                <span>{locale === 'fa' ? 'پیش‌نمایش ساختاریافته' : 'Structured Preview'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#9CA6BA] tabular-nums">
              <span>
                {compiled.includedFilesCount} {locale === 'fa' ? 'فایل' : 'files'}
              </span>
              <span aria-hidden="true" className="text-[#334057]">·</span>
              <span>
                {metrics.lines.toLocaleString()} {locale === 'fa' ? 'خط' : 'lines'}
              </span>
              <span aria-hidden="true" className="text-[#334057]">·</span>
              <span className="text-[#46D3F6]">
                ~{metrics.estimatedTokens.toLocaleString()} {locale === 'fa' ? 'توکن' : 'tok'}
              </span>
              <span aria-hidden="true" className="text-[#334057]">·</span>
              <span>{metrics.kb} KB</span>
            </div>
          </div>

          <div className="px-4 py-2 bg-[#141925] border-b border-[#293244] flex flex-wrap items-center justify-between gap-2 text-xs text-[#9CA6BA]">
            <span className="font-mono text-[#EDF1FA]" dir="ltr">
              {HANDOFF_FILENAME}
            </span>
            <span>
              {locale === 'fa'
                ? 'دارایی‌های باینری و فایل‌های حساس (.env) به‌صورت خودکار حذف شده‌اند.'
                : 'Dynamic code-fence escaping enabled · binaries & real .env files excluded.'}
            </span>
          </div>

          {loadState === 'loading' && (
            <div className="p-6 bg-[#11141A] min-h-[540px] space-y-3" aria-busy="true">
              <div className="h-4 w-2/3 rounded bg-[#1E2432] animate-pulse" />
              <div className="h-4 w-1/2 rounded bg-[#1E2432] animate-pulse" />
              <div className="h-4 w-5/6 rounded bg-[#1E2432] animate-pulse" />
              <div className="h-4 w-3/4 rounded bg-[#1E2432] animate-pulse" />
              <div className="h-4 w-2/5 rounded bg-[#1E2432] animate-pulse" />
            </div>
          )}

          {loadState === 'error' && (
            <div className="p-10 bg-[#11141A] min-h-[420px] flex flex-col items-center justify-center text-center gap-3">
              <AlertCircle className="w-8 h-8 text-[#D97706]" />
              <p className="text-sm text-[#EDF1FA] font-medium">
                {locale === 'fa'
                  ? 'بارگذاری اسنپ‌شات پروژه ناموفق بود'
                  : 'Unable to load live project snapshot'}
              </p>
              <button
                type="button"
                onClick={fetchSnapshot}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#1E2432] hover:bg-[#262E40] border border-[#293244] text-xs font-medium text-[#EDF1FA] cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{locale === 'fa' ? 'تلاش مجدد' : 'Retry'}</span>
              </button>
            </div>
          )}

          {loadState === 'ready' &&
            (viewMode === 'raw' ? (
              <pre
                dir="ltr"
                className="p-5 text-xs font-mono text-[#D2DAE8] bg-[#11141A] overflow-auto max-h-[760px] leading-relaxed whitespace-pre-wrap break-words"
              >
                {compiled.markdown}
              </pre>
            ) : (
              renderPreview(compiled.markdown)
            ))}
        </div>
      </div>
    </div>
  );
}
