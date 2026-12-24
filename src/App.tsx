import { Check, Download, Globe, Layers } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import {
  BrandLogoMark,
  ReelViewTransition,
  WaveformTransitionSeam
} from './components/BrandMotion';
import { ConfigBuilderView, RECOMMENDED_STACK_IDS } from './components/ConfigBuilderView';
import { MarkdownCompilerView } from './components/MarkdownCompilerView';
import { McpRegistryView } from './components/McpRegistryView';
import { OverviewView } from './components/OverviewView';
import { ToolsAndRedditView } from './components/ToolsAndRedditView';
import { NAV_LABELS, UI_COPY } from './data/i18n';
import { ActiveView, CompilerOptions, Locale, PipelineStage } from './data/types';
import {
  DEFAULT_COMPILER_OPTIONS,
  compileAiReadyMarkdown,
  downloadTextFile
} from './utils/markdownCompiler';
import {
  DEFAULT_HANDOFF_OPTIONS,
  HANDOFF_FILENAME,
  compileProjectHandoffMarkdown,
  loadProjectSnapshot
} from './utils/projectHandoffCompiler';

const STORAGE_LOCALE_KEY = 'exorift_locale_v1';
const STORAGE_STACK_KEY = 'exorift_selected_stack_v1';
const STORAGE_COMPILER_KEY = 'exorift_compiler_opts_v1';
const LEGACY_LOCALE_KEY = 'cinemcp_locale_v1';
const LEGACY_STACK_KEY = 'cinemcp_selected_stack_v1';
const LEGACY_COMPILER_KEY = 'cinemcp_compiler_opts_v1';

const NAV_ORDER: ActiveView[] = ['overview', 'mcps', 'tools', 'builder', 'compiler'];

function loadStoredLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_LOCALE_KEY) ?? localStorage.getItem(LEGACY_LOCALE_KEY);
    if (saved === 'en' || saved === 'fa') return saved;
  } catch {
    // ignore storage errors
  }
  return 'fa';
}

function loadStoredStack(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_STACK_KEY) ?? localStorage.getItem(LEGACY_STACK_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.filter((x) => typeof x === 'string');
    }
  } catch {
    // ignore storage errors
  }
  return RECOMMENDED_STACK_IDS;
}

function loadStoredCompilerOptions(): CompilerOptions {
  try {
    const raw = localStorage.getItem(STORAGE_COMPILER_KEY) ?? localStorage.getItem(LEGACY_COMPILER_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.sections) {
        return {
          ...DEFAULT_COMPILER_OPTIONS,
          ...parsed,
          sections: {
            ...DEFAULT_COMPILER_OPTIONS.sections,
            ...parsed.sections
          }
        };
      }
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_COMPILER_OPTIONS;
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(loadStoredLocale);
  const [activeView, setActiveView] = useState<ActiveView>('overview');
  const [navDirection, setNavDirection] = useState<number>(1);
  const [registryStageFilter, setRegistryStageFilter] = useState<PipelineStage | 'all'>('all');
  const [selectedMcpIds, setSelectedMcpIds] = useState<string[]>(loadStoredStack);
  const [compilerOptions, setCompilerOptions] = useState<CompilerOptions>(loadStoredCompilerOptions);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [exportingProjectHandoff, setExportingProjectHandoff] = useState(false);

  const copy = UI_COPY[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'fa' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(STORAGE_LOCALE_KEY, locale);
    } catch {
      // ignore storage errors
    }
  }, [locale]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_STACK_KEY, JSON.stringify(selectedMcpIds));
    } catch {
      // ignore storage errors
    }
  }, [selectedMcpIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_COMPILER_KEY, JSON.stringify(compilerOptions));
    } catch {
      // ignore storage errors
    }
  }, [compilerOptions]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleToggleMcpInStack = (id: string) => {
    setSelectedMcpIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    showToast(copy.stackUpdatedToast);
  };

  const handleQuickDownloadMasterMd = () => {
    const md = compileAiReadyMarkdown(DEFAULT_COMPILER_OPTIONS, selectedMcpIds);
    downloadTextFile('exorift-ai-filmmaking-master-dossier.md', md);
    showToast(copy.downloadedToast);
  };

  const handleQuickDownloadProjectHandoff = async () => {
    if (exportingProjectHandoff) return;
    setExportingProjectHandoff(true);
    try {
      const snapshot = await loadProjectSnapshot();
      const { markdown } = compileProjectHandoffMarkdown(snapshot, DEFAULT_HANDOFF_OPTIONS);
      downloadTextFile(HANDOFF_FILENAME, markdown);
      showToast(
        locale === 'fa'
          ? 'فایل تحویل کامل پروژه ExOrifT دانلود شد'
          : 'ExOrifT full project handoff downloaded'
      );
    } catch {
      showToast(
        locale === 'fa'
          ? 'خطا در ساخت فایل تحویل پروژه؛ دوباره تلاش کنید'
          : 'Failed to generate project handoff; please retry'
      );
    } finally {
      setExportingProjectHandoff(false);
    }
  };

  const handleNavigate = (nextView: ActiveView) => {
    if (nextView === activeView) return;
    const prevIdx = NAV_ORDER.indexOf(activeView);
    const nextIdx = NAV_ORDER.indexOf(nextView);
    setNavDirection(nextIdx >= prevIdx ? 1 : -1);
    if (nextView !== 'mcps') {
      setRegistryStageFilter('all');
    }
    setActiveView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenStageInRegistry = (stage: PipelineStage) => {
    const prevIdx = NAV_ORDER.indexOf(activeView);
    const nextIdx = NAV_ORDER.indexOf('mcps');
    setNavDirection(nextIdx >= prevIdx ? 1 : -1);
    setRegistryStageFilter(stage);
    setActiveView('mcps');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#11141A] text-[#EDF1FA] flex flex-col">
      {/* Strict 3-Zone Top Bar Contract harmonized with upscaled brand logo */}
      <header className="sticky top-0 z-40 bg-[#11141A]/95 backdrop-blur border-b border-[#262E40]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark + Upscaled HD Logo Mark */}
          <button
            type="button"
            onClick={() => handleNavigate('overview')}
            className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#EDF1FA] hover:text-[#46D3F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer font-display group"
          >
            <BrandLogoMark
              size="sm"
              className="transition-transform duration-200 group-hover:scale-105"
            />
            <span>{copy.brand}</span>
          </button>

          {/* Zone 2: 5 Concise Single-Line Navigation Links with Shared Waveform Underline */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {NAV_ORDER.map((viewKey) => {
              const active = activeView === viewKey;
              return (
                <button
                  key={viewKey}
                  type="button"
                  onClick={() => handleNavigate(viewKey)}
                  className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-[#EDF1FA]' : 'text-[#96A2BC] hover:text-[#EDF1FA]'
                  }`}
                >
                  <span>{locale === 'fa' ? NAV_LABELS[viewKey].fa : NAV_LABELS[viewKey].en}</span>
                  {active && (
                    <motion.span
                      layoutId="top-nav-waveform"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full brand-gradient-line"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate('compiler')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md brand-gradient-bg text-[#0B0E14] text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>{copy.exportCta}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 space-y-5">
        {/* Mobile Navigation Strip + Workspace Controls (Language Switcher & Stack Link) */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {/* Mobile nav tabs */}
            <div className="flex md:hidden items-center gap-1.5 overflow-x-auto pb-1">
              {NAV_ORDER.map((viewKey) => {
                const active = activeView === viewKey;
                return (
                  <button
                    key={viewKey}
                    type="button"
                    onClick={() => handleNavigate(viewKey)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      active
                        ? 'brand-gradient-bg text-[#0B0E14] font-semibold'
                        : 'bg-[#171B24] text-[#96A2BC] border border-[#293244]'
                    }`}
                  >
                    {locale === 'fa' ? NAV_LABELS[viewKey].fa : NAV_LABELS[viewKey].en}
                  </button>
                );
              })}
            </div>

            {/* Active view breadcrumb on desktop */}
            <div className="hidden md:flex items-center gap-2 text-xs text-[#7D8AA6]">
              <span>{copy.brand}</span>
              <span aria-hidden="true">/</span>
              <span className="text-[#EDF1FA] font-medium">
                {locale === 'fa' ? NAV_LABELS[activeView].fa : NAV_LABELS[activeView].en}
              </span>
            </div>

            {/* Workspace Utilities: Stack Counter + Bilingual FA / EN Toggle */}
            <div className="flex items-center justify-between sm:justify-end gap-4">
              <button
                type="button"
                onClick={() => handleNavigate('builder')}
                className="inline-flex items-center gap-1.5 text-xs text-[#96A2BC] hover:text-[#46D3F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5 text-[#46D3F6]" />
                <span className="font-mono tabular-nums text-[#EDF1FA]">{selectedMcpIds.length}</span>
                <span>{copy.selectedStackCount}</span>
              </button>

              <span aria-hidden="true" className="text-[#293244]">|</span>

              <div className="inline-flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-[#6E7B96] shrink-0" />
                <div
                  role="group"
                  aria-label={copy.languageLabel}
                  className="inline-flex items-center p-0.5 rounded-md bg-[#171B24] border border-[#293244]"
                >
                  <button
                    type="button"
                    onClick={() => setLocale('fa')}
                    className={`px-2.5 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      locale === 'fa'
                        ? 'bg-[#252D3F] text-[#46D3F6]'
                        : 'text-[#7D8AA6] hover:text-[#EDF1FA]'
                    }`}
                  >
                    فارسی
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocale('en')}
                    className={`px-2.5 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      locale === 'en'
                        ? 'bg-[#252D3F] text-[#46D3F6]'
                        : 'text-[#7D8AA6] hover:text-[#EDF1FA]'
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Logo-Inspired Waveform Pulse Transition Seam */}
          <WaveformTransitionSeam transitionKey={`${activeView}-${locale}`} />
        </div>

        {/* Active View Viewport with Directional Play-Momentum Reel Transition */}
        <ReelViewTransition
          viewKey={activeView}
          direction={navDirection}
          isRtl={locale === 'fa'}
        >
          {activeView === 'overview' && (
            <OverviewView
              locale={locale}
              onNavigate={handleNavigate}
              onOpenStageInRegistry={handleOpenStageInRegistry}
              onQuickDownloadMasterMd={handleQuickDownloadMasterMd}
              onQuickDownloadProjectHandoff={handleQuickDownloadProjectHandoff}
              exportingProjectHandoff={exportingProjectHandoff}
              onNotify={showToast}
            />
          )}

          {activeView === 'mcps' && (
            <McpRegistryView
              locale={locale}
              initialStageFilter={registryStageFilter}
              selectedMcpIds={selectedMcpIds}
              onToggleMcpInStack={handleToggleMcpInStack}
              onNotify={showToast}
            />
          )}

          {activeView === 'tools' && (
            <ToolsAndRedditView locale={locale} onNotify={showToast} />
          )}

          {activeView === 'builder' && (
            <ConfigBuilderView
              locale={locale}
              selectedMcpIds={selectedMcpIds}
              onToggleMcp={handleToggleMcpInStack}
              onSetSelection={(ids) => {
                setSelectedMcpIds(ids);
                showToast(copy.stackUpdatedToast);
              }}
              onOpenCompiler={() => handleNavigate('compiler')}
              onNotify={showToast}
            />
          )}

          {activeView === 'compiler' && (
            <MarkdownCompilerView
              locale={locale}
              options={compilerOptions}
              selectedMcpIds={selectedMcpIds}
              onChangeOptions={setCompilerOptions}
              onNotify={showToast}
            />
          )}
        </ReelViewTransition>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#1F2636] mt-12">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6E7B96]">
          <div className="inline-flex items-center gap-2.5">
            <BrandLogoMark size="sm" className="w-6 h-6 rounded" />
            <p>ExOrifT · Verified GitHub MCPs &amp; Reddit Filmmaker Intelligence</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <button
              type="button"
              onClick={handleQuickDownloadMasterMd}
              className="text-[#96A2BC] hover:text-[#46D3F6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copy.downloadMarkdown}
            </button>
            <span aria-hidden="true" className="text-[#334057]">·</span>
            <button
              type="button"
              disabled={exportingProjectHandoff}
              onClick={handleQuickDownloadProjectHandoff}
              className="text-[#7CE0FA] hover:text-[#EDF1FA] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:cursor-wait"
            >
              {exportingProjectHandoff
                ? locale === 'fa'
                  ? 'در حال ساخت فایل پروژه...'
                  : 'Preparing project bundle...'
                : locale === 'fa'
                  ? `دانلود کل پروژه (${HANDOFF_FILENAME})`
                  : `Download Full Project (${HANDOFF_FILENAME})`}
            </button>
          </div>
        </div>
      </footer>

      {/* Ephemeral Action Confirmation Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-5 end-5 z-50 bg-[#1B212E] border border-[#46D3F6]/50 text-[#EDF1FA] px-4 py-2.5 rounded-md shadow-lg inline-flex items-center gap-2 text-xs font-medium"
          >
            <Check className="w-4 h-4 text-[#46D3F6] shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
