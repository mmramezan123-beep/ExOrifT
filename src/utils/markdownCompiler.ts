import { MCP_SERVERS } from '../data/mcpServers';
import {
  PRO_FILM_TOOLS,
  REDDIT_CONSENSUS_NOTES,
  REFERENCE_PIPELINES
} from '../data/toolsAndConsensus';
import {
  CompilerOptions,
  CompilerPresetId,
  CompilerSectionId,
  McpServerEntry,
  PipelineStage
} from '../data/types';

export const ALL_SECTIONS_ENABLED: Record<CompilerSectionId, boolean> = {
  frontmatter: true,
  ai_directives: true,
  executive_architecture: true,
  mcp_screenwriting_memory: true,
  mcp_visual_storyboard: true,
  mcp_blender_comfyui_video: true,
  mcp_audio_post_virtual: true,
  pro_tools_matrix: true,
  reddit_field_notes: true,
  character_consistency_sop: true,
  reference_pipelines: true,
  mcp_json_config: true
};

export const DEFAULT_COMPILER_OPTIONS: CompilerOptions = {
  preset: 'full_zero_omission',
  sections: { ...ALL_SECTIONS_ENABLED },
  includeSystemPrompt: true,
  includeSelectedJsonConfig: true,
  includeAllMcpSnippets: true,
  targetModelHint: 'Universal LLM (Claude / GPT / Gemini)'
};

export const PRESET_SECTION_MAP: Record<CompilerPresetId, Record<CompilerSectionId, boolean>> = {
  full_zero_omission: { ...ALL_SECTIONS_ENABLED },
  screenwriting_memory: {
    frontmatter: true,
    ai_directives: true,
    executive_architecture: true,
    mcp_screenwriting_memory: true,
    mcp_visual_storyboard: false,
    mcp_blender_comfyui_video: false,
    mcp_audio_post_virtual: false,
    pro_tools_matrix: true,
    reddit_field_notes: true,
    character_consistency_sop: false,
    reference_pipelines: true,
    mcp_json_config: true
  },
  visual_consistency: {
    frontmatter: true,
    ai_directives: true,
    executive_architecture: true,
    mcp_screenwriting_memory: false,
    mcp_visual_storyboard: true,
    mcp_blender_comfyui_video: true,
    mcp_audio_post_virtual: false,
    pro_tools_matrix: true,
    reddit_field_notes: true,
    character_consistency_sop: true,
    reference_pipelines: true,
    mcp_json_config: true
  },
  blender_comfyui_video: {
    frontmatter: true,
    ai_directives: true,
    executive_architecture: true,
    mcp_screenwriting_memory: false,
    mcp_visual_storyboard: true,
    mcp_blender_comfyui_video: true,
    mcp_audio_post_virtual: true,
    pro_tools_matrix: true,
    reddit_field_notes: true,
    character_consistency_sop: true,
    reference_pipelines: true,
    mcp_json_config: true
  }
};

export function buildMcpClientConfigJson(selectedIds: string[], useAllIfEmpty = true): string {
  const chosen =
    selectedIds.length > 0
      ? MCP_SERVERS.filter((m) => selectedIds.includes(m.id))
      : useAllIfEmpty
        ? MCP_SERVERS
        : [];

  const mcpServersObject: Record<string, Record<string, unknown>> = {};
  for (const entry of chosen) {
    mcpServersObject[entry.configKey] = entry.configSnippet;
  }

  return JSON.stringify({ mcpServers: mcpServersObject }, null, 2);
}

function renderMcpStageSection(
  sectionNumber: string,
  title: string,
  subtitle: string,
  stage: PipelineStage,
  includeSnippets: boolean
): string {
  const servers = MCP_SERVERS.filter((s) => s.stage === stage);
  const lines: string[] = [];

  lines.push(`## ${sectionNumber}. ${title}`);
  lines.push('');
  lines.push(subtitle);
  lines.push('');
  lines.push('| MCP Server | Repository / Source | Transport | Maturity | Primary Role |');
  lines.push('| :--- | :--- | :--- | :--- | :--- |');
  for (const s of servers) {
    lines.push(
      `| **${s.name}** | \`${s.repo}\` | ${s.transport} | ${s.maturity} | ${s.category.en} |`
    );
  }
  lines.push('');

  for (const s of servers) {
    lines.push(...renderSingleMcpDetail(s, includeSnippets));
  }

  return lines.join('\n');
}

function renderSingleMcpDetail(s: McpServerEntry, includeSnippets: boolean): string[] {
  const out: string[] = [];
  out.push(`### ${s.name}`);
  out.push(`- **Repository / Identifier**: \`${s.repo}\` (${s.url})`);
  out.push(`- **Category**: ${s.category.en}`);
  out.push(`- **Transport / Runtime**: ${s.transport} | **Maturity**: ${s.maturity}`);
  out.push(`- **Summary**: ${s.summary.en}`);
  out.push(`- **Workflow Role**: ${s.workflowRoleEn}`);
  out.push('- **Verified Capabilities**:');
  for (const cap of s.coreCapabilitiesEn) {
    out.push(`  - ${cap}`);
  }
  out.push(`- **Representative Exposed Tools**: ${s.exposedToolsExample.map((t) => `\`${t}\``).join(', ')}`);
  out.push(`- **Professional Caveats & Guardrails**: ${s.caveatsEn}`);
  out.push(`- **Recommended Pairing**: ${s.recommendedPairing.join(', ')}`);
  out.push(`- **Sources**: ${s.sources.join(' | ')}`);
  if (includeSnippets) {
    out.push('- **MCP Client Configuration Snippet**:');
    out.push('```json');
    out.push(JSON.stringify({ [s.configKey]: s.configSnippet }, null, 2));
    out.push('```');
  }
  out.push('');
  return out;
}

export function compileAiReadyMarkdown(
  options: CompilerOptions,
  selectedMcpIds: string[]
): string {
  const { sections } = options;
  const activeCount = Object.values(sections).filter(Boolean).length;
  const totalCount = Object.keys(sections).length;
  const isZeroOmission = activeCount === totalCount && options.includeAllMcpSnippets;
  const blocks: string[] = [];

  if (sections.frontmatter) {
    blocks.push(`---
title: "ExOrifT — AI Screenwriting, Film Design & Filmmaking MCP Technical Dossier"
document_type: "AI-Ready Reference Knowledge Base"
language: "en-US"
zero_omission_mode: ${isZeroOmission}
target_llm_profile: "${options.targetModelHint}"
compiled_date: "2026-12-14"
coverage:
  primary_mcp_entries: ${MCP_SERVERS.length}
  pro_tool_categories: ${PRO_FILM_TOOLS.length}
  reddit_field_notes: ${REDDIT_CONSENSUS_NOTES.length}
  reference_pipelines: ${REFERENCE_PIPELINES.length}
verified_sources:
  - "GitHub Open-Source MCP Repositories & Official Vendor MCP Docs"
  - "Reddit Professional Communities (r/Screenwriting, r/WritingWithAI, r/Filmmakers, r/aifilmmaking, r/aivideo, r/ComfyUI, r/ClaudeAI, r/mcp)"
  - "Curated MCP Directories (punkpeye/awesome-mcp-servers, korchasa/awesome-mcp, mcpservers.org, mcp.film, Comfy-Org/awesome-comfy)"
---`);
  }

  blocks.push(`# ExOrifT — AI Screenwriting, Visual Film Design & MCP Production Architecture Master Technical Dossier

> **Purpose**: This document is a verified, zero-omission technical knowledge base synthesizing active **GitHub Model Context Protocol (MCP) servers**, **professional AI screenwriting & film pre-production tools**, and **field-tested consensus from Reddit filmmaking and AI engineering communities**. It is structured specifically for ingestion by LLMs and autonomous coding/creative agents.`);

  if (sections.ai_directives && options.includeSystemPrompt) {
    blocks.push(`## 0. AI Agent System Usage Directives

When you (the AI assistant or agent) receive this document as context for advising a filmmaker, screenwriter, or Technical Director, enforce the following operating rules:

1. **No Unverified Fabrication**: Recommend only verified MCP repositories, APIs, and production tools documented in this dossier (or explicitly flag when proposing an external experimental alternative).
2. **Enforce Pipeline Separation**: Never collapse screenwriting, look development, and video generation into a single naive prompt. Always guide the user through **Stage 1 (Story Bible & Fountain Script) -> Stage 2 (Stills, Character Sheets & Storyboard Lock) -> Stage 3 (3D/ControlNet/I2V Motion) -> Stage 4 (Audio & Human-Editable NLE Finishing)**.
3. **Preserve Industry Standards**: Always output screenplay drafts in valid **Fountain** plain-text syntax (for lossless import into Highland, Fade In, or Final Draft) unless the user requests an alternative format.
4. **Respect Budget & Continuity Guardrails**: Proactively warn the user against blind Text-to-Video credit burn, global multi-character LoRA face-bleeding, and blind raw FFmpeg cuts without a declarative timeline schema.
5. **Deliver Executable Artifacts**: Whenever recommending an MCP stack, provide the exact \`claude_desktop_config.json\` / Cursor MCP JSON snippet, handoff file formats, and clear human-in-the-loop approval checkpoints.`);
  }

  if (sections.executive_architecture) {
    blocks.push(`## 1. Executive Architecture & End-to-End AI Filmmaking Pipeline

Professional creators across \`r/Screenwriting\`, \`r/Filmmakers\`, \`r/aifilmmaking\`, \`r/ComfyUI\`, and \`r/mcp\` have converged on a **modular, decoupled production pipeline** rather than treating AI as a one-click "magic button."

\`\`\`text
┌─────────────────────────────────────────────────────────────────────────────┐
│ STAGE 1: STORY BIBLE, DRAMATIC STRUCTURE & SCREENWRITING                    │
│  Obsidian KG MCP (obsidian-memory-mcp / MegaMem) + Novelcrafter / Claude    │
│  -> Scene-by-Scene Drafting via screenplaywriter-mcp (Fountain AST)         │
│  -> Final Pagination (Highland / Fade In / Final Draft)                     │
│  -> Breakdown & Shot List via wassermanproductions/scriptbreak (FDX -> JSON)│
└────────────────────────────────────┬────────────────────────────────────────┘
                                     ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│ STAGE 2: VISUAL DESIGN, LOOKDEV & CHARACTER CONSISTENCY ("STILLS FIRST")    │
│  Midjourney (Golden Look) + Recraft / Nano Banana (3-Angle Character Sheets)│
│  + Flux Gym Custom LoRA + LTX Studio / dramacanvas MCP / mcp.film Boards    │
│  -> Hero Still Upscaling via Magnific Upscaler (4K Cinema Texture)          │
└────────────────────────────────────┬────────────────────────────────────────┘
                                     ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│ STAGE 3: SPATIAL 3D PRE-VIS, COMFYUI CONTROLNET & VIDEO GENERATION (I2V)    │
│  Optional 3D Camera/Depth Lock: ahujasid/mcp-for-blender | Unreal 5 MCP     │
│  + digitalsamba/agent-video-toolkit (JSON Shot Spec -> Blender Passes)      │
│  -> ComfyUI Local/Cloud MCP (artokun/comfyui-mcp | Comfy-Org | Wan/LTX-2.3) │
│  -> Cloud I2V MCPs (Kling Official MCP | Fal.ai 600+ MCP | Runway/Luma MCP) │
│  -> Corrective Safety Net: InsightFace / ReActor for Mid-Video Drift        │
└────────────────────────────────────┬────────────────────────────────────────┘
                                     ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│ STAGE 4: VOICE CASTING, FOLEY & DECLARATIVE TIMELINE FINISHING              │
│  elevenlabs/elevenlabs-mcp (Dialogue Takes, SFX, Temp Score)                │
│  -> Declarative Timeline Assembly (Kimo / Synkinema / inematds/mcp-video)   │
│  -> Professional Finishing: samuelgursky/davinci-resolve-mcp (Color/Fairlt) │
└─────────────────────────────────────────────────────────────────────────────┘
\`\`\`

### Four Non-Negotiable Architecture Principles
1. **Solve the Film in Stills First**: Lock lighting, lens, wardrobe, and actor likeness in static keyframes before dispatching video generation APIs.
2. **Externalize Story Memory into Knowledge Graphs**: Never rely solely on ephemeral chat context windows for multi-act screenplays; store entities in Markdown/YAML Obsidian MCP vaults or temporal graphs.
3. **Decouple Planning from Rendering (Declarative Schemas)**: Have LLMs emit structured JSON Shot Specs or Declarative Timelines rather than executing blind destructive CLI commands.
4. **Keep Humans at the Finishing Controls**: Always land drafts in standard human-editable tools (Final Draft/Fade In for scripts, ComfyUI sidebars for graphs, DaVinci Resolve for edits).`);
  }

  if (sections.mcp_screenwriting_memory) {
    blocks.push(
      renderMcpStageSection(
        '2',
        'MCP Servers: Screenwriting, Dramatic Structure & Story Bible Memory',
        'Verified GitHub MCP servers solving screenplay AST parsing, FDX/PDF production breakdowns, persistent character/plot memory, and temporal lore tracking.',
        'screenwriting-memory',
        options.includeAllMcpSnippets
      )
    );
  }

  if (sections.mcp_visual_storyboard) {
    blocks.push(
      renderMcpStageSection(
        '3',
        'MCP Servers: Visual Design, Storyboarding & Asset Consistency',
        'MCP servers, agent skill suites, and pre-production specifications bridging scripts to sequential storyboards, mood boards, and consistent 2D/3D assets.',
        'visual-storyboard',
        options.includeAllMcpSnippets
      )
    );
  }

  if (sections.mcp_blender_comfyui_video) {
    blocks.push(
      renderMcpStageSection(
        '4',
        'MCP Servers: Blender 3D, ComfyUI & Video Generation Engines',
        'High-leverage MCP bridges connecting coding/writing agents directly to live 3D Blender viewports, local & cloud ComfyUI node graphs, Fal.ai’s 600+ models, Runway, Luma, and Kling AI.',
        'blender-comfyui-video',
        options.includeAllMcpSnippets
      )
    );
  }

  if (sections.mcp_audio_post_virtual) {
    blocks.push(
      renderMcpStageSection(
        '5',
        'MCP Servers: Virtual Production (UE5), Voice/SFX & Post-Production Timelines',
        'End-to-end finishing MCPs spanning Unreal Engine 5 virtual sets, ElevenLabs voice/foley synthesis, DaVinci Resolve Studio scripting, guardrailed FFmpeg, and declarative timeline editors.',
        'audio-post-virtual',
        options.includeAllMcpSnippets
      )
    );

    blocks.push(`### Extended Ecosystem & Discovery Directories (Zero-Omission Appendix)

In addition to the primary production MCPs detailed above, the following verified registries, commercial endpoints, and specialized niche MCPs surfaced across GitHub and Reddit:

- **Master MCP Discovery Directories**:
  - \`punkpeye/awesome-mcp-servers\` & \`korchasa/awesome-mcp\` — Primary GitHub curated indexes (inspect *Media & Creativity*, *Design & Visualization*, and *Desktop Automation* categories).
  - \`mcpservers.org\` — Live searchable directory indexing official and community MCP integrations.
  - \`mcp.film\` — Specialized film pre-production MCP stack tracker (script breakdowns, storyboard walls, Miro MCP, shot-list builders).
  - \`Comfy-Org/awesome-comfy\` — Official curated catalog of ComfyUI custom nodes, REST APIs, and studio video workflows.
- **Additional Specialized Creative & Video MCP Projects**:
  - \`chrisdreid/comfyui-autograph\` — Alternative automated ComfyUI graph orchestration variant.
  - \`h2a-dev/video-gen-mcp-monolithic\` — Fal.ai-based monolithic video agent MCP with multi-service templates, cost estimation, and optional YouTube publishing.
  - \`sexybells/video-studio-mcp\` — Automated narrated vertical documentary/short generator combining Wikimedia assets, ElevenLabs TTS, and Remotion + FFmpeg.
  - \`Screenplay CLI & MCP\` — Coding-agent MCP server filming automated browser scenarios via Playwright, headless Chromium, and FFmpeg from JSON specs.
  - \`Batchedits.com MCP\`, \`Invideo / ChatCut / Kapwing MCP\`, and \`ClipsDoneForYou (clipsdoneforyou-mcp)\` — Commercial cloud/web MCP servers for bulk footage silence removal, transcript-based rough cuts, dynamic zooms, and long-to-short repurposing with frame provenance payloads.
  - \`Humanread MCP Server\` & \`Ghost Writer (simonediroma/claudeghostwriter.com)\` — Markdown/semantic-HTML publishing, review, voice-preservation, and translation MCPs for narrative authors.
  - Standard **Anthropic Filesystem MCP** — Essential baseline companion server allowing agents to read/write local script folders, shot-list JSON files, and prompt libraries cleanly.`);
  }

  if (sections.pro_tools_matrix) {
    const toolLines: string[] = [];
    toolLines.push('## 6. Best AI Screenwriting, Visual Design & Filmmaking Tools (Reddit & Pro Consensus)');
    toolLines.push('');
    toolLines.push('| Tool / Stack | Category | Primary Pipeline Role | Pricing Model | Key Reddit Sources |');
    toolLines.push('| :--- | :--- | :--- | :--- | :--- |');
    for (const t of PRO_FILM_TOOLS) {
      toolLines.push(
        `| **${t.name}** | ${t.category} | ${t.primaryRole.en} | ${t.pricingModel} | ${t.subreddits.join(', ')} |`
      );
    }
    toolLines.push('');

    for (const t of PRO_FILM_TOOLS) {
      toolLines.push(`### ${t.name}`);
      toolLines.push(`- **Category**: ${t.category} | **Pricing**: ${t.pricingModel}`);
      toolLines.push(`- **Primary Role**: ${t.primaryRole.en}`);
      toolLines.push(`- **Professional & Reddit Consensus (${t.subreddits.join(', ')})**: ${t.redditConsensusEn}`);
      toolLines.push('- **Key Strengths**:');
      for (const st of t.strengthsEn) {
        toolLines.push(`  - ${st}`);
      }
      toolLines.push('- **Known Limitations & Watchouts**:');
      for (const lim of t.limitationsEn) {
        toolLines.push(`  - ${lim}`);
      }
      toolLines.push(`- **Best Paired With**: ${t.bestPairedWith.join(', ')}`);
      toolLines.push('');
    }
    blocks.push(toolLines.join('\n'));
  }

  if (sections.reddit_field_notes) {
    const noteLines: string[] = [];
    noteLines.push('## 7. Reddit & Industry Field Notes — Bottlenecks, Root Causes & Verified Workarounds');
    noteLines.push('');
    noteLines.push('Synthesized from experienced indie filmmakers, screenwriters, ComfyUI engineers, and MCP developers across `r/Screenwriting`, `r/WritingWithAI`, `r/Filmmakers`, `r/aifilmmaking`, `r/aivideo`, `r/ComfyUI`, `r/ClaudeAI`, and `r/mcp`.');
    noteLines.push('');

    REDDIT_CONSENSUS_NOTES.forEach((n, idx) => {
      noteLines.push(`### 7.${idx + 1} ${n.title.en}`);
      noteLines.push(`- **Source Communities**: ${n.subreddits.join(', ')}`);
      noteLines.push(`- **Observed Bottleneck**: ${n.bottleneckEn}`);
      noteLines.push(`- **Technical Root Cause**: ${n.rootCauseEn}`);
      noteLines.push(`- **Verified Production Workaround**: ${n.verifiedWorkaroundEn}`);
      noteLines.push(`- **Actionable Directive for AI Agents**: **${n.actionableRuleEn}**`);
      noteLines.push('');
    });

    blocks.push(noteLines.join('\n'));
  }

  if (sections.character_consistency_sop) {
    blocks.push(`## 8. Character & Visual Consistency Standard Operating Procedure (SOP)

Achieving multi-shot character and wardrobe continuity is universally identified as the #1 bottleneck in AI filmmaking. Follow this verified 6-step SOP:

1. **Establish the Golden Look Frame**: Generate 3–5 lighting/mood reference stills in **Midjourney** or **Flux** locking film stock, color palette, lens focal length (e.g., 35mm anamorphic), and practical lighting direction.
2. **Build a Multi-Angle Character Reference Sheet**: Before generating any scene shots, produce a clean neutral-lit reference sheet containing **Front, 3/4 Left, 3/4 Right, and Side Profile** views of the actor in locked hero wardrobe using **Recraft**, **Nano Banana (Pro/2)**, or **Scenario**.
3. **Train a Dedicated Identity Lock (For Multi-Scene Projects)**: For films exceeding 10 shots per character, train a dedicated **Flux LoRA** using **Flux Gym** on 15–25 consistent angles/expressions from the character sheet.
4. **Prevent Multi-Character Face Bleeding**: In two-shots or ensemble frames, NEVER stack two character LoRAs globally. Use **ComfyUI Regional Prompting / Attention Couple** (via \`artokun/comfyui-mcp\`), perform sequential masked inpainting per actor, or design classical **Shot / Reverse-Shot** coverage.
5. **Lock 3D Spatial Geometry When Needed**: For complex room layouts or strict 180-degree screen direction, block a greybox scene in **Blender MCP** (\`ahujasid/mcp-for-blender\`) and export Depth + OpenPose maps into ComfyUI ControlNet before rendering keyframes.
6. **Upscale Hero Stills -> Animate via I2V -> Digital Puppet Safety Net**:
   - Enhance approved keyframes to 4K micro-texture with **Magnific Upscaler** (keep creativity conservative on close-ups to preserve likeness).
   - Animate via **Image-to-Video** (**Kling AI Character ID**, **Seedance 2.0**, **Runway**, **Luma**, or local **Wan / LTX-2.3** in ComfyUI).
   - If an otherwise strong motion take suffers slight mid-video profile drift, apply a targeted **InsightFace / ReActor** corrective pass rather than discarding the take.`);
  }

  if (sections.reference_pipelines) {
    const pipeLines: string[] = [];
    pipeLines.push('## 9. Production-Tested End-to-End Reference Pipelines');
    pipeLines.push('');

    for (const p of REFERENCE_PIPELINES) {
      pipeLines.push(`### ${p.name.en}`);
      pipeLines.push(`- **Target Persona**: ${p.audience.en}`);
      pipeLines.push(`- **Overview**: ${p.summary.en}`);
      pipeLines.push('');
      pipeLines.push('| Pipeline Step | Tools & MCP Servers | Handoff Format | Operational Purpose |');
      pipeLines.push('| :--- | :--- | :--- | :--- |');
      for (const st of p.stages) {
        pipeLines.push(`| **${st.stepName}** | ${st.tools} | \`${st.handoffFormat}\` | ${st.purposeEn} |`);
      }
      pipeLines.push('');
      pipeLines.push(`- **Trade-Offs & Resource Profile**: ${p.tradeoffsEn}`);
      pipeLines.push('');
    }
    blocks.push(pipeLines.join('\n'));
  }

  if (sections.mcp_json_config && options.includeSelectedJsonConfig) {
    const selectedEntries =
      selectedMcpIds.length > 0
        ? MCP_SERVERS.filter((m) => selectedMcpIds.includes(m.id))
        : MCP_SERVERS;
    const configJson = buildMcpClientConfigJson(selectedMcpIds, true);

    blocks.push(`## 10. Ready-to-Use MCP Client Configuration (\`claude_desktop_config.json\` / Cursor \`mcp.json\`)

Includes **${selectedEntries.length}** configured MCP server${selectedEntries.length === 1 ? '' : 's'} (${selectedMcpIds.length > 0 ? 'custom user-selected stack' : 'complete master stack'}). Replace placeholder local paths and API keys via environment variables before launching your MCP host.

\`\`\`json
${configJson}
\`\`\`

### Screenwriting System Prompt Template (Ready to Pair with Fountain + Obsidian MCP)
\`\`\`text
You are a senior screenplay architect and co-writer working inside a Fountain-based MCP studio.
1. Before drafting any scene, query the Obsidian Memory MCP for every character, location, and active secret present in the scene.
2. Draft strictly scene-by-scene in valid Fountain syntax (INT./EXT. sluglines, lean visual action lines capped at 3 lines per block, zero camera bloat unless story-critical, zero parenthetical stage directions inside dialogue unless essential for subtext).
3. Prioritize dramatic subtext, objective/obstacle tension, and distinct character speech rhythms. Avoid cliché LLM phrasing, repetitive sentence cadence, or characters explicitly stating their emotions.
4. After each scene, update the Obsidian Story Bible with new facts/clues revealed and validate runtime via screenplaywriter-mcp (1 page = 1 minute).
\`\`\``);
  }

  return blocks.join('\n\n') + '\n';
}

export interface MarkdownMetrics {
  lines: number;
  words: number;
  chars: number;
  kb: string;
  estimatedTokens: number;
}

export function computeMarkdownMetrics(markdown: string): MarkdownMetrics {
  const lines = markdown.split('\n').length;
  const words = markdown.trim() ? markdown.trim().split(/\s+/).length : 0;
  const chars = markdown.length;
  const kb = (new Blob([markdown]).size / 1024).toFixed(1);
  const estimatedTokens = Math.ceil(chars / 3.8);
  return { lines, words, chars, kb, estimatedTokens };
}

export function downloadTextFile(
  filename: string,
  content: string,
  mimeType = 'text/markdown;charset=utf-8'
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
