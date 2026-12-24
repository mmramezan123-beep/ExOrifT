export type AspectRatio = '2.39:1' | '16:9' | '4:3' | '9:16';
export type ShotSize = 'EWS' | 'WS' | 'MS' | 'OTS' | 'CU' | 'ECU';
export type CameraUnit = 'CAM A' | 'CAM B' | 'CAM C' | 'STEADICAM';
export type FocalLength = '24mm' | '35mm' | '50mm' | '85mm' | '135mm';
export type CameraMovement =
  | 'Static'
  | 'Slow Dolly In'
  | 'Tracking Left'
  | 'Pan Right'
  | 'Crane Up'
  | 'Handheld Push';
export type CameraAngle = 'Eye Level' | 'Low Angle' | 'High Angle' | 'Dutch Tilt';
export type ChainTarget = 'stills-i2v' | 'blender-comfyui' | 'ltx-dramacanvas';

export interface StoryboardShot {
  id: string;
  title: string;
  actionBeat: string;
  cameraUnit: CameraUnit;
  shotSize: ShotSize;
  focalLength: FocalLength;
  movement: CameraMovement;
  angle: CameraAngle;
  durationSec: number;
  subjectCount: 1 | 2;
  inheritPrevContinuity: boolean;
  screenDirection: 'L->R' | 'R->L' | 'Center';
  lightingMood: 'warm-tungsten' | 'cool-noir' | 'golden-dusk' | 'sodium-night';
}

export interface StoryboardProjectState {
  presetId: string;
  sceneHeading: string;
  characterAnchor: string;
  lookDevStyle: string;
  aspectRatio: AspectRatio;
  chainTarget: ChainTarget;
  showGuides: boolean;
  shots: StoryboardShot[];
}

export type BatchExportFormat =
  | 'unified-json'
  | 'comfyui-api-json'
  | 'midjourney-batch'
  | 'markdown-dossier';

export interface BatchExportSettings {
  format: BatchExportFormat;
  mjVersion: 'v7' | 'v6.1';
  mjRefUrl: string;
  mjRefWeight: number; // --ow (0-1000) for v7, --cw (0-100) for v6.1
  mjSrefUrl: string;
  mjSwWeight: number; // --sw (0-1000)
  mjRawMode: boolean;
  mjDoubleReinforce: boolean;
  mjStylize: number;
  baseSeed: number;
  seedMode: 'locked' | 'incremental';
  comfyLoraFile: string;
  comfyLoraStrength: number;
  comfyFluxGuidance: number;
  comfySteps: number;
  comfyIncludeControlNetRefs: boolean;
  comfyServerUrl: string;
}

export function extractLoraFromAnchor(anchor: string): { file: string; strength: number } {
  const match = anchor.match(/<lora:([^:>]+):([0-9.]+)>/i);
  if (match) {
    const rawName = match[1].trim();
    const strength = Number.parseFloat(match[2]);
    return {
      file: rawName.endsWith('.safetensors') ? rawName : `${rawName}.safetensors`,
      strength: Number.isFinite(strength) ? strength : 0.85
    };
  }
  return { file: 'character_identity_flux.safetensors', strength: 0.85 };
}

export function stripLoraTags(text: string): string {
  return text
    .replace(/<lora:[^>]+>/gi, '')
    .replace(/\s+,/g, ',')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function getFluxResolution(ratio: AspectRatio): { width: number; height: number } {
  switch (ratio) {
    case '2.39:1':
      return { width: 1536, height: 640 };
    case '16:9':
      return { width: 1344, height: 768 };
    case '4:3':
      return { width: 1152, height: 896 };
    case '9:16':
      return { width: 768, height: 1344 };
  }
}

export function getMidjourneyAspect(ratio: AspectRatio): string {
  switch (ratio) {
    case '2.39:1':
      return '21:9';
    case '16:9':
      return '16:9';
    case '4:3':
      return '4:3';
    case '9:16':
      return '9:16';
  }
}

const SHOT_SIZE_PROSE: Record<ShotSize, string> = {
  EWS: 'extreme wide establishing shot',
  WS: 'wide master shot',
  MS: 'medium shot',
  OTS: 'over-the-shoulder two-shot',
  CU: 'tight close-up portrait',
  ECU: 'extreme close-up macro detail shot'
};

export function createDefaultBatchSettings(characterAnchor: string): BatchExportSettings {
  const parsed = extractLoraFromAnchor(characterAnchor);
  return {
    format: 'unified-json',
    mjVersion: 'v7',
    mjRefUrl: 'https://cdn.example.com/refs/character_3angle_sheet.png',
    mjRefWeight: 250,
    mjSrefUrl: 'https://cdn.example.com/refs/golden_look_moodboard.png',
    mjSwWeight: 200,
    mjRawMode: true,
    mjDoubleReinforce: true,
    mjStylize: 100,
    baseSeed: 4242,
    seedMode: 'locked',
    comfyLoraFile: parsed.file,
    comfyLoraStrength: parsed.strength,
    comfyFluxGuidance: 3.5,
    comfySteps: 28,
    comfyIncludeControlNetRefs: true,
    comfyServerUrl: 'http://127.0.0.1:8188'
  };
}

function getShotSeed(settings: BatchExportSettings, index: number): number {
  return settings.seedMode === 'incremental' ? settings.baseSeed + index : settings.baseSeed;
}

export function buildMidjourneyShotPrompt(
  project: StoryboardProjectState,
  shot: StoryboardShot,
  index: number,
  settings: BatchExportSettings
): string {
  const cleanCharacter = stripLoraTags(project.characterAnchor);
  const shotProse = SHOT_SIZE_PROSE[shot.shotSize];
  const seed = getShotSeed(settings, index);
  const ar = getMidjourneyAspect(project.aspectRatio);

  const reinforcementTail = settings.mjDoubleReinforce
    ? `, consistent subject appearance: ${cleanCharacter}`
    : '';

  const coreText = `${shotProse}, ${shot.focalLength} lens, ${shot.angle.toLowerCase()}, ${shot.actionBeat} Subject: ${cleanCharacter}. Environment: ${project.sceneHeading}. Lighting & stock: ${project.lookDevStyle}${reinforcementTail}`;

  const flags: string[] = [`--ar ${ar}`];

  if (settings.mjVersion === 'v7') {
    flags.push('--v 7');
    if (settings.mjRefUrl.trim()) {
      flags.push(`--oref ${settings.mjRefUrl.trim()}`, `--ow ${Math.max(0, Math.min(1000, settings.mjRefWeight))}`);
    }
    if (settings.mjRawMode) {
      flags.push('--raw');
    }
  } else {
    flags.push('--v 6.1');
    if (settings.mjRefUrl.trim()) {
      flags.push(`--cref ${settings.mjRefUrl.trim()}`, `--cw ${Math.max(0, Math.min(100, settings.mjRefWeight))}`);
    }
    if (settings.mjRawMode) {
      flags.push('--style raw');
    }
  }

  if (settings.mjSrefUrl.trim()) {
    flags.push(`--sref ${settings.mjSrefUrl.trim()}`, `--sw ${Math.max(0, Math.min(1000, settings.mjSwWeight))}`);
  }

  flags.push(`--stylize ${settings.mjStylize}`, `--seed ${seed}`);

  return `${coreText} ${flags.join(' ')}`;
}

export function buildMidjourneyPermutationPrompt(
  project: StoryboardProjectState,
  settings: BatchExportSettings
): string {
  const cleanCharacter = stripLoraTags(project.characterAnchor);
  const ar = getMidjourneyAspect(project.aspectRatio);
  const shotVariants = project.shots.map((shot, idx) => {
    // Midjourney permutation syntax separates options with unescaped commas inside {}.
    const safeBeat = shot.actionBeat.replace(/,/g, ';').replace(/[{}]/g, '');
    return `Shot ${String(idx + 1).padStart(2, '0')} ${SHOT_SIZE_PROSE[shot.shotSize]} ${shot.focalLength} ${shot.angle.toLowerCase()} - ${safeBeat}`;
  });

  const flags: string[] = [`--ar ${ar}`];
  if (settings.mjVersion === 'v7') {
    flags.push('--v 7');
    if (settings.mjRefUrl.trim()) {
      flags.push(`--oref ${settings.mjRefUrl.trim()}`, `--ow ${Math.max(0, Math.min(1000, settings.mjRefWeight))}`);
    }
    if (settings.mjRawMode) flags.push('--raw');
  } else {
    flags.push('--v 6.1');
    if (settings.mjRefUrl.trim()) {
      flags.push(`--cref ${settings.mjRefUrl.trim()}`, `--cw ${Math.max(0, Math.min(100, settings.mjRefWeight))}`);
    }
    if (settings.mjRawMode) flags.push('--style raw');
  }
  if (settings.mjSrefUrl.trim()) {
    flags.push(`--sref ${settings.mjSrefUrl.trim()}`, `--sw ${Math.max(0, Math.min(1000, settings.mjSwWeight))}`);
  }
  flags.push(`--stylize ${settings.mjStylize}`, `--seed ${settings.baseSeed}`);

  return `/imagine prompt: {${shotVariants.join(', ')}} :: Subject: ${cleanCharacter} :: Scene: ${project.sceneHeading} :: Look: ${project.lookDevStyle} ${flags.join(' ')}`;
}

export function buildComfyShotApiPayload(
  project: StoryboardProjectState,
  shot: StoryboardShot,
  index: number,
  settings: BatchExportSettings
) {
  const shotCode = `S${String(index + 1).padStart(2, '0')}`;
  const prevCode = index > 0 ? `S${String(index).padStart(2, '0')}` : 'golden_look_master';
  const resolution = getFluxResolution(project.aspectRatio);
  const seed = getShotSeed(settings, index);
  const cleanCharacter = stripLoraTags(project.characterAnchor);

  const clipLTags = [
    SHOT_SIZE_PROSE[shot.shotSize],
    shot.focalLength,
    shot.angle.toLowerCase(),
    shot.screenDirection,
    project.aspectRatio,
    shot.lightingMood.replace('-', ' '),
    'cinematic film still'
  ].join(', ');

  const t5xxlNatural = `${project.sceneHeading}. ${SHOT_SIZE_PROSE[shot.shotSize]} on ${shot.focalLength} lens (${shot.angle}, ${shot.movement}). ${shot.actionBeat} Character: ${cleanCharacter}. Lighting and film stock: ${project.lookDevStyle}. ${
    shot.inheritPrevContinuity && index > 0
      ? `Maintain continuity with ${prevCode} wardrobe, lighting, and ${shot.screenDirection} screen direction.`
      : `Establish Golden Look master continuity (${shot.screenDirection}).`
  }`;

  const workflowApiNodes: Record<string, unknown> = {
    '4': {
      class_type: 'UNETLoader',
      inputs: {
        unet_name: 'flux1-dev.safetensors',
        weight_dtype: 'fp8_e4m3fn'
      }
    },
    '5': {
      class_type: 'DualCLIPLoader',
      inputs: {
        clip_name1: 't5xxl_fp8_e4m3fn.safetensors',
        clip_name2: 'clip_l.safetensors',
        type: 'flux'
      }
    },
    '10': {
      class_type: 'LoraLoader',
      inputs: {
        lora_name: settings.comfyLoraFile.trim() || 'character_identity_flux.safetensors',
        strength_model: settings.comfyLoraStrength,
        strength_clip: settings.comfyLoraStrength,
        model: ['4', 0],
        clip: ['5', 0]
      }
    },
    '6': {
      class_type: 'CLIPTextEncodeFlux',
      inputs: {
        clip_l: clipLTags,
        t5xxl: t5xxlNatural,
        guidance: settings.comfyFluxGuidance,
        clip: ['10', 1]
      }
    },
    '7': {
      class_type: 'EmptySD3LatentImage',
      inputs: {
        width: resolution.width,
        height: resolution.height,
        batch_size: 1
      }
    },
    '12': {
      class_type: 'KSampler',
      inputs: {
        seed,
        steps: settings.comfySteps,
        cfg: 1.0,
        sampler_name: 'euler',
        scheduler: 'simple',
        denoise: 1.0,
        model: ['10', 0],
        positive: ['6', 0],
        negative: ['6', 0],
        latent_image: ['7', 0]
      }
    },
    '15': {
      class_type: 'VAEDecode',
      inputs: {
        samples: ['12', 0],
        vae: ['14', 0]
      }
    },
    '14': {
      class_type: 'VAELoader',
      inputs: {
        vae_name: 'ae.safetensors'
      }
    },
    '16': {
      class_type: 'SaveImage',
      inputs: {
        filename_prefix: `storyboard/${shotCode}_${shot.cameraUnit.replace(/\s+/g, '_')}_${shot.shotSize}`,
        images: ['15', 0]
      }
    }
  };

  return {
    shot_code: shotCode,
    title: shot.title,
    camera_unit: shot.cameraUnit,
    shot_size: shot.shotSize,
    focal_length: shot.focalLength,
    angle: shot.angle,
    movement: shot.movement,
    duration_sec: shot.durationSec,
    screen_direction: shot.screenDirection,
    seed,
    chained_from: shot.inheritPrevContinuity && index > 0 ? prevCode : 'golden_look_master',
    two_shot_regional_conditioning_guard: shot.subjectCount === 2,
    ...(settings.comfyIncludeControlNetRefs
      ? {
          controlnet_and_ref_assets: {
            character_sheet_ref: 'refs/character_3angle_sheet.png',
            depth_pass: `blender_passes/${shotCode}_depth.png`,
            openpose_pass: `blender_passes/${shotCode}_openpose.png`,
            prev_frame_ref:
              shot.inheritPrevContinuity && index > 0 ? `storyboard/${prevCode}_approved.png` : null
          }
        }
      : {}),
    clip_l: clipLTags,
    t5xxl: t5xxlNatural,
    comfyui_api_prompt: workflowApiNodes
  };
}

export function generateBatchExportContent(
  project: StoryboardProjectState,
  settings: BatchExportSettings
): { content: string; filename: string; mimeType: string; languageLabel: string } {
  const resolution = getFluxResolution(project.aspectRatio);
  const totalRuntime = project.shots.reduce((sum, s) => sum + s.durationSec, 0);

  const midjourneyShots = project.shots.map((shot, idx) => ({
    shot_code: `S${String(idx + 1).padStart(2, '0')}`,
    title: shot.title,
    camera_unit: shot.cameraUnit,
    shot_size: shot.shotSize,
    focal_length: shot.focalLength,
    seed: getShotSeed(settings, idx),
    chained_from:
      shot.inheritPrevContinuity && idx > 0
        ? `S${String(idx).padStart(2, '0')}`
        : 'golden_look_master',
    imagine_command: `/imagine prompt: ${buildMidjourneyShotPrompt(project, shot, idx, settings)}`
  }));

  const mjPermutation = buildMidjourneyPermutationPrompt(project, settings);

  const comfyShots = project.shots.map((shot, idx) =>
    buildComfyShotApiPayload(project, shot, idx, settings)
  );

  const wasSuiteLines = comfyShots.map((c) => `${c.shot_code}: ${c.t5xxl}`);

  if (settings.format === 'unified-json') {
    const unified = {
      schema: 'exorift.storyboard.batch.v1',
      scene_heading: project.sceneHeading,
      aspect_ratio: project.aspectRatio,
      flux_resolution: resolution,
      total_shots: project.shots.length,
      total_runtime_sec: Number(totalRuntime.toFixed(1)),
      continuity_locks: {
        character_anchor: project.characterAnchor,
        lookdev_style: project.lookDevStyle,
        base_seed: settings.baseSeed,
        seed_mode: settings.seedMode
      },
      midjourney_batch: {
        version: settings.mjVersion,
        aspect_ratio_flag: getMidjourneyAspect(project.aspectRatio),
        reference_mode: settings.mjVersion === 'v7' ? '--oref + --ow' : '--cref + --cw',
        raw_mode: settings.mjRawMode,
        double_text_reinforcement: settings.mjDoubleReinforce,
        single_permutation_prompt: mjPermutation,
        shots: midjourneyShots
      },
      comfyui_batch: {
        api_endpoint: `${settings.comfyServerUrl.replace(/\/$/, '')}/prompt`,
        model_architecture: 'Flux Dev (Dual CLIP-L + T5XXL) + LoraLoader',
        lora_file: settings.comfyLoraFile,
        lora_strength: settings.comfyLoraStrength,
        flux_guidance: settings.comfyFluxGuidance,
        steps: settings.comfySteps,
        was_suite_line_loader_prompts: wasSuiteLines,
        queue_items: comfyShots
      }
    };

    return {
      content: JSON.stringify(unified, null, 2),
      filename: 'exorift-comfyui-midjourney-batch.json',
      mimeType: 'application/json;charset=utf-8',
      languageLabel: 'JSON (ComfyUI + Midjourney Unified)'
    };
  }

  if (settings.format === 'comfyui-api-json') {
    const comfyPayload = {
      api_endpoint: `${settings.comfyServerUrl.replace(/\/$/, '')}/prompt`,
      export_note:
        'Each item in queue_payloads contains a valid ComfyUI API format prompt graph (CLIPTextEncodeFlux + LoraLoader + EmptySD3LatentImage + KSampler + SaveImage). Post {"prompt": item.comfyui_api_prompt} sequentially via Python or artokun/comfyui-mcp.',
      scene_heading: project.sceneHeading,
      resolution,
      was_suite_line_loader_txt: wasSuiteLines,
      queue_payloads: comfyShots
    };

    return {
      content: JSON.stringify(comfyPayload, null, 2),
      filename: 'comfyui-storyboard-batch-api.json',
      mimeType: 'application/json;charset=utf-8',
      languageLabel: 'JSON (ComfyUI API /prompt Queue)'
    };
  }

  if (settings.format === 'midjourney-batch') {
    const mjLines: string[] = [
      `# Midjourney ${settings.mjVersion.toUpperCase()} Storyboard Batch Prompts`,
      `# Scene: ${project.sceneHeading} | AR: ${getMidjourneyAspect(project.aspectRatio)} | Shots: ${project.shots.length}`,
      ``,
      `## Option A: Single-Message Permutation Batch (Fast Coverage Pass)`,
      mjPermutation,
      ``,
      `## Option B: Individual Shot-by-Shot /imagine Commands`,
      ...midjourneyShots.map(
        (m) => `\n# ${m.shot_code} — ${m.title} (${m.camera_unit} · ${m.shot_size} · ${m.focal_length} · ${m.chained_from})\n${m.imagine_command}`
      )
    ];

    return {
      content: mjLines.join('\n') + '\n',
      filename: `midjourney-${settings.mjVersion}-storyboard-batch.txt`,
      mimeType: 'text/plain;charset=utf-8',
      languageLabel: `Midjourney ${settings.mjVersion.toUpperCase()} Batch`
    };
  }

  // Markdown AI-Ready Batch Snippet
  const mdBlocks: string[] = [
    `---
title: "ExOrifT — ComfyUI & Midjourney Batch Storyboard Prompt Pack"
scene: "${project.sceneHeading}"
aspect_ratio: "${project.aspectRatio}"
flux_resolution: "${resolution.width}x${resolution.height}"
midjourney_version: "${settings.mjVersion}"
total_shots: ${project.shots.length}
total_runtime_sec: ${totalRuntime.toFixed(1)}
---`,
    `# ExOrifT — Batch Storyboard Prompt Pack: ComfyUI (Flux/LoRA) & Midjourney (${settings.mjVersion.toUpperCase()})`,
    `> **Continuity Locks**: Character Anchor: \`${project.characterAnchor}\` | LookDev: \`${project.lookDevStyle}\` | Seed Policy: \`${settings.seedMode} (${settings.baseSeed})\``,
    `## 1. Shot Coverage Matrix

| Shot | Camera | Size & Lens | Angle & Motion | Duration | Seed | Two-Shot Guard | Continuity |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
${comfyShots
  .map(
    (s) =>
      `| **${s.shot_code} — ${s.title}** | ${s.camera_unit} | ${s.shot_size} · ${s.focal_length} | ${s.angle} · ${s.movement} | ${s.duration_sec.toFixed(1)}s | \`${s.seed}\` | ${s.two_shot_regional_conditioning_guard ? 'Regional Mask Required' : 'Single Subject'} | \`${s.chained_from}\` |`
  )
  .join('\n')}`,
    `## 2. Midjourney ${settings.mjVersion.toUpperCase()} Batch Prompts (${settings.mjVersion === 'v7' ? '`--oref` + `--ow` + `--raw`' : '`--cref` + `--cw` + `--style raw`'})

### Single-Command Permutation Prompt
\`\`\`text
${mjPermutation}
\`\`\`

### Individual Shot-by-Shot \`/imagine\` Commands
${midjourneyShots
  .map(
    (m) => `#### ${m.shot_code}: ${m.title} (${m.camera_unit} · ${m.shot_size} · ${m.focal_length})
\`\`\`text
${m.imagine_command}
\`\`\``
  )
  .join('\n\n')}`,
    `## 3. ComfyUI Batch Prompts (Flux Dual-Encoder + LoRA API)

### Option A: WAS Suite \`Load Line From File\` (\`storyboard_prompts.txt\`)
\`\`\`text
${wasSuiteLines.join('\n')}
\`\`\`

### Option B: ComfyUI API Queue Payloads (\`POST ${settings.comfyServerUrl.replace(/\/$/, '')}/prompt\`)
\`\`\`json
${JSON.stringify(comfyShots, null, 2)}
\`\`\`

### Option C: Ready-to-Run Python Overnight Queue Script
\`\`\`python
import json
import urllib.request

COMFY_SERVER = "${settings.comfyServerUrl.replace(/\/$/, '')}"

with open("comfyui-storyboard-batch-api.json", "r", encoding="utf-8") as f:
    batch = json.load(f)

for item in batch["queue_payloads"]:
    payload = json.dumps({"prompt": item["comfyui_api_prompt"]}).encode("utf-8")
    req = urllib.request.Request(
        f"{COMFY_SERVER}/prompt",
        data=payload,
        headers={"Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req) as resp:
        result = json.loads(resp.read().decode("utf-8"))
        print(f"Queued {item['shot_code']} ({item['title']}) -> prompt_id={result.get('prompt_id')}")
\`\`\``
  ];

  return {
    content: mdBlocks.join('\n\n') + '\n',
    filename: 'exorift-comfyui-midjourney-batch-dossier.md',
    mimeType: 'text/markdown;charset=utf-8',
    languageLabel: 'Markdown (ComfyUI + Midjourney + Python)'
  };
}
