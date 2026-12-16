---
title: "CineMCP Atlas — Technical Specification & Implementation Plan"
version: "2.0.0"
status: "Ready for Engineering"
architecture: "100% Client-Side SPA (Zero-Backend)"
ui_locales: ["fa-IR (RTL)", "en-US (LTR)"]
compiler_output_locale: "en-US (AI-Ready Markdown)"
---

# CineMCP Atlas — Technical Specification & Implementation Plan

**CineMCP Atlas** is a bilingual (`FA` RTL / `EN` LTR) research workbench and deterministic **AI-Ready Markdown Compiler** designed for AI filmmakers, screenwriters, and technical directors. It aggregates verified GitHub MCP servers, industry-vetted filmmaking tools, and field-tested Reddit community consensus into a structured client-side knowledge base, compiling it on demand into a high-precision English `.md` dossier and OS-aware MCP client configuration (`JSON`) ready for immediate injection into LLMs and agentic IDEs.

---

## 0. Project Constitution & Explicit Non-Goals

### Core Outcome
Deliver a deterministic, zero-hallucination English `.md` knowledge dossier and runnable MCP client configuration in **under three clicks**, with zero runtime infrastructure cost.

### Non-Negotiable Principles
1. **Zero-Backend & Zero-API Burn:** 100% client-side execution (`React` + `TypeScript` + `localStorage`). No external databases, authentication servers, or runtime LLM API calls.
2. **Verifiable Data Integrity:** Every MCP server entry must reference a real GitHub `owner/repo`, an explicit stability tier, and a `lastVerified` timestamp (`YYYY-MM`) to prevent stale-config failures.
3. **Strict BiDi Isolation:** When the UI is in Persian (`dir="rtl"`), all technical identifiers (`owner/repo`), JSON payloads, terminal commands, and raw Markdown previews must be strictly isolated with `dir="ltr"` and `unicode-bidi: isolate`.
4. **Deterministic Compilation:** Output Markdown is generated programmatically from typed datasets—never summarized or truncated by a probabilistic model.

### Explicit Non-Goals (v1.0 YAGNI Boundaries)
- **No User Accounts or Cloud Sync:** All user state persists locally via versioned `localStorage`.
- **No Live GitHub/Reddit API Scraping:** Avoids CORS proxies, API rate limits, and flaky runtime dependencies.
- **No In-Browser MCP Execution:** The application compiles documentation and client configurations; it does not host or proxy MCP servers.

---

## 1. Product Architecture & Core Modules

### 1.1 Priority Knowledge Domains
1. **Screenwriting, Dramatic Structure & Narrative Memory:** Story Bible management, Fountain workflows, and Knowledge Graph MCPs.
2. **Visual Development, Storyboarding & Character Consistency:** LookDev, LoRA workflows, keyframe consistency, and multi-shot continuity.
3. **Production & Post-Production Automation:** MCP integrations for Blender, ComfyUI, video generation engines (`Kling`, `Runway`, `Luma`, `Fal.ai`), and audio/finishing tools (`ElevenLabs`, `Unreal Engine`, `DaVinci Resolve`).

### 1.2 Primary Views & User Flows
1. **Pipeline Blueprint (`overview`):**
   - End-to-end 3-stage AI filmmaking architecture mapped to a concrete short-film workflow (`Fountain` → `Obsidian Memory MCP` → `Flux/LoRA` → `Blender/ComfyUI MCP` → `Kling/DaVinci Resolve`).
   - **One-Click Starter Stacks:** Instant preset loaders (e.g., *100% Free/Local Stack*, *Solo Screenwriter*, *ComfyUI + Kling Director*, *Full 3D/Blender Pipeline*).
2. **GitHub MCP Registry (`mcps`):**
   - Searchable, filterable directory of 24+ verified MCP servers.
   - Multi-facet filters: Pipeline Stage, Transport Protocol (`stdio` | `Hosted OAuth` | `Editor Plugin`), and Cost Model (`Free/Local` | `Freemium` | `Paid API`).
   - **Detail Inspector Drawer:** Displays exposed tools, caveats, OS compatibility, and a one-click *"Add to MCP Stack"* action (dismissible via `Escape`).
3. **Pro Tools & Reddit Consensus (`tools`):**
   - Comparative matrix of leading AI filmmaking tools paired with a **Field Bottleneck Playbook** summarizing root causes and verified workarounds from `r/Screenwriting`, `r/Filmmakers`, `r/aifilmmaking`, `r/aivideo`, `r/ComfyUI`, `r/ClaudeAI`, and `r/mcp` (e.g., *Mid-Video Drift*, *LoRA Face-Bleeding*, *Blind FFmpeg Editing*).
4. **OS-Aware MCP Config Builder (`builder`):**
   - **Target Client Selector:** `Claude Desktop` | `Cursor` | `Cline / OpenCode`.
   - **OS Syntax Toggle:** `Windows (cmd /c npx)` vs. `macOS / Linux (npx)` to eliminate cross-platform `stdio` launch failures.
   - **Dynamic Pre-Flight Checklist:** Automatically extracts required environment variables (e.g., `FAL_KEY`, `ELEVENLABS_API_KEY`) and local runtime prerequisites (`Node.js 18+`, `Blender 4.2+`) based on the user's selected stack.
5. **AI-Ready Markdown Compiler Studio (`compiler`):**
   - **Compilation Modes:** *Zero-Omission Master Dossier* (default, zero data loss), *Compact Token-Saver Mode* (schemas, repo IDs, and JSON only), or *Custom Section Profile*.
   - **Output Target Wrappers:** `Master Dossier (.md)` | `Claude Project Knowledge` | `Cursor Rules / System Prompt`.
   - **Token Budget Guardrail Bar:** Real-time line, word, and token estimator with visual thresholds: Green (`< 8k`), Amber (`8k–20k`), and Red (`> 20k`, warning of lost-in-the-middle degradation on smaller context windows).
   - **Export Actions:** Toggleable Raw/Rendered preview, one-click clipboard copy (with legacy fallback), and direct UTF-8 file download (`cinemcp-ai-filmmaking-master-dossier.md`).

---

## 2. Design System & UX Standards

- **Aesthetic Direction:** *Editorial Dark Studio Console* — inspired by professional color-grading and NLE suites; high legibility, single-level depth, zero visual clutter.
- **Color Architecture (60-30-10 Rule):**
  - **60% Canvas (`--bg-canvas`):** Deep neutral obsidian (`#0B0D11`).
  - **30% Structural Surfaces (`--bg-surface`, `--border-subtle`):** Matte slate (`#131720`, `#191F2B`) with crisp `1px` dividers (`#252C3B`).
  - **10% Accent (`--accent-primary`):** Warm cinema amber (`#E5A93C` / `#F0B94E`) reserved strictly for primary export CTAs, active navigation states, and key focus indicators.
  - **Semantic Status:** Green (`#22C55E`), Amber (`#D97706`), and Red (`#EF4444`) used exclusively with explicit text labels.
- **Typography (2+1 System):**
  - **English UI:** `Bricolage Grotesque` (headings/wordmark) + `Plus Jakarta Sans` (body/tables).
  - **Persian UI:** `Vazirmatn` for crisp RTL legibility.
  - **Code & Telemetry:** `JetBrains Mono` with `font-variant-numeric: tabular-nums`.
- **Interaction & Motion:**
  - Three-zone top navigation bar (Wordmark | Single-line Nav | Primary `Export AI .md` CTA).
  - Sub-200ms transitions (`cubic-bezier(0.16, 1, 0.3, 1)`) restricted to `opacity` and `transform`.
  - Immediate toast notifications for clipboard copy, file export, and stack mutations.

---

## 3. Architecture Decision Records (ADRs)

| ID | Decision | Rationale & Trade-Off |
| :--- | :--- | :--- |
| **ADR-01** | **Deterministic Client-Side Markdown Engine** | Guarantees zero-omission output, instant compilation, and zero API costs. *Trade-off:* Dataset updates require code/JSON updates (mitigated via `lastVerified` metadata). |
| **ADR-02** | **OS-Aware JSON Config Generation** | Prevents the #1 failure mode for Windows `stdio` MCP servers (`npx` vs. `cmd /c npx`) and surfaces missing `env` keys before the user copies the config. |
| **ADR-03** | **Token-Budget Guardrails + Compact Mode** | Protects LLM retrieval accuracy when users inject the dossier into models with tighter context limits, while preserving Zero-Omission as the canonical archive mode. |
| **ADR-04** | **Versioned `localStorage` Persistence** | Stores `locale`, `selectedMcpIds`, and `compilerOptions` under `cinemcp_state_v1` with safe JSON parse fallbacks to prevent corrupted-state crashes. |

---

## 4. Data Schema & Edge-Case Handling

### 4.1 Core TypeScript Interfaces

```typescript
export type PipelineStage =
  | 'screenwriting-memory'
  | 'visual-storyboard'
  | 'blender-comfyui-video'
  | 'audio-post-virtual';

export type TransportType = 'stdio' | 'oauth' | 'plugin';
export type CostModel = 'free-local' | 'freemium' | 'paid-api';
export type StabilityTier = 'production' | 'beta' | 'experimental';

export interface LocalizedText {
  en: string;
  fa: string;
}

export interface McpServerEntry {
  id: string;
  name: string;
  repo: string; // e.g., "ahujasid/mcp-for-blender"
  url: string;
  stage: PipelineStage;
  transport: TransportType;
  costModel: CostModel;
  stability: StabilityTier;
  lastVerified: string; // "YYYY-MM"
  osSupport: ('windows' | 'macos' | 'linux')[];
  requiredEnvVars: string[];
  prerequisites: string[];
  summary: LocalizedText;
  capabilitiesEn: string[]; // Used verbatim in AI-Ready .md
  caveats: LocalizedText;
  configTemplate: {
    unix: { command: string; args: string[]; env?: Record<string, string> };
    windows: { command: string; args: string[]; env?: Record<string, string> };
  };
}

export interface FilmToolEntry {
  id: string;
  name: string;
  category:
    | 'Screenwriting'
    | 'Story Bible'
    | 'Storyboard & LookDev'
    | 'Character Consistency'
    | 'Video Generation'
    | 'Upscaling & Polish';
  pipelineRole: LocalizedText;
  redditConsensus: {
    pros: string[];
    cons: string[];
    pricingNote: string;
  };
  recommendedPairings: string[];
}

export interface RedditConsensusNote {
  id: string;
  bottleneckTitle: LocalizedText;
  subreddits: string[];
  rootCause: LocalizedText;
  verifiedWorkaround: LocalizedText;
}

export interface ReferencePipeline {
  id: string;
  title: LocalizedText;
  targetPersona: LocalizedText;
  includedMcpIds: string[];
  workflowStepsEn: string[];
}
```

### 4.2 Edge Cases & Defensive Safeguards
- **Empty MCP Stack in JSON Builder:** Render a guided empty state with a one-click *"Load Recommended Starter Stack"* button rather than an empty `{ "mcpServers": {} }` shell.
- **Zero Search/Filter Results:** Display a clean empty state with an immediate *"Reset All Filters"* action.
- **Clipboard API Restrictions:** Implement an automatic hidden-`<textarea>` fallback if `navigator.clipboard.writeText` is unavailable in restricted contexts.
- **Corrupted `localStorage`:** Wrap state hydration in `try/catch` and silently reset to default schema on parse failure.

---

## 5. Dependency-Ordered Execution Roadmap

### Wave 1: Data Layer & Deterministic Engines (Critical Path)
- **Task 1.1 — Schema & Verified Knowledge Base (`src/data/`)**
  - *Deliverables:* `types.ts`, `mcps.ts` (24+ verified servers), `tools.ts`, `redditConsensus.ts`, `pipelines.ts`.
  - *Verification:* Zero `tsc --noEmit` errors; 100% of MCP entries contain valid `owner/repo` and `lastVerified` fields.
- **Task 1.2 — Markdown Compiler & Token Estimator (`src/engines/mdCompiler.ts`)**
  - *Deliverables:* Pure deterministic compiler supporting Zero-Omission, Compact Mode, YAML Frontmatter, AI System Directives, and token/line/word telemetry.
  - *Verification:* Unit test confirming 100% MCP inclusion in Zero-Omission mode and valid Markdown table formatting.
- **Task 1.3 — OS-Aware Config Builder (`src/engines/configBuilder.ts`)**
  - *Deliverables:* Valid JSON generator for Claude Desktop, Cursor, and Cline across Windows and macOS/Linux, plus dynamic `requiredEnvVars` aggregation.
  - *Verification:* `JSON.parse()` validation across all client/OS combinations.

### Wave 2: Shell, Design System & BiDi Architecture (Parallelizable)
- **Task 2.1 — Theme Tokens, Typography & RTL/LTR Engine (`src/styles/`, `src/i18n/`)**
  - *Deliverables:* CSS custom properties, instant `dir="rtl" | "ltr"` switcher, and `.ltr-code` BiDi isolation utility.
  - *Verification:* Visual audit confirming zero BiDi corruption on repo paths and JSON blocks in Persian mode.
- **Task 2.2 — State & Persistence Store (`src/store/useAtlasStore.ts`)**
  - *Deliverables:* Synchronized state across Registry, JSON Builder, and MD Compiler with versioned `localStorage`.

### Wave 3: Feature Views & Integration
- **Task 3.1:** `PipelineBlueprintView` (with 1-click starter stacks) & `McpRegistryView` (filters + Detail Drawer).
- **Task 3.2:** `ProToolsConsensusView` (matrix + bottleneck playbook) & `JsonConfigBuilderView` (OS/client toggles + pre-flight checklist).
- **Task 3.3:** `MdCompilerStudioView` (Raw/Rendered preview, Token Budget Bar, Copy & UTF-8 Download).

### Wave 4: Final Verification Gate
- [ ] Zero-Omission `.md` export includes all 24+ MCP servers without truncation.
- [ ] Generated JSON parses cleanly in both Windows (`cmd /c npx`) and macOS/Linux (`npx`) modes.
- [ ] Instant `FA ↔ EN` toggling preserves table alignment and isolates all technical strings.
- [ ] Downloaded `cinemcp-ai-filmmaking-master-dossier.md` opens with clean UTF-8 encoding.

---

## 6. Project State Snapshot
- **Current Phase:** Specification & Architecture Freeze (v2.0 Complete).
- **Locked Decisions:** Zero-Backend SPA, Bilingual UI → English AI-Ready `.md`, OS-Aware JSON Builder, Token Budget Guardrails.
- **Immediate Next Action:** Approve `v2.0` and initiate **Wave 1 / Task 1.1** (project scaffolding and typed MCP dataset).