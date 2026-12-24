import { ArrowLeft, ArrowRight, Download, FileCode2, FolderCode, Layers, Terminal } from 'lucide-react';
import { useState } from 'react';
import { STAGE_LABELS, UI_COPY } from '../data/i18n';
import { MCP_SERVERS } from '../data/mcpServers';
import { PRO_FILM_TOOLS, REDDIT_CONSENSUS_NOTES, REFERENCE_PIPELINES } from '../data/toolsAndConsensus';
import { ActiveView, Locale, PipelineStage } from '../data/types';
import {
  BRAND_LOGO_HD_PATH,
  BrandLogoMark,
  ConcentricGrooveBackdrop,
  HERO_STUDIO_CYVIO_PATH
} from './BrandMotion';

interface OverviewViewProps {
  locale: Locale;
  onNavigate: (view: ActiveView) => void;
  onOpenStageInRegistry: (stage: PipelineStage) => void;
  onQuickDownloadMasterMd: () => void;
  onQuickDownloadProjectHandoff: () => void;
  exportingProjectHandoff: boolean;
  onNotify: (msg: string) => void;
}

const PILLAR_ORDER: PipelineStage[] = [
  'screenwriting-memory',
  'visual-storyboard',
  'blender-comfyui-video',
  'audio-post-virtual'
];

const PILLAR_DESCRIPTIONS: Record<PipelineStage, { en: string; fa: string; highlights: string[] }> = {
  'screenwriting-memory': {
    en: 'Fountain AST editing, Final Draft/PDF breakdowns, and Obsidian Knowledge Graphs that eliminate multi-act plot amnesia.',
    fa: 'ویرایش AST روی فرمت Fountain، بریک‌داون خودکار فایل‌های FDX/PDF و گراف حافظه Obsidian برای حذف کامل فراموشی در فیلم‌نامه‌های بلند.',
    highlights: ['mrfentmen/screenplaywriter-mcp', 'wassermanproductions/scriptbreak', 'YuNaga224/obsidian-memory-mcp', 'C-Bjorn/MegaMem']
  },
  'visual-storyboard': {
    en: 'Solving the film in stills first: 3-angle character sheets, Flux Gym LoRAs, LTX Studio, Storyboarder specs, and Scenario MCP.',
    fa: 'اجرای اصل «حل در فریم ثابت»: شیت سه‌زاویه‌ای کاراکتر، Flux LoRA، استوری‌بوردهای LTX Studio، DramaCanvas و Scenario MCP.',
    highlights: ['dramacanvas', 'mcp.film & Storyboarder', 'scenario-labs/skills', 'LTX Studio · Midjourney · Recraft']
  },
  'blender-comfyui-video': {
    en: 'Live 3D Blender viewport control, local/cloud ComfyUI node graphs, Fal.ai 600+ model gateway, Kling OAuth, Runway, and Luma.',
    fa: 'کنترل زنده ویوپورت سه‌بعدی Blender، گراف نودهای ComfyUI (محلی و ابری)، درگاه ۶۰۰ مدل Fal.ai و اتصال Kling، Runway و Luma.',
    highlights: ['ahujasid/mcp-for-blender', 'artokun/comfyui-mcp', 'luminarylane/fal-mcp-server', 'wheattoast11/mcp-video-gen']
  },
  'audio-post-virtual': {
    en: 'Unreal Engine 5 virtual sets, ElevenLabs voice casting & foley, DaVinci Resolve Studio scripting, and Declarative Timeline editors.',
    fa: 'صحنه‌آرایی ریل‌تایم Unreal Engine 5، دوبله و فولی با ElevenLabs، اسکریپت‌نویسی DaVinci Resolve و تایم‌لاین‌های Declarative.',
    highlights: ['FunplayAI/funplay-unreal-mcp', 'elevenlabs/elevenlabs-mcp', 'samuelgursky/davinci-resolve-mcp', 'inematds/mcp-video · Kimo']
  }
};

export function OverviewView({
  locale,
  onNavigate,
  onOpenStageInRegistry,
  onQuickDownloadMasterMd,
  onQuickDownloadProjectHandoff,
  exportingProjectHandoff,
  onNotify
}: OverviewViewProps) {
  const copy = UI_COPY[locale];
  const [imgError, setImgError] = useState(false);
  const DirArrow = locale === 'fa' ? ArrowLeft : ArrowRight;

  const stats = [
    { value: `${MCP_SERVERS.length}`, label: copy.statsMcp, detail: 'GitHub & Official' },
    { value: `${PRO_FILM_TOOLS.length}`, label: copy.statsTools, detail: 'Script to I2V' },
    { value: `${REDDIT_CONSENSUS_NOTES.length}`, label: copy.statsReddit, detail: '8 Subreddits' },
    { value: `${REFERENCE_PIPELINES.length}`, label: copy.statsPipelines, detail: 'End-to-End' }
  ];

  const handleDownloadHdLogo = () => {
    const anchor = document.createElement('a');
    anchor.href = BRAND_LOGO_HD_PATH;
    anchor.download = 'exorift-logo-hd.jpg';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    onNotify(locale === 'fa' ? 'لوگوی باکیفیت HD دانلود شد' : 'Remastered HD logo downloaded');
  };

  return (
    <div className="space-y-10">
      {/* Split Hero Blueprint harmonized with cyan-cobalt-violet logo */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 relative overflow-hidden bg-[#171B24] border border-[#293244] rounded-lg p-7 md:p-9 flex flex-col justify-between gap-8">
          <ConcentricGrooveBackdrop />

          <div className="relative z-10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#96A2BC]">
                <span>GitHub MCP Registry</span>
                <span aria-hidden="true">·</span>
                <span>Reddit Filmmaker Consensus</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#46D3F6] font-medium">Zero-Omission English .md</span>
              </div>

              <button
                type="button"
                onClick={handleDownloadHdLogo}
                className="inline-flex items-center gap-1.5 text-xs text-[#8F9CB8] hover:text-[#46D3F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{locale === 'fa' ? 'دانلود لوگوی HD' : 'Download HD Logo'}</span>
              </button>
            </div>

            <div className="flex items-start gap-4">
              <BrandLogoMark size="lg" className="hidden sm:inline-flex mt-1" />
              <h1 className="text-2xl md:text-4xl font-semibold leading-tight text-[#EDF1FA] max-w-2xl">
                {copy.heroTitle}
              </h1>
            </div>

            <p className="text-sm md:text-base text-[#A1ACC4] leading-relaxed max-w-[65ch]">
              {copy.heroSubtitle}
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('compiler')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md brand-gradient-bg text-[#0B0E14] text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileCode2 className="w-4 h-4 shrink-0" />
              <span>{copy.heroPrimaryBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('mcps')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#1E2432] hover:bg-[#262E40] border border-[#2F3A50] text-[#EDF1FA] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Terminal className="w-4 h-4 shrink-0 text-[#46D3F6]" />
              <span>{copy.heroSecondaryBtn}</span>
            </button>

            <button
              type="button"
              onClick={onQuickDownloadMasterMd}
              className="inline-flex items-center gap-2 px-3 py-2.5 rounded-md text-[#A1ACC4] hover:text-[#46D3F6] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>{copy.downloadMarkdown}</span>
            </button>

            <button
              type="button"
              disabled={exportingProjectHandoff}
              onClick={onQuickDownloadProjectHandoff}
              className="inline-flex items-center gap-2 px-3 py-2.5 rounded-md text-[#7CE0FA] hover:text-[#EDF1FA] disabled:opacity-50 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-wait"
            >
              <FolderCode className="w-4 h-4 shrink-0" />
              <span>
                {exportingProjectHandoff
                  ? locale === 'fa'
                    ? 'در حال آماده‌سازی...'
                    : 'Preparing...'
                  : locale === 'fa'
                    ? 'دانلود پروژه کامل (.md)'
                    : 'Export Full Project .md'}
              </span>
            </button>
          </div>
        </div>

        {/* Cinematic Visual Frame harmonized with Cyan-Violet Suite */}
        <div className="lg:col-span-5 relative rounded-lg overflow-hidden border border-[#293244] bg-[#171B24] min-h-[260px]">
          {!imgError ? (
            <img
              src={HERO_STUDIO_CYVIO_PATH}
              alt="Dark film pre-production and audio-visual editing suite with subtle cyan and deep violet studio rim lighting, storyboards, and waveform monitor"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover lg:h-full"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#1B2130] to-[#11141A] text-center gap-3">
              <Layers className="w-10 h-10 text-[#46D3F6]/70" />
              <p className="text-sm text-[#A1ACC4]">ExOrifT Production Blueprint</p>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#11141A]/92 via-[#11141A]/35 to-transparent pointer-events-none" />
          <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs text-[#46D3F6] font-medium">
                {locale === 'fa' ? 'معماری چهارمرحله‌ای تولید فیلم' : '4-Stage Decoupled Production Architecture'}
              </p>
              <p className="text-xs text-[#CED6E6] font-mono">
                Fountain AST · Obsidian KG · Blender/ComfyUI · DaVinci
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 border border-[#293244] rounded-lg bg-[#171B24] divide-y lg:divide-y-0 lg:divide-x rtl:lg:divide-x-reverse divide-[#293244]">
        {stats.map((item) => (
          <div key={item.label} className="p-5 flex flex-col gap-1">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-2xl md:text-3xl font-semibold text-[#EDF1FA] font-mono tabular-nums">
                {item.value}
              </span>
              <span className="text-xs text-[#6E7B96] font-mono">{item.detail}</span>
            </div>
            <span className="text-xs md:text-sm text-[#A1ACC4]">{item.label}</span>
          </div>
        ))}
      </section>

      {/* Four Production Pillars */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg md:text-xl font-semibold text-[#EDF1FA]">
            {copy.overviewPillarsTitle}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('mcps')}
            className="inline-flex items-center gap-1.5 text-xs md:text-sm text-[#46D3F6] hover:text-[#7CE0FA] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{copy.viewAllMcps}</span>
            <DirArrow className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PILLAR_ORDER.map((stage, index) => {
            const count = MCP_SERVERS.filter((m) => m.stage === stage).length;
            const meta = PILLAR_DESCRIPTIONS[stage];
            return (
              <button
                key={stage}
                type="button"
                onClick={() => onOpenStageInRegistry(stage)}
                className="text-start bg-[#171B24] hover:bg-[#1C2230] border border-[#293244] hover:border-[#46D3F6]/50 rounded-lg p-6 transition-all duration-200 flex flex-col justify-between gap-5 cursor-pointer group"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-3 text-xs text-[#7D8AA6] font-mono">
                    <span className="group-hover:text-[#46D3F6] transition-colors">
                      0{index + 1}. {STAGE_LABELS[stage].shortEn}
                    </span>
                    <span className="tabular-nums text-[#A1ACC4]">{count} MCPs</span>
                  </div>
                  <h3 className="text-base md:text-lg font-semibold text-[#EDF1FA] group-hover:text-[#7CE0FA] transition-colors">
                    {locale === 'fa' ? STAGE_LABELS[stage].fa : STAGE_LABELS[stage].en}
                  </h3>
                  <p className="text-sm text-[#A1ACC4] leading-relaxed">
                    {locale === 'fa' ? meta.fa : meta.en}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#232B3B] flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-[#7D8AA6]">
                  {meta.highlights.map((h, i) => (
                    <span key={h} className="inline-flex items-center gap-2">
                      <span>{h}</span>
                      {i < meta.highlights.length - 1 && (
                        <span aria-hidden="true" className="text-[#3C4966]">/</span>
                      )}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Reference Pipelines Snapshot */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg md:text-xl font-semibold text-[#EDF1FA]">
            {copy.overviewPipelinesTitle}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('tools')}
            className="inline-flex items-center gap-1.5 text-xs md:text-sm text-[#46D3F6] hover:text-[#7CE0FA] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{copy.pipelinesTab}</span>
            <DirArrow className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {REFERENCE_PIPELINES.map((pipe) => (
            <div
              key={pipe.id}
              className="bg-[#171B24] border border-[#293244] rounded-lg p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-2.5">
                <p className="text-xs text-[#8B5CF6] font-medium">
                  {locale === 'fa' ? pipe.audience.fa : pipe.audience.en}
                </p>
                <h3 className="text-base font-semibold text-[#EDF1FA]">
                  {locale === 'fa' ? pipe.name.fa : pipe.name.en}
                </h3>
                <p className="text-sm text-[#A1ACC4] leading-relaxed">
                  {locale === 'fa' ? pipe.summary.fa : pipe.summary.en}
                </p>
              </div>

              <div className="space-y-2 pt-3 border-t border-[#232B3B]">
                {pipe.stages.map((st) => (
                  <div key={st.stepName} className="flex items-baseline justify-between gap-3 text-xs">
                    <span className="text-[#EDF1FA] font-medium shrink-0">{st.stepName}</span>
                    <span className="text-[#7D8AA6] font-mono truncate" dir="ltr">
                      {st.handoffFormat}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
