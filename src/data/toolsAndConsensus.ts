import { FilmToolEntry, RedditConsensusNote, ReferencePipeline } from './types';

export const PRO_FILM_TOOLS: FilmToolEntry[] = [
  // STAGE 1: SCREENWRITING & STORY BIBLE
  {
    id: 'claude-projects',
    name: 'Claude (Sonnet) + Claude Projects / Desktop MCP',
    category: 'Screenwriting & Formatting',
    stage: 'screenwriting-memory',
    primaryRole: {
      en: 'Narrative drafting, subtext dialogue polish, structural diagnostics, and MCP host.',
      fa: 'نگارش صحنه، صیقل دیالوگ و زیرمتن، تحلیل ساختار و میزبان اصلی سرورهای MCP.'
    },
    redditConsensusEn: 'Overwhelming consensus across r/Screenwriting and r/WritingWithAI ranks Claude Sonnet #1 for dramatic pacing, thematic depth, and non-formulaic dialogue. Writers use Claude Projects as a centralized memory box (logline, beat sheet, bios, tone guide) or connect local Obsidian/Fountain MCPs for unlimited persistent canon.',
    redditConsensusFa: 'اجماع قاطع در r/Screenwriting و r/WritingWithAI مدل Claude Sonnet را بهترین گزینه برای ریتم دراماتیک، عمق تماتیک و دیالوگ غیرکلیشه‌ای می‌داند. نویسندگان از Claude Projects یا اتصال به Obsidian و Fountain MCP به‌عنوان مغز مرکزی داستان استفاده می‌کنند.',
    strengthsEn: [
      'Best adherence to subtext, terse visual action lines, and Fountain screenplay syntax',
      'Native MCP host (Claude Desktop & Claude Code) connecting directly to Obsidian, Blender, and ComfyUI',
      'Resists repetitive cadence better than competing chat LLMs'
    ],
    limitationsEn: [
      'Still becomes generic if asked to write an entire 110-page script in one shot—must draft scene-by-scene',
      'Requires explicit anti-cliché negative constraints in system instructions'
    ],
    bestPairedWith: ['screenplaywriter-mcp', 'obsidian-memory-mcp', 'Highland / Fade In'],
    subreddits: ['r/Screenwriting', 'r/WritingWithAI', 'r/ClaudeAI'],
    pricingModel: 'Freemium / Pro Subscription / API'
  },
  {
    id: 'novelcrafter',
    name: 'Novelcrafter (Codex + BYOK API)',
    category: 'Story Bible & Outlining',
    stage: 'screenwriting-memory',
    primaryRole: {
      en: 'Structured character/location Codex with automatic entity context injection per scene.',
      fa: 'کودکس ساختاری شخصیت و لوکیشن با تزریق خودکار اطلاعات مرتبط در هر صحنه.'
    },
    redditConsensusEn: 'Top dedicated writing environment on r/WritingWithAI for multi-character scripts and sprawling series. Whenever a character name or location alias appears in a scene outline, Novelcrafter’s Codex dynamically injects only the relevant lore into the chosen LLM (Claude Sonnet or Gemini via OpenRouter/API).',
    redditConsensusFa: 'محبوب‌ترین محیط اختصاصی برای آثار چندشخصیتی؛ هرگاه نام شخصیت یا مکان در خلاصه صحنه بیاید، بخش Codex به‌صورت خودکار اطلاعات همان موجودیت را به مدل زبانی تزریق می‌کند.',
    strengthsEn: [
      'Automatic alias-triggered Codex memory injection prevents character trait amnesia',
      'Model-agnostic (BYOK): plug in Claude, Gemini, or local LLMs per task',
      'Clean scene-beat outlining interface that exports cleanly to text/Fountain'
    ],
    limitationsEn: [
      'Prose-first UI requires custom prompt templates to output strict screenplay element spacing',
      'Not an industry-standard pagination formatter (export to Final Draft / Fade In for final lock)'
    ],
    bestPairedWith: ['Claude API', 'Fade In', 'Final Draft'],
    subreddits: ['r/WritingWithAI', 'r/Screenwriting'],
    pricingModel: 'Subscription + BYOK API'
  },
  {
    id: 'sudowrite',
    name: 'Sudowrite (Story Bible & Style Engine)',
    category: 'Story Bible & Outlining',
    stage: 'screenwriting-memory',
    primaryRole: {
      en: 'Guided Story Bible, sensory brainstorming, and rapid scene-by-scene expansion.',
      fa: 'کتابچه داستان هدایت‌شده، طوفان فکری حسی و بسط سریع صحنه‌به‌صحنه.'
    },
    redditConsensusEn: 'Favored by writers wanting a turnkey dedicated UI without configuring MCPs or API keys. Configuring the Style Engine toward visual screenplay action lines yields strong scene drafts that are later imported into industry formatting apps.',
    redditConsensusFa: 'مناسب نویسندگانی که رابط آماده و بدون نیاز به تنظیمات فنی MCP می‌خواهند؛ با تنظیم موتور سبک روی فرمت فیلم‌نامه خروجی‌های صحنه‌ای سریعی می‌دهد.',
    strengthsEn: [
      'Zero technical setup with built-in Story Bible and Rewrite/Describe tools',
      'Strong sensory detail generation for visual action descriptions'
    ],
    limitationsEn: [
      'Less flexible than BYOK/MCP workflows for custom film pre-production pipelines',
      'Can lean purple-prose unless constrained to lean visual screenplay phrasing'
    ],
    bestPairedWith: ['Highland', 'Final Draft'],
    subreddits: ['r/WritingWithAI'],
    pricingModel: 'Credit-Based Subscription'
  },
  {
    id: 'fountain-highland-fadein-fdx',
    name: 'Fountain Markup -> Highland / Fade In / Final Draft',
    category: 'Screenwriting & Formatting',
    stage: 'screenwriting-memory',
    primaryRole: {
      en: 'Industry-standard screenplay formatting, locked pagination, revision colors, and FDX/PDF delivery.',
      fa: 'فرمت‌بندی استاندارد صنعت، صفحه‌بندی قفل‌شده، رنگ‌های بازبینی و خروجی FDX/PDF.'
    },
    redditConsensusEn: 'Unanimous rule on r/Screenwriting: NEVER deliver raw LLM output as a final screenplay. Prompt LLMs to output plain-text **Fountain** markup (or write via `screenplaywriter-mcp`), open natively in **Highland** or **Fade In**, or export `.txt`/`.fdx` into **Final Draft** for strict pagination, page-locking, and production numbering.',
    redditConsensusFa: 'قانون قطعی حرفه‌ای‌های r/Screenwriting: هرگز خروجی خام LLM را به‌عنوان فیلم‌نامه تحویل ندهید. متن را با سینتکس Fountain تولید کنید و برای صفحه‌بندی و استاندارد تولید وارد Highland، Fade In یا Final Draft کنید.',
    strengthsEn: [
      '100% lossless plain-text bridge (Fountain) between AI agents, Git version control, and studio software',
      'Guarantees Hollywood-compliant margins, dual dialogue, Mores/Continueds, and 1-page-per-minute timing'
    ],
    limitationsEn: [
      'Traditional desktop apps do not ship native official MCP servers (bridged via Fountain files or ScriptBreak)'
    ],
    bestPairedWith: ['screenplaywriter-mcp', 'scriptbreak', 'Claude Projects'],
    subreddits: ['r/Screenwriting', 'r/Filmmakers'],
    pricingModel: 'Fountain (Free Open Spec) / Paid Desktop Apps'
  },

  // STAGE 2: VISUAL DESIGN, STORYBOARDING & CHARACTER CONSISTENCY
  {
    id: 'ltx-studio',
    name: 'LTX Studio',
    category: 'Storyboard & LookDev',
    stage: 'visual-storyboard',
    primaryRole: {
      en: 'All-in-one script-to-storyboard, casting, shot planning, and animatic platform.',
      fa: 'پلتفرم یکپارچه تبدیل فیلم‌نامه به استوری‌بورد، کستینگ کاراکتر و انیماتیک.'
    },
    redditConsensusEn: 'Frequently cited on r/aifilmmaking as the most complete integrated pre-production workspace. Lets directors ingest script scenes, define reusable cast members, specify camera angles/shot sizes, and assemble visual storyboards before committing to video renders.',
    redditConsensusFa: 'در r/aifilmmaking به‌عنوان کامل‌ترین محیط یکپارچه پیش‌تولید شناخته می‌شود؛ امکان ورود صحنه، تعریف بازیگران ثابت و طراحی شات‌به‌شات استوری‌بورد را یکجا می‌دهد.',
    strengthsEn: [
      'Unified cast registry, shot-list editor, camera framing presets, and timeline animatic view',
      'Dramatically speeds up pitch decks and director treatments'
    ],
    limitationsEn: [
      'Less surgical node-level control than custom ComfyUI + Flux LoRA pipelines for bespoke cinema aesthetics'
    ],
    bestPairedWith: ['Claude Projects', 'Magnific Upscaler', 'DaVinci Resolve'],
    subreddits: ['r/aifilmmaking', 'r/Filmmakers'],
    pricingModel: 'Freemium / Credit Tiers'
  },
  {
    id: 'midjourney',
    name: 'Midjourney (LookDev & Golden Image)',
    category: 'Storyboard & LookDev',
    stage: 'visual-storyboard',
    primaryRole: {
      en: 'High-taste look development, lighting mood boards, color palettes, and cinematic Golden Images.',
      fa: 'توسعه سبک بصری (LookDev)، مودبورد نور و رنگ و تولید فریم طلایی سینمایی.'
    },
    redditConsensusEn: 'Still the gold standard among concept artists and directors on r/Filmmakers and r/aifilmmaking for photographic lighting taste, film stock texture, and establishing a project’s visual bible before moving to consistency tools or I2V.',
    redditConsensusFa: 'همچنان استاندارد اول کارگردانان برای نورپردازی سینمایی، بافت فیلم و ساخت فریم‌های طلایی مرجع پیش از ورود به مرحله تولید ویدیو.',
    strengthsEn: [
      'Unmatched cinematic lighting, lens atmosphere, and compositional intuition',
      'Style reference (`--sref`) and character reference workflows establish cohesive mood boards fast'
    ],
    limitationsEn: [
      'No official MCP server or open API; closed ecosystem requires manual export into I2V/ComfyUI pipelines',
      'Precise multi-character spatial blocking is harder than in ComfyUI ControlNet'
    ],
    bestPairedWith: ['Kling AI', 'Magnific Upscaler', 'Recraft / Flux'],
    subreddits: ['r/aifilmmaking', 'r/Filmmakers', 'r/aivideo'],
    pricingModel: 'Subscription'
  },
  {
    id: 'flux-lora-comfyui',
    name: 'Flux (Dev/Pro) + Flux Gym LoRA + ComfyUI (IP-Adapter / ControlNet)',
    category: 'Character Consistency',
    stage: 'visual-storyboard',
    primaryRole: {
      en: 'Studio-grade repeatable character identity, pose/depth locking, and programmable MCP generation.',
      fa: 'تثبیت استودیویی هویت کاراکتر با LoRA اختصاصی، قفل پوز/عمق و اتصال کامل به MCP.'
    },
    redditConsensusEn: 'The professional open-weights standard on r/ComfyUI and r/aifilmmaking. Training a dedicated character LoRA via **Flux Gym** from a multi-angle character sheet gives dramatically higher facial and wardrobe consistency than prompting alone—and pairs directly with **ComfyUI MCP** and **Blender Depth/Pose ControlNets**.',
    redditConsensusFa: 'استاندارد حرفه‌ای متن‌باز در r/ComfyUI؛ آموزش یک LoRA اختصاصی با Flux Gym از شیت چندزاویه‌ای کاراکتر، بالاترین سطح ثبات را می‌دهد و مستقیم از طریق ComfyUI MCP و نقشه‌های عمق Blender کنترل می‌شود.',
    strengthsEn: [
      'Full local control, deterministic seeds, ControlNet Depth/OpenPose from Blender, and MCP automation',
      'Custom Flux LoRAs lock specific actors, costumes, and props across dozens of shots'
    ],
    limitationsEn: [
      'Multi-character LoRA stacking causes "face bleeding" unless isolated via regional attention/inpainting masks',
      'Steeper technical setup and GPU VRAM requirements'
    ],
    bestPairedWith: ['comfyui-mcp-artokun', 'mcp-for-blender', 'InsightFace / ReActor'],
    subreddits: ['r/ComfyUI', 'r/aifilmmaking', 'r/aivideo'],
    pricingModel: 'Open Weights (Local GPU) / Cloud API (Fal.ai)'
  },
  {
    id: 'recraft-nano-banana',
    name: 'Recraft & Nano Banana (Pro / 2)',
    category: 'Character Consistency',
    stage: 'visual-storyboard',
    primaryRole: {
      en: 'Rapid character sheets, wardrobe continuity, and multi-frame scene consistency without LoRA training.',
      fa: 'تولید سریع شیت کاراکتر، حفظ ثبات لباس و پیوستگی چندفریمی بدون نیاز به آموزش LoRA.'
    },
    redditConsensusEn: 'Highlighted on r/aifilmmaking for keeping wardrobe, props, and character silhouettes remarkably coherent across consecutive storyboard frames—great for indie teams who want fast continuity without training custom LoRAs.',
    redditConsensusFa: 'در r/aifilmmaking برای حفظ دقیق لباس، اکسسوار و چهره شخصیت در فریم‌های متوالی بدون دردسر آموزش LoRA بسیار توصیه می‌شود.',
    strengthsEn: [
      'Fast multi-angle character sheet generation (front, 3/4, profile) for downstream I2V',
      'Strong wardrobe and graphic/design element lock across frames'
    ],
    limitationsEn: [
      'Best treated as still-frame pre-production anchors before animation and final upscaling'
    ],
    bestPairedWith: ['Kling AI', 'LTX Studio', 'Magnific Upscaler'],
    subreddits: ['r/aifilmmaking'],
    pricingModel: 'Freemium / API'
  },
  {
    id: 'storyboarder-katalist',
    name: 'Storyboarder.ai & Katalist',
    category: 'Storyboard & LookDev',
    stage: 'visual-storyboard',
    primaryRole: {
      en: 'Automated script-to-panel storyboard sequencing and pitch-deck assembly.',
      fa: 'تبدیل خودکار متن صحنه به پنل‌های متوالی استوری‌بورد و پکیج ارائه.'
    },
    redditConsensusEn: 'Go-to rapid prototyping tools when producers or directors need to turn a script into visual sequential panels in minutes for client review or blocking validation.',
    redditConsensusFa: 'ابزارهای سریع برای کارگردانان و تهیه‌کنندگانی که می‌خواهند در چند دقیقه متن صحنه را به پنل‌های متوالی قابل ارائه تبدیل کنند.',
    strengthsEn: [
      'Eliminates manual prompt-per-panel friction for initial visual passes',
      'Exports clean PDF storyboard decks with action/dialogue captions'
    ],
    limitationsEn: [
      'Visual fidelity is suited for pre-vis/planning rather than final theatrical frames'
    ],
    bestPairedWith: ['screenplaywriter-mcp', 'scriptbreak'],
    subreddits: ['r/Filmmakers', 'r/aifilmmaking'],
    pricingModel: 'Subscription'
  },
  {
    id: 'magnific-reactor',
    name: 'Magnific Upscaler & InsightFace / ReActor Safety Net',
    category: 'Upscaling & Post-Correction',
    stage: 'visual-storyboard',
    primaryRole: {
      en: '4K hero keyframe skin/fabric texturing (Magnific) and post-render facial drift repair (InsightFace/ReActor).',
      fa: 'ارتقای بافت ۴K فریم‌های کلیدی (Magnific) و اصلاح نهایی انحراف چهره در ویدیو (InsightFace/ReActor).'
    },
    redditConsensusEn: 'Two widely acknowledged "secret weapons" on r/aifilmmaking and r/aivideo: Magnific transforms soft storyboard stills into crisp 4K cinema keyframes before I2V, while InsightFace/ReActor serves as the "Digital Puppet" post-processing safety net to stamp canonical faces back onto clips that drift mid-shot.',
    redditConsensusFa: 'دو ابزار کلیدی پس‌تولید در ردیت: Magnific فریم‌های کلیدی را با بافت سینمایی ۴K آماده ورود به I2V می‌کند و InsightFace/ReActor به‌عنوان لایه ایمنی، انحراف جزئی چهره در میانه شات‌های ویدیویی را اصلاح می‌کند.',
    strengthsEn: [
      'Magnific adds micro-texture (skin pores, film grain, fabric weave) that stabilizes downstream video models',
      'InsightFace/ReActor salvages otherwise great video takes suffering from minor mid-clip identity drift'
    ],
    limitationsEn: [
      'Over-cranking Magnific creativity alters character identity—keep creativity low on face close-ups',
      'Face-swapping struggles with extreme occlusions or harsh profile lighting'
    ],
    bestPairedWith: ['Midjourney', 'Kling AI', 'ComfyUI'],
    subreddits: ['r/aifilmmaking', 'r/aivideo', 'r/ComfyUI'],
    pricingModel: 'Magnific (Paid) / ReActor (Open Source)'
  },

  // STAGE 3: VIDEO GENERATION & ANIMATICS
  {
    id: 'kling-seedance-runway-luma',
    name: 'Kling AI, Seedance 2.0, Runway & Luma Dream Machine',
    category: 'Video Generation & Animatics',
    stage: 'blender-comfyui-video',
    primaryRole: {
      en: 'Animating locked Golden Image storyboards into cinematic Image-to-Video (I2V) motion shots.',
      fa: 'جان‌بخشی به فریم‌های قفل‌شده استوری‌بورد به شکل شات‌های حرکتی Image-to-Video.'
    },
    redditConsensusEn: 'Reddit AI filmmakers almost universally animate **Image-to-Video (I2V)** from locked stills rather than raw Text-to-Video. **Kling AI** leads for character ID locking and natural human motion; **Seedance 2.0** excels at fluid cinematic camera/subject choreography; **Runway** and **Luma** shine for stylized visual effects, keyframe-to-keyframe transitions, and MCP automation via `wheattoast11/mcp-video-gen` or `fal-mcp-server`.',
    redditConsensusFa: 'فیلم‌سازان ردیت تقریباً همیشه به جای متن-به-ویدیو، از تصویر-به-ویدیو (I2V) روی فریم‌های قفل‌شده استفاده می‌کنند. Kling در قفل کاراکتر و حرکت انسانی، Seedance 2.0 در سیالیت حرکت و Runway/Luma در ترنزیشن بین کی‌فریم‌ها و اتصال MCP پیشرو هستند.',
    strengthsEn: [
      'I2V workflow cuts wasted generation credits by 60–80% compared to blind T2V',
      'Direct MCP availability via Kling Official MCP, `fal-mcp-server`, and `wheattoast11/mcp-video-gen`'
    ],
    limitationsEn: [
      'Mid-video object permanence degrades on complex 360-degree turns or rapid hand-object interactions',
      'Short clip windows (5–10s) require thoughtful editorial cutting rhythm in DaVinci Resolve'
    ],
    bestPairedWith: ['kling-official-mcp', 'fal-mcp-server', 'mcp-video-gen-runway-luma', 'davinci-resolve-mcp'],
    subreddits: ['r/aivideo', 'r/aifilmmaking', 'r/Filmmakers'],
    pricingModel: 'Credit Subscriptions & Pay-Per-Second APIs'
  },
  {
    id: 'local-video-wan-ltx',
    name: 'Local Open-Weights Video (Wan / LTX-2.3 in ComfyUI)',
    category: 'Video Generation & Animatics',
    stage: 'blender-comfyui-video',
    primaryRole: {
      en: 'Uncensored, deterministic, zero-per-clip-cost local video synthesis with ControlNet & guide frames.',
      fa: 'تولید ویدیوی محلی و قطعی بدون هزینه به ازای هر کلیپ با پشتیبانی از ControlNet و فریم راهنما.'
    },
    redditConsensusEn: 'Power users on r/ComfyUI combine LTX-2.3 and Wan video pipelines inside ComfyUI with guide-frame conditioning, depth passes exported from Blender MCP, and IP-Adapter locks—driven programmatically via `artokun/comfyui-mcp` or Comfy Cloud MCP.',
    redditConsensusFa: 'کاربران حرفه‌ای r/ComfyUI مدل‌های Wan و LTX-2.3 را با فریم‌های راهنما و پاس‌های عمق خروجی Blender در ComfyUI ترکیب می‌کنند و از طریق ComfyUI MCP اجرا می‌نمایند.',
    strengthsEn: [
      'Full privacy, custom LoRA compatibility, and direct integration with 3D Blender depth/camera passes',
      'Zero marginal API cost when running on local studio GPUs'
    ],
    limitationsEn: [
      'Requires significant GPU VRAM and careful workflow tuning to match top commercial motion polish'
    ],
    bestPairedWith: ['comfyui-mcp-artokun', 'comfy-org-official-mcp', 'mcp-for-blender'],
    subreddits: ['r/ComfyUI', 'r/aivideo'],
    pricingModel: 'Open Weights (Local Hardware / Comfy Cloud)'
  }
];

export const REDDIT_CONSENSUS_NOTES: RedditConsensusNote[] = [
  {
    id: 'solve-in-stills-first',
    stage: 'visual-storyboard',
    title: {
      en: 'The "Solve the Film in Stills First" Law',
      fa: 'قانون طلایی «ابتدا فیلم را در فریم ثابت حل کن»'
    },
    subreddits: ['r/aifilmmaking', 'r/Filmmakers', 'r/aivideo'],
    bottleneckEn: 'Jumping directly from screenplay text to Text-to-Video burns massive credits while producing incoherent lighting, mismatched lenses, and morphing characters.',
    bottleneckFa: 'پریدن مستقیم از متن فیلم‌نامه به Text-to-Video اعتبار زیادی می‌سوزاند و باعث ناهماهنگی نور، لنز و تغییر شکل کاراکترها می‌شود.',
    rootCauseEn: 'Video diffusion models simultaneously solve composition, lighting, character identity, and temporal physics—giving directors almost zero leverage to fix one variable without rerolling everything.',
    rootCauseFa: 'مدل‌های ویدیو هم‌زمان کادر، نور، چهره و فیزیک حرکت را حدس می‌زنند و اجازه اصلاح یک متغیر بدون خراب شدن بقیه را نمی‌دهند.',
    verifiedWorkaroundEn: 'Lock lighting, wardrobe, lens, and actor identity completely in high-res stills first (Midjourney / Flux LoRA / Nano Banana / LTX Studio), upscale hero keyframes in Magnific, and ONLY THEN animate via Image-to-Video (Kling / Seedance 2.0 / Runway / Wan).',
    verifiedWorkaroundFa: 'ابتدا نور، لباس، لنز و هویت کاراکتر را در فریم‌های ثابت قفل کنید، فریم‌های کلیدی را با Magnific ارتقا دهید و تنها پس از تایید بصری آن‌ها را با I2V متحرک کنید.',
    actionableRuleEn: 'NEVER spend video generation credits before a shot’s Golden Image keyframe is visually approved.'
  },
  {
    id: 'scene-by-scene-fountain',
    stage: 'screenwriting-memory',
    title: {
      en: 'Why One-Shot AI Scripts Fail (Scene-by-Scene + Fountain Bridge)',
      fa: 'چرا تولید یک‌جای فیلم‌نامه شکست می‌خورد (نگارش صحنه‌به‌صحنه + Fountain)'
    },
    subreddits: ['r/Screenwriting', 'r/WritingWithAI'],
    bottleneckEn: 'Prompting an LLM to "write a feature screenplay" yields bloated prose, on-the-nose dialogue, broken formatting, and third-act amnesia.',
    bottleneckFa: 'درخواست نگارش یک‌جای فیلم‌نامه از LLM باعث نثر طولانی، دیالوگ‌های شعاری، فرمت خراب و فراموشی خطوط داستانی در پرده سوم می‌شود.',
    rootCauseEn: 'Long output generation causes LLMs to collapse into generic structural averages and lose track of subtle character motivations and earlier clues.',
    rootCauseFa: 'تولید یک‌جای متن بلند مدل را به سمت کلیشه‌های آماری می‌کشاند و پیوستگی انگیزه‌ها و سرنخ‌های قبلی را از بین می‌برد.',
    verifiedWorkaroundEn: 'Store canonical lore in an Obsidian Knowledge Graph MCP (`obsidian-memory-mcp` / `MegaMem`) or Novelcrafter Codex. Draft strictly scene-by-scene in Claude Sonnet with explicit negative rules (no stage directions inside dialogue, visual action lines <= 3 lines, high subtext), output in **Fountain** via `screenplaywriter-mcp`, and finalize pagination in Highland, Fade In, or Final Draft.',
    verifiedWorkaroundFa: 'اطلاعات داستان را در Obsidian MCP یا Novelcrafter ذخیره کنید، صحنه‌به‌صحنه در Claude با قواعد منفی دقیق بنویسید، خروجی را در فرمت Fountain بگیرید و در Highland یا Final Draft نهایی کنید.',
    actionableRuleEn: 'Separate Story Bible Memory (MCP/Codex) -> Scene-by-Scene Drafting (Fountain) -> Final Industry Formatting (FDX/Fade In).'
  },
  {
    id: 'mid-video-identity-drift',
    stage: 'visual-storyboard',
    title: {
      en: 'Combating Mid-Video Identity Drift (Multi-Angle Sheets + Digital Puppet Net)',
      fa: 'مقابله با انحراف چهره در میانه ویدیو (شیت چندزاویه‌ای + لایه اصلاح پس‌تولید)'
    },
    subreddits: ['r/aivideo', 'r/aifilmmaking', 'r/ComfyUI'],
    bottleneckEn: 'A video shot begins with an exact character likeness, but as the actor turns into profile or walks across shifting light, facial geometry and clothing subtly morph.',
    bottleneckFa: 'شات ویدیویی با چهره دقیق شروع می‌شود، اما با چرخش بازیگر به نیم‌رخ یا تغییر نور محیط، ساختار صورت و لباس به‌تدریج دگرگون می‌شود.',
    rootCauseEn: 'Current video models lack true 3D object permanence when extrapolating unseen facial angles from a single frontal reference photo.',
    rootCauseFa: 'مدل‌های ویدیویی فعلی هنگام تخمین زوایای دیده‌نشده چهره از روی یک عکس روبه‌رو، پایداری سه‌بعدی واقعی ندارند.',
    verifiedWorkaroundEn: '1) Generate a master **Multi-Angle Character Reference Sheet** (front, 3/4, profile in neutral lighting) before shooting. 2) Anchor I2V shots with Kling Character ID or Flux LoRA + ComfyUI guide frames. 3) Keep a **Digital Puppet safety net** (InsightFace / ReActor in ComfyUI) to stamp the canonical face onto minor-drift takes instead of endlessly rerolling.',
    verifiedWorkaroundFa: '۱) ابتدا شیت مرجع چندزاویه‌ای (روبه‌رو، سه‌رخ، نیم‌رخ) بسازید. ۲) از قفل کاراکتر Kling یا Flux LoRA استفاده کنید. ۳) از InsightFace/ReActor به‌عنوان لایه اصلاح نهایی روی شات‌های دچار انحراف جزئی بهره ببرید.',
    actionableRuleEn: 'Always build a 3-angle Character Reference Sheet before generating scene shots, and reserve InsightFace/ReActor as a corrective polish pass.'
  },
  {
    id: 'multi-character-lora-bleed',
    stage: 'visual-storyboard',
    title: {
      en: 'Multi-Character LoRA "Face Bleeding" in Two-Shots',
      fa: 'پدیده «اختلاط چهره (Face Bleeding)» در صحنه‌های دوکاراکتری با LoRA'
    },
    subreddits: ['r/ComfyUI', 'r/aifilmmaking'],
    bottleneckEn: 'Loading two character LoRAs simultaneously in a dialogue two-shot causes both actors to share blended facial features and identical clothing textures.',
    bottleneckFa: 'بارگذاری هم‌زمان دو LoRA شخصیت در یک نمای دونفره باعث ترکیب شدن اجزای صورت و لباس هر دو بازیگر می‌شود.',
    rootCauseEn: 'Global cross-attention layers apply both LoRA weight deltas across the entire latent canvas unless spatially masked.',
    rootCauseFa: 'لایه‌های Attention سراسری وزن هر دو LoRA را روی کل تصویر اعمال می‌کنند مگر اینکه ماسک مکانی تعریف شود.',
    verifiedWorkaroundEn: 'Use **Regional Prompting / Attention Couple** nodes in ComfyUI (automated via `artokun/comfyui-mcp`) or generate the base composition first and perform sequential masked inpainting—one character LoRA per mask region. Alternatively, block two-shots with clean shot-reverse-shot coverage.',
    verifiedWorkaroundFa: 'در ComfyUI از نودهای Regional Prompting / Attention Couple یا اینپینتینگ ماسک‌گذاری‌شده جداگانه برای هر کاراکتر استفاده کنید، یا صحنه را با دکوپاژ شات/ریورس‌شات پوشش دهید.',
    actionableRuleEn: 'Never stack multiple character LoRAs globally without spatial regional conditioning or sequential masked inpainting.'
  },
  {
    id: 'declarative-timeline-vs-blind-ffmpeg',
    stage: 'audio-post-virtual',
    title: {
      en: 'The Blind FFmpeg Failure & Declarative Timeline Architecture',
      fa: 'شکست تدوین کور با FFmpeg و معماری تایم‌لاین Declarative'
    },
    subreddits: ['r/ClaudeAI', 'r/mcp', 'r/javascript'],
    bottleneckEn: 'Letting an LLM directly execute raw FFmpeg cut commands produces awkward mid-breath cuts, colliding subtitles, and desynced pacing.',
    bottleneckFa: 'واگذاری مستقیم دستورات خام FFmpeg به مدل زبانی منجر به کات‌های ناهنجار وسط نفس، تداخل زیرنویس و ریتم خراب می‌شود.',
    rootCauseEn: 'Text-only agents editing via raw CLI commands operate "blind" without seeing rendered frames or hearing rhythm boundaries.',
    rootCauseFa: 'ایجنت بدون دیدن فریم خروجی و بدون ساختار تایم‌لاین قابل بازبینی، عملاً به‌صورت کور تدوین می‌کند.',
    verifiedWorkaroundEn: 'Adopt the **Declarative Timeline Pattern** highlighted by creators of Kimo and Synkinema: decouple the LLM from direct rendering. Have the agent emit a deterministic **JSON Timeline / Shot Spec**, render preview frames into a visual feedback loop (where a multimodal model inspects frames for collisions), and hand off the editable timeline to DaVinci Resolve MCP or Synkinema for final human polish.',
    verifiedWorkaroundFa: 'الگوی Declarative Timeline را اجرا کنید: مدل صرفاً یک JSON تایم‌لاین/شات‌اسپک تولید می‌کند، فریم‌های پیش‌نمایش در حلقه بازرسی بصری چک می‌شوند و پروژه برای اصلاح نهایی در DaVinci Resolve یا Synkinema باز می‌شود.',
    actionableRuleEn: 'Decouple LLM editorial planning (Declarative JSON Timeline) from deterministic rendering, and enforce visual frame inspection + human NLE override.'
  },
  {
    id: 'blender-3d-controlnet-bridge',
    stage: 'blender-comfyui-video',
    title: {
      en: 'Using Blender MCP as a Deterministic Camera & Spatial Engine for AI',
      fa: 'استفاده از Blender MCP به‌عنوان موتور قطعی دوربین و فضا برای هوش مصنوعی'
    },
    subreddits: ['r/ComfyUI', 'r/ClaudeAI', 'r/Filmmakers'],
    bottleneckEn: 'Text prompts alone cannot reliably preserve exact 3D spatial continuity (screen direction, 180-degree rule, consistent room geometry, exact 35mm vs. 85mm lens compression).',
    bottleneckFa: 'پرامپت متنی به‌تنهایی نمی‌تواند پیوستگی فضایی سه‌بعدی (قانون ۱۸۰ درجه، هندسه ثابت اتاق و لنز ۳۵ یا ۸۵ میلی‌متری) را حفظ کند.',
    rootCauseEn: '2D image/video generators hallucinate room layouts from scratch on every new camera angle.',
    rootCauseFa: 'مولدهای دوبعدی چیدمان فضا را در هر زاویه دوربین جدید از نو تخیل می‌کنند.',
    verifiedWorkaroundEn: 'Block greybox sets and exact camera rigs inside Blender via `ahujasid/mcp-for-blender` or `digitalsamba/agent-video-toolkit`. Export Depth, Canny, and OpenPose passes straight into `artokun/comfyui-mcp` ControlNet workflows so every AI-rendered angle respects exact 3D architecture and screen direction.',
    verifiedWorkaroundFa: 'ست ساده (Greybox) و دوربین‌ها را با Blender MCP بچینید و پاس‌های Depth و Pose را مستقیم وارد ControlNet در ComfyUI MCP کنید تا تمام زوایای فیلم معماری و قانون ۱۸۰ درجه دقیق داشته باشند.',
    actionableRuleEn: 'When spatial geometry or exact camera choreography matters, block in Blender MCP first and drive ComfyUI via Depth/Pose ControlNets.'
  }
];

export const REFERENCE_PIPELINES: ReferencePipeline[] = [
  {
    id: 'pipeline-writer-room',
    name: {
      en: 'Stack A: Indie Screenwriter & Showrunner MCP Room',
      fa: 'پشته ۱: اتاق نویسندگی و کتابچه داستان با MCP'
    },
    audience: {
      en: 'Screenwriters, TV Showrunners, Narrative Designers',
      fa: 'فیلم‌نامه‌نویسان، شورانرها و طراحان روایت'
    },
    summary: {
      en: 'Zero-amnesia long-form screenplay workflow combining Obsidian Knowledge Graph memory, Fountain AST editing, and industry-grade Final Draft / Fade In delivery.',
      fa: 'گردش‌کار بدون فراموشی برای فیلم‌نامه بلند با ترکیب حافظه گرافی Obsidian، ویرایش AST روی Fountain و تحویل استاندارد Final Draft / Fade In.'
    },
    stages: [
      {
        stepName: '1. Story Bible & Lore Memory',
        tools: 'Obsidian + YuNaga224/obsidian-memory-mcp (or C-Bjorn/MegaMem for complex timelines)',
        handoffFormat: 'Markdown notes + YAML frontmatter + [[wiki-links]]',
        purposeEn: 'Stores character bios, secrets, locations, and act arcs as human-editable Markdown graphs.',
        purposeFa: 'ذخیره بیوگرافی شخصیت‌ها، رازها و لوکیشن‌ها در گراف Markdown قابل ویرایش.'
      },
      {
        stepName: '2. Beat Structure & Research',
        tools: 'Claude Desktop (Sonnet) + oomkapwn/enquire-mcp + enkiv2/savethecat',
        handoffFormat: 'Obsidian Canvas beat board + 15-beat sheet',
        purposeEn: 'Maps dramatic structure and pulls cited PDF research without cluttering prompts.',
        purposeFa: 'طراحی ضرب‌آهنگ دراماتیک و بازیابی منابع تحقیقاتی PDF با ارجاع دقیق.'
      },
      {
        stepName: '3. Scene-by-Scene Drafting',
        tools: 'mrfentmen/screenplaywriter-mcp + mrigankad/NovelOS continuity checks',
        handoffFormat: 'Plain-text .fountain file (AST-validated)',
        purposeEn: 'Drafts punchy scenes, estimates 1pg=1min runtime, and validates canon continuity.',
        purposeFa: 'نگارش صحنه‌به‌صحنه، برآورد زمان اجرا و کنترل قطعی پیوستگی داستانی.'
      },
      {
        stepName: '4. Breakdown & Industry Lock',
        tools: 'Highland / Fade In / Final Draft + wassermanproductions/scriptbreak',
        handoffFormat: 'Locked .fdx / PDF + JSON Production Breakdown & Shot List',
        purposeEn: 'Applies Hollywood pagination and extracts props, wardrobe, VFX, and shot lists for pre-vis.',
        purposeFa: 'صفحه‌بندی استاندارد صنعت و استخراج لیست آکسسوار، لباس و شات‌لیست برای پیش‌تولید.'
      }
    ],
    tradeoffsEn: 'Lowest hardware cost (runs on any laptop), 100% human-owned local files, zero vendor lock-in. Requires basic initial MCP JSON setup in Claude Desktop.',
    tradeoffsFa: 'کمترین نیاز سخت‌افزاری، مالکیت ۱۰۰٪ فایل‌های محلی و بدون قفل فروشنده؛ تنها نیازمند یک بار تنظیم JSON در Claude Desktop است.'
  },
  {
    id: 'pipeline-visual-preprod',
    name: {
      en: 'Stack B: Visual Pre-Production & Character-Locked Storyboard Suite',
      fa: 'پشته ۲: پیش‌تولید بصری، استوری‌بورد و ثبات کاراکتر'
    },
    audience: {
      en: 'Directors, Concept Artists, Pitch-Deck & Short-Film Creators',
      fa: 'کارگردانان، کانسپت‌آرتیست‌ها و سازندگان فیلم کوتاه'
    },
    summary: {
      en: 'Implements the "Solve in Stills First" methodology to lock cast likeness, wardrobe, and cinematography before spending a single video credit.',
      fa: 'اجرای دقیق قانون «حل در فریم ثابت» برای قفل کامل چهره، لباس و نورپردازی پیش از مصرف اعتبار مدل‌های ویدیو.'
    },
    stages: [
      {
        stepName: '1. Script-to-Shot Breakdown',
        tools: 'wassermanproductions/scriptbreak + mcp.film / Miro MCP mood boards',
        handoffFormat: 'Structured Scene Shot-List + Visual Prompt Pack',
        purposeEn: 'Converts locked script scenes into explicit camera framing, lens, and wardrobe requirements.',
        purposeFa: 'تبدیل صحنه‌های فیلم‌نامه به مشخصات دقیق لنز، قاب و لباس.'
      },
      {
        stepName: '2. LookDev & 3-Angle Character Sheets',
        tools: 'Midjourney (Golden Look) + Recraft / Nano Banana (3-angle sheets) or Flux Gym LoRA',
        handoffFormat: 'High-res PNG Character Sheets (Front / 3/4 / Profile) + Style Bible',
        purposeEn: 'Establishes immutable lighting mood and multi-angle facial identity per actor.',
        purposeFa: 'تثبیت نورپردازی و تولید شیت سه‌زاویه‌ای هویت هر شخصیت.'
      },
      {
        stepName: '3. Sequential Storyboarding & 4K Hero Stills',
        tools: 'LTX Studio / dramacanvas MCP + Magnific Upscaler',
        handoffFormat: 'Approved 4K Keyframe Stills + Timed Animatic Deck',
        purposeEn: 'Validates emotional pacing and upgrades hero stills with filmic skin/fabric texture.',
        purposeFa: 'اعتبارسنجی ریتم حسی صحنه‌ها و ارتقای بافت فریم‌های کلیدی به ۴K.'
      },
      {
        stepName: '4. Locked I2V & Corrective Polish',
        tools: 'Kling Official MCP / Fal.ai MCP (Seedance 2.0 / Kling) + InsightFace/ReActor safety net',
        handoffFormat: 'Consistent 1080p/4K MP4/ProRes Takes',
        purposeEn: 'Animates approved keyframes with minimal drift and repairs any minor facial morphing.',
        purposeFa: 'متحرک‌سازی فریم‌های تاییدشده با کمترین انحراف و ترمیم نهایی چهره در صورت نیاز.'
      }
    ],
    tradeoffsEn: 'Highest visual fidelity per dollar spent by preventing blind T2V rerolls. Mixes cloud subscriptions (Midjourney/Magnific/Kling) with optional local ComfyUI safety passes.',
    tradeoffsFa: 'بالاترین کیفیت بصری به ازای هزینه با حذف آزمون‌وخطای کور T2V؛ ترکیبی از سرویس‌های ابری و لایه اصلاح محلی.'
  },
  {
    id: 'pipeline-3d-comfy-studio',
    name: {
      en: 'Stack C: Agentic 3D Pre-Vis -> ComfyUI ControlNet -> DaVinci Mastering',
      fa: 'پشته ۳: پایپ‌لاین تمام‌خودکار Blender + ComfyUI + ElevenLabs + DaVinci'
    },
    audience: {
      en: 'Technical Directors, VFX/3D Filmmakers, AI Film Studios',
      fa: 'کارگردانان فنی، تیم‌های VFX و استودیوهای فیلم‌سازی هوشمند'
    },
    summary: {
      en: 'Full deterministic MCP production pipeline where 3D geometry controls spatial continuity, ComfyUI handles stylized rendering, ElevenLabs voices characters, and DaVinci Resolve finishes the edit.',
      fa: 'پایپ‌لاین کامل و قطعی MCP که هندسه سه‌بعدی پیوستگی فضا را کنترل می‌کند، ComfyUI استایل‌دهی می‌کند، ElevenLabs صداگذاری می‌کند و DaVinci Resolve مسترینگ نهایی را انجام می‌دهد.'
    },
    stages: [
      {
        stepName: '1. Declarative 3D Blocking & Camera Passes',
        tools: 'digitalsamba/agent-video-toolkit + ahujasid/mcp-for-blender (or FunplayAI/funplay-unreal-mcp)',
        handoffFormat: 'Blender .blend + Depth / OpenPose / Canny render passes',
        purposeEn: 'Locks exact room geometry, 180-degree rule, focal lengths, and camera movement.',
        purposeFa: 'قفل دقیق معماری محیط، قانون ۱۸۰ درجه، فاصله کانونی و حرکت دوربین.'
      },
      {
        stepName: '2. ControlNet & LoRA Rendering via ComfyUI MCP',
        tools: 'artokun/comfyui-mcp (local GPU) or Comfy-Org Cloud MCP (Flux + Wan / LTX-2.3)',
        handoffFormat: 'Stylized Image Sequences & Video Clips',
        purposeEn: 'Transforms 3D greybox passes into photoreal or stylized cinema shots with locked character LoRAs.',
        purposeFa: 'تبدیل پاس‌های سه‌بعدی به شات‌های سینمایی با ثبات کامل کاراکتر از طریق ControlNet و LoRA.'
      },
      {
        stepName: '3. Voice Casting, Foley & Temp Score',
        tools: 'elevenlabs/elevenlabs-mcp + elevenlabs-mcp-player',
        handoffFormat: '24-bit WAV Dialogue Stems + SFX Beds',
        purposeEn: 'Generates character dialogue performances and foley SFX matched to shot timings.',
        purposeFa: 'تولید دیالوگ بازیگران و افکت‌های صوتی هماهنگ با زمان‌بندی شات‌ها.'
      },
      {
        stepName: '4. Declarative Assembly & Cinema Finishing',
        tools: 'inematds/mcp-video (prep) + samuelgursky/davinci-resolve-mcp',
        handoffFormat: 'Editable DaVinci Resolve Timeline -> Final Master',
        purposeEn: 'Imports organized bins, drops beat markers, grades shots cohesively, and leaves human editors in complete final control.',
        purposeFa: 'چیدمان منظم مدیاپول، درج مارکرها، اصلاح رنگ یکپارچه و حفظ کنترل کامل انسانی در تدوین نهایی.'
      }
    ],
    tradeoffsEn: 'Maximum spatial and artistic control across complex multi-shot narratives. Highest initial setup complexity and requires either a 24GB+ local GPU or Comfy Cloud + Resolve Studio.',
    tradeoffsFa: 'حداکثر کنترل فضایی و سینمایی در روایت‌های پیچیده چندشاتی؛ نیازمند راه‌اندازی فنی اولیه و GPU قدرتمند (یا Comfy Cloud) و نسخه Studio داوینچی.'
  }
];
