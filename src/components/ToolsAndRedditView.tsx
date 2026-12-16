import { motion } from 'motion/react';
import { useState } from 'react';
import { STAGE_LABELS, UI_COPY } from '../data/i18n';
import { PRO_FILM_TOOLS, REDDIT_CONSENSUS_NOTES, REFERENCE_PIPELINES } from '../data/toolsAndConsensus';
import { Locale, PipelineStage } from '../data/types';
import { SubTabTransition } from './BrandMotion';
import { StoryboardMockupGenerator } from './StoryboardMockupGenerator';

interface ToolsAndRedditViewProps {
  locale: Locale;
  onNotify: (msg: string) => void;
}

type SubTab = 'tools' | 'storyboard' | 'reddit' | 'pipelines';

export function ToolsAndRedditView({ locale, onNotify }: ToolsAndRedditViewProps) {
  const copy = UI_COPY[locale];
  const [subTab, setSubTab] = useState<SubTab>('storyboard');
  const [stageFilter, setStageFilter] = useState<PipelineStage | 'all'>('all');

  const filteredTools = PRO_FILM_TOOLS.filter(
    (t) => stageFilter === 'all' || t.stage === stageFilter
  );

  const filteredNotes = REDDIT_CONSENSUS_NOTES.filter(
    (n) => stageFilter === 'all' || n.stage === stageFilter
  );

  return (
    <div className="space-y-6">
      {/* Sub-navigation + Optional Stage Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#171B24] border border-[#293244] rounded-lg p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ['storyboard', copy.storyboardTab],
              ['tools', `${copy.toolsTab} (${PRO_FILM_TOOLS.length})`],
              ['reddit', `${copy.redditTab} (${REDDIT_CONSENSUS_NOTES.length})`],
              ['pipelines', `${copy.pipelinesTab}`]
            ] as [SubTab, string][]
          ).map(([tabKey, label]) => {
            const active = subTab === tabKey;
            return (
              <button
                key={tabKey}
                type="button"
                onClick={() => setSubTab(tabKey)}
                className={`relative px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-[#0B0E14] font-semibold' : 'bg-[#1E2432] text-[#A1ACC4] hover:text-[#EDF1FA]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="tools-subtab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-md brand-gradient-bg"
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>

        {subTab !== 'pipelines' && subTab !== 'storyboard' && (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setStageFilter('all')}
              className={`px-2.5 py-1.5 rounded text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                stageFilter === 'all'
                  ? 'text-[#46D3F6] bg-[#242C3E]'
                  : 'text-[#6E7B96] hover:text-[#A1ACC4]'
              }`}
            >
              {copy.allStages}
            </button>
            {(['screenwriting-memory', 'visual-storyboard', 'blender-comfyui-video', 'audio-post-virtual'] as PipelineStage[]).map(
              (st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStageFilter(st)}
                  className={`px-2.5 py-1.5 rounded text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    stageFilter === st
                      ? 'text-[#46D3F6] bg-[#242C3E]'
                      : 'text-[#6E7B96] hover:text-[#A1ACC4]'
                  }`}
                >
                  {locale === 'fa' ? STAGE_LABELS[st].shortFa : STAGE_LABELS[st].shortEn}
                </button>
              )
            )}
          </div>
        )}
      </div>

      {/* Smooth Logo-Harmonized Sub-Tab Viewport */}
      <SubTabTransition tabKey={subTab}>
        {subTab === 'storyboard' && (
          <StoryboardMockupGenerator locale={locale} onNotify={onNotify} />
        )}

        {subTab === 'tools' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredTools.map((tool) => (
              <article
                key={tool.id}
                className="bg-[#171B24] border border-[#293244] rounded-lg p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#7D8AA6]">
                    <span className="text-[#46D3F6]">{tool.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{tool.pricingModel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono" dir="ltr">
                      {tool.subreddits.join(' / ')}
                    </span>
                  </div>

                  <h3 className="text-base md:text-lg font-semibold text-[#EDF1FA]">{tool.name}</h3>

                  <p className="text-sm text-[#EDF1FA]/90 font-medium">
                    {locale === 'fa' ? tool.primaryRole.fa : tool.primaryRole.en}
                  </p>

                  <p className="text-sm text-[#A1ACC4] leading-relaxed">
                    {locale === 'fa' ? tool.redditConsensusFa : tool.redditConsensusEn}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#232B3B] text-xs">
                  <div className="space-y-1.5">
                    <h4 className="font-semibold text-[#34D399]">{copy.strengthsLabel}</h4>
                    <ul className="space-y-1 text-[#C4CCE0] list-disc ps-4" dir="ltr">
                      {tool.strengthsEn.map((s) => (
                        <li key={s} className="leading-relaxed">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="font-semibold text-[#A78BFA]">{copy.limitationsLabel}</h4>
                    <ul className="space-y-1 text-[#A1ACC4] list-disc ps-4" dir="ltr">
                      {tool.limitationsEn.map((l) => (
                        <li key={l} className="leading-relaxed">
                          {l}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#232B3B] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-[#6E7B96]">{copy.pairingLabel}:</span>
                  <span className="font-mono text-[#A1ACC4]" dir="ltr">
                    {tool.bestPairedWith.join(' + ')}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}

        {subTab === 'reddit' && (
          <div className="space-y-4">
            {filteredNotes.map((note, idx) => (
              <article
                key={note.id}
                className="bg-[#171B24] border border-[#293244] rounded-lg p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#7D8AA6]">
                    <span className="font-mono text-[#46D3F6]">0{idx + 1}.</span>
                    <span>
                      {locale === 'fa' ? STAGE_LABELS[note.stage].fa : STAGE_LABELS[note.stage].en}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono" dir="ltr">
                      {note.subreddits.join(', ')}
                    </span>
                  </div>
                </div>

                <h3 className="text-base md:text-lg font-semibold text-[#EDF1FA]">
                  {locale === 'fa' ? note.title.fa : note.title.en}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-semibold text-[#F87171]">{copy.bottleneckLabel}</h4>
                    <p className="text-sm text-[#C4CCE0] leading-relaxed">
                      {locale === 'fa' ? note.bottleneckFa : note.bottleneckEn}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="text-xs font-semibold text-[#A1ACC4]">{copy.rootCauseLabel}</h4>
                    <p className="text-sm text-[#A1ACC4] leading-relaxed">
                      {locale === 'fa' ? note.rootCauseFa : note.rootCauseEn}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="text-xs font-semibold text-[#34D399]">{copy.workaroundLabel}</h4>
                    <p className="text-sm text-[#EDF1FA] leading-relaxed">
                      {locale === 'fa' ? note.verifiedWorkaroundFa : note.verifiedWorkaroundEn}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#232B3B] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <span className="text-[#46D3F6] font-semibold">{copy.ruleLabel}:</span>
                  <span className="font-mono text-[#D5DDF0]" dir="ltr">
                    {note.actionableRuleEn}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}

        {subTab === 'pipelines' && (
          <div className="space-y-5">
            {REFERENCE_PIPELINES.map((pipe) => (
              <section
                key={pipe.id}
                className="bg-[#171B24] border border-[#293244] rounded-lg p-6 space-y-5"
              >
                <div className="space-y-2">
                  <p className="text-xs text-[#8B5CF6] font-medium">
                    {locale === 'fa' ? pipe.audience.fa : pipe.audience.en}
                  </p>
                  <h3 className="text-lg font-semibold text-[#EDF1FA]">
                    {locale === 'fa' ? pipe.name.fa : pipe.name.en}
                  </h3>
                  <p className="text-sm text-[#A1ACC4] max-w-[75ch]">
                    {locale === 'fa' ? pipe.summary.fa : pipe.summary.en}
                  </p>
                </div>

                <div className="overflow-x-auto border border-[#232B3B] rounded-md">
                  <table className="w-full text-start border-collapse text-xs md:text-sm">
                    <thead>
                      <tr className="bg-[#12161E] text-[#7D8AA6] border-b border-[#232B3B]">
                        <th className="py-2.5 px-4 text-start font-medium">Step</th>
                        <th className="py-2.5 px-4 text-start font-medium">Tools &amp; MCPs</th>
                        <th className="py-2.5 px-4 text-start font-medium">Handoff Format</th>
                        <th className="py-2.5 px-4 text-start font-medium">Purpose</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#232B3B]">
                      {pipe.stages.map((st) => (
                        <tr key={st.stepName} className="hover:bg-[#1C2230] transition-colors">
                          <td className="py-3 px-4 font-medium text-[#EDF1FA] whitespace-nowrap">
                            {st.stepName}
                          </td>
                          <td className="py-3 px-4 font-mono text-xs text-[#D5DDF0]" dir="ltr">
                            {st.tools}
                          </td>
                          <td className="py-3 px-4 font-mono text-xs text-[#46D3F6]" dir="ltr">
                            {st.handoffFormat}
                          </td>
                          <td className="py-3 px-4 text-[#A1ACC4]">
                            {locale === 'fa' ? st.purposeFa : st.purposeEn}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="text-xs text-[#A1ACC4] pt-1">
                  {locale === 'fa' ? pipe.tradeoffsFa : pipe.tradeoffsEn}
                </p>
              </section>
            ))}
          </div>
        )}
      </SubTabTransition>
    </div>
  );
}
