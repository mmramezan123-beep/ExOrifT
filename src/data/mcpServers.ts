import { McpServerEntry } from './types';

export const MCP_SERVERS: McpServerEntry[] = [
  // ============================================================================
  // STAGE 1: SCREENWRITING, DRAMATIC STRUCTURE & STORY BIBLE MEMORY
  // ============================================================================
  {
    id: 'screenplaywriter-mcp',
    name: 'ScreenplayWriter MCP (Fountain AST)',
    repo: 'mrfentmen/screenplaywriter-mcp',
    url: 'https://github.com/mrfentmen/screenplaywriter-mcp',
    stage: 'screenwriting-memory',
    category: { en: 'Fountain Screenplay AST & Analysis', fa: 'تجزیه‌گر AST فیلم‌نامه Fountain' },
    transport: 'Local stdio',
    maturity: 'Active Community',
    summary: {
      en: 'Dedicated MCP server for reading, writing, editing, and structurally analyzing screenplays stored in plain-text Fountain format.',
      fa: 'سرور MCP اختصاصی برای خواندن، نوشتن، ویرایش ساختاری و تحلیل فیلم‌نامه‌ها در قالب متن‌ساده استاندارد Fountain.'
    },
    coreCapabilitiesEn: [
      'Parses Fountain plain-text screenplays into a structured Abstract Syntax Tree (AST) so LLMs modify scenes cleanly without corrupting pagination or markup.',
      'Supports surgical scene insertion, deletion, and reordering directly via tool calls.',
      'Computes deterministic runtime estimates using the industry 1 page = 1 minute rule.',
      'Generates automated production breakdowns, character dialogue frequency reports, and scene presence matrices.'
    ],
    coreCapabilitiesFa: [
      'تبدیل فیلم‌نامه Fountain به درخت نحوی ساختاری (AST) برای ویرایش دقیق بدون به‌هم‌ریختن فرمت.',
      'درج، حذف و جابه‌جایی دقیق صحنه‌ها از طریق فراخوانی ابزارهای MCP.',
      'برآورد زمان اجرا با قاعده استاندارد صنعت (هر صفحه = یک دقیقه).',
      'تولید گزارش دیالوگ شخصیت‌ها، حضور در صحنه و بریک‌داون اولیه تولید.'
    ],
    exposedToolsExample: [
      'parse_fountain_ast',
      'insert_scene',
      'delete_scene',
      'estimate_runtime',
      'generate_character_dialogue_report',
      'generate_production_breakdown'
    ],
    workflowRoleEn: 'Primary bridge between an LLM writing agent (Claude Desktop / Cursor) and industry-standard screenwriting software (Highland, Fade In, Final Draft via Fountain import).',
    workflowRoleFa: 'پل اصلی بین ایجنت نویسنده (Claude / Cursor) و نرم‌افزارهای استاندارد صنعت (Highland، Fade In و Final Draft).',
    caveatsEn: 'Requires maintaining the master draft in Fountain (.fountain) format before final locked-page conversion in Final Draft or Fade In.',
    caveatsFa: 'نسخه اصلی پیش‌نویس باید در فرمت .fountain نگهداری شود و در پایان به Final Draft یا Fade In منتقل گردد.',
    recommendedPairing: ['obsidian-memory-mcp', 'scriptbreak', 'Highland / Fade In'],
    sources: ['GitHub: mrfentmen/screenplaywriter-mcp', 'Glama MCP Directory'],
    configKey: 'screenplaywriter',
    configSnippet: {
      command: 'npx',
      args: ['-y', 'screenplaywriter-mcp'],
      env: {
        SCRIPTS_DIR: '/path/to/your/fountain-scripts'
      }
    }
  },
  {
    id: 'scriptbreak',
    name: 'ScriptBreak Studio & Headless MCP',
    repo: 'wassermanproductions/scriptbreak',
    url: 'https://github.com/wassermanproductions/scriptbreak',
    stage: 'screenwriting-memory',
    category: { en: 'FDX/PDF Breakdown & Shot Lists', fa: 'بریک‌داون FDX/PDF و شات‌لیست' },
    transport: 'Local stdio',
    maturity: 'Active Community',
    summary: {
      en: 'Screenplay breakdown and AI prompt-pack studio that imports Final Draft (.fdx) or PDF scripts, extracts elements, builds bibles, and exposes a headless MCP server.',
      fa: 'استودیوی بریک‌داون فیلم‌نامه و تولید پکیج پرامپت که فایل‌های FDX و PDF را می‌خواند، آکسسوار/لباس/VFX و شات‌لیست استخراج می‌کند و سرور MCP دارد.'
    },
    coreCapabilitiesEn: [
      'Ingests industry-standard Final Draft (.fdx) and formatted screenplay PDFs.',
      'Performs automated scene-by-scene production breakdowns extracting props, wardrobe, locations, cast, and VFX requirements.',
      'Compiles structured character bibles, location bibles, and shot lists.',
      'Outputs prompt-pack datasets ready for downstream visual storyboard and video generation agents via headless MCP.'
    ],
    coreCapabilitiesFa: [
      'ورودی مستقیم فایل‌های Final Draft (.fdx) و PDF استاندارد فیلم‌نامه.',
      'بریک‌داون خودکار صحنه‌به‌صحنه شامل آکسسوار، لباس، لوکیشن، بازیگران و جلوه‌های ویژه.',
      'ساخت خودکار کتابچه شخصیت‌ها، کتابچه لوکیشن‌ها و شات‌لیست.',
      'ارائه داده‌های ساختاری پرامپت به ایجنت‌های طراحی بصری از طریق MCP.'
    ],
    exposedToolsExample: [
      'import_fdx_script',
      'extract_scene_elements',
      'get_character_bible',
      'get_location_bible',
      'generate_shot_list',
      'export_ai_prompt_pack'
    ],
    workflowRoleEn: 'Critical handoff layer converting a finished screenplay into structured pre-production assets (props, wardrobe, shot specs) for visual and 3D MCP pipelines.',
    workflowRoleFa: 'لایه انتقال حیاتی برای تبدیل فیلم‌نامه نهایی به داده‌های پیش‌تولید (لباس، آکسسوار، شات‌لیست) جهت اتصال به پایپ‌لاین بصری و سه‌بعدی.',
    caveatsEn: 'Auto-extracted VFX and wardrobe tags should still be audited by a line producer or director before committing paid video-generation credits.',
    caveatsFa: 'تگ‌های خودکار VFX و لباس پیش از مصرف اعتبار مدل‌های ویدیو نیاز به بازبینی کارگردان دارد.',
    recommendedPairing: ['screenplaywriter-mcp', 'dramacanvas', 'agent-video-toolkit'],
    sources: ['GitHub: wassermanproductions/scriptbreak'],
    configKey: 'scriptbreak',
    configSnippet: {
      command: 'npx',
      args: ['-y', '@wassermanproductions/scriptbreak-mcp'],
      env: {
        PROJECT_ROOT: '/path/to/film-project'
      }
    }
  },
  {
    id: 'novel-os',
    name: 'NovelOS Multi-Agent Editorial MCP',
    repo: 'mrigankad/NovelOS',
    url: 'https://github.com/mrigankad/NovelOS',
    stage: 'screenwriting-memory',
    category: { en: 'Multi-Agent Canon & Continuity Engine', fa: 'موتور کانون و پیوستگی چندایجنتی' },
    transport: 'Local stdio',
    maturity: 'Active Community',
    summary: {
      en: 'Open-source long-form writing studio with persistent story state, deterministic continuity validation, multi-agent roles (Architect, Scribe, Editor, Guardian), and an MCP server (`novel-os`).',
      fa: 'استودیوی متن‌باز نویسندگی بلند با حافظه پایدار داستان، بررسی قطعی پیوستگی، نقش‌های چندایجنتی (معمار، نویسنده، ویراستار، نگهبان) و سرور MCP.'
    },
    coreCapabilitiesEn: [
      'Separates narrative execution into specialized editorial roles: Architect (structure), Scribe (drafting), Editor (line polish), and Guardian (canon enforcement).',
      'Maintains persistent canonical story state across long feature scripts or multi-episode series.',
      'Runs deterministic continuity checks before committing new scenes to prevent plot contradictions.',
      'Exposes the canon store to Claude Code and Cursor via the `novel-os` MCP server.'
    ],
    coreCapabilitiesFa: [
      'تفکیک فرآیند نگارش به نقش‌های تخصصی معمار، کاتب، ویراستار و نگهبان پیوستگی.',
      'حفظ وضعیت کانونیکال داستان در فیلم‌نامه‌های بلند و سریال‌های چندقسمتی.',
      'بررسی قطعی تناقض‌های داستانی پیش از ثبت صحنه‌های جدید.',
      'دسترسی مستقیم Claude Code و Cursor به کانون از طریق سرور novel-os.'
    ],
    exposedToolsExample: [
      'read_canon_state',
      'validate_continuity',
      'draft_scene_with_guardrails',
      'update_character_ledger'
    ],
    workflowRoleEn: 'Solves long-context drift and character amnesia during multi-act feature screenplays and episodic TV bible development.',
    workflowRoleFa: 'حل مشکل فراموشی کاراکتر و انحراف داستانی در فیلم‌نامه‌های بلند و سریال‌ها.',
    caveatsEn: 'Originally oriented around full-length novels; screenwriters should pair it with Fountain syntax constraints in system prompts.',
    caveatsFa: 'اصالتاً برای رمان بلند طراحی شده؛ برای فیلم‌نامه باید همراه با قواعد نگارشی Fountain استفاده شود.',
    recommendedPairing: ['screenplaywriter-mcp', 'obsidian-memory-mcp'],
    sources: ['GitHub: mrigankad/NovelOS'],
    configKey: 'novel-os',
    configSnippet: {
      command: 'npx',
      args: ['-y', 'novel-os-mcp'],
      env: {
        NOVEL_OS_WORKSPACE: '/path/to/story-workspace'
      }
    }
  },
  {
    id: 'obsidian-memory-mcp',
    name: 'Obsidian Memory Knowledge Graph MCP',
    repo: 'YuNaga224/obsidian-memory-mcp',
    url: 'https://github.com/YuNaga224/obsidian-memory-mcp',
    stage: 'screenwriting-memory',
    category: { en: 'Markdown & [[Wiki-Link]] Story Bible', fa: 'کتابچه داستان گراف‌محور در Obsidian' },
    transport: 'Local stdio',
    maturity: 'Production-Ready',
    summary: {
      en: 'Adapts Anthropic’s official memory server for Obsidian: stores entities, relationships, and story observations as human-readable Markdown notes with YAML frontmatter and `[[wiki-links]]`.',
      fa: 'نسخه سازگارشده سرور حافظه Anthropic برای Obsidian؛ تمام شخصیت‌ها، روابط و رویدادها را به‌صورت فایل Markdown با YAML و لینک‌های [[wiki]] ذخیره می‌کند.'
    },
    coreCapabilitiesEn: [
      'Replaces opaque JSON memory blobs with editable Markdown files inside `Characters/`, `Locations/`, and `Plotlines/` directories.',
      'Automatically creates `[[wiki-links]]` so writers can visually inspect character relationship webs in Obsidian Graph View.',
      'Tracks asymmetric character knowledge (e.g., which character knows which secret in Act II vs. Act III).',
      'Injects surgical context into LLM prompts without bloating the context window.'
    ],
    coreCapabilitiesFa: [
      'جایگزینی فایل‌های JSON ناخوانا با یادداشت‌های Markdown قابل ویرایش در پوشه‌های شخصیت‌ها، لوکیشن‌ها و خطوط داستانی.',
      'ایجاد خودکار [[wiki-links]] برای مشاهده بصری شبکه روابط در Graph View اوبسیدین.',
      'ردیابی آگاهی نامتقارن شخصیت‌ها (چه کسی چه رازی را در کدام پرده می‌داند).',
      'تزریق دقیق کانتکست به مدل بدون پر کردن بی‌مورد پنجره توکن.'
    ],
    exposedToolsExample: [
      'create_entities',
      'create_relations',
      'add_observations',
      'search_nodes',
      'open_nodes'
    ],
    workflowRoleEn: 'Gold-standard human-inspectable Story Bible memory layer for screenwriters using Claude Desktop or Cursor.',
    workflowRoleFa: 'استاندارد طلایی برای ساخت کتابچه داستان قابل ویرایش توسط انسان و قابل خواندن توسط هوش مصنوعی.',
    caveatsEn: 'Requires disciplined vault folder conventions and consistent entity naming so duplicate character files are not created.',
    caveatsFa: 'نیازمند نظم پوشه‌بندی و نام‌گذاری یکسان شخصیت‌ها برای جلوگیری از ایجاد گره‌های تکراری است.',
    recommendedPairing: ['screenplaywriter-mcp', 'enquire-mcp', 'obsidian-mcp-plugin'],
    sources: ['GitHub: YuNaga224/obsidian-memory-mcp', 'Reddit r/WritingWithAI & r/ClaudeAI'],
    configKey: 'obsidian-memory',
    configSnippet: {
      command: 'npx',
      args: ['-y', 'obsidian-memory-mcp'],
      env: {
        OBSIDIAN_VAULT_PATH: '/path/to/story-bible-vault'
      }
    }
  },
  {
    id: 'megamem-temporal-kg',
    name: 'MegaMem Temporal Knowledge Graph (Graphiti)',
    repo: 'C-Bjorn/MegaMem',
    url: 'https://github.com/C-Bjorn/MegaMem',
    stage: 'screenwriting-memory',
    category: { en: 'Temporal Lore & Arc Tracking', fa: 'گراف دانش زمان‌مند برای قوس شخصیت' },
    transport: 'Editor Plugin + MCP',
    maturity: 'Active Community',
    summary: {
      en: 'Syncs an Obsidian vault into a temporal knowledge graph powered by Graphiti and MCP, automatically tracking how characters, factions, and world states evolve across timestamps.',
      fa: 'همگام‌سازی والت Obsidian با گراف دانش زمان‌مند (Graphiti + MCP) برای ردیابی دقیق تحول شخصیت‌ها و رویدادها در طول خط زمانی داستان.'
    },
    coreCapabilitiesEn: [
      'Extracts entities and edges automatically from prose, scene outlines, and research notes.',
      'Stores temporal validity windows on relationships—essential for mystery, thriller, sci-fi, and multi-season series arcs.',
      'Supports custom narrative ontologies (e.g., Character -> Betrays -> Ally at Episode 4).',
      'Exposes temporal graph queries directly to MCP clients.'
    ],
    coreCapabilitiesFa: [
      'استخراج خودکار موجودیت‌ها و روابط از خلاصه صحنه‌ها و یادداشت‌ها.',
      'ثبت بازه زمانی اعتبار هر رابطه؛ حیاتی برای فیلم‌نامه‌های معمایی، علمی-تخیلی و سریال‌ها.',
      'پشتیبانی از هستی‌شناسی سفارشی داستان و تحول جبهه‌بندی شخصیت‌ها.',
      'پرس‌وجوی مستقیم خط زمانی توسط کلاینت‌های MCP.'
    ],
    exposedToolsExample: [
      'query_temporal_graph',
      'ingest_scene_episode',
      'get_entity_timeline',
      'update_ontology'
    ],
    workflowRoleEn: 'Best suited for nonlinear plots, mystery/thriller timelines, and serialized writers’ rooms where facts change dynamically from scene to scene.',
    workflowRoleFa: 'بهترین گزینه برای روایت‌های غیرخطی، معمایی و اتاق نویسندگان سریال که حقایق داستانی صحنه‌به‌صحنه تغییر می‌کنند.',
    caveatsEn: 'Heavier setup than plain-file Obsidian MCPs due to Graphiti graph database backend requirements.',
    caveatsFa: 'راه‌اندازی آن نسبت به MCPهای ساده فایل‌محور Obsidian به دلیل نیاز به بک‌اند Graphiti سنگین‌تر است.',
    recommendedPairing: ['obsidian-memory-mcp', 'screenplaywriter-mcp'],
    sources: ['GitHub: C-Bjorn/MegaMem'],
    configKey: 'megamem',
    configSnippet: {
      command: 'uvx',
      args: ['megamem-mcp', '--vault', '/path/to/story-bible-vault']
    }
  },
  {
    id: 'enquire-mcp',
    name: 'Enquire MCP (Markdown + Canvas + PDF Hybrid)',
    repo: 'oomkapwn/enquire-mcp',
    url: 'https://github.com/oomkapwn/enquire-mcp',
    stage: 'screenwriting-memory',
    category: { en: 'Canvas Beat-Board & Reference Search', fa: 'جست‌وجوی ترکیبی Canvas، PDF و Markdown' },
    transport: 'Local stdio',
    maturity: 'Active Community',
    summary: {
      en: 'Freshness-aware local-first Obsidian MCP that converts visual Obsidian Canvas beat-boards into typed graphs and performs hybrid cited search across Markdown and PDF research files.',
      fa: 'سرور محلی Obsidian با پشتیبانی از جست‌وجوی ترکیبی روی Markdown، PDF و تبدیل تخته‌های بصری Obsidian Canvas به گراف ساختاری.'
    },
    coreCapabilitiesEn: [
      'Parses visual Obsidian Canvas boards (index-card beat boards and corkboards) into typed relational graphs readable by AI.',
      'Runs hybrid keyword + semantic retrieval across Markdown story notes and historical/technical PDF research dossiers with citations.',
      'Freshness-aware indexing reflects live writer edits without manual re-ingestion.'
    ],
    coreCapabilitiesFa: [
      'تبدیل تخته‌های بصری Obsidian Canvas (بورد کارت‌های بیت داستان) به گراف قابل درک برای AI.',
      'جست‌وجوی هم‌زمان معنایی و کلیدواژه‌ای در یادداشت‌ها و منابع PDF تحقیقاتی با ارجاع دقیق.',
      'به‌روزرسانی آنی ایندکس با تغییرات لحظه‌ای نویسنده.'
    ],
    exposedToolsExample: [
      'hybrid_search_vault',
      'read_canvas_graph',
      'query_pdf_citations'
    ],
    workflowRoleEn: 'Bridges visual index-card outlining (Obsidian Canvas) and historical/technical PDF research directly into screenplay drafting sessions.',
    workflowRoleFa: 'اتصال مستقیم تخته‌های کارت‌بندی بصری و منابع PDF پژوهشی به جلسات نگارش فیلم‌نامه.',
    caveatsEn: 'Best used as a read/retrieval layer paired with a dedicated Fountain writer MCP for editing scripts.',
    caveatsFa: 'بهترین عملکرد را به‌عنوان لایه بازیابی پژوهش در کنار سرور ویرایشگر Fountain دارد.',
    recommendedPairing: ['obsidian-memory-mcp', 'screenplaywriter-mcp'],
    sources: ['GitHub: oomkapwn/enquire-mcp'],
    configKey: 'enquire-mcp',
    configSnippet: {
      command: 'npx',
      args: ['-y', 'enquire-mcp', '--vault', '/path/to/writer-vault']
    }
  },
  {
    id: 'obsidian-mcp-plugin',
    name: 'Obsidian Native Plugin MCP & Git Vault MCP',
    repo: 'aaronsb/obsidian-mcp-plugin & eddmann/obsidian-mcp',
    url: 'https://github.com/aaronsb/obsidian-mcp-plugin',
    stage: 'screenwriting-memory',
    category: { en: 'Live Dataview & Git-Backed Vaults', fa: 'پلاگین زنده Dataview و نسخه‌بندی Git' },
    transport: 'Editor Plugin + MCP',
    maturity: 'Production-Ready',
    summary: {
      en: 'In-app Obsidian MCP plugin exposing Dataview queries and graph traversals (`aaronsb/obsidian-mcp-plugin`), complemented by `eddmann/obsidian-mcp` for Git-versioned script drafts.',
      fa: 'پلاگین درون‌برنامه‌ای Obsidian برای اجرای کوئری‌های Dataview و پیمایش گراف، همراه با نسخه Git-محور برای نسخه‌بندی ایمن فیلم‌نامه‌ها.'
    },
    coreCapabilitiesEn: [
      'Runs directly inside Obsidian to expose live Dataview tables (scene tracker, page counts, status tags) to Claude or Cursor.',
      'Supports Git-backed vault operations (`eddmann/obsidian-mcp`) for safe draft branching, diffing, and rollback.',
      'Zero external database overhead—operates natively on local writer files.'
    ],
    coreCapabilitiesFa: [
      'اجرای مستقیم درون Obsidian با دسترسی کامل به جداول Dataview (پیگیری وضعیت صحنه‌ها و شمارش صفحات).',
      'پشتیبانی از نسخه‌بندی Git برای شاخه‌سازی پیش‌نویس‌ها و بازگشت ایمن به نسخه‌های قبلی.',
      'بدون نیاز به دیتابیس خارجی و کاملاً بومی روی فایل‌های محلی.'
    ],
    exposedToolsExample: [
      'run_dataview_query',
      'traverse_vault_graph',
      'git_commit_revision',
      'read_note_metadata'
    ],
    workflowRoleEn: 'Turns an Obsidian writers’ vault into a structured production tracker with Git revision safety.',
    workflowRoleFa: 'تبدیل والت نویسنده به داشبورد پیگیری تولید با امنیت نسخه‌بندی Git.',
    caveatsEn: 'Community plugin MCP requires Obsidian desktop to remain running during active AI sessions.',
    caveatsFa: 'برای استفاده از نسخه پلاگین، نرم‌افزار Obsidian باید حین کار با ایجنت باز باشد.',
    recommendedPairing: ['obsidian-memory-mcp', 'screenplaywriter-mcp'],
    sources: ['GitHub: aaronsb/obsidian-mcp-plugin', 'GitHub: eddmann/obsidian-mcp'],
    configKey: 'obsidian-plugin',
    configSnippet: {
      command: 'npx',
      args: ['-y', 'obsidian-mcp-bridge'],
      env: {
        OBSIDIAN_API_URL: 'http://127.0.0.1:27124'
      }
    }
  },
  {
    id: 'scrivener-bookseries-mcp',
    name: 'Scrivener Unofficial MCP & Book-Series MCP',
    repo: 'RLRyals/book-series-mcp & Scrivener MCP',
    url: 'https://github.com/RLRyals/book-series-mcp',
    stage: 'screenwriting-memory',
    category: { en: 'Scrivener Binder & Series Continuity', fa: 'اتصال به Scrivener و مدیریت مجموعه‌ها' },
    transport: 'Local stdio',
    maturity: 'Active Community',
    summary: {
      en: 'Connects `.scriv` binders directly to AI assistants with 50+ tools (pacing analysis, offline semantic search, plot tracking) alongside `RLRyals/book-series-mcp` for multi-installment arcs.',
      fa: 'اتصال مستقیم فایل‌های پروژه Scrivener (.scriv) با بیش از ۵۰ ابزار تحلیل ریتم و جست‌وجوی معنایی، همراه با مجموعه سرورهای مدیریت آثار سریالی.'
    },
    coreCapabilitiesEn: [
      'Directly reads and edits Scrivener `.scriv` binder hierarchies, corkboard synopses, and research folders via 50+ MCP tools.',
      'Runs offline semantic search and narrative pacing diagnostics across acts and chapters.',
      'Validates cross-episode/cross-film continuity and character arcs using `book-series-mcp`.'
    ],
    coreCapabilitiesFa: [
      'خواندن و ویرایش مستقیم ساختار Binder، خلاصه کارت‌ها و پوشه پژوهش در Scrivener با بیش از ۵۰ ابزار.',
      'جست‌وجوی معنایی آفلاین و تحلیل ریتم و ضرب‌آهنگ پرده‌های داستان.',
      'اعتبارسنجی پیوستگی بین قسمت‌ها یا فیلم‌های یک مجموعه.'
    ],
    exposedToolsExample: [
      'list_scriv_binder',
      'analyze_pacing',
      'semantic_search_manuscript',
      'validate_series_timeline'
    ],
    workflowRoleEn: 'Essential for screenwriters and showrunners already anchored in Scrivener’s screenplay templates and corkboard workflows.',
    workflowRoleFa: 'ضروری برای نویسندگانی که گردش‌کار اصلی آن‌ها روی قالب‌های فیلم‌نامه و کُرک‌بورد Scrivener است.',
    caveatsEn: 'Always close or back up `.scriv` bundles before running automated bulk writes to avoid lock/sync conflicts.',
    caveatsFa: 'پیش از ویرایش گروهی خودکار، حتماً از فایل .scriv نسخه پشتیبان تهیه کنید.',
    recommendedPairing: ['screenplaywriter-mcp', 'savethecat-screenweaver'],
    sources: ['GitHub: RLRyals/book-series-mcp', 'GitHub Scrivener Unofficial MCP'],
    configKey: 'book-series-mcp',
    configSnippet: {
      command: 'npx',
      args: ['-y', 'book-series-mcp'],
      env: {
        SERIES_PROJECT_DIR: '/path/to/series-bible'
      }
    }
  },
  {
    id: 'savethecat-screenweaver',
    name: 'ScreenWeaver MCP & SaveTheCat Beat Generator',
    repo: 'screenweaver.ai & enkiv2/savethecat',
    url: 'https://github.com/enkiv2/savethecat',
    stage: 'screenwriting-memory',
    category: { en: 'Dramatic Structure & Novel-to-Script', fa: 'ساختار دراماتیک و اقتباس فیلم‌نامه' },
    transport: 'Hybrid (Local + Cloud)',
    maturity: 'Active Community',
    summary: {
      en: 'Combines Blake Snyder’s Save the Cat! 15-beat sheet tooling (`enkiv2/savethecat`) with ScreenWeaver MCP for adapting source texts into story bibles, screenplays, and shot lists.',
      fa: 'ترکیب ابزار ساختار ۱۵ بیتی Save the Cat با سرور ScreenWeaver MCP برای استخراج شخصیت‌ها و اقتباس رمان به فیلم‌نامه و استوری‌بورد.'
    },
    coreCapabilitiesEn: [
      'Generates structured Save the Cat! beat sheets, dramatic turning points, and dramatis personae lists.',
      'ScreenWeaver MCP reads source literature/treatments, extracts entities into a story bible, adapts scenes into screenplay format, and slices scenes into shot lists.',
      'Pairs naturally with `the-essential/reliquery` for collaborative worldbuilding.'
    ],
    coreCapabilitiesFa: [
      'تولید ساختار استاندارد ۱۵ بیتی Save the Cat، نقاط عطف دراماتیک و فهرست شخصیت‌ها.',
      'خواندن متون مرجع یا رمان، استخراج کتابچه داستان و تبدیل مستقیم به فیلم‌نامه و شات‌لیست.',
      'قابل ترکیب با ابزارهای جهان‌سازی مشترک مانند reliquery.'
    ],
    exposedToolsExample: [
      'generate_save_the_cat_beats',
      'extract_source_entities',
      'adapt_chapter_to_scene',
      'slice_scene_to_shotlist'
    ],
    workflowRoleEn: 'Accelerates early-stage structural engineering, pitch treatments, and literary-to-screenplay adaptations.',
    workflowRoleFa: 'تسریع مهندسی ساختار اولیه، تریتمنت و اقتباس از آثار ادبی به فیلم‌نامه.',
    caveatsEn: 'Beat-sheet templates are structural scaffolds; professional Reddit writers warn against letting LLMs fill beats with generic clichés without strong subtext prompts.',
    caveatsFa: 'ساختارهای آماده صرفاً اسکلت هستند؛ نویسندگان حرفه‌ای ردیت هشدار می‌دهند برای پرهیز از کلیشه باید زیرمتن و لحن را دقیق هدایت کرد.',
    recommendedPairing: ['screenplaywriter-mcp', 'obsidian-memory-mcp', 'scriptbreak'],
    sources: ['GitHub: enkiv2/savethecat', 'ScreenWeaver MCP', 'GitHub: the-essential/reliquery'],
    configKey: 'screenweaver',
    configSnippet: {
      command: 'npx',
      args: ['-y', 'screenweaver-mcp']
    }
  },

  // ============================================================================
  // STAGE 2: VISUAL DESIGN, STORYBOARDING, CONCEPT ART & CONSISTENCY
  // ============================================================================
  {
    id: 'dramacanvas-mcp',
    name: 'DramaCanvas AI Filmmaking MCP',
    repo: 'dramacanvas',
    url: 'https://github.com/topics/ai-storyboard',
    stage: 'visual-storyboard',
    category: { en: 'Short Drama Storyboard & Video MCP', fa: 'MCP استوری‌بورد و درام کوتاه' },
    transport: 'Local stdio',
    maturity: 'Active Community',
    summary: {
      en: 'Purpose-built AI filmmaking MCP server designed for short dramas, sequential storyboarding, and text-to-video pipelines inside Claude, Codex, and Cursor.',
      fa: 'سرور MCP اختصاصی فیلم‌سازی برای ساخت درام‌های کوتاه، استوری‌بوردهای متوالی و تولید ویدیو با اتصال مستقیم به Claude و Cursor.'
    },
    coreCapabilitiesEn: [
      'Translates scene scripts directly into sequential storyboard panels with camera framing metadata.',
      'Orchestrates character/scene continuity tokens across multi-panel sequences.',
      'Dispatches locked storyboard panels to text-to-video and image-to-video generation backends.'
    ],
    coreCapabilitiesFa: [
      'تبدیل مستقیم صحنه‌های فیلم‌نامه به پنل‌های استوری‌بورد با مشخصات قاب‌بندی و دوربین.',
      'مدیریت پیوستگی شخصیت و صحنه در طول توالی پنل‌ها.',
      'ارسال پنل‌های تاییدشده به موتورهای تبدیل تصویر به ویدیو.'
    ],
    exposedToolsExample: [
      'create_storyboard_sequence',
      'generate_panel_keyframe',
      'animate_locked_panel'
    ],
    workflowRoleEn: 'End-to-end agentic storyboard-to-animatic bridge for rapid short-form drama prototyping.',
    workflowRoleFa: 'پل یکپارچه از استوری‌بورد به انیماتیک برای نمونه‌سازی سریع فیلم کوتاه.',
    caveatsEn: 'For cinema-grade hero shots, pair with dedicated look-development stills (Midjourney / Flux LoRA) before animating.',
    caveatsFa: 'برای نماهای سینمایی کلیدی، بهتر است ابتدا فریم مرجع با Midjourney یا Flux LoRA قفل شود.',
    recommendedPairing: ['scriptbreak', 'fal-mcp-server', 'comfyui-mcp-artokun'],
    sources: ['GitHub: dramacanvas / ai-storyboard topic'],
    configKey: 'dramacanvas',
    configSnippet: {
      command: 'npx',
      args: ['-y', 'dramacanvas-mcp']
    }
  },
  {
    id: 'mcp-film-storyboarder',
    name: 'mcp.film Stack & Storyboarder MCP Spec',
    repo: 'mcp.film & wonderunit/storyboarder',
    url: 'https://mcp.film',
    stage: 'visual-storyboard',
    category: { en: 'Pre-Production Hub & Storyboarder Bridge', fa: 'مرجع پیش‌تولید و استاندارد Storyboarder' },
    transport: 'Editor Plugin + MCP',
    maturity: 'Emerging / Spec',
    summary: {
      en: 'Dedicated pre-production MCP directory (`mcp.film`) tracking script breakdowns, Miro visual walls, and shot-list builders, alongside community specs for `wonderunit/storyboarder` MCP.',
      fa: 'دایرکتوری تخصصی پیش‌تولید (mcp.film) شامل تخته استوری‌بورد، Miro MCP و شات‌لیست، به همراه مشخصات جامعه کاربری برای اتصال Storyboarder به MCP.'
    },
    coreCapabilitiesEn: [
      'Catalogs pre-production MCP patterns: script breakdowns, Miro MCP visual mood-board walls, and shot-list generators.',
      'Defines local `storyboarder-mcp` primitives to inspect `.storyboarder` project states, list boards, adjust panel durations, and generate script-to-panel drafts.',
      'Standardizes timing and shot framing metadata between human storyboard artists and AI agents.'
    ],
    coreCapabilitiesFa: [
      'فهرست‌سازی الگوهای MCP پیش‌تولید: بریک‌داون، بورد بصری Miro و سازنده‌های شات‌لیست.',
      'تعریف ابزارهای محلی Storyboarder برای خواندن پروژه‌ها، زمان‌بندی پنل‌ها و تولید خودکار پیش‌نویس پنل از متن.',
      'استانداردسازی متادیتای قاب و زمان‌بندی بین استوری‌بوردآرتیست و هوش مصنوعی.'
    ],
    exposedToolsExample: [
      'inspect_storyboard_project',
      'list_boards',
      'set_panel_duration',
      'sync_miro_moodboard'
    ],
    workflowRoleEn: 'Best architectural reference for connecting traditional pre-production boards (Storyboarder, Miro) into an agentic film room.',
    workflowRoleFa: 'بهترین مرجع معماری برای اتصال ابزارهای کلاسیک پیش‌تولید (Storyboarder و Miro) به اتاق کارگردانی هوشمند.',
    caveatsEn: 'Native `wonderunit/storyboarder` MCP implementations remain community-driven specs; verify local adapter stability before studio rollouts.',
    caveatsFa: 'پیاده‌سازی بومی Storyboarder MCP همچنان در مرحله جامعه کاربری است و نیازمند تست محلی پیش از تولید استودیویی است.',
    recommendedPairing: ['scriptbreak', 'scenario-labs-mcp'],
    sources: ['mcp.film Directory', 'GitHub: wonderunit/storyboarder discussions'],
    configKey: 'storyboarder-mcp',
    configSnippet: {
      command: 'node',
      args: ['/path/to/storyboarder-mcp/dist/index.js']
    }
  },
  {
    id: 'scenario-labs-mcp',
    name: 'Scenario Labs Skills & Blender/Unreal MCP',
    repo: 'scenario-labs/skills & scenario-labs/blender-plugin',
    url: 'https://github.com/scenario-labs/skills',
    stage: 'visual-storyboard',
    category: { en: 'Consistent Characters, PBR & 3D Assets', fa: 'ثبات کاراکتر، متریال PBR و دارایی سه‌بعدی' },
    transport: 'Editor Plugin + MCP',
    maturity: 'Official Vendor',
    summary: {
      en: 'Production-ready agent skills and Blender 5.0+ / Unreal Engine plugins hosting a local MCP server for consistent character generation, concept images, PBR materials, and 3D assets.',
      fa: 'مهارت‌های آماده تولید و افزونه‌های Blender 5+ و Unreal با سرور MCP محلی برای تولید کاراکترهای ثابت، کانسپت، متریال PBR و مدل سه‌بعدی.'
    },
    coreCapabilitiesEn: [
      'Trains and invokes custom style/character models so characters and visual art direction stay locked across shots.',
      'Injects AI-generated images, videos, 3D meshes, and seamless PBR materials directly into Blender and Unreal Engine viewports.',
      'Ships structured `scenario-labs/skills` definitions for multi-tool creative pipelines (Blender, Maya, Unreal).'
    ],
    coreCapabilitiesFa: [
      'استفاده از مدل‌های سبک و کاراکتر اختصاصی برای حفظ یکپارچگی چهره و طراحی هنری در تمام شات‌ها.',
      'ورود مستقیم تصویر، ویدیو، مدل سه‌بعدی و متریال PBR به محیط Blender و Unreal Engine.',
      'ارائه مهارت‌های آماده برای اتصال میان‌نرم‌افزاری (Blender، Maya و Unreal).'
    ],
    exposedToolsExample: [
      'generate_consistent_character',
      'generate_pbr_material',
      'import_3d_asset_to_viewport',
      'generate_concept_keyframe'
    ],
    workflowRoleEn: 'Solves art-direction consistency when moving from 2D concept art/character sheets directly into 3D pre-vis environments.',
    workflowRoleFa: 'حل مشکل ثبات کارگردانی هنری هنگام انتقال از کانسپت‌آرت دوبعدی به پیش‌تصویرسازی سه‌بعدی.',
    caveatsEn: 'Requires a Scenario API account and custom model training for maximum character identity retention.',
    caveatsFa: 'نیازمند حساب کاربری Scenario API و آموزش مدل اختصاصی برای حداکثر ثبات کاراکتر است.',
    recommendedPairing: ['mcp-for-blender', 'funplay-unreal-mcp'],
    sources: ['GitHub: scenario-labs/skills', 'GitHub: scenario-labs/blender-plugin', 'GitHub: scenario-labs/unreal-plugin'],
    configKey: 'scenario-mcp',
    configSnippet: {
      command: 'npx',
      args: ['-y', '@scenario-labs/mcp-server'],
      env: {
        SCENARIO_API_KEY: 'YOUR_SCENARIO_API_KEY',
        SCENARIO_API_SECRET: 'YOUR_SCENARIO_API_SECRET'
      }
    }
  },

  // ============================================================================
  // STAGE 3: BLENDER, COMFYUI & VIDEO GENERATION MCPs
  // ============================================================================
  {
    id: 'mcp-for-blender',
    name: 'Blender MCP (Live Viewport & Python API)',
    repo: 'ahujasid/mcp-for-blender',
    url: 'https://github.com/ahujasid/mcp-for-blender',
    stage: 'blender-comfyui-video',
    category: { en: '3D Pre-Vis, Blocking & Camera Control', fa: 'پیش‌تصویرسازی سه‌بعدی، بلاکینگ و دوربین' },
    transport: 'Editor Plugin + MCP',
    maturity: 'Production-Ready',
    summary: {
      en: 'The flagship community Blender MCP (formerly `blender-mcp` on PyPI) connecting Claude Desktop, Claude Code, and Cursor directly to a live Blender viewport for 3D scene building and Python (`bpy`) execution.',
      fa: 'محبوب‌ترین سرور MCP جامعه Blender برای اتصال مستقیم Claude و Cursor به ویوپورت زنده بلندر، ساخت صحنه سه‌بعدی، نورپردازی، دوربین و اجرای کد Python.'
    },
    coreCapabilitiesEn: [
      'Bidirectional socket bridge between MCP clients and Blender’s live `bpy` Python environment.',
      'Constructs 3D set blocking, camera lenses/focal lengths, lighting rigs, and keyframe animations via natural language.',
      'Inspects scene hierarchy, object transforms, and viewport renders so the AI can iterate visually on framing and composition.',
      'Ideal for generating deterministic depth maps, OpenPose skeletons, and camera-motion guides to feed into ComfyUI ControlNet.'
    ],
    coreCapabilitiesFa: [
      'ارتباط دوطرفه زنده بین کلاینت MCP و محیط پایتون bpy در Blender.',
      'ساخت بلاکینگ صحنه، تنظیم لنز و فاصله کانونی دوربین، نورپردازی و کی‌فریم انیمیشن با زبان طبیعی.',
      'بازرسی سلسله‌مراتب صحنه و خروجی ویوپورت برای اصلاح دقیق کادربندی توسط ایجنت.',
      'تولید نقشه‌های عمق (Depth) و حرکت دوربین دقیق برای تزریق به ControlNet در ComfyUI.'
    ],
    exposedToolsExample: [
      'get_scene_info',
      'execute_blender_code',
      'create_camera_rig',
      'get_viewport_screenshot',
      'import_polyhaven_asset'
    ],
    workflowRoleEn: 'Backbone of 3D pre-visualization (pre-vis) and camera blocking—giving directors exact lens/blocking control before AI stylization.',
    workflowRoleFa: 'ستون فقرات پیش‌تصویرسازی سه‌بعدی و بلاکینگ دوربین پیش از استایل‌دهی با هوش مصنوعی.',
    caveatsEn: 'Executing arbitrary `bpy` code can mutate unsaved scenes; always enable incremental auto-saves and version checkpoints.',
    caveatsFa: 'اجرای کدهای bpy روی صحنه زنده ممکن است تغییرات غیرقابل بازگشت ایجاد کند؛ ذخیره نسخه‌ای مداوم ضروری است.',
    recommendedPairing: ['comfyui-mcp-artokun', 'agent-video-toolkit', 'scenario-labs-mcp'],
    sources: ['GitHub: ahujasid/mcp-for-blender', 'Reddit r/ClaudeAI & r/blender'],
    configKey: 'blender',
    configSnippet: {
      command: 'uvx',
      args: ['blender-mcp']
    }
  },
  {
    id: 'blender-video-editor-mcp',
    name: 'Blender VSE Video Editor MCP',
    repo: 'rodneymbrown1/MCP-blender-video-editor',
    url: 'https://github.com/rodneymbrown1/MCP-blender-video-editor',
    stage: 'blender-comfyui-video',
    category: { en: 'Blender VSE Timeline & Motion Graphics', fa: 'تایم‌لاین VSE بلندر و موشن‌گرافیک' },
    transport: 'Editor Plugin + MCP',
    maturity: 'Active Community',
    summary: {
      en: 'Links AI assistants to Blender’s Video Sequence Editor (VSE) and full Python API to turn transcripts or audio into assembled drafts, motion graphics, 3D overlays, and stock-media cuts.',
      fa: 'اتصال دستیار هوش مصنوعی به ویرایشگر ویدیوی بلندر (VSE) برای تبدیل متن/صدا به راف‌کات، جست‌وجوی مدیای استوک، موشن‌گرافیک و لایه‌های سه‌بعدی.'
    },
    coreCapabilitiesEn: [
      'Controls Blender’s Video Sequence Editor tracks, cuts, transitions, and text/title overlays programmatically.',
      'Converts transcripts or voiceover audio tracks into initial visual video drafts.',
      'Integrates stock media search (Openverse) alongside procedural 3D particle effects and motion graphics.'
    ],
    coreCapabilitiesFa: [
      'کنترل ترک‌های تایم‌لاین VSE، کات‌ها، ترنزیشن‌ها و عنوان‌بندی‌ها از طریق MCP.',
      'تبدیل متن و نریشن به پیش‌نویس اولیه ویدیو.',
      'جست‌وجوی مدیای استوک (Openverse) همراه با افکت‌های ذرات و موشن‌گرافیک سه‌بعدی.'
    ],
    exposedToolsExample: [
      'vse_add_strip',
      'vse_apply_transition',
      'search_openverse_media',
      'render_3d_overlay'
    ],
    workflowRoleEn: 'Useful for animatics, explainer segments, and combining 3D Blender renders directly with voiceover rough cuts.',
    workflowRoleFa: 'مناسب برای ساخت انیماتیک و ترکیب مستقیم رندرهای سه‌بعدی بلندر با تدوین اولیه صدا.',
    caveatsEn: 'Blender VSE is best for animatics and rough assemblies; finish color grading and mastering in DaVinci Resolve.',
    caveatsFa: 'VSE بلندر برای انیماتیک و مونتاژ اولیه عالی است؛ اصلاح رنگ نهایی بهتر است در DaVinci Resolve انجام شود.',
    recommendedPairing: ['mcp-for-blender', 'elevenlabs-mcp', 'davinci-resolve-mcp'],
    sources: ['GitHub: rodneymbrown1/MCP-blender-video-editor'],
    configKey: 'blender-vse',
    configSnippet: {
      command: 'python',
      args: ['/path/to/MCP-blender-video-editor/server.py']
    }
  },
  {
    id: 'agent-video-toolkit',
    name: 'Agent Video Toolkit (JSON Shot Spec -> Blender)',
    repo: 'digitalsamba/agent-video-toolkit',
    url: 'https://github.com/digitalsamba/agent-video-toolkit',
    stage: 'blender-comfyui-video',
    category: { en: 'Declarative Shot Spec to 3D Render', fa: 'تبدیل شات‌اسپک JSON به رندر بلندر' },
    transport: 'Local stdio',
    maturity: 'Active Community',
    summary: {
      en: 'Agent toolkit and skill set that parses structured JSON shot specifications into deterministic 3D Blender scenes and renders finished clips for automated video pipelines.',
      fa: 'جعبه ابزار ایجنتی که مشخصات شات‌ها را در قالب JSON خوانده، به‌صورت قطعی در Blender صحنه‌آرایی می‌کند و کلیپ نهایی را رندر می‌گیرد.'
    },
    coreCapabilitiesEn: [
      'Enforces a declarative JSON shot specification separating narrative intent from 3D rendering execution.',
      'Compiles shot JSON (camera angle, subject blocking, duration, lighting mood) directly into Blender scenes.',
      'Supports batch rendering pipelines for multi-shot animatics and repeatable revisions.'
    ],
    coreCapabilitiesFa: [
      'استفاده از الگوی استاندارد JSON Shot Spec برای جداسازی تصمیم کارگردانی از رندر.',
      'تبدیل مستقیم مشخصات شات (زاویه دوربین، مدت، نورپردازی) به صحنه بلندر.',
      'پشتیبانی از رندر گروهی برای انیماتیک‌های چندشاتی و اصلاح تکرارپذیر.'
    ],
    exposedToolsExample: [
      'validate_shot_spec',
      'build_scene_from_json',
      'batch_render_shots'
    ],
    workflowRoleEn: 'Implements the Reddit-endorsed declarative pipeline pattern between ScriptBreak shot lists and Blender rendering.',
    workflowRoleFa: 'پیاده‌سازی دقیق الگوی Declarative پیشنهادی حرفه‌ای‌های ردیت بین شات‌لیست و رندر سه‌بعدی.',
    caveatsEn: 'Requires defining a consistent asset library so JSON shot references resolve cleanly.',
    caveatsFa: 'نیازمند تعریف کتابخانه دارایی‌های سه‌بعدی مشخص است تا ارجاعات JSON دقیق اجرا شوند.',
    recommendedPairing: ['scriptbreak', 'mcp-for-blender', 'comfyui-mcp-artokun'],
    sources: ['GitHub: digitalsamba/agent-video-toolkit'],
    configKey: 'agent-video-toolkit',
    configSnippet: {
      command: 'npx',
      args: ['-y', 'agent-video-toolkit-mcp']
    }
  },
  {
    id: 'comfyui-mcp-artokun',
    name: 'ComfyUI MCP Control Plane (artokun)',
    repo: 'artokun/comfyui-mcp',
    url: 'https://github.com/artokun/comfyui-mcp',
    stage: 'blender-comfyui-video',
    category: { en: 'Agent-Native ComfyUI Node Authoring', fa: 'کنترل کامل نودهای ComfyUI با ایجنت' },
    transport: 'Local stdio',
    maturity: 'Production-Ready',
    summary: {
      en: 'Local-first, agent-native control plane and MCP server (`comfyui-mcp` + `comfyui-mcp-panel`) that lets LLMs author/edit ComfyUI node graphs and execute Flux, Wan, LTX, and audio workflows.',
      fa: 'کنترل‌پلین محلی و سرور MCP قدرتمند برای ComfyUI که به مدل اجازه می‌دهد گراف نودها را طراحی و ویرایش کند و پایپ‌لاین‌های Flux، Wan و LTX را اجرا نماید.'
    },
    coreCapabilitiesEn: [
      'Exposes dozens of MCP tools to inspect installed custom nodes, author or mutate node graphs, and queue executions.',
      'Drives local or cloud-backed image, video (Wan, LTX-2.3), and audio pipelines via natural language.',
      'Includes an in-ComfyUI sidebar panel (`comfyui-mcp-panel`) so artists see and override every node change visually.',
      'Ideal for automating IP-Adapter, ControlNet Depth/Pose, and custom character LoRA pipelines.'
    ],
    coreCapabilitiesFa: [
      'ده‌ها ابزار MCP برای بررسی کاستوم‌نودهای نصب‌شده، ساخت/ویرایش گراف و اجرای صف رندر.',
      'اجرای پایپ‌لاین‌های تصویر، ویدیو (Wan و LTX) و صدا با زبان طبیعی.',
      'دارای پنل کناری زنده درون ComfyUI برای نظارت و دخالت مستقیم هنرمند.',
      'ایده‌آل برای خودکارسازی IP-Adapter، ControlNet و LoRAهای ثبات کاراکتر.'
    ],
    exposedToolsExample: [
      'list_installed_nodes',
      'build_workflow_graph',
      'set_node_parameters',
      'queue_prompt_and_wait',
      'fetch_output_frames'
    ],
    workflowRoleEn: 'Primary local generative powerhouse for character-consistent keyframes, ControlNet-guided shots from Blender, and open-weights video generation.',
    workflowRoleFa: 'موتور محلی اصلی برای فریم‌های کلیدی با کاراکتر ثابت، شات‌های هدایت‌شده با ControlNet و تولید ویدیو با مدل‌های متن‌باز.',
    caveatsEn: 'Requires local GPU VRAM (16GB–24GB+ recommended for Flux + Wan/LTX video) unless paired with Comfy Cloud.',
    caveatsFa: 'برای اجرای محلی ویدیو و Flux نیازمند کارت گرافیک با حافظه بالا (۱۶ تا ۲۴ گیگابایت) است مگر با Comfy Cloud ترکیب شود.',
    recommendedPairing: ['comfy-org-official-mcp', 'mcp-for-blender', 'joenorton-comfyui-mcp'],
    sources: ['GitHub: artokun/comfyui-mcp', 'Comfy-Org/awesome-comfy', 'Reddit r/ComfyUI'],
    configKey: 'comfyui-artokun',
    configSnippet: {
      command: 'uvx',
      args: ['comfyui-mcp'],
      env: {
        COMFYUI_URL: 'http://127.0.0.1:8188'
      }
    }
  },
  {
    id: 'comfy-org-official-mcp',
    name: 'Comfy-Org Official MCP (Local + Cloud GPUs)',
    repo: 'Comfy-Org/comfyui-mcp & joenorton/comfyui-mcp-server',
    url: 'https://github.com/Comfy-Org',
    stage: 'blender-comfyui-video',
    category: { en: 'Official Local & Cloud ComfyUI Execution', fa: 'اجرای رسمی محلی و ابری ComfyUI' },
    transport: 'Hybrid (Local + Cloud)',
    maturity: 'Official Vendor',
    summary: {
      en: 'Official Comfy-Org MCP ecosystem supporting both local stdio control and hosted cloud execution (`https://cloud.comfy.org/mcp`) for heavy GPU video workflows, plus lightweight Python option `joenorton/comfyui-mcp-server`.',
      fa: 'اکوسیستم رسمی Comfy-Org شامل سرور محلی و نقطه اتصال ابری (cloud.comfy.org/mcp) برای اجرای سنگین ویدیو بدون محدودیت سخت‌افزاری، همراه با نسخه سبک پایتونی.'
    },
    coreCapabilitiesEn: [
      'Official local stdio bridge for driving local ComfyUI workspaces and CLI runners.',
      'Hosted MCP endpoint (`https://cloud.comfy.org/mcp`) offloads heavy multi-shot video generation to Comfy Cloud GPUs.',
      'Lightweight Python alternative `joenorton/comfyui-mcp-server` supports fast iterative refinement loops.'
    ],
    coreCapabilitiesFa: [
      'پل رسمی محلی stdio برای هدایت ComfyUI روی سیستم شخصی.',
      'سرویس ابری رسمی برای اجرای گراف‌های سنگین ویدیو روی GPUهای ابری بدون نیاز به سیستم گران‌قیمت.',
      'گزینه سبک پایتونی joenorton برای حلقه‌های اصلاح سریع تصویر و ویدیو.'
    ],
    exposedToolsExample: [
      'run_comfy_workflow',
      'list_cloud_workflows',
      'check_job_status',
      'download_artifact'
    ],
    workflowRoleEn: 'Enables laptop-based directors and writers to execute heavy studio-grade ComfyUI video graphs in the cloud via MCP.',
    workflowRoleFa: 'امکان اجرای گراف‌های سنگین سینمایی ComfyUI روی سرور ابری حتی از روی لپ‌تاپ‌های معمولی.',
    caveatsEn: 'Cloud execution incurs per-job compute credits; lock stills and test seeds locally or at low resolution first.',
    caveatsFa: 'اجرای ابری هزینه محاسباتی دارد؛ ابتدا فریم‌های ثابت را قفل و تست کنید و سپس ویدیو بگیرید.',
    recommendedPairing: ['comfyui-mcp-artokun', 'fal-mcp-server'],
    sources: ['GitHub: Comfy-Org', 'comfy.org MCP Docs', 'GitHub: joenorton/comfyui-mcp-server'],
    configKey: 'comfy-cloud',
    configSnippet: {
      url: 'https://cloud.comfy.org/mcp',
      transport: 'http'
    }
  },
  {
    id: 'fal-mcp-server',
    name: 'Fal.ai Multi-Model MCP Server (600+ Models)',
    repo: 'luminarylane/fal-mcp-server & piebro/fal-ai-mcp-server',
    url: 'https://github.com/luminarylane/fal-mcp-server',
    stage: 'blender-comfyui-video',
    category: { en: '600+ Image, Video & Audio API Gateway', fa: 'درگاه بیش از ۶۰۰ مدل تصویر، ویدیو و صدا' },
    transport: 'Local stdio',
    maturity: 'Production-Ready',
    summary: {
      en: 'Gives AI agents dynamic access to 600+ generative models on Fal.ai (Flux, Kling, Wan, Seedance, SDXL, upscalers, audio) complete with model discovery and live `get_pricing` cost tracking.',
      fa: 'دسترسی پویای ایجنت به بیش از ۶۰۰ مدل روی Fal.ai (شامل Flux، Kling، Wan، آپ‌اسکیلرها و صدا) به همراه کشف خودکار مدل و محاسبه زنده هزینه.'
    },
    coreCapabilitiesEn: [
      'Dynamic model discovery across 600+ hosted image, image-to-video, text-to-video, style transfer, and audio endpoints.',
      'Built-in cost governance via `get_pricing` before dispatching expensive video renders.',
      'Pairs with `h2a-dev/video-gen-mcp-monolithic` when multi-service templates and automated publishing are required.'
    ],
    coreCapabilitiesFa: [
      'کشف و فراخوانی پویا از میان ۶۰۰+ مدل تصویر، I2V، T2V، انتقال سبک و صدا.',
      'مدیریت و استعلام زنده هزینه (get_pricing) پیش از اجرای رندرهای پرهزینه ویدیو.',
      'قابل ترکیب با قالب‌های چندسرویسه برای تولید خودکار ویدیو.'
    ],
    exposedToolsExample: [
      'search_fal_models',
      'get_pricing',
      'generate_image_flux',
      'generate_video_i2v',
      'check_queue_result'
    ],
    workflowRoleEn: 'The single highest-leverage cloud MCP gateway—lets one MCP connection orchestrate Flux stills, Kling/Wan I2V shots, and upscaling.',
    workflowRoleFa: 'پربازده‌ترین درگاه ابری MCP؛ تنها با یک اتصال می‌توان فریم‌های Flux، ویدیوهای Kling/Wan و آپ‌اسکیل را اجرا کرد.',
    caveatsEn: 'Pay-per-use API billing can spike rapidly in autonomous agent loops; always enforce human approval before batch video runs.',
    caveatsFa: 'در حلقه‌های خودکار ایجنت ممکن است هزینه API سریع بالا برود؛ همیشه پیش از رندر گروهی تایید انسانی بگذارید.',
    recommendedPairing: ['scriptbreak', 'mcp-video-gen-runway-luma', 'kling-official-mcp'],
    sources: ['GitHub: luminarylane/fal-mcp-server', 'GitHub: piebro/fal-ai-mcp-server', 'GitHub: h2a-dev/video-gen-mcp-monolithic'],
    configKey: 'fal-ai',
    configSnippet: {
      command: 'npx',
      args: ['-y', 'fal-mcp-server'],
      env: {
        FAL_KEY: 'YOUR_FAL_API_KEY'
      }
    }
  },
  {
    id: 'mcp-video-gen-runway-luma',
    name: 'RunwayML + Luma AI Unified Video MCP',
    repo: 'wheattoast11/mcp-video-gen',
    url: 'https://github.com/wheattoast11/mcp-video-gen',
    stage: 'blender-comfyui-video',
    category: { en: 'RunwayML & Luma Dream Machine Bridge', fa: 'پل یکپارچه RunwayML و Luma AI' },
    transport: 'Local stdio',
    maturity: 'Active Community',
    summary: {
      en: 'Node.js MCP server aggregating RunwayML (T2V & I2V), Luma AI (T2V, I2V, keyframes, upscaling, audio), and OpenRouter for automated cinematography prompt enhancement.',
      fa: 'سرور MCP مبتنی بر Node.js برای اجرای مستقیم RunwayML و Luma AI (تبدیل تصویر به ویدیو، آپ‌اسکیل و صدا) به همراه بهینه‌سازی خودکار پرامپت از طریق OpenRouter.'
    },
    coreCapabilitiesEn: [
      'Triggers RunwayML text-to-video and image-to-video generations from locked storyboard frames.',
      'Controls Luma AI text-to-video, image-to-video, keyframe interpolation, upscaling, and audio synthesis.',
      'Optional OpenRouter hook expands terse shot-list notes into camera-aware cinematography prompts.'
    ],
    coreCapabilitiesFa: [
      'اجرای مستقیم تولید ویدیو از تصویر و متن در RunwayML بر پایه فریم‌های استوری‌بورد.',
      'کنترل کامل Luma AI شامل I2V، میانیابی فریم کلیدی، آپ‌اسکیل و افزودن صدا.',
      'بهبود خودکار پرامپت‌های سینمایی و حرکت دوربین پیش از ارسال به موتور ویدیو.'
    ],
    exposedToolsExample: [
      'runway_image_to_video',
      'luma_generate_video',
      'luma_upscale_clip',
      'enhance_cinematography_prompt'
    ],
    workflowRoleEn: 'Ideal when a director wants to A/B test the same locked Golden Image across both Runway and Luma without leaving the MCP agent.',
    workflowRoleFa: 'مناسب برای تست هم‌زمان یک فریم مرجع قفل‌شده در هر دو موتور Runway و Luma بدون خروج از محیط ایجنت.',
    caveatsEn: 'Requires active Runway and Luma API credentials and careful aspect-ratio locking.',
    caveatsFa: 'نیازمند کلیدهای API فعال Runway و Luma و قفل دقیق نسبت تصویر است.',
    recommendedPairing: ['fal-mcp-server', 'kling-official-mcp', 'dramacanvas-mcp'],
    sources: ['GitHub: wheattoast11/mcp-video-gen'],
    configKey: 'mcp-video-gen',
    configSnippet: {
      command: 'npx',
      args: ['-y', 'mcp-video-gen'],
      env: {
        RUNWAY_API_KEY: 'YOUR_RUNWAY_KEY',
        LUMA_API_KEY: 'YOUR_LUMA_KEY',
        OPENROUTER_API_KEY: 'YOUR_OPENROUTER_KEY'
      }
    }
  },
  {
    id: 'kling-official-mcp',
    name: 'Kling AI Official Hosted MCP',
    repo: 'Kling AI Official MCP (OAuth Hosted)',
    url: 'https://mcpservers.org',
    stage: 'blender-comfyui-video',
    category: { en: 'Character-Locked Cloud Video MCP', fa: 'تولید ویدیو با قفل کاراکتر Kling' },
    transport: 'Hosted OAuth / HTTP',
    maturity: 'Official Vendor',
    summary: {
      en: 'Official OAuth-authenticated hosted MCP service for Kling AI—widely praised on Reddit (`r/aivideo`, `r/aifilmmaking`) for strong native character ID locking and I2V motion fidelity.',
      fa: 'سرویس رسمی میزبانی‌شده MCP برای Kling AI با احراز هویت OAuth؛ تحسین‌شده در ردیت به دلیل قفل بومی کاراکتر و کیفیت بالای I2V.'
    },
    coreCapabilitiesEn: [
      'Hosted OAuth MCP connection requiring zero local Python/Node installation.',
      'Manages Kling media assets, dispatches character-locked image-to-video tasks, and polls render completion.',
      'Leverages Kling’s native Character ID & reference anchoring to reduce facial drift across sequential cuts.'
    ],
    coreCapabilitiesFa: [
      'اتصال ابری رسمی با OAuth بدون نیاز به نصب محلی پایتون یا نود.',
      'مدیریت دارایی‌ها، اجرای رندرهای I2V با قفل کاراکتر و بررسی وضعیت تسک‌ها.',
      'بهره‌گیری از قفل بومی هویت کاراکتر Kling برای کاهش تغییر چهره در کات‌های پیاپی.'
    ],
    exposedToolsExample: [
      'kling_create_i2v_task',
      'kling_manage_character_reference',
      'kling_get_task_status'
    ],
    workflowRoleEn: 'Top cloud I2V engine for narrative human performance shots where facial consistency and subtle acting motion matter most.',
    workflowRoleFa: 'برترین موتور I2V ابری برای نماهای داستانی با حضور بازیگر که ثبات چهره و حرکت طبیعی حیاتی است.',
    caveatsEn: 'Fast profile turns can still introduce minor mid-video drift; anchor with multi-angle character sheets.',
    caveatsFa: 'در چرخش‌های سریع نیم‌رخ همچنان ممکن است تغییر جزئی رخ دهد؛ استفاده از شیت چندزاویه‌ای توصیه می‌شود.',
    recommendedPairing: ['fal-mcp-server', 'obsidian-memory-mcp', 'davinci-resolve-mcp'],
    sources: ['Official Kling MCP Registry', 'Reddit r/aivideo & r/aifilmmaking'],
    configKey: 'kling-ai',
    configSnippet: {
      url: 'https://mcp.klingai.com/oauth',
      transport: 'http',
      auth: 'oauth'
    }
  },

  // ============================================================================
  // STAGE 4: VIRTUAL PRODUCTION, VOICE/SFX & POST-PRODUCTION TIMELINE MCPs
  // ============================================================================
  {
    id: 'funplay-unreal-mcp',
    name: 'Unreal Engine 5 MCP (UE 5.3–5.8)',
    repo: 'FunplayAI/funplay-unreal-mcp',
    url: 'https://github.com/FunplayAI/funplay-unreal-mcp',
    stage: 'audio-post-virtual',
    category: { en: 'Real-Time Virtual Production & Cinematics', fa: 'تولید مجازی و سینماتیک Unreal Engine 5' },
    transport: 'Editor Plugin + MCP',
    maturity: 'Active Community',
    summary: {
      en: 'Pure-Python editor plugin and Node.js stdio bridge for Unreal Engine 5.3–5.8 exposing live scene automation, `execute_python`, viewport screenshots, and Play-In-Editor control.',
      fa: 'پلاگین پایتون و پل Node.js برای Unreal Engine 5.3 تا 5.8 جهت خودکارسازی صحنه، اجرای پایتون، ثبت تصویر ویوپورت و کنترل سینماتیک.'
    },
    coreCapabilitiesEn: [
      'Executes Unreal Python scripts to assemble environments, Sequencer camera tracks, and Lumen lighting.',
      'Captures live viewport screenshots for closed-loop visual verification by multimodal LLMs.',
      'Pairs with `scenario-labs/unreal-plugin` for injecting AI-generated PBR textures and 3D assets directly into UE5.'
    ],
    coreCapabilitiesFa: [
      'اجرای اسکریپت‌های پایتون Unreal برای چیدمان محیط، دوربین Sequencer و نورپردازی Lumen.',
      'ثبت اسکرین‌شات زنده ویوپورت برای بررسی بصری حلقه بسته توسط مدل‌های چندرسانه‌ای.',
      'همکاری مستقیم با افزونه Scenario برای ورود متریال و دارایی‌های هوش مصنوعی به UE5.'
    ],
    exposedToolsExample: [
      'execute_python',
      'capture_viewport_screenshot',
      'control_play_in_editor',
      'inspect_level_actors'
    ],
    workflowRoleEn: 'Virtual production and real-time pre-vis alternative to Blender for large-scale photoreal sets and Sequencer camera choreography.',
    workflowRoleFa: 'جایگزین پیش‌تصویرسازی ریل‌تایم و تولید مجازی در مقیاس بالا با نورپردازی Lumen و Sequencer.',
    caveatsEn: 'Requires high-spec GPU workstation and Unreal Engine Python Editor Script Plugin enabled.',
    caveatsFa: 'نیازمند سیستم با GPU قدرتمند و فعال بودن پلاگین Python Editor Script در Unreal است.',
    recommendedPairing: ['scenario-labs-mcp', 'davinci-resolve-mcp'],
    sources: ['GitHub: FunplayAI/funplay-unreal-mcp', 'GitHub: scenario-labs/unreal-plugin'],
    configKey: 'unreal-engine',
    configSnippet: {
      command: 'node',
      args: ['/path/to/funplay-unreal-mcp/bridge/index.js']
    }
  },
  {
    id: 'elevenlabs-mcp',
    name: 'ElevenLabs Official MCP & Audio Player',
    repo: 'elevenlabs/elevenlabs-mcp & elevenlabs-mcp-player',
    url: 'https://github.com/elevenlabs/elevenlabs-mcp',
    stage: 'audio-post-virtual',
    category: { en: 'Voice Casting, Foley SFX & Temp Score', fa: 'دوبله شخصیت، افکت صوتی و موسیقی موقت' },
    transport: 'Hosted OAuth / HTTP',
    maturity: 'Official Vendor',
    summary: {
      en: 'Official hosted MCP (`https://api.elevenlabs.io/v1/mcp`) and local audio player bundle enabling AI agents to cast distinct character voices, synthesize dialogue takes, foley SFX, and temp music.',
      fa: 'سرور رسمی میزبانی‌شده ElevenLabs به همراه پخش‌کننده محلی برای انتخاب صدای هر شخصیت، تولید دیالوگ، افکت‌های فولی و موسیقی موقت.'
    },
    coreCapabilitiesEn: [
      'Generates multi-character dialogue reads directly from Fountain script lines with persistent voice IDs.',
      'Synthesizes custom foley sound effects and ambient beds from scene action descriptions.',
      'Includes `elevenlabs-mcp-player` for instant in-chat auditioning inside Claude Desktop.'
    ],
    coreCapabilitiesFa: [
      'تولید دیالوگ چندشخصیتی مستقیم از خطوط فیلم‌نامه با شناسه صدای ثابت برای هر کاراکتر.',
      'ساخت افکت‌های صوتی فولی و صدای محیط از توصیف اکشن صحنه.',
      'پخش فوری صدا درون کلاینت برای تایید کارگردان.'
    ],
    exposedToolsExample: [
      'text_to_speech',
      'text_to_sound_effects',
      'list_voices',
      'play_audio_preview'
    ],
    workflowRoleEn: 'Turns static storyboards and animatics into living audio-visual table reads with character voices and SFX.',
    workflowRoleFa: 'تبدیل استوری‌بوردهای ساکن به انیماتیک زنده با صدای شخصیت‌ها و فضاسازی صوتی.',
    caveatsEn: 'Lock dialogue pacing in audio *before* lip-syncing or animating talking-head video clips.',
    caveatsFa: 'ریتم دیالوگ صوتی را همیشه پیش از لیپ‌سینک و انیمیت کردن ویدیوی چهره قفل کنید.',
    recommendedPairing: ['screenplaywriter-mcp', 'davinci-resolve-mcp', 'kling-official-mcp'],
    sources: ['GitHub: elevenlabs/elevenlabs-mcp', 'elevenlabs.io Official MCP Docs'],
    configKey: 'elevenlabs',
    configSnippet: {
      url: 'https://api.elevenlabs.io/v1/mcp',
      transport: 'http',
      auth: 'oauth'
    }
  },
  {
    id: 'davinci-resolve-mcp',
    name: 'DaVinci Resolve Studio MCP',
    repo: 'samuelgursky/davinci-resolve-mcp',
    url: 'https://github.com/samuelgursky/davinci-resolve-mcp',
    stage: 'audio-post-virtual',
    category: { en: 'NLE Timeline, Grading, Fusion & Fairlight', fa: 'تدوین، اصلاح رنگ، Fusion و Fairlight' },
    transport: 'Editor Plugin + MCP',
    maturity: 'Production-Ready',
    summary: {
      en: 'Comprehensive MCP server bridging AI assistants to DaVinci Resolve Studio’s official scripting API across timeline assembly, media pool management, color grading, Fusion VFX, Fairlight audio, and render queues.',
      fa: 'سرور جامع MCP متصل به API رسمی اسکریپت‌نویسی DaVinci Resolve Studio برای مدیریت مدیاپول، چیدمان تایم‌لاین، اصلاح رنگ، Fusion، Fairlight و رندر نهایی.'
    },
    coreCapabilitiesEn: [
      'Organizes generated AI video clips, voice takes, and SFX into structured Media Pool bins automatically.',
      'Assembles multi-track timelines, applies markers from screenplay beats, and configures render presets.',
      'Exposes Color, Fusion, and Fairlight scripting hooks plus a local web control panel.'
    ],
    coreCapabilitiesFa: [
      'دسته‌بندی خودکار کلیپ‌های تولیدشده، دیالوگ‌ها و افکت‌ها در پوشه‌های Media Pool.',
      'چیدمان تایم‌لاین چندترکه، ثبت مارکرهای بیت فیلم‌نامه و تنظیم خروجی رندر.',
      'دسترسی به بخش‌های اصلاح رنگ، Fusion و Fairlight به همراه پنل کنترلی محلی.'
    ],
    exposedToolsExample: [
      'organize_media_pool',
      'create_timeline_from_clips',
      'add_beat_markers',
      'apply_grade_lut',
      'queue_deliver_render'
    ],
    workflowRoleEn: 'The professional finishing desk—brings AI-generated shots, ElevenLabs audio, and Blender pre-vis into a real human-editable cinema NLE.',
    workflowRoleFa: 'میز تدوین و مسترینگ نهایی که تمام شات‌های هوش مصنوعی و صداها را وارد یک NLE واقعی و قابل کنترل توسط انسان می‌کند.',
    caveatsEn: 'Full external scripting API requires DaVinci Resolve Studio (paid license) with External Scripting enabled in Preferences.',
    caveatsFa: 'دسترسی کامل به API اسکریپت‌نویسی خارجی نیازمند نسخه Studio و فعال کردن گزینه External Scripting است.',
    recommendedPairing: ['elevenlabs-mcp', 'kling-official-mcp', 'inematds-mcp-video'],
    sources: ['GitHub: samuelgursky/davinci-resolve-mcp'],
    configKey: 'davinci-resolve',
    configSnippet: {
      command: 'python',
      args: ['/path/to/davinci-resolve-mcp/src/main.py']
    }
  },
  {
    id: 'inematds-mcp-video',
    name: 'Guardrailed FFmpeg & Declarative Editors (mcp-video / Kimo / Synkinema)',
    repo: 'inematds/mcp-video & Kimo / Synkinema (Reddit r/mcp)',
    url: 'https://github.com/inematds/mcp-video',
    stage: 'audio-post-virtual',
    category: { en: 'Declarative Timelines & Safe FFmpeg', fa: 'تایم‌لاین Declarative و FFmpeg ایمن' },
    transport: 'Local stdio',
    maturity: 'Active Community',
    summary: {
      en: 'Combines guardrailed FFmpeg MCP servers (`inematds/mcp-video`, `beambuilder/ffmpeg-mcp-server`) with the Reddit-pioneered Declarative Timeline MCP editors (**Kimo**, **Synkinema / Concat**) that add visual frame inspection loops.',
      fa: 'ترکیب سرورهای محافظت‌شده FFmpeg با ویرایشگرهای متن‌باز MCP تایم‌لاین‌محور (Kimo و Synkinema) که مشکل کات کور را با بازبینی فریم و اسکیمای Declarative حل می‌کنند.'
    },
    coreCapabilitiesEn: [
      'Guardrailed trimming, transcoding, subtitle burn-in, highlight slicing, and media probing (`inematds/mcp-video`).',
      '**Kimo** (Rust rendering engine + MCP) exposes multi-track transitions, VFX, and Three.js motion graphics with a visual frame feedback loop so agents inspect rendered frames and fix overlapping captions or mid-breath cuts.',
      '**Synkinema / Concat** allow an AI agent and human editor to collaborate on the exact same local timeline project.'
    ],
    coreCapabilitiesFa: [
      'برش، تبدیل فرمت، زیرنویس و تحلیل مدیا با لایه حفاظتی روی FFmpeg.',
      'ویرایشگر Kimo با موتور Rust و حلقه بازخورد بصری فریم برای تشخیص و رفع خطاهای تدوین توسط ایجنت.',
      'ویرایشگرهای محلی Synkinema و Concat برای همکاری هم‌زمان انسان و ایجنت روی یک تایم‌لاین مشترک.'
    ],
    exposedToolsExample: [
      'probe_media_metadata',
      'apply_declarative_timeline',
      'inspect_rendered_frame',
      'trim_and_transcode_safe'
    ],
    workflowRoleEn: 'Handles deterministic transcoding, frame extraction for consistency checks, and rapid rough-cut assembly without blind FFmpeg failures.',
    workflowRoleFa: 'مدیریت تبدیل فرمت قطعی، استخراج فریم برای کنترل ثبات و مونتاژ سریع بدون خطاهای کور FFmpeg.',
    caveatsEn: 'Never let an LLM emit unverified raw FFmpeg filter_complex strings without a declarative JSON schema or frame-check step.',
    caveatsFa: 'هرگز بدون اسکیمای Declarative یا مرحله بازرسی فریم اجازه اجرای مستقیم دستورات پیچیده FFmpeg به مدل ندهید.',
    recommendedPairing: ['davinci-resolve-mcp', 'elevenlabs-mcp'],
    sources: ['GitHub: inematds/mcp-video', 'GitHub: beambuilder/ffmpeg-mcp-server', 'Reddit r/ClaudeAI & r/mcp (Kimo, Synkinema/Concat)'],
    configKey: 'mcp-video',
    configSnippet: {
      command: 'uvx',
      args: ['mcp-video']
    }
  }
];
