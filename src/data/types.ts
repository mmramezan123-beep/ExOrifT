export type Locale = 'fa' | 'en';

export type ActiveView = 'overview' | 'mcps' | 'tools' | 'builder' | 'compiler';

export type PipelineStage =
  | 'screenwriting-memory'
  | 'visual-storyboard'
  | 'blender-comfyui-video'
  | 'audio-post-virtual';

export type McpTransport = 'Local stdio' | 'Hosted OAuth / HTTP' | 'Editor Plugin + MCP' | 'Hybrid (Local + Cloud)';

export interface LocalizedText {
  en: string;
  fa: string;
}

export interface McpServerEntry {
  id: string;
  name: string;
  repo: string;
  url: string;
  stage: PipelineStage;
  category: LocalizedText;
  transport: McpTransport;
  maturity: 'Production-Ready' | 'Active Community' | 'Official Vendor' | 'Emerging / Spec';
  summary: LocalizedText;
  coreCapabilitiesEn: string[];
  coreCapabilitiesFa: string[];
  exposedToolsExample: string[];
  workflowRoleEn: string;
  workflowRoleFa: string;
  caveatsEn: string;
  caveatsFa: string;
  recommendedPairing: string[];
  sources: string[];
  configKey: string;
  configSnippet: Record<string, unknown>;
}

export type ToolCategory =
  | 'Screenwriting & Formatting'
  | 'Story Bible & Outlining'
  | 'Storyboard & LookDev'
  | 'Character Consistency'
  | 'Video Generation & Animatics'
  | 'Upscaling & Post-Correction';

export interface FilmToolEntry {
  id: string;
  name: string;
  category: ToolCategory;
  stage: PipelineStage;
  primaryRole: LocalizedText;
  redditConsensusEn: string;
  redditConsensusFa: string;
  strengthsEn: string[];
  limitationsEn: string[];
  bestPairedWith: string[];
  subreddits: string[];
  pricingModel: string;
}

export interface RedditConsensusNote {
  id: string;
  stage: PipelineStage;
  title: LocalizedText;
  subreddits: string[];
  bottleneckEn: string;
  bottleneckFa: string;
  rootCauseEn: string;
  rootCauseFa: string;
  verifiedWorkaroundEn: string;
  verifiedWorkaroundFa: string;
  actionableRuleEn: string;
}

export interface ReferencePipeline {
  id: string;
  name: LocalizedText;
  audience: LocalizedText;
  summary: LocalizedText;
  stages: {
    stepName: string;
    tools: string;
    handoffFormat: string;
    purposeEn: string;
    purposeFa: string;
  }[];
  tradeoffsEn: string;
  tradeoffsFa: string;
}

export type CompilerSectionId =
  | 'frontmatter'
  | 'ai_directives'
  | 'executive_architecture'
  | 'mcp_screenwriting_memory'
  | 'mcp_visual_storyboard'
  | 'mcp_blender_comfyui_video'
  | 'mcp_audio_post_virtual'
  | 'pro_tools_matrix'
  | 'reddit_field_notes'
  | 'character_consistency_sop'
  | 'reference_pipelines'
  | 'mcp_json_config';

export type CompilerPresetId =
  | 'full_zero_omission'
  | 'screenwriting_memory'
  | 'visual_consistency'
  | 'blender_comfyui_video';

export interface CompilerOptions {
  preset: CompilerPresetId;
  sections: Record<CompilerSectionId, boolean>;
  includeSystemPrompt: boolean;
  includeSelectedJsonConfig: boolean;
  includeAllMcpSnippets: boolean;
  targetModelHint: 'Universal LLM (Claude / GPT / Gemini)' | 'Claude Code / Claude Desktop' | 'Cursor / Coding Agent';
}
