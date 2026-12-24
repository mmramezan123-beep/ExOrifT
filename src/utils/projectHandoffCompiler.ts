import type {
  ProjectSnapshot,
  ProjectSnapshotFile,
  SnapshotFileCategory
} from 'virtual:exorift-project-snapshot';

export type { ProjectSnapshot, ProjectSnapshotFile, SnapshotFileCategory };

export type HandoffPresetId = 'full_project' | 'architecture_and_ui' | 'data_and_engines';

export interface HandoffOptions {
  preset: HandoffPresetId;
  includeAiDirectives: boolean;
  includeArchitectureDiagram: boolean;
  includeDesignSystem: boolean;
  includeDataContracts: boolean;
  includeAssetInventory: boolean;
  includeFileIndex: boolean;
  categories: Record<SnapshotFileCategory, boolean>;
  targetChangeBrief: string;
}

export const ALL_CATEGORIES_ENABLED: Record<SnapshotFileCategory, boolean> = {
  config: true,
  core: true,
  components: true,
  data: true,
  utils: true
};

export const DEFAULT_HANDOFF_OPTIONS: HandoffOptions = {
  preset: 'full_project',
  includeAiDirectives: true,
  includeArchitectureDiagram: true,
  includeDesignSystem: true,
  includeDataContracts: true,
  includeAssetInventory: true,
  includeFileIndex: true,
  categories: { ...ALL_CATEGORIES_ENABLED },
  targetChangeBrief: ''
};

export const HANDOFF_PRESET_MAP: Record<HandoffPresetId, Partial<HandoffOptions>> = {
  full_project: {
    preset: 'full_project',
    includeAiDirectives: true,
    includeArchitectureDiagram: true,
    includeDesignSystem: true,
    includeDataContracts: true,
    includeAssetInventory: true,
    includeFileIndex: true,
    categories: { ...ALL_CATEGORIES_ENABLED }
  },
  architecture_and_ui: {
    preset: 'architecture_and_ui',
    includeAiDirectives: true,
    includeArchitectureDiagram: true,
    includeDesignSystem: true,
    includeDataContracts: true,
    includeAssetInventory: true,
    includeFileIndex: true,
    categories: {
      config: true,
      core: true,
      components: true,
      data: false,
      utils: false
    }
  },
  data_and_engines: {
    preset: 'data_and_engines',
    includeAiDirectives: true,
    includeArchitectureDiagram: true,
    includeDesignSystem: false,
    includeDataContracts: true,
    includeAssetInventory: false,
    includeFileIndex: true,
    categories: {
      config: false,
      core: false,
      components: false,
      data: true,
      utils: true
    }
  }
};

export const CATEGORY_ORDER: SnapshotFileCategory[] = [
  'config',
  'core',
  'components',
  'data',
  'utils'
];

export const CATEGORY_LABELS: Record<SnapshotFileCategory, { en: string; fa: string; sectionTitle: string }> = {
  config: {
    en: 'Root Config & Entry',
    fa: 'پیکربندی ریشه و نقطه ورود',
    sectionTitle: 'Root Configuration & Entry Files'
  },
  core: {
    en: 'App Shell & Styles',
    fa: 'پوسته اصلی و استایل‌ها',
    sectionTitle: 'Core Application Shell & Global Styles'
  },
  components: {
    en: 'UI Views & Components',
    fa: 'نماها و کامپوننت‌های رابط کاربری',
    sectionTitle: 'UI Views, Modals & Motion Components'
  },
  data: {
    en: 'Typed Knowledge & i18n Data',
    fa: 'دیتاست‌ها، تایپ‌ها و ترجمه‌ها',
    sectionTitle: 'Typed Registries, Consensus Data & Bilingual i18n'
  },
  utils: {
    en: 'Compiler & Export Engines',
    fa: 'موتورهای کامپایل و خروجی',
    sectionTitle: 'Deterministic Markdown & Batch Export Utilities'
  }
};

export const HANDOFF_FILENAME = 'exorift-full-project-handoff.md';

let snapshotPromiseCache: Promise<ProjectSnapshot> | null = null;

/**
 * Lazily loads the live build/dev-time virtual snapshot chunk so initial app boot stays lean.
 */
export function loadProjectSnapshot(): Promise<ProjectSnapshot> {
  if (!snapshotPromiseCache) {
    snapshotPromiseCache = import('virtual:exorift-project-snapshot').then(
      (mod) => mod.PROJECT_SNAPSHOT
    ).catch((err) => {
      snapshotPromiseCache = null;
      throw err;
    });
  }
  return snapshotPromiseCache;
}

/**
 * Computes a Markdown backtick fence guaranteed not to collide with any backtick sequence
 * appearing inside the wrapped source file (prevents nested code blocks from breaking LLM parsing).
 */
function getSafeFence(content: string): string {
  const matches = content.match(/`+/g);
  let longest = 0;
  if (matches) {
    for (const run of matches) {
      if (run.length > longest) longest = run.length;
    }
  }
  return '`'.repeat(Math.max(3, longest + 1));
}

function formatBytesKb(bytes: number): string {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function describeFileRole(filePath: string): string {
  const map: Record<string, string> = {
    'index.html': 'HTML entry point, Google Fonts loading, metadata & dark body shell',
    'metadata.json': 'AI Studio applet manifest (name, description, capabilities)',
    'package.json': 'Project dependencies, scripts (`dev`, `build`, `lint`) and ESM setup',
    'tsconfig.json': 'TypeScript compiler configuration (ES2022, bundler resolution)',
    'vite.config.ts': 'Vite bundler config, Tailwind plugin, asset copier & live snapshot virtual module',
    '.env.example': 'Placeholder environment variable reference (no real secrets)',
    'src/main.tsx': 'React 19 root mount entry point',
    'src/vite-env.d.ts': 'Ambient TypeScript declarations for Vite client & virtual snapshot module',
    'src/index.css': 'Tailwind CSS v4 theme tokens, font pairings, logo gradient utilities & reduced-motion rules',
    'src/App.tsx': 'Main app shell, 3-zone top bar, bilingual RTL/LTR sync, persistent state, transitions & footer',
    'src/components/BrandMotion.tsx': 'HD logo component with fallback, waveform seam sweep, reel view & sub-tab transitions',
    'src/components/OverviewView.tsx': 'Landing hub: split hero, HD logo download, KPI strip, 4 pillars & reference pipelines',
    'src/components/McpRegistryView.tsx': 'Searchable/filterable MCP server directory with animated spec inspector drawer',
    'src/components/ToolsAndRedditView.tsx': 'Sub-tabbed hub: Tools Matrix, Storyboard Lab, Reddit Consensus & Pipelines',
    'src/components/StoryboardMockupGenerator.tsx': 'Interactive multi-camera SVG storyboard grid simulator with continuity chaining',
    'src/components/StoryboardBatchExportModal.tsx': 'Modal compiling storyboard frames into ComfyUI API JSON, Midjourney & Markdown',
    'src/components/ConfigBuilderView.tsx': 'Interactive claude_desktop_config.json / Cursor MCP JSON generator',
    'src/components/MarkdownCompilerView.tsx': 'Dual-mode studio: MCP Research Dossier .md & Full Project Handoff .md',
    'src/components/ProjectHandoffPanel.tsx': 'Live full-project AI handoff configurator, preview, metrics, copy & download UI',
    'src/data/types.ts': 'Core TypeScript interfaces for MCPs, tools, Reddit notes, pipelines & compiler options',
    'src/data/i18n.ts': 'Complete bilingual Persian (fa) and English (en) UI copy dictionaries & labels',
    'src/data/mcpServers.ts': 'Curated verified GitHub & vendor MCP server registry dataset',
    'src/data/toolsAndConsensus.ts': 'Curated AI filmmaking tools matrix, Reddit field notes & 3 reference pipelines',
    'src/utils/markdownCompiler.ts': 'Deterministic English MCP dossier compiler, metrics & UTF-8 download helper',
    'src/utils/storyboardBatchExporter.ts': 'ComfyUI Flux/LoRA API JSON, Midjourney v6.1/v7 & Markdown batch exporter',
    'src/utils/projectHandoffCompiler.ts': 'Dynamic-fence full-project AI handoff Markdown compiler & safe clipboard helper'
  };
  return map[filePath] ?? 'Project source file';
}

function extractPackageSummary(snapshot: ProjectSnapshot): {
  deps: Array<[string, string]>;
  devDeps: Array<[string, string]>;
  scripts: Array<[string, string]>;
} {
  const pkgFile = snapshot.files.find((f) => f.path === 'package.json');
  if (!pkgFile) return { deps: [], devDeps: [], scripts: [] };
  try {
    const parsed = JSON.parse(pkgFile.content) as {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
      scripts?: Record<string, string>;
    };
    return {
      deps: Object.entries(parsed.dependencies ?? {}),
      devDeps: Object.entries(parsed.devDependencies ?? {}),
      scripts: Object.entries(parsed.scripts ?? {})
    };
  } catch {
    return { deps: [], devDeps: [], scripts: [] };
  }
}

export interface CompiledHandoffResult {
  markdown: string;
  includedFilesCount: number;
  includedSourceBytes: number;
  includedSourceLines: number;
}

export function compileProjectHandoffMarkdown(
  snapshot: ProjectSnapshot,
  options: HandoffOptions
): CompiledHandoffResult {
  const includedFiles = snapshot.files.filter((f) => options.categories[f.category]);
  const includedSourceBytes = includedFiles.reduce((acc, f) => acc + f.bytes, 0);
  const includedSourceLines = includedFiles.reduce((acc, f) => acc + f.lines, 0);
  const isZeroOmission =
    CATEGORY_ORDER.every((cat) => options.categories[cat]) &&
    options.includeAiDirectives &&
    options.includeArchitectureDiagram &&
    options.includeDesignSystem &&
    options.includeDataContracts &&
    options.includeAssetInventory &&
    options.includeFileIndex;

  const pkg = extractPackageSummary(snapshot);
  const blocks: string[] = [];

  blocks.push(`---
project: "ExOrifT"
document_type: "AI Engineering Handoff & Complete Source Snapshot"
language: "en-US"
generated_at: "${snapshot.generatedAt}"
zero_omission_mode: ${isZeroOmission}
included_files: ${includedFiles.length}
total_snapshot_files: ${snapshot.files.length}
included_source_lines: ${includedSourceLines}
included_source_bytes: ${includedSourceBytes}
static_assets_indexed: ${snapshot.assets.length}
framework: "React 19 + Vite 8 + TypeScript + Tailwind CSS v4 + Motion"
---`);

  blocks.push(`# ExOrifT — Full Project Technical Handoff & Source Code Bundle

> **Purpose**: This self-contained technical specification gives another AI assistant or coding agent everything required to understand, modify, extend, or debug **ExOrifT** accurately without guessing file contents, breaking visual identity, or losing bilingual RTL/LTR support.`);

  const trimmedBrief = options.targetChangeBrief.trim();
  if (trimmedBrief.length > 0) {
    blocks.push(`## Requested Change Brief (User Goal)

> **Apply the following requested change(s) to ExOrifT using the architecture, guardrails, and exact source files below:**

${trimmedBrief}`);
  }

  if (options.includeAiDirectives) {
    blocks.push(`## 1. AI Engineering Directives & Non-Negotiable Guardrails

Before proposing or applying edits to **ExOrifT**, strictly follow these engineering contracts:

1. **Preserve Brand Identity**: The application name is **ExOrifT**. Do not revert any label, filename, schema, or metadata back to previous placeholder names. Keep existing image asset file paths valid so bundled/copied images continue to resolve.
2. **Preserve Bilingual RTL / LTR Parity**: Every user-visible string belongs in \`src/data/i18n.ts\` (or inline \`locale === 'fa' ? ... : ...\` pairs). Always use logical Tailwind properties (\`ms-\`, \`me-\`, \`ps-\`, \`pe-\`, \`text-start\`, \`border-s\`, \`end-5\`) so both Persian (\`dir="rtl"\`) and English (\`dir="ltr"\`) layouts align cleanly. Keep code snippets, GitHub repo names, JSON payloads, and exported Markdown explicitly \`dir="ltr"\`.
3. **Preserve Backwards-Compatible Local Storage**: Existing browser keys migrate seamlessly via fallback reads (\`exorift_*\` primary, \`cinemcp_*\` legacy fallback). Never delete or break fallback reads unless explicitly requested.
4. **Enforce UI Restraint & Design Tokens**:
   - Follow the 3-zone Top Bar Contract (single-line brand mark + concise nav links + single primary action).
   - Zero-pill static metadata (use clean inline text with \`·\` separators; only interactive filters/tabs/buttons get fills or borders).
   - Flat single-elevation surfaces (\`#11141A\` canvas, \`#171B24\` cards, \`#1E2432\` raised, \`#293244\` hairline borders) and avoid nested bordered cards or thick left accent bars.
   - Use \`tabular-nums\` / \`font-mono\` for all numeric counters, metrics, and code tables.
   - Keep animations compositor-only (\`transform\`, \`opacity\`) and honor \`prefers-reduced-motion\`.
5. **Security & Static Build Discipline**:
   - Never inject raw untrusted HTML (\`dangerouslySetInnerHTML\`). Use safe React rendering (as in \`SafeMarkdownPreview\`).
   - Never expose private API keys or read real \`.env\` files into client bundles.
   - Do not remove the \`copy-unbundled-src-assets\` Vite plugin in \`vite.config.ts\`.
6. **Verification Commands**: Run \`npm run lint\` (\`tsc --noEmit\`) and \`npm run build\` (\`vite build\`) after every edit sequence.`);
  }

  if (options.includeArchitectureDiagram) {
    blocks.push(`## 2. System Architecture & Component Hierarchy

\`\`\`text
┌─────────────────────────────────────────────────────────────────────────────┐
│                         ExOrifT React 19 SPA (Vite 8)                       │
│  index.html (lang/dir boot + fonts) -> src/main.tsx -> src/App.tsx          │
├─────────────────────────────────────────────────────────────────────────────┤
│  Persistent Browser State (localStorage + legacy fallback migration)        │
│   • exorift_locale_v1           (fa RTL / en LTR)                           │
│   • exorift_selected_stack_v1   (MCP server IDs for config builder)         │
│   • exorift_compiler_opts_v1    (MCP Markdown compiler section options)     │
│   • exorift_storyboard_studio_v1 (Multi-camera storyboard shots & locks)    │
├─────────────────────────────────────────────────────────────────────────────┤
│  Top-Level Views (ReelViewTransition + WaveformTransitionSeam)              │
│   1. OverviewView       -> Split hero, HD logo download, KPIs, 4 pillars    │
│   2. McpRegistryView    -> Search/filter MCP servers + animated spec drawer │
│   3. ToolsAndRedditView -> Sub-tabbed workspace (SubTabTransition):         │
│        • Tools Matrix                                                       │
│        • StoryboardMockupGenerator -> StoryboardBatchExportModal            │
│        • Reddit Field Notes                                                 │
│        • Reference Pipelines                                                │
│   4. ConfigBuilderView  -> Interactive claude_desktop_config.json builder   │
│   5. MarkdownCompilerView (Dual Mode):                                      │
│        • MCP Research Dossier .md   (markdownCompiler.ts)                   │
│        • Full Project Handoff .md   (ProjectHandoffPanel + virtual snapshot)│
└─────────────────────────────────────────────────────────────────────────────┘
                                      ▲
                                      │ Lazy On-Demand Chunk
┌─────────────────────────────────────────────────────────────────────────────┐
│   vite.config.ts -> virtual:exorift-project-snapshot (Read-Only Build Hook) │
│   Safe allowlist: root configs + src/**/*.{ts,tsx,css} (excludes binaries)  │
└─────────────────────────────────────────────────────────────────────────────┘
\`\`\``);
  }

  if (options.includeDesignSystem) {
    blocks.push(`## 3. Design System, Palette & Motion Tokens

Derived directly from the **ExOrifT** concentric-groove & audio-waveform brand logo on matte charcoal:

| Token / Utility | Value | Usage |
| :--- | :--- | :--- |
| Canvas Background (\`--color-obsidian\`) | \`#11141A\` | App background, code viewports, scrollbar track |
| Primary Surface (\`--color-surface\`) | \`#171B24\` | Cards, sidebar panels, hero card |
| Raised Surface (\`--color-surface-raised\`) | \`#1E2432\` | Secondary buttons, active segments, hover states |
| Hairline Border (\`--color-hairline\`) | \`#293244\` | 1px flat container & divider borders |
| Brand Cyan (\`--color-brand-cyan\`) | \`#46D3F6\` | Active nav underline, focus borders, key highlights |
| Brand Cobalt (\`--color-brand-cobalt\`) | \`#6E8EF8\` | Midpoint of signature brand gradient |
| Brand Violet (\`--color-brand-violet\`) | \`#8B5CF6\` | End stop of signature brand gradient |
| Primary / Secondary / Muted Ink | \`#EDF1FA\` / \`#A1ACC4\` / \`#6E7B96\` | WCAG AA hierarchy on dark charcoal |
| \`.brand-gradient-bg\` | \`linear-gradient(120deg, #46D3F6, #6E8EF8, #8B5CF6)\` | Primary CTA buttons (paired with \`#0B0E14\` dark ink) |
| Fonts (LTR / RTL / Mono) | \`Bricolage Grotesque\` + \`Plus Jakarta Sans\` / \`Vazirmatn\` / \`JetBrains Mono\` | Display, body prose & tabular data/code |
| Motion System (\`BrandMotion.tsx\`) | \`WaveformTransitionSeam\`, \`ReelViewTransition\`, \`SubTabTransition\` | \`motion/react\` compositor animations with \`useReducedMotion\` |`);
  }

  if (options.includeDataContracts) {
    const depsTable = pkg.deps
      .map(([k, v]) => `| \`${k}\` | \`${v}\` | Runtime |`)
      .join('\n');
    const devDepsTable = pkg.devDeps
      .map(([k, v]) => `| \`${k}\` | \`${v}\` | Dev / Build |`)
      .join('\n');
    const scriptsTable = pkg.scripts
      .map(([k, v]) => `| \`npm run ${k}\` | \`${v}\` |`)
      .join('\n');

    blocks.push(`## 4. Runtime Dependencies, Scripts & Storage Contracts

### npm Scripts
| Command | Action |
| :--- | :--- |
${scriptsTable || '| — | — |'}

### Installed Packages
| Package | Version | Scope |
| :--- | :--- | :--- |
${depsTable}
${devDepsTable}

### Local Storage Keys (Client-Only Persistence)
| Primary Key | Legacy Fallback Read | Stored Shape |
| :--- | :--- | :--- |
| \`exorift_locale_v1\` | \`cinemcp_locale_v1\` | \`'fa' \\| 'en'\` |
| \`exorift_selected_stack_v1\` | \`cinemcp_selected_stack_v1\` | \`string[]\` (MCP server IDs) |
| \`exorift_compiler_opts_v1\` | \`cinemcp_compiler_opts_v1\` | \`CompilerOptions\` JSON |
| \`exorift_storyboard_studio_v1\` | \`cinemcp_storyboard_studio_v1\` | \`StoryboardProjectState\` JSON |

> **Note**: This app is a pure client-side React SPA with zero backend database requirement. Static data registries are compiled directly from \`src/data/*.ts\`.`);
  }

  if (options.includeAssetInventory && snapshot.assets.length > 0) {
    const rows = snapshot.assets
      .map(
        (a) =>
          `| \`${a.path}\` | \`${a.ext}\` | ${formatBytesKb(a.sizeBytes)} | ${a.role} |`
      )
      .join('\n');

    blocks.push(`## 5. Static & Binary Asset Inventory (Metadata Only)

Binary images and historical attachments are intentionally omitted from the source dump to conserve tokens and keep UTF-8 integrity.

| Asset Path | Format | Size | Role in ExOrifT |
| :--- | :--- | :--- | :--- |
${rows}`);
  }

  if (options.includeFileIndex) {
    const indexRows = includedFiles
      .map(
        (f) =>
          `| \`${f.path}\` | ${f.category} | \`${f.language}\` | ${f.lines} | ${formatBytesKb(f.bytes)} | ${describeFileRole(f.path)} |`
      )
      .join('\n');

    blocks.push(`## 6. Included Source File Index (${includedFiles.length} files · ${includedSourceLines.toLocaleString()} lines · ${formatBytesKb(includedSourceBytes)})

| File Path | Layer | Lang | Lines | Size | Responsibility |
| :--- | :--- | :--- | ---: | ---: | :--- |
${indexRows || '| *(No files selected)* | — | — | 0 | 0 KB | Enable at least one source layer |'}`);
  }

  if (includedFiles.length > 0) {
    blocks.push(`## 7. Complete Verbatim Source Code`);

    let groupCounter = 1;
    for (const category of CATEGORY_ORDER) {
      const groupFiles = includedFiles.filter((f) => f.category === category);
      if (groupFiles.length === 0) continue;

      blocks.push(`### 7.${groupCounter} ${CATEGORY_LABELS[category].sectionTitle}`);
      groupCounter++;

      for (const file of groupFiles) {
        const fence = getSafeFence(file.content);
        const normalizedContent = file.content.endsWith('\n')
          ? file.content.slice(0, -1)
          : file.content;

        blocks.push(
          `#### \`${file.path}\` (${file.lines} lines · ${formatBytesKb(file.bytes)})\n${fence}${file.language}\n${normalizedContent}\n${fence}`
        );
      }
    }
  } else {
    blocks.push(`## 7. Source Code\n\n*No source file categories are currently selected. Enable one or more layers in the sidebar to include verbatim code.*`);
  }

  return {
    markdown: blocks.join('\n\n') + '\n',
    includedFilesCount: includedFiles.length,
    includedSourceBytes,
    includedSourceLines
  };
}

/**
 * Copies text to clipboard safely, falling back to a hidden textarea + execCommand
 * when iframe permissions restrict navigator.clipboard.
 */
export async function safeCopyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to legacy DOM fallback
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', 'true');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
