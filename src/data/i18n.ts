import { ActiveView, CompilerPresetId, CompilerSectionId, Locale, PipelineStage } from './types';

export const STAGE_LABELS: Record<PipelineStage, { en: string; fa: string; shortEn: string; shortFa: string }> = {
  'screenwriting-memory': {
    en: 'Screenwriting & Story Memory',
    fa: 'فیلم‌نامه‌نویسی و حافظه داستانی',
    shortEn: 'Screenwriting',
    shortFa: 'فیلم‌نامه و حافظه'
  },
  'visual-storyboard': {
    en: 'Visual Design & Storyboarding',
    fa: 'طراحی بصری و استوری‌بورد',
    shortEn: 'Visual & Storyboard',
    shortFa: 'بصری و استوری‌بورد'
  },
  'blender-comfyui-video': {
    en: 'Blender, ComfyUI & Video MCPs',
    fa: 'Blender، ComfyUI و تولید ویدیو',
    shortEn: '3D, ComfyUI & Video',
    shortFa: 'بلندر، کامفی و ویدیو'
  },
  'audio-post-virtual': {
    en: 'Audio, UE5 & Post Timelines',
    fa: 'صدا، Unreal و تدوین نهایی',
    shortEn: 'Audio & Post',
    shortFa: 'صدا و تدوین'
  }
};

export const NAV_LABELS: Record<ActiveView, { en: string; fa: string }> = {
  overview: { en: 'Blueprint', fa: 'نقشه پایپ‌لاین' },
  mcps: { en: 'MCP Registry', fa: 'دایرکتوری MCP' },
  tools: { en: 'Tools & Reddit', fa: 'ابزارها و ردیت' },
  builder: { en: 'JSON Builder', fa: 'سازنده کانفیگ' },
  compiler: { en: 'AI .md Compiler', fa: 'کامپایلر فایل MD' }
};

export const COMPILER_PRESET_LABELS: Record<
  CompilerPresetId,
  { en: string; fa: string; descEn: string; descFa: string }
> = {
  full_zero_omission: {
    en: 'Full Master Dossier (Zero Omission)',
    fa: 'پرونده کامل جامع (بدون حذف هیچ داده‌ای)',
    descEn: 'Includes all 18 primary MCP dossiers, extended appendix, 12 pro tool matrices, 6 Reddit field notes, SOPs, pipelines, and JSON config.',
    descFa: 'شامل تمام سرورهای MCP، پیوست کامل مخازن، ماتریس ابزارها، نقدهای ردیت، دستورالعمل ثبات کاراکتر، پایپ‌لاین‌ها و کانفیگ JSON.'
  },
  screenwriting_memory: {
    en: 'Screenwriting & Story Bible Stack',
    fa: 'پشته تخصصی فیلم‌نامه‌نویسی و حافظه',
    descEn: 'Focused on Fountain AST, ScriptBreak, NovelOS, Obsidian Knowledge Graphs, and r/Screenwriting workflows.',
    descFa: 'متمرکز بر Fountain، بریک‌داون FDX، حافظه گرافی Obsidian و گردش‌کار نویسندگان حرفه‌ای.'
  },
  visual_consistency: {
    en: 'Visual Pre-Prod & Character Lock',
    fa: 'پیش‌تولید بصری و ثبات کاراکتر',
    descEn: 'Focused on LookDev stills, 3-angle sheets, Flux LoRA, ComfyUI regional conditioning, and I2V continuity.',
    descFa: 'متمرکز بر فریم ثابت، شیت سه‌زاویه‌ای، Flux LoRA، کنترل‌نت ComfyUI و ثبات کاراکتر در I2V.'
  },
  blender_comfyui_video: {
    en: 'Blender + ComfyUI + Video MCPs',
    fa: 'اتصال Blender، ComfyUI و موتورهای ویدیو',
    descEn: 'Focused on 3D camera blocking, ControlNet passes, Fal.ai/Kling/Runway/Luma MCPs, and DaVinci Resolve.',
    descFa: 'متمرکز بر بلاکینگ سه‌بعدی، کنترل‌نت، سرورهای ویدیو ابری/محلی و تدوین در DaVinci Resolve.'
  }
};

export const COMPILER_SECTION_LABELS: Record<CompilerSectionId, { en: string; fa: string }> = {
  frontmatter: { en: 'YAML Frontmatter & Source Index', fa: 'متادیتای YAML و فهرست منابع' },
  ai_directives: { en: 'AI Agent System Directives', fa: 'دستورالعمل سیستمی برای هوش مصنوعی' },
  executive_architecture: { en: 'End-to-End Pipeline Diagram', fa: 'نمودار معماری کامل پایپ‌لاین' },
  mcp_screenwriting_memory: { en: 'MCPs: Screenwriting & Memory', fa: 'MCPهای فیلم‌نامه‌نویسی و حافظه' },
  mcp_visual_storyboard: { en: 'MCPs: Visual & Storyboard', fa: 'MCPهای طراحی بصری و استوری‌بورد' },
  mcp_blender_comfyui_video: { en: 'MCPs: Blender, ComfyUI & Video', fa: 'MCPهای Blender، ComfyUI و ویدیو' },
  mcp_audio_post_virtual: { en: 'MCPs: UE5, Audio, NLE & Appendix', fa: 'MCPهای UE5، صدا، تدوین و پیوست کامل' },
  pro_tools_matrix: { en: 'Pro AI Tools & Reddit Consensus', fa: 'ماتریس ابزارهای برتر و اجماع ردیت' },
  reddit_field_notes: { en: 'Reddit Bottlenecks & Workarounds', fa: 'گلوگاه‌ها و راه‌حل‌های میدانی ردیت' },
  character_consistency_sop: { en: '6-Step Character Consistency SOP', fa: 'پروتکل ۶ مرحله‌ای ثبات کاراکتر' },
  reference_pipelines: { en: '3 Production Reference Stacks', fa: '۳ پایپ‌لاین مرجع آماده تولید' },
  mcp_json_config: { en: 'Ready-to-Use MCP JSON + Prompt', fa: 'کانفیگ آماده JSON و پرامپت نویسندگی' }
};

export const UI_COPY: Record<
  Locale,
  {
    brand: string;
    exportCta: string;
    heroTitle: string;
    heroSubtitle: string;
    heroPrimaryBtn: string;
    heroSecondaryBtn: string;
    statsMcp: string;
    statsTools: string;
    statsReddit: string;
    statsPipelines: string;
    searchPlaceholder: string;
    allStages: string;
    allTransports: string;
    resetFilters: string;
    emptySearchTitle: string;
    emptySearchBody: string;
    addToStack: string;
    inStack: string;
    inspectDetails: string;
    closeDrawer: string;
    capabilitiesLabel: string;
    exposedToolsLabel: string;
    workflowRoleLabel: string;
    caveatsLabel: string;
    pairingLabel: string;
    configSnippetLabel: string;
    copySnippet: string;
    copiedToast: string;
    downloadedToast: string;
    stackUpdatedToast: string;
    toolsTab: string;
    redditTab: string;
    pipelinesTab: string;
    storyboardTab: string;
    bottleneckLabel: string;
    rootCauseLabel: string;
    workaroundLabel: string;
    ruleLabel: string;
    strengthsLabel: string;
    limitationsLabel: string;
    builderTitle: string;
    builderSubtitle: string;
    selectAll: string;
    selectRecommended: string;
    clearSelection: string;
    copyJson: string;
    downloadJson: string;
    compilerTitle: string;
    compilerSubtitle: string;
    compilerNotice: string;
    rawTab: string;
    previewTab: string;
    copyMarkdown: string;
    downloadMarkdown: string;
    linesLabel: string;
    wordsLabel: string;
    tokensLabel: string;
    sizeLabel: string;
    zeroOmissionActive: string;
    customSubsetActive: string;
    includeSystemPromptLabel: string;
    includePerMcpSnippetsLabel: string;
    includeCombinedJsonLabel: string;
    targetModelLabel: string;
    presetHeading: string;
    sectionsHeading: string;
    selectedStackCount: string;
    openCompilerWithStack: string;
    sourcesLabel: string;
    languageLabel: string;
    overviewPillarsTitle: string;
    overviewPipelinesTitle: string;
    viewAllMcps: string;
  }
> = {
  fa: {
    brand: 'CineMCP Atlas',
    exportCta: 'دانلود فایل AI .md',
    heroTitle: 'مرجع جامع MCPها و ابزارهای فیلم‌نامه‌نویسی و طراحی فیلم با هوش مصنوعی',
    heroSubtitle:
      'تحقیق ساختاری از مخازن معتبر GitHub و اجماع حرفه‌ای‌های Reddit؛ آماده بررسی دوزبانه و کامپایل آنی به یک فایل Markdown انگلیسی تخصصی بدون افت اطلاعات برای ارائه مستقیم به مدل‌های هوش مصنوعی.',
    heroPrimaryBtn: 'ورود به کامپایلر فایل MD انگلیسی',
    heroSecondaryBtn: 'بررسی دایرکتوری MCPها',
    statsMcp: 'سرور و پکیج MCP تاییدشده',
    statsTools: 'ابزار برتر فیلم‌سازی و نگارش',
    statsReddit: 'جمع‌بندی میدانی Reddit',
    statsPipelines: 'پایپ‌لاین مرجع سرتاسری',
    searchPlaceholder: 'جست‌وجوی مخزن گیت‌هاب، ابزار، قابلیت یا کلمه کلیدی...',
    allStages: 'همه مراحل',
    allTransports: 'همه پروتکل‌ها',
    resetFilters: 'بازنشانی فیلترها',
    emptySearchTitle: 'موردی با این فیلتر پیدا نشد',
    emptySearchBody: 'عبارت جست‌وجو یا فیلتر مرحله و پروتکل را تغییر دهید تا همه مخازن نمایش داده شوند.',
    addToStack: 'افزودن به کانفیگ',
    inStack: 'در سبد کانفیگ',
    inspectDetails: 'جزئیات فنی',
    closeDrawer: 'بستن',
    capabilitiesLabel: 'قابلیت‌های تاییدشده',
    exposedToolsLabel: 'ابزارهای کلیدی MCP',
    workflowRoleLabel: 'نقش در پایپ‌لاین تولید فیلم',
    caveatsLabel: 'محدودیت‌ها و نکات احتیاطی حرفه‌ای',
    pairingLabel: 'ترکیب پیشنهادی',
    configSnippetLabel: 'قطعه کانفیگ MCP Client',
    copySnippet: 'کپی JSON',
    copiedToast: 'در کلیپ‌بورد کپی شد',
    downloadedToast: 'فایل با موفقیت دانلود شد',
    stackUpdatedToast: 'سبد کانفیگ MCP به‌روزرسانی شد',
    toolsTab: 'ماتریس ابزارهای برتر',
    redditTab: 'نقدها و گلوگاه‌های Reddit',
    pipelinesTab: '۳ پایپ‌لاین مرجع تولید',
    storyboardTab: 'شبیه‌ساز استوری‌بورد چنددوربینه',
    bottleneckLabel: 'گلوگاه واقعی',
    rootCauseLabel: 'علت فنی',
    workaroundLabel: 'راه‌حل تاییدشده حرفه‌ای‌ها',
    ruleLabel: 'قانون اجرایی برای AI',
    strengthsLabel: 'نقاط قوت کلیدی',
    limitationsLabel: 'محدودیت‌ها',
    builderTitle: 'سازنده کانفیگ MCP Client',
    builderSubtitle:
      'سرورهای MCP موردنظر خود را انتخاب کنید تا فایل claude_desktop_config.json (قابل استفاده در Claude Desktop و Cursor) ساخته شده و هم‌زمان در فایل MD خروجی شما نیز درج شود.',
    selectAll: 'انتخاب همه',
    selectRecommended: 'پشته پیشنهادی کامل',
    clearSelection: 'پاک کردن انتخاب',
    copyJson: 'کپی فایل JSON',
    downloadJson: 'دانلود JSON',
    compilerTitle: 'استودیوی کامپایل فایل MD انگلیسی (آماده تزریق به AI)',
    compilerSubtitle:
      'خروجی زیر به‌صورت قطعی (Deterministic) و به زبان انگلیسی دقیق مهندسی تولید می‌شود تا بدون حذف هیچ جزئیاتی مستقیم در کانتکست Claude، ChatGPT، Gemini یا Cursor قرار گیرد.',
    compilerNotice:
      'زبان خروجی Markdown همیشه انگلیسی تخصصی و دقیق است تا بالاترین کیفیت درک و کمترین خطا را در مدل‌های هوش مصنوعی داشته باشد.',
    rawTab: 'متن خام Markdown',
    previewTab: 'پیش‌نمایش ساختاریافته',
    copyMarkdown: 'کپی کامل MD',
    downloadMarkdown: 'دانلود فایل .md',
    linesLabel: 'خط',
    wordsLabel: 'کلمه',
    tokensLabel: 'تخمین توکن',
    sizeLabel: 'حجم فایل',
    zeroOmissionActive: 'حالت کامل بدون حذف (Zero-Omission)',
    customSubsetActive: 'خروجی سفارشی انتخاب‌شده',
    includeSystemPromptLabel: 'درج دستورالعمل سیستمی برای مدل هوش مصنوعی (System Directives)',
    includePerMcpSnippetsLabel: 'درج قطعه JSON اختصاصی زیر هر سرور MCP',
    includeCombinedJsonLabel: 'درج فایل تجمیعی claude_desktop_config.json در انتهای سند',
    targetModelLabel: 'بهینه‌سازی برای میزبان هوش مصنوعی',
    presetHeading: 'پروفایل خروجی',
    sectionsHeading: 'بخش‌های سند (تیک تمام بخش‌ها = بدون افت اطلاعات)',
    selectedStackCount: 'سرور در کانفیگ',
    openCompilerWithStack: 'ارسال به کامپایلر MD',
    sourcesLabel: 'منابع تاییدشده',
    languageLabel: 'زبان رابط',
    overviewPillarsTitle: 'سه محور اصلی تحقیق و پوشش MCPها',
    overviewPipelinesTitle: 'پایپ‌لاین‌های مرجع تاییدشده توسط حرفه‌ای‌ها',
    viewAllMcps: 'مشاهده همه MCPها'
  },
  en: {
    brand: 'CineMCP Atlas',
    exportCta: 'Export AI .md',
    heroTitle: 'Verified GitHub MCP & AI Filmmaking Research Dossier',
    heroSubtitle:
      'Structured field intelligence from open-source GitHub MCP repositories and professional Reddit communities—compiled deterministically into a zero-omission, AI-ready English Markdown specification.',
    heroPrimaryBtn: 'Open AI .md Compiler',
    heroSecondaryBtn: 'Browse MCP Registry',
    statsMcp: 'Verified MCP Servers',
    statsTools: 'Pro Film & Script Tools',
    statsReddit: 'Reddit Field Playbooks',
    statsPipelines: 'Reference Stacks',
    searchPlaceholder: 'Search GitHub repo, tool, capability, or keyword...',
    allStages: 'All Stages',
    allTransports: 'All Transports',
    resetFilters: 'Reset Filters',
    emptySearchTitle: 'No matching entries found',
    emptySearchBody: 'Adjust your search query or stage/transport filters to view all verified repositories.',
    addToStack: 'Add to Stack',
    inStack: 'In Config Stack',
    inspectDetails: 'Inspect Specs',
    closeDrawer: 'Close',
    capabilitiesLabel: 'Verified Capabilities',
    exposedToolsLabel: 'Representative Exposed Tools',
    workflowRoleLabel: 'Production Pipeline Role',
    caveatsLabel: 'Professional Caveats & Guardrails',
    pairingLabel: 'Recommended Pairing',
    configSnippetLabel: 'MCP Client Config Snippet',
    copySnippet: 'Copy JSON',
    copiedToast: 'Copied to clipboard',
    downloadedToast: 'File downloaded successfully',
    stackUpdatedToast: 'MCP config stack updated',
    toolsTab: 'Pro Tools Matrix',
    redditTab: 'Reddit Field Notes',
    pipelinesTab: '3 Reference Stacks',
    storyboardTab: 'Storyboard Grid Lab',
    bottleneckLabel: 'Observed Bottleneck',
    rootCauseLabel: 'Technical Root Cause',
    workaroundLabel: 'Verified Pro Workaround',
    ruleLabel: 'AI Actionable Directive',
    strengthsLabel: 'Core Strengths',
    limitationsLabel: 'Limitations',
    builderTitle: 'MCP Client Config Builder',
    builderSubtitle:
      'Select MCP servers to assemble a ready-to-use claude_desktop_config.json (compatible with Claude Desktop and Cursor). Your selection syncs automatically with Section 10 of the compiled .md dossier.',
    selectAll: 'Select All',
    selectRecommended: 'Recommended Full Stack',
    clearSelection: 'Clear Selection',
    copyJson: 'Copy JSON',
    downloadJson: 'Download JSON',
    compilerTitle: 'AI-Ready English Markdown Compiler',
    compilerSubtitle:
      'Deterministically compiles every verified GitHub MCP, pro tool consensus, Reddit workaround, SOP, and JSON snippet into one clean English .md file optimized for LLM context windows.',
    compilerNotice:
      'The compiled Markdown dossier is always emitted in precise technical English to maximize retrieval fidelity across Claude, GPT, Gemini, and Cursor agents.',
    rawTab: 'Raw Markdown',
    previewTab: 'Structured Preview',
    copyMarkdown: 'Copy Full .md',
    downloadMarkdown: 'Download .md',
    linesLabel: 'Lines',
    wordsLabel: 'Words',
    tokensLabel: 'Est. Tokens',
    sizeLabel: 'File Size',
    zeroOmissionActive: 'Zero-Omission Full Mode Active',
    customSubsetActive: 'Custom Compiled Subset',
    includeSystemPromptLabel: 'Include AI Agent System Directives header',
    includePerMcpSnippetsLabel: 'Include individual JSON snippet under every MCP server',
    includeCombinedJsonLabel: 'Include unified claude_desktop_config.json appendix',
    targetModelLabel: 'Target AI Host Profile',
    presetHeading: 'Compilation Preset',
    sectionsHeading: 'Included Sections (All checked = Zero Omission)',
    selectedStackCount: 'servers in stack',
    openCompilerWithStack: 'Open in .md Compiler',
    sourcesLabel: 'Verified Sources',
    languageLabel: 'Interface',
    overviewPillarsTitle: 'Core Research Pillars & MCP Coverage',
    overviewPipelinesTitle: 'Field-Tested End-to-End Pipelines',
    viewAllMcps: 'Explore All MCPs'
  }
};
