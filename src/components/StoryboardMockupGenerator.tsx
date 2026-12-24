import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Copy,
  FileJson2,
  Grid2x2,
  Link2,
  Plus,
  Sparkles,
  Trash2
} from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { Locale } from '../data/types';
import {
  AspectRatio,
  CameraAngle,
  CameraMovement,
  CameraUnit,
  ChainTarget,
  FocalLength,
  ShotSize,
  StoryboardProjectState,
  StoryboardShot
} from '../utils/storyboardBatchExporter';
import { StoryboardBatchExportModal } from './StoryboardBatchExportModal';

interface StoryboardMockupGeneratorProps {
  locale: Locale;
  onNotify: (msg: string) => void;
}

const STORAGE_KEY = 'exorift_storyboard_studio_v1';
const LEGACY_STORAGE_KEY = 'cinemcp_storyboard_studio_v1';

const SCENE_PRESETS: Record<
  string,
  {
    labelEn: string;
    labelFa: string;
    sceneHeading: string;
    characterAnchor: string;
    lookDevStyle: string;
    aspectRatio: AspectRatio;
    shots: StoryboardShot[];
  }
> = {
  noir_interrogation: {
    labelEn: 'Noir Rain Interrogation',
    labelFa: 'بازجویی بارانی نوآر',
    sceneHeading: 'INT. DETECTIVE OFFICE - NIGHT (RAIN)',
    characterAnchor: 'detective_mara_v2 <lora:mara_flux_v2:0.85>, charcoal trench coat, damp shoulder-length dark hair',
    lookDevStyle: 'Kodak Vision3 500T 35mm anamorphic, warm brass practical desk lamp key light, cold cyan rain streaks on Venetian blinds, deep obsidian shadows',
    aspectRatio: '2.39:1',
    shots: [
      {
        id: 'shot-1',
        title: 'Establishing Rain Desk',
        actionBeat: 'Mara stands beside the rain-streaked window while the suspect sits motionless under the tungsten desk lamp.',
        cameraUnit: 'CAM A',
        shotSize: 'WS',
        focalLength: '24mm',
        movement: 'Slow Dolly In',
        angle: 'Eye Level',
        durationSec: 4.5,
        subjectCount: 2,
        inheritPrevContinuity: false,
        screenDirection: 'L->R',
        lightingMood: 'warm-tungsten'
      },
      {
        id: 'shot-2',
        title: 'OTS Mara Questioning',
        actionBeat: 'Over the suspect shoulder, Mara leans into the warm pool of light and places a weathered folder on the desk.',
        cameraUnit: 'CAM A',
        shotSize: 'OTS',
        focalLength: '50mm',
        movement: 'Static',
        angle: 'Eye Level',
        durationSec: 4.0,
        subjectCount: 2,
        inheritPrevContinuity: true,
        screenDirection: 'L->R',
        lightingMood: 'warm-tungsten'
      },
      {
        id: 'shot-3',
        title: 'Reverse OTS Suspect',
        actionBeat: 'Reverse angle over Mara shoulder; the suspect glances down at the folder, jaw tightening in half-shadow.',
        cameraUnit: 'CAM B',
        shotSize: 'OTS',
        focalLength: '50mm',
        movement: 'Static',
        angle: 'Eye Level',
        durationSec: 3.5,
        subjectCount: 2,
        inheritPrevContinuity: true,
        screenDirection: 'R->L',
        lightingMood: 'cool-noir'
      },
      {
        id: 'shot-4',
        title: 'Brass Key Insert',
        actionBeat: 'Macro detail of Mara gloved fingers sliding a stamped brass locker key across the wet mahogany surface.',
        cameraUnit: 'CAM C',
        shotSize: 'ECU',
        focalLength: '135mm',
        movement: 'Tracking Left',
        angle: 'High Angle',
        durationSec: 2.5,
        subjectCount: 1,
        inheritPrevContinuity: true,
        screenDirection: 'L->R',
        lightingMood: 'warm-tungsten'
      },
      {
        id: 'shot-5',
        title: 'Mara Silent Reaction',
        actionBeat: 'Tight portrait on Mara eyes catching the reflection of passing headlights through the blinds.',
        cameraUnit: 'CAM A',
        shotSize: 'CU',
        focalLength: '85mm',
        movement: 'Slow Dolly In',
        angle: 'Low Angle',
        durationSec: 4.0,
        subjectCount: 1,
        inheritPrevContinuity: true,
        screenDirection: 'Center',
        lightingMood: 'cool-noir'
      },
      {
        id: 'shot-6',
        title: 'Office Pull-Back Exit',
        actionBeat: 'Camera glides backward through the glass doorway as Mara turns off the practical lamp, leaving silhouettes in blue rainlight.',
        cameraUnit: 'STEADICAM',
        shotSize: 'MS',
        focalLength: '35mm',
        movement: 'Crane Up',
        angle: 'High Angle',
        durationSec: 5.0,
        subjectCount: 2,
        inheritPrevContinuity: true,
        screenDirection: 'Center',
        lightingMood: 'cool-noir'
      }
    ]
  },
  desert_scifi: {
    labelEn: 'Desert Sci-Fi Recon',
    labelFa: 'شناسایی علمی-تخیلی در کویر',
    sceneHeading: 'EXT. RED CANYON RELAY OUTPOST - DUSK',
    characterAnchor: 'pilot_kian_v3 <lora:kian_suit_v3:0.82>, matte ceramic desert visor suit, dusty olive harness',
    lookDevStyle: 'ARRI Alexa 65 large format, low golden dusk backlight, drifting ochre dust haze, stark architectural monolith shadows',
    aspectRatio: '2.39:1',
    shots: [
      {
        id: 'sci-1',
        title: 'Monolith Canyon Master',
        actionBeat: 'Kian approaches the towering weathered relay tower alone across wind-swept dunes.',
        cameraUnit: 'CAM A',
        shotSize: 'EWS',
        focalLength: '24mm',
        movement: 'Pan Right',
        angle: 'Low Angle',
        durationSec: 5.0,
        subjectCount: 1,
        inheritPrevContinuity: false,
        screenDirection: 'L->R',
        lightingMood: 'golden-dusk'
      },
      {
        id: 'sci-2',
        title: 'Medium Stride Track',
        actionBeat: 'Side tracking shot as Kian checks the wrist telemetry beacon while fine sand whips past the visor.',
        cameraUnit: 'STEADICAM',
        shotSize: 'MS',
        focalLength: '35mm',
        movement: 'Tracking Left',
        angle: 'Eye Level',
        durationSec: 4.0,
        subjectCount: 1,
        inheritPrevContinuity: true,
        screenDirection: 'L->R',
        lightingMood: 'golden-dusk'
      },
      {
        id: 'sci-3',
        title: 'Beacon Signal ECU',
        actionBeat: 'Tight macro on the scarred ceramic wrist scanner locking onto an underground pulse.',
        cameraUnit: 'CAM C',
        shotSize: 'ECU',
        focalLength: '135mm',
        movement: 'Static',
        angle: 'High Angle',
        durationSec: 2.5,
        subjectCount: 1,
        inheritPrevContinuity: true,
        screenDirection: 'Center',
        lightingMood: 'golden-dusk'
      },
      {
        id: 'sci-4',
        title: 'Visor Horizon Close-Up',
        actionBeat: 'Close-up on Kian raising the tinted visor, amber horizon reflecting across tired eyes.',
        cameraUnit: 'CAM B',
        shotSize: 'CU',
        focalLength: '85mm',
        movement: 'Slow Dolly In',
        angle: 'Low Angle',
        durationSec: 4.5,
        subjectCount: 1,
        inheritPrevContinuity: true,
        screenDirection: 'Center',
        lightingMood: 'golden-dusk'
      }
    ]
  },
  subway_chase: {
    labelEn: 'Subway Platform Pursuit',
    labelFa: 'تعقیب در ایستگاه مترو',
    sceneHeading: 'INT. SUBWAY TRANSFER CORRIDOR - 02:15 AM',
    characterAnchor: 'courier_sara_v1 <lora:sara_courier:0.84>, weathered mustard canvas parka, crossbody courier satchel',
    lookDevStyle: '35mm handheld documentary cinematography, flickering sodium-vapor overhead tubes, wet ceramic subway tiles, gritty shallow depth of field',
    aspectRatio: '16:9',
    shots: [
      {
        id: 'sub-1',
        title: 'Empty Tunnel Master',
        actionBeat: 'Sara sprints out of the tiled transfer corridor as distant train headlights sweep the curved wall.',
        cameraUnit: 'CAM A',
        shotSize: 'WS',
        focalLength: '24mm',
        movement: 'Handheld Push',
        angle: 'Low Angle',
        durationSec: 3.5,
        subjectCount: 1,
        inheritPrevContinuity: false,
        screenDirection: 'L->R',
        lightingMood: 'sodium-night'
      },
      {
        id: 'sub-2',
        title: 'Pursuer OTS Turnstile',
        actionBeat: 'Over the pursuer shoulder vaulting the steel turnstile, Sara weaves between concrete pillars ahead.',
        cameraUnit: 'CAM B',
        shotSize: 'OTS',
        focalLength: '50mm',
        movement: 'Tracking Left',
        angle: 'Dutch Tilt',
        durationSec: 3.0,
        subjectCount: 2,
        inheritPrevContinuity: true,
        screenDirection: 'L->R',
        lightingMood: 'sodium-night'
      },
      {
        id: 'sub-3',
        title: 'Closing Train Door CU',
        actionBeat: 'Tight reaction on Sara catching her breath inside the closing metro doors, staring straight down the platform.',
        cameraUnit: 'CAM A',
        shotSize: 'CU',
        focalLength: '85mm',
        movement: 'Slow Dolly In',
        angle: 'Eye Level',
        durationSec: 4.0,
        subjectCount: 1,
        inheritPrevContinuity: true,
        screenDirection: 'Center',
        lightingMood: 'sodium-night'
      }
    ]
  }
};

function createInitialState(): StoryboardProjectState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StoryboardProjectState;
      if (parsed && Array.isArray(parsed.shots) && parsed.shots.length > 0) {
        return parsed;
      }
    }
  } catch {
    // ignore storage errors
  }
  const preset = SCENE_PRESETS.noir_interrogation;
  return {
    presetId: 'noir_interrogation',
    sceneHeading: preset.sceneHeading,
    characterAnchor: preset.characterAnchor,
    lookDevStyle: preset.lookDevStyle,
    aspectRatio: preset.aspectRatio,
    chainTarget: 'stills-i2v',
    showGuides: true,
    shots: preset.shots
  };
}

function getLightingPalette(mood: StoryboardShot['lightingMood']) {
  switch (mood) {
    case 'warm-tungsten':
      return { bg1: '#15120E', bg2: '#0A0B0F', key: '#E5A93C', rim: '#5B7699', floor: '#25201A' };
    case 'cool-noir':
      return { bg1: '#0E1520', bg2: '#090C12', key: '#6390B8', rim: '#D8A24A', floor: '#182130' };
    case 'golden-dusk':
      return { bg1: '#211610', bg2: '#0C0D12', key: '#EB9D47', rim: '#9C5E3C', floor: '#2B1E17' };
    case 'sodium-night':
      return { bg1: '#1A1811', bg2: '#0B0D11', key: '#D9A74A', rim: '#5A8079', floor: '#23241F' };
  }
}

function getAspectDimensions(ratio: AspectRatio): { w: number; h: number; cssAspect: string } {
  switch (ratio) {
    case '2.39:1':
      return { w: 320, h: 134, cssAspect: 'aspect-[2.39/1]' };
    case '16:9':
      return { w: 320, h: 180, cssAspect: 'aspect-video' };
    case '4:3':
      return { w: 320, h: 240, cssAspect: 'aspect-[4/3]' };
    case '9:16':
      return { w: 180, h: 260, cssAspect: 'aspect-[9/13]' };
  }
}

function ShotFrameSvg({
  shot,
  aspectRatio,
  showGuides,
  shotIndex
}: {
  shot: StoryboardShot;
  aspectRatio: AspectRatio;
  showGuides: boolean;
  shotIndex: number;
}) {
  const { w, h, cssAspect } = getAspectDimensions(aspectRatio);
  const pal = getLightingPalette(shot.lightingMood);
  const horizonY =
    shot.angle === 'Low Angle' ? h * 0.68 : shot.angle === 'High Angle' ? h * 0.34 : h * 0.54;
  const tilt = shot.angle === 'Dutch Tilt' ? -5 : 0;
  const gradId = `bg-${shot.id}-${shotIndex}`;
  const coneId = `cone-${shot.id}-${shotIndex}`;

  return (
    <div className={`relative w-full ${cssAspect} bg-[#090B10] overflow-hidden rounded-t-md`}>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-full block"
        role="img"
        aria-label={`${shot.title} - ${shot.shotSize} ${shot.focalLength} ${shot.movement}`}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={pal.bg1} />
            <stop offset="100%" stopColor={pal.bg2} />
          </linearGradient>
          <radialGradient id={coneId} cx="28%" cy="22%" r="72%">
            <stop offset="0%" stopColor={pal.key} stopOpacity="0.28" />
            <stop offset="65%" stopColor={pal.key} stopOpacity="0.06" />
            <stop offset="100%" stopColor={pal.bg2} stopOpacity="0" />
          </radialGradient>
        </defs>

        <g transform={tilt !== 0 ? `rotate(${tilt} ${w / 2} ${h / 2})` : undefined}>
          {/* Atmospheric Backdrop */}
          <rect x="-20" y="-20" width={w + 40} height={h + 40} fill={`url(#${gradId})`} />
          <rect x="-20" y="-20" width={w + 40} height={h + 40} fill={`url(#${coneId})`} />

          {/* Perspective Floor Plane & Horizon */}
          <rect x="-20" y={horizonY} width={w + 40} height={h - horizonY + 30} fill={pal.floor} fillOpacity="0.65" />
          <line x1="-20" y1={horizonY} x2={w + 20} y2={horizonY} stroke={pal.rim} strokeOpacity="0.35" strokeWidth="1" />
          {/* Converging depth lines */}
          <line x1={w * 0.5} y1={horizonY} x2={w * 0.05} y2={h + 15} stroke={pal.rim} strokeOpacity="0.16" strokeWidth="0.8" />
          <line x1={w * 0.5} y1={horizonY} x2={w * 0.95} y2={h + 15} stroke={pal.rim} strokeOpacity="0.16" strokeWidth="0.8" />
          <line x1={w * 0.5} y1={horizonY} x2={w * 0.32} y2={h + 15} stroke={pal.rim} strokeOpacity="0.12" strokeWidth="0.8" />
          <line x1={w * 0.5} y1={horizonY} x2={w * 0.68} y2={h + 15} stroke={pal.rim} strokeOpacity="0.12" strokeWidth="0.8" />

          {/* Architectural background geometry */}
          {(shot.shotSize === 'EWS' || shot.shotSize === 'WS' || shot.shotSize === 'MS') && (
            <g opacity="0.28">
              <rect x={w * 0.1} y={horizonY - h * 0.38} width={w * 0.14} height={h * 0.38} fill={pal.rim} />
              <rect x={w * 0.72} y={horizonY - h * 0.44} width={w * 0.18} height={h * 0.44} fill={pal.rim} />
            </g>
          )}

          {/* Subject Blocking Geometry by Shot Size */}
          {shot.shotSize === 'EWS' && (
            <g>
              <circle cx={w * 0.38} cy={horizonY - 9} r="3.2" fill={pal.key} />
              <rect x={w * 0.38 - 2.5} y={horizonY - 5} width="5" height="12" rx="1.5" fill="#D2DAE8" fillOpacity="0.85" />
            </g>
          )}

          {shot.shotSize === 'WS' && (
            <g>
              {/* Primary actor */}
              <circle cx={w * 0.34} cy={horizonY - 14} r="6.5" fill="#D2DAE8" fillOpacity="0.88" />
              <path
                d={`M ${w * 0.34 - 11} ${horizonY + 26} L ${w * 0.34 - 8} ${horizonY - 6} Q ${w * 0.34} ${horizonY - 10} ${w * 0.34 + 8} ${horizonY - 6} L ${w * 0.34 + 11} ${horizonY + 26} Z`}
                fill="#1D2433"
                stroke={pal.key}
                strokeWidth="1"
              />
              {/* Secondary actor if 2-shot */}
              {shot.subjectCount === 2 && (
                <g>
                  <circle cx={w * 0.67} cy={horizonY - 10} r="6" fill="#9CA6BA" fillOpacity="0.75" />
                  <path
                    d={`M ${w * 0.67 - 10} ${horizonY + 24} L ${w * 0.67 - 7} ${horizonY - 3} Q ${w * 0.67} ${horizonY - 6} ${w * 0.67 + 7} ${horizonY - 3} L ${w * 0.67 + 10} ${horizonY + 24} Z`}
                    fill="#161C29"
                    stroke={pal.rim}
                    strokeWidth="0.9"
                  />
                </g>
              )}
            </g>
          )}

          {shot.shotSize === 'MS' && (
            <g>
              <circle cx={w * 0.46} cy={h * 0.36} r={Math.min(w, h) * 0.11} fill="#D2DAE8" fillOpacity="0.88" />
              <path
                d={`M ${w * 0.31} ${h + 8} Q ${w * 0.34} ${h * 0.5} ${w * 0.46} ${h * 0.49} Q ${w * 0.58} ${h * 0.5} ${w * 0.61} ${h + 8} Z`}
                fill="#1C2332"
                stroke={pal.key}
                strokeWidth="1.2"
              />
              {shot.subjectCount === 2 && (
                <g opacity="0.72">
                  <circle cx={w * 0.72} cy={h * 0.4} r={Math.min(w, h) * 0.09} fill="#9CA6BA" />
                  <path
                    d={`M ${w * 0.61} ${h + 8} Q ${w * 0.65} ${h * 0.52} ${w * 0.72} ${h * 0.52} Q ${w * 0.8} ${h * 0.52} ${w * 0.84} ${h + 8} Z`}
                    fill="#141925"
                    stroke={pal.rim}
                    strokeWidth="1"
                  />
                </g>
              )}
            </g>
          )}

          {shot.shotSize === 'OTS' && (
            <g>
              {/* Background subject in focus */}
              <circle
                cx={shot.screenDirection === 'R->L' ? w * 0.34 : w * 0.64}
                cy={h * 0.37}
                r={Math.min(w, h) * 0.115}
                fill="#E6EAF2"
                fillOpacity="0.9"
              />
              <path
                d={
                  shot.screenDirection === 'R->L'
                    ? `M ${w * 0.19} ${h + 8} Q ${w * 0.24} ${h * 0.51} ${w * 0.34} ${h * 0.5} Q ${w * 0.44} ${h * 0.51} ${w * 0.49} ${h + 8} Z`
                    : `M ${w * 0.49} ${h + 8} Q ${w * 0.54} ${h * 0.51} ${w * 0.64} ${h * 0.5} Q ${w * 0.74} ${h * 0.51} ${w * 0.79} ${h + 8} Z`
                }
                fill="#1D2536"
                stroke={pal.key}
                strokeWidth="1.2"
              />
              {/* Foreground blurred shoulder silhouette */}
              <path
                d={
                  shot.screenDirection === 'R->L'
                    ? `M ${w * 0.68} ${h + 12} Q ${w * 0.73} ${h * 0.38} ${w * 0.88} ${h * 0.28} L ${w + 15} ${h * 0.28} L ${w + 15} ${h + 12} Z`
                    : `M -15 ${h + 12} L -15 ${h * 0.28} L ${w * 0.12} ${h * 0.28} Q ${w * 0.27} ${h * 0.38} ${w * 0.32} ${h + 12} Z`
                }
                fill="#07090D"
                stroke={pal.rim}
                strokeOpacity="0.45"
                strokeWidth="1"
              />
            </g>
          )}

          {shot.shotSize === 'CU' && (
            <g>
              <ellipse
                cx={w * 0.5}
                cy={h * 0.45}
                rx={Math.min(w, h) * 0.22}
                ry={Math.min(w, h) * 0.28}
                fill="#1F2738"
                stroke={pal.key}
                strokeWidth="1.4"
              />
              {/* Eye-line & key rim */}
              <line
                x1={w * 0.5 - Math.min(w, h) * 0.14}
                y1={h * 0.41}
                x2={w * 0.5 + Math.min(w, h) * 0.14}
                y2={h * 0.41}
                stroke={pal.key}
                strokeOpacity="0.6"
                strokeDasharray="3 3"
              />
              <path
                d={`M ${w * 0.25} ${h + 10} Q ${w * 0.36} ${h * 0.75} ${w * 0.5} ${h * 0.75} Q ${w * 0.64} ${h * 0.75} ${w * 0.75} ${h + 10} Z`}
                fill="#151B27"
              />
            </g>
          )}

          {shot.shotSize === 'ECU' && (
            <g>
              {/* Focused hero prop / macro reticle */}
              <rect
                x={w * 0.32}
                y={h * 0.34}
                width={w * 0.36}
                height={h * 0.32}
                rx="6"
                fill="#1C2332"
                stroke={pal.key}
                strokeWidth="1.5"
              />
              <circle cx={w * 0.42} cy={h * 0.5} r={Math.min(w, h) * 0.08} fill="none" stroke={pal.key} strokeWidth="1.5" />
              <line x1={w * 0.48} y1={h * 0.5} x2={w * 0.62} y2={h * 0.5} stroke={pal.key} strokeWidth="2" />
              <line x1={w * 0.58} y1={h * 0.5} x2={w * 0.58} y2={h * 0.58} stroke={pal.key} strokeWidth="2" />
            </g>
          )}
        </g>

        {/* Rule of Thirds & Framing Reticle */}
        {showGuides && (
          <g stroke="#EDF0F7" strokeOpacity="0.12" strokeWidth="0.75">
            <line x1={w / 3} y1="0" x2={w / 3} y2={h} />
            <line x1={(w * 2) / 3} y1="0" x2={(w * 2) / 3} y2={h} />
            <line x1="0" y1={h / 3} x2={w} y2={h / 3} />
            <line x1="0" y1={(h * 2) / 3} x2={w} y2={(h * 2) / 3} />
            {/* Safe frame corners */}
            <path d={`M 10 18 L 10 10 L 18 10`} fill="none" stroke="#46D3F6" strokeOpacity="0.55" strokeWidth="1.1" />
            <path d={`M ${w - 18} 10 L ${w - 10} 10 L ${w - 10} 18`} fill="none" stroke="#46D3F6" strokeOpacity="0.55" strokeWidth="1.1" />
            <path d={`M 10 ${h - 18} L 10 ${h - 10} L 18 ${h - 10}`} fill="none" stroke="#46D3F6" strokeOpacity="0.55" strokeWidth="1.1" />
            <path d={`M ${w - 18} ${h - 10} L ${w - 10} ${h - 10} L ${w - 10} ${h - 18}`} fill="none" stroke="#46D3F6" strokeOpacity="0.55" strokeWidth="1.1" />
          </g>
        )}

        {/* Camera Motion Vector Indicator */}
        {shot.movement !== 'Static' && (
          <g stroke="#46D3F6" strokeWidth="1.3" fill="none" opacity="0.85">
            {shot.movement === 'Slow Dolly In' && (
              <path d={`M ${w / 2} ${h - 12} L ${w / 2} ${h - 26} M ${w / 2 - 4} ${h - 21} L ${w / 2} ${h - 26} L ${w / 2 + 4} ${h - 21}`} />
            )}
            {shot.movement === 'Pan Right' && (
              <path d={`M ${w / 2 - 14} ${h - 16} L ${w / 2 + 14} ${h - 16} M ${w / 2 + 9} ${h - 20} L ${w / 2 + 14} ${h - 16} L ${w / 2 + 9} ${h - 12}`} />
            )}
            {shot.movement === 'Tracking Left' && (
              <path d={`M ${w / 2 + 14} ${h - 16} L ${w / 2 - 14} ${h - 16} M ${w / 2 - 9} ${h - 20} L ${w / 2 - 14} ${h - 16} L ${w / 2 - 9} ${h - 12}`} />
            )}
            {shot.movement === 'Crane Up' && (
              <path d={`M ${w - 22} ${h - 14} L ${w - 22} ${h - 32} M ${w - 26} ${h - 27} L ${w - 22} ${h - 32} L ${w - 18} ${h - 27}`} />
            )}
            {shot.movement === 'Handheld Push' && (
              <path d={`M ${w / 2 - 10} ${h - 14} Q ${w / 2} ${h - 22} ${w / 2 + 10} ${h - 18} M ${w / 2 + 5} ${h - 22} L ${w / 2 + 10} ${h - 18} L ${w / 2 + 6} ${h - 13}`} />
            )}
          </g>
        )}

        {/* Quiet technical viewfinder telemetry (shot number & lens) */}
        <text x="16" y="24" fill="#EDF0F7" fillOpacity="0.85" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          {`S${String(shotIndex + 1).padStart(2, '0')} · ${shot.cameraUnit}`}
        </text>
        <text
          x={w - 16}
          y="24"
          textAnchor="end"
          fill="#46D3F6"
          fontSize="9.5"
          fontFamily="JetBrains Mono, monospace"
        >
          {`${shot.shotSize} ${shot.focalLength}`}
        </text>
        <text
          x="16"
          y={h - 14}
          fill="#9CA6BA"
          fontSize="8.5"
          fontFamily="JetBrains Mono, monospace"
        >
          {`${shot.angle} · ${shot.movement}`}
        </text>
        <text
          x={w - 16}
          y={h - 14}
          textAnchor="end"
          fill="#9CA6BA"
          fontSize="8.5"
          fontFamily="JetBrains Mono, monospace"
        >
          {`${shot.durationSec.toFixed(1)}s`}
        </text>
      </svg>
    </div>
  );
}

function buildChainedPrompts(
  project: StoryboardProjectState,
  shot: StoryboardShot,
  index: number
) {
  const prevShot = index > 0 ? project.shots[index - 1] : null;
  const continuityClause =
    shot.inheritPrevContinuity && prevShot
      ? `Maintain exact lighting, wardrobe, and color continuity from Shot ${String(index).padStart(2, '0')} (${prevShot.title}); respect 180-degree screen direction (${shot.screenDirection}).`
      : `Establish Golden Look reference frame for ${project.sceneHeading}; lock screen direction (${shot.screenDirection}).`;

  const multiCharGuard =
    shot.subjectCount === 2
      ? ' [Two-shot guard: apply ComfyUI Regional Prompting / Attention Couple or masked inpainting per character to prevent LoRA face bleeding.]'
      : '';

  const stillPrompt = `[SHOT ${String(index + 1).padStart(2, '0')} | ${shot.cameraUnit} | ${shot.shotSize} | ${shot.focalLength} | ${shot.angle} | ${project.aspectRatio}] ${project.sceneHeading}. ${shot.actionBeat} Character lock: ${project.characterAnchor}. Visual look: ${project.lookDevStyle}. ${continuityClause}${multiCharGuard}`;

  const blenderComfySpec = JSON.stringify(
    {
      shot_id: `S${String(index + 1).padStart(2, '0')}`,
      camera_unit: shot.cameraUnit,
      blender_mcp_camera: {
        focal_length_mm: Number.parseInt(shot.focalLength, 10),
        angle: shot.angle,
        movement: shot.movement,
        aspect_ratio: project.aspectRatio,
        export_passes: ['depth_map', 'openpose', 'canny_edges']
      },
      comfyui_mcp_graph: {
        model: 'Flux Dev + Custom Character LoRA',
        controlnet_inputs: ['depth_map', 'openpose'],
        regional_conditioning_required: shot.subjectCount === 2,
        inherit_seed_and_style_from:
          shot.inheritPrevContinuity && prevShot ? `S${String(index).padStart(2, '0')}` : 'golden_look_master'
      }
    },
    null,
    2
  );

  const i2vPrompt = `[I2V MOTION CHAIN | Engine: ${
    project.chainTarget === 'blender-comfyui'
      ? 'ComfyUI Wan / LTX-2.3 Guide Frame'
      : project.chainTarget === 'ltx-dramacanvas'
        ? 'LTX Studio / DramaCanvas MCP'
        : 'Kling Official MCP / Seedance 2.0 via Fal.ai'
  }] Input Keyframe: approved_4k_still_S${String(index + 1).padStart(2, '0')}.png${
    shot.inheritPrevContinuity && prevShot
      ? ` + temporal_ref_endframe_S${String(index).padStart(2, '0')}.png`
      : ''
  }. Camera choreography: ${shot.movement} on ${shot.focalLength} lens (${shot.angle}), duration ${shot.durationSec.toFixed(1)}s. Action: ${shot.actionBeat} Keep facial geometry locked; zero sudden profile drift. Output handoff -> extract final frame as reference anchor for Shot ${String(index + 2).padStart(2, '0')}.`;

  return { stillPrompt, blenderComfySpec, i2vPrompt };
}

export function StoryboardMockupGenerator({ locale, onNotify }: StoryboardMockupGeneratorProps) {
  const [project, setProject] = useState<StoryboardProjectState>(createInitialState);
  const [selectedShotId, setSelectedShotId] = useState<string>(() => project.shots[0]?.id ?? '');
  const [batchExportOpen, setBatchExportOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
    } catch {
      // ignore storage errors
    }
  }, [project]);

  const selectedIndex = Math.max(
    0,
    project.shots.findIndex((s) => s.id === selectedShotId)
  );
  const activeShot = project.shots[selectedIndex] ?? project.shots[0];

  const totalRuntime = useMemo(
    () => project.shots.reduce((sum, s) => sum + s.durationSec, 0),
    [project.shots]
  );

  const chainedPrompts = useMemo(() => {
    if (!activeShot) return null;
    return buildChainedPrompts(project, activeShot, selectedIndex);
  }, [project, activeShot, selectedIndex]);

  const applyPreset = (presetKey: string) => {
    const preset = SCENE_PRESETS[presetKey];
    if (!preset) return;
    setProject((prev) => ({
      ...prev,
      presetId: presetKey,
      sceneHeading: preset.sceneHeading,
      characterAnchor: preset.characterAnchor,
      lookDevStyle: preset.lookDevStyle,
      aspectRatio: preset.aspectRatio,
      shots: preset.shots
    }));
    setSelectedShotId(preset.shots[0].id);
    onNotify(locale === 'fa' ? 'سکانس نمونه بارگذاری شد' : 'Scene preset loaded');
  };

  const updateShot = (patch: Partial<StoryboardShot>) => {
    if (!activeShot) return;
    setProject((prev) => ({
      ...prev,
      shots: prev.shots.map((s) => (s.id === activeShot.id ? { ...s, ...patch } : s))
    }));
  };

  const addShot = () => {
    const last = project.shots[project.shots.length - 1];
    const nextNum = project.shots.length + 1;
    const newShot: StoryboardShot = {
      id: `shot-${Date.now()}`,
      title: `Camera Beat ${String(nextNum).padStart(2, '0')}`,
      actionBeat:
        'Follow-up coverage shot continuing the scene tension with tight visual reaction.',
      cameraUnit: last?.cameraUnit === 'CAM A' ? 'CAM B' : 'CAM A',
      shotSize: last?.shotSize === 'WS' ? 'MS' : last?.shotSize === 'MS' ? 'CU' : 'OTS',
      focalLength: last?.focalLength === '24mm' ? '50mm' : '85mm',
      movement: 'Slow Dolly In',
      angle: 'Eye Level',
      durationSec: 3.5,
      subjectCount: 1,
      inheritPrevContinuity: true,
      screenDirection: last?.screenDirection ?? 'L->R',
      lightingMood: last?.lightingMood ?? 'warm-tungsten'
    };
    setProject((prev) => ({ ...prev, shots: [...prev.shots, newShot] }));
    setSelectedShotId(newShot.id);
    onNotify(locale === 'fa' ? 'شات جدید به زنجیره اضافه شد' : 'New chained shot added');
  };

  const removeShot = (id: string) => {
    if (project.shots.length <= 1) return;
    const nextShots = project.shots.filter((s) => s.id !== id);
    setProject((prev) => ({ ...prev, shots: nextShots }));
    if (selectedShotId === id) {
      setSelectedShotId(nextShots[0].id);
    }
  };

  const moveShot = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= project.shots.length) return;
    const next = [...project.shots];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    setProject((prev) => ({ ...prev, shots: next }));
  };

  const copyPrompt = async (text: string) => {
    await navigator.clipboard.writeText(text);
    onNotify(locale === 'fa' ? 'پرامپت در کلیپ‌بورد کپی شد' : 'Prompt copied to clipboard');
  };

  return (
    <div className="space-y-6">
      {/* Global Scene & Continuity Lock Bar */}
      <section className="bg-[#171B24] border border-[#293244] rounded-lg p-5 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#7F8BA3]">
              <span className="text-[#46D3F6] font-medium">
                {locale === 'fa' ? 'شبیه‌ساز استوری‌بورد چنددوربینه' : 'Multi-Camera Storyboard Lab'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {project.shots.length} {locale === 'fa' ? 'شات' : 'shots'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{totalRuntime.toFixed(1)}s</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{project.aspectRatio}</span>
            </div>
            <h2 className="text-lg font-semibold text-[#EDF0F7]">
              {locale === 'fa'
                ? 'طراحی قاب‌بندی چنددوربینه و زنجیره‌سازی پرامپت پیش‌تولید'
                : 'Multi-Camera Pre-Production Framing & Prompt-Chaining Simulator'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={addShot}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#181E2A] hover:bg-[#222A3B] border border-[#293244] text-[#EDF0F7] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{locale === 'fa' ? 'افزودن شات' : 'Add Shot'}</span>
            </button>
            <button
              type="button"
              onClick={() => setBatchExportOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md brand-gradient-bg text-[#0B0E14] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileJson2 className="w-3.5 h-3.5" />
              <span>
                {locale === 'fa'
                  ? 'خروجی دسته‌ای ComfyUI و Midjourney'
                  : 'Export ComfyUI & Midjourney Batch'}
              </span>
            </button>
          </div>
        </div>

        {/* Scene Presets + Aspect Ratio + Guides */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#1E2533]">
          <div className="flex flex-wrap items-center gap-1.5">
            {Object.entries(SCENE_PRESETS).map(([key, preset]) => (
              <button
                key={key}
                type="button"
                onClick={() => applyPreset(key)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  project.presetId === key
                    ? 'bg-[#222A3B] text-[#7CE0FA] border border-[#46D3F6]/40'
                    : 'bg-[#0E121A] text-[#9CA6BA] hover:text-[#EDF0F7] border border-[#1E2533]'
                }`}
              >
                {locale === 'fa' ? preset.labelFa : preset.labelEn}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center p-0.5 bg-[#11141A] border border-[#293244] rounded-md">
              {(['2.39:1', '16:9', '4:3', '9:16'] as AspectRatio[]).map((ratio) => (
                <button
                  key={ratio}
                  type="button"
                  onClick={() => setProject((p) => ({ ...p, aspectRatio: ratio }))}
                  className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    project.aspectRatio === ratio
                      ? 'bg-[#181E2A] text-[#46D3F6]'
                      : 'text-[#7F8BA3] hover:text-[#EDF0F7]'
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setProject((p) => ({ ...p, showGuides: !p.showGuides }))}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                project.showGuides
                  ? 'bg-[#181E2A] border-[#46D3F6]/40 text-[#EDF0F7]'
                  : 'bg-[#11141A] border-[#293244] text-[#7F8BA3]'
              }`}
            >
              <Grid2x2 className="w-3.5 h-3.5" />
              <span>{locale === 'fa' ? 'خطوط یک‌سوم' : 'Thirds Grid'}</span>
            </button>
          </div>
        </div>

        {/* Global Continuity Inputs (Propagated into every shot's prompt chain) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
          <div className="space-y-1">
            <label className="block text-[11px] text-[#7F8BA3] font-medium">
              {locale === 'fa' ? 'سرصحنه (Slugline)' : 'Scene Slugline'}
            </label>
            <input
              type="text"
              dir="ltr"
              value={project.sceneHeading}
              onChange={(e) => setProject((p) => ({ ...p, sceneHeading: e.target.value }))}
              className="w-full bg-[#11141A] border border-[#293244] focus:border-[#46D3F6] rounded-md px-3 py-2 text-xs font-mono text-[#EDF0F7] outline-none"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-[11px] text-[#7F8BA3] font-medium">
              {locale === 'fa' ? 'قفل کاراکتر / توکن LoRA' : 'Global Character Anchor / LoRA Token'}
            </label>
            <input
              type="text"
              dir="ltr"
              value={project.characterAnchor}
              onChange={(e) => setProject((p) => ({ ...p, characterAnchor: e.target.value }))}
              className="w-full bg-[#11141A] border border-[#293244] focus:border-[#46D3F6] rounded-md px-3 py-2 text-xs font-mono text-[#EDF0F7] outline-none"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-[11px] text-[#7F8BA3] font-medium">
              {locale === 'fa' ? 'استایل نور و فیلم (LookDev)' : 'Global LookDev & Lighting Stock'}
            </label>
            <input
              type="text"
              dir="ltr"
              value={project.lookDevStyle}
              onChange={(e) => setProject((p) => ({ ...p, lookDevStyle: e.target.value }))}
              className="w-full bg-[#11141A] border border-[#293244] focus:border-[#46D3F6] rounded-md px-3 py-2 text-xs font-mono text-[#EDF0F7] outline-none"
            />
          </div>
        </div>
      </section>

      {/* Prompt-Chain Lineage Strip */}
      <div
        dir="ltr"
        className="bg-[#0F131B] border border-[#293244] rounded-lg px-4 py-3 overflow-x-auto flex items-center gap-2 text-xs font-mono"
      >
        <span className="text-[#46D3F6] shrink-0">Golden Look</span>
        {project.shots.map((s, idx) => {
          const isSelected = activeShot?.id === s.id;
          return (
            <div key={s.id} className="inline-flex items-center gap-2 shrink-0">
              <span className={s.inheritPrevContinuity ? 'text-[#46D3F6]' : 'text-[#3A455C]'}>
                {s.inheritPrevContinuity ? '==>' : '-->'}
              </span>
              <button
                type="button"
                onClick={() => setSelectedShotId(s.id)}
                className={`px-2.5 py-1 rounded border transition-colors cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#1C2333] border-[#46D3F6] text-[#EDF0F7]'
                    : 'bg-[#171B24] border-[#293244] text-[#9CA6BA] hover:text-[#EDF0F7]'
                }`}
              >
                {`S${String(idx + 1).padStart(2, '0')} ${s.cameraUnit} ${s.shotSize} ${s.focalLength}`}
              </button>
            </div>
          );
        })}
      </div>

      {/* Multi-Camera Storyboard Visual Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {project.shots.map((shot, idx) => {
          const isSelected = activeShot?.id === shot.id;
          return (
            <div
              key={shot.id}
              onClick={() => setSelectedShotId(shot.id)}
              className={`bg-[#171B24] rounded-lg border transition-colors flex flex-col justify-between cursor-pointer ${
                isSelected
                  ? 'border-[#46D3F6] bg-[#161C28]'
                  : 'border-[#293244] hover:border-[#36435C]'
              }`}
            >
              <div>
                <ShotFrameSvg
                  shot={shot}
                  aspectRatio={project.aspectRatio}
                  showGuides={project.showGuides}
                  shotIndex={idx}
                />

                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#7F8BA3]">
                    <span className="font-mono text-[#46D3F6]">
                      S{String(idx + 1).padStart(2, '0')} · {shot.cameraUnit} · {shot.screenDirection}
                    </span>
                    <span className="font-mono">
                      {shot.inheritPrevContinuity && idx > 0
                        ? `<- S${String(idx).padStart(2, '0')}`
                        : 'Master Lock'}
                    </span>
                  </div>

                  <h3 className="text-sm font-semibold text-[#EDF0F7] truncate">{shot.title}</h3>
                  <p className="text-xs text-[#9CA6BA] leading-relaxed line-clamp-2" dir="ltr">
                    {shot.actionBeat}
                  </p>
                </div>
              </div>

              <div
                className="px-4 py-2.5 border-t border-[#1E2533] flex items-center justify-between gap-2"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveShot(idx, -1)}
                    aria-label="Move shot earlier"
                    className="p-1.5 rounded text-[#7F8BA3] hover:text-[#EDF0F7] hover:bg-[#1C2333] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                  >
                    {locale === 'fa' ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    disabled={idx === project.shots.length - 1}
                    onClick={() => moveShot(idx, 1)}
                    aria-label="Move shot later"
                    className="p-1.5 rounded text-[#7F8BA3] hover:text-[#EDF0F7] hover:bg-[#1C2333] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                  >
                    {locale === 'fa' ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {shot.subjectCount === 2 && (
                    <span className="text-[11px] text-[#D97706] font-mono">2-Shot Guard</span>
                  )}
                  <button
                    type="button"
                    disabled={project.shots.length <= 1}
                    onClick={() => removeShot(shot.id)}
                    aria-label="Delete shot"
                    className="p-1.5 rounded text-[#7F8BA3] hover:text-[#EF4444] hover:bg-[#1C2333] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Active Shot Camera Rig Editor + 3-Stage Live Prompt Chain */}
      {activeShot && chainedPrompts && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Shot Framing Controls */}
          <div className="lg:col-span-5 bg-[#171B24] border border-[#293244] rounded-lg p-5 space-y-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#1E2533]">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-[#46D3F6]" />
                <h3 className="text-sm font-semibold text-[#EDF0F7]">
                  {locale === 'fa'
                    ? `تنظیمات دوربین شات S${String(selectedIndex + 1).padStart(2, '0')}`
                    : `Shot S${String(selectedIndex + 1).padStart(2, '0')} Camera Rig`}
                </h3>
              </div>
              <span className="text-xs font-mono text-[#7F8BA3]">{activeShot.cameraUnit}</span>
            </div>

            <div className="space-y-3">
              <div className="space-y-1">
                <label className="block text-[11px] text-[#9CA6BA]">
                  {locale === 'fa' ? 'عنوان شات' : 'Shot Title'}
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={activeShot.title}
                  onChange={(e) => updateShot({ title: e.target.value })}
                  className="w-full bg-[#11141A] border border-[#293244] focus:border-[#46D3F6] rounded-md px-3 py-2 text-xs text-[#EDF0F7] outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] text-[#9CA6BA]">
                  {locale === 'fa' ? 'اکشن و حرکت صحنه (انگلیسی برای پرامپت)' : 'Action Beat & Blocking'}
                </label>
                <textarea
                  rows={3}
                  dir="ltr"
                  value={activeShot.actionBeat}
                  onChange={(e) => updateShot({ actionBeat: e.target.value })}
                  className="w-full bg-[#11141A] border border-[#293244] focus:border-[#46D3F6] rounded-md px-3 py-2 text-xs text-[#EDF0F7] outline-none resize-none leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-[11px] text-[#9CA6BA]">
                    {locale === 'fa' ? 'واحد دوربین' : 'Camera Unit'}
                  </label>
                  <select
                    value={activeShot.cameraUnit}
                    onChange={(e) => updateShot({ cameraUnit: e.target.value as CameraUnit })}
                    className="w-full bg-[#11141A] border border-[#293244] rounded-md px-2.5 py-2 text-xs font-mono text-[#EDF0F7] outline-none"
                  >
                    {(['CAM A', 'CAM B', 'CAM C', 'STEADICAM'] as CameraUnit[]).map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] text-[#9CA6BA]">
                    {locale === 'fa' ? 'نما (Shot Size)' : 'Shot Size'}
                  </label>
                  <select
                    value={activeShot.shotSize}
                    onChange={(e) => updateShot({ shotSize: e.target.value as ShotSize })}
                    className="w-full bg-[#11141A] border border-[#293244] rounded-md px-2.5 py-2 text-xs font-mono text-[#EDF0F7] outline-none"
                  >
                    {(['EWS', 'WS', 'MS', 'OTS', 'CU', 'ECU'] as ShotSize[]).map((sz) => (
                      <option key={sz} value={sz}>
                        {sz}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] text-[#9CA6BA]">
                    {locale === 'fa' ? 'لنز (Focal Length)' : 'Focal Length'}
                  </label>
                  <select
                    value={activeShot.focalLength}
                    onChange={(e) => updateShot({ focalLength: e.target.value as FocalLength })}
                    className="w-full bg-[#11141A] border border-[#293244] rounded-md px-2.5 py-2 text-xs font-mono text-[#EDF0F7] outline-none"
                  >
                    {(['24mm', '35mm', '50mm', '85mm', '135mm'] as FocalLength[]).map((fl) => (
                      <option key={fl} value={fl}>
                        {fl}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] text-[#9CA6BA]">
                    {locale === 'fa' ? 'زاویه دوربین' : 'Camera Angle'}
                  </label>
                  <select
                    value={activeShot.angle}
                    onChange={(e) => updateShot({ angle: e.target.value as CameraAngle })}
                    className="w-full bg-[#11141A] border border-[#293244] rounded-md px-2.5 py-2 text-xs font-mono text-[#EDF0F7] outline-none"
                  >
                    {(['Eye Level', 'Low Angle', 'High Angle', 'Dutch Tilt'] as CameraAngle[]).map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] text-[#9CA6BA]">
                    {locale === 'fa' ? 'حرکت دوربین' : 'Camera Motion'}
                  </label>
                  <select
                    value={activeShot.movement}
                    onChange={(e) => updateShot({ movement: e.target.value as CameraMovement })}
                    className="w-full bg-[#11141A] border border-[#293244] rounded-md px-2.5 py-2 text-xs font-mono text-[#EDF0F7] outline-none"
                  >
                    {(
                      ['Static', 'Slow Dolly In', 'Tracking Left', 'Pan Right', 'Crane Up', 'Handheld Push'] as CameraMovement[]
                    ).map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] text-[#9CA6BA]">
                    {locale === 'fa' ? 'تم نورپردازی' : 'Lighting Mood'}
                  </label>
                  <select
                    value={activeShot.lightingMood}
                    onChange={(e) =>
                      updateShot({ lightingMood: e.target.value as StoryboardShot['lightingMood'] })
                    }
                    className="w-full bg-[#11141A] border border-[#293244] rounded-md px-2.5 py-2 text-xs font-mono text-[#EDF0F7] outline-none"
                  >
                    <option value="warm-tungsten">Warm Tungsten</option>
                    <option value="cool-noir">Cool Rain Noir</option>
                    <option value="golden-dusk">Golden Dusk</option>
                    <option value="sodium-night">Sodium Night</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-1">
                <div className="space-y-1">
                  <label className="block text-[11px] text-[#9CA6BA]">
                    {locale === 'fa' ? 'مدت (ثانیه)' : 'Duration (s)'}
                  </label>
                  <input
                    type="number"
                    min={1.5}
                    max={10}
                    step={0.5}
                    value={activeShot.durationSec}
                    onChange={(e) =>
                      updateShot({ durationSec: Math.max(1, Math.min(10, Number(e.target.value) || 3)) })
                    }
                    className="w-full bg-[#11141A] border border-[#293244] rounded-md px-2.5 py-1.5 text-xs font-mono tabular-nums text-[#EDF0F7] outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] text-[#9CA6BA]">
                    {locale === 'fa' ? 'تعداد کاراکتر' : 'Actors'}
                  </label>
                  <select
                    value={activeShot.subjectCount}
                    onChange={(e) => updateShot({ subjectCount: Number(e.target.value) as 1 | 2 })}
                    className="w-full bg-[#11141A] border border-[#293244] rounded-md px-2.5 py-1.5 text-xs font-mono text-[#EDF0F7] outline-none"
                  >
                    <option value={1}>1 Actor</option>
                    <option value={2}>2 Actors (OTS/Two-Shot)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] text-[#9CA6BA]">
                    {locale === 'fa' ? 'جهت خط ۱۸۰' : '180° Axis'}
                  </label>
                  <select
                    value={activeShot.screenDirection}
                    onChange={(e) =>
                      updateShot({
                        screenDirection: e.target.value as StoryboardShot['screenDirection']
                      })
                    }
                    className="w-full bg-[#11141A] border border-[#293244] rounded-md px-2.5 py-1.5 text-xs font-mono text-[#EDF0F7] outline-none"
                  >
                    <option value="L->R">L-&gt;R</option>
                    <option value="R->L">R-&gt;L</option>
                    <option value="Center">Center</option>
                  </select>
                </div>
              </div>

              <label className="flex items-center gap-2.5 pt-2 text-xs text-[#C7D0E0] cursor-pointer">
                <input
                  type="checkbox"
                  checked={activeShot.inheritPrevContinuity}
                  onChange={(e) => updateShot({ inheritPrevContinuity: e.target.checked })}
                  className="accent-[#46D3F6] w-4 h-4 rounded cursor-pointer"
                />
                <span>
                  {locale === 'fa'
                    ? 'زنجیره‌سازی پیوستگی نور، لباس و فریم پایانی از شات قبلی'
                    : 'Chain lighting, wardrobe & end-frame reference from previous shot'}
                </span>
              </label>
            </div>
          </div>

          {/* 3-Stage Live Prompt Chain Output */}
          <div className="lg:col-span-7 bg-[#171B24] border border-[#293244] rounded-lg p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#1E2533]">
              <div className="flex items-center gap-2">
                <Link2 className="w-4 h-4 text-[#46D3F6]" />
                <h3 className="text-sm font-semibold text-[#EDF0F7]">
                  {locale === 'fa'
                    ? `زنجیره پرامپت ۳ مرحله‌ای برای شات S${String(selectedIndex + 1).padStart(2, '0')}`
                    : `Live 3-Stage Prompt Chain — Shot S${String(selectedIndex + 1).padStart(2, '0')}`}
                </h3>
              </div>

              <select
                aria-label="Target Pipeline Engine"
                value={project.chainTarget}
                onChange={(e) =>
                  setProject((p) => ({ ...p, chainTarget: e.target.value as ChainTarget }))
                }
                className="bg-[#11141A] border border-[#293244] rounded-md px-2.5 py-1.5 text-xs font-mono text-[#EDF0F7] outline-none"
                dir="ltr"
              >
                <option value="stills-i2v">Stills (Flux/MJ) -&gt; Kling / Seedance I2V</option>
                <option value="blender-comfyui">Blender MCP -&gt; ComfyUI ControlNet / Wan</option>
                <option value="ltx-dramacanvas">LTX Studio / DramaCanvas MCP</option>
              </select>
            </div>

            {/* Stage 1: Still Keyframe Prompt */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#46D3F6]">
                  01. {locale === 'fa' ? 'پرامپت فریم ثابت (Stills First · Flux LoRA / Midjourney)' : 'Locked Still Keyframe Prompt (Flux LoRA / Midjourney)'}
                </span>
                <button
                  type="button"
                  onClick={() => copyPrompt(chainedPrompts.stillPrompt)}
                  className="inline-flex items-center gap-1 text-xs text-[#9CA6BA] hover:text-[#EDF0F7] cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{locale === 'fa' ? 'کپی' : 'Copy'}</span>
                </button>
              </div>
              <pre
                dir="ltr"
                className="bg-[#11141A] border border-[#293244] rounded-md p-3.5 text-xs font-mono text-[#D2DAE8] whitespace-pre-wrap break-words leading-relaxed"
              >
                {chainedPrompts.stillPrompt}
              </pre>
            </div>

            {/* Stage 2: Blender / ComfyUI ControlNet Spec */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#9CA6BA]">
                  02. {locale === 'fa' ? 'مشخصات دوربین Blender MCP و نود ComfyUI ControlNet' : 'Blender MCP Camera & ComfyUI ControlNet Payload'}
                </span>
                <button
                  type="button"
                  onClick={() => copyPrompt(chainedPrompts.blenderComfySpec)}
                  className="inline-flex items-center gap-1 text-xs text-[#9CA6BA] hover:text-[#EDF0F7] cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{locale === 'fa' ? 'کپی JSON' : 'Copy JSON'}</span>
                </button>
              </div>
              <pre
                dir="ltr"
                className="bg-[#11141A] border border-[#293244] rounded-md p-3.5 text-xs font-mono text-[#9CA6BA] overflow-x-auto leading-relaxed"
              >
                {chainedPrompts.blenderComfySpec}
              </pre>
            </div>

            {/* Stage 3: I2V Motion Handoff Prompt */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#22C55E] inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    03. {locale === 'fa' ? 'پرامپت حرکتی I2V و انتقال به شات بعدی' : 'Image-to-Video (I2V) Motion & Next-Shot Handoff'}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => copyPrompt(chainedPrompts.i2vPrompt)}
                  className="inline-flex items-center gap-1 text-xs text-[#9CA6BA] hover:text-[#EDF0F7] cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{locale === 'fa' ? 'کپی' : 'Copy'}</span>
                </button>
              </div>
              <pre
                dir="ltr"
                className="bg-[#11141A] border border-[#293244] rounded-md p-3.5 text-xs font-mono text-[#EDF0F7] whitespace-pre-wrap break-words leading-relaxed"
              >
                {chainedPrompts.i2vPrompt}
              </pre>
            </div>
          </div>
        </section>
      )}

      <AnimatePresence>
        {batchExportOpen && (
          <StoryboardBatchExportModal
            locale={locale}
            project={project}
            onClose={() => setBatchExportOpen(false)}
            onNotify={onNotify}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
