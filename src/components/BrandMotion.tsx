import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ReactNode, useState } from 'react';

export const BRAND_LOGO_HD_PATH = '/src/assets/images/cinemcp_brand_logo_hd_1797389607815.jpg';
export const HERO_STUDIO_CYVIO_PATH = '/src/assets/images/cinema_studio_cyan_violet_1797389610397.jpg';

const REEL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function BrandLogoMark({
  size = 'sm',
  className = ''
}: {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const dim =
    size === 'lg' ? 'w-14 h-14' : size === 'md' ? 'w-10 h-10' : 'w-8 h-8';

  if (imgFailed) {
    return (
      <span
        className={`${dim} rounded-lg bg-[#171B24] border border-[#293244] inline-flex items-center justify-center shrink-0 ${className}`}
      >
        <svg viewBox="0 0 32 32" className="w-5 h-5" aria-hidden="true">
          <defs>
            <linearGradient id="logo-fallback-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#46D3F6" />
              <stop offset="50%" stopColor="#6E8EF8" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <path
            d="M4 16h3l2-5 3 10 2-7 2 2h3"
            fill="none"
            stroke="url(#logo-fallback-grad)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon points="20,11 28,16 20,21" fill="url(#logo-fallback-grad)" />
        </svg>
      </span>
    );
  }

  return (
    <span
      className={`${dim} rounded-lg overflow-hidden border border-[#2C364C] bg-[#14171D] inline-flex items-center justify-center shrink-0 ${className}`}
    >
      <img
        src={BRAND_LOGO_HD_PATH}
        alt="CineMCP Atlas Logo"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover scale-110"
      />
    </span>
  );
}

/**
 * Logo-inspired SVG Audio-Visual Waveform Sweep that triggers along the top workspace seam
 * whenever the user switches primary views — echoing the cyan-cobalt-violet pulse in the logo.
 */
export function WaveformTransitionSeam({ transitionKey }: { transitionKey: string }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className="h-[1px] w-full bg-[#293244]" />;
  }

  return (
    <div className="relative h-5 w-full overflow-hidden pointer-events-none select-none" aria-hidden="true">
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-[#222938]" />
      <AnimatePresence mode="wait">
        <motion.svg
          key={transitionKey}
          viewBox="0 0 1200 24"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
          initial={{ opacity: 0.95 }}
          animate={{ opacity: [0.95, 0.85, 0.22] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: REEL_EASE }}
        >
          <defs>
            <linearGradient id="seam-wave-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#46D3F6" stopOpacity="0" />
              <stop offset="22%" stopColor="#46D3F6" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#6E8EF8" stopOpacity="1" />
              <stop offset="78%" stopColor="#8B5CF6" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d="M 0 12 L 410 12 L 428 12 L 438 6 L 448 18 L 460 3 L 474 21 L 488 5 L 500 17 L 512 10 L 524 12 L 1200 12"
            fill="none"
            stroke="url(#seam-wave-grad)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, pathOffset: 0 }}
            animate={{ pathLength: 1, pathOffset: 0 }}
            transition={{ duration: 0.42, ease: REEL_EASE }}
          />
        </motion.svg>
      </AnimatePresence>
    </div>
  );
}

/**
 * Directional play-momentum reel transition for top-level views.
 * Moves strictly via compositor properties (transform + opacity) and respects RTL/LTR axis.
 */
export function ReelViewTransition({
  viewKey,
  direction,
  isRtl,
  children
}: {
  viewKey: string;
  direction: number;
  isRtl: boolean;
  children: ReactNode;
}) {
  const prefersReduced = useReducedMotion();
  const axisSign = isRtl ? -1 : 1;
  const enterOffset = prefersReduced ? 0 : direction * 18 * axisSign;
  const exitOffset = prefersReduced ? 0 : -direction * 14 * axisSign;

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={viewKey}
        initial={{ opacity: 0, x: enterOffset, scale: prefersReduced ? 1 : 0.994 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: exitOffset, scale: prefersReduced ? 1 : 0.996 }}
        transition={{ duration: prefersReduced ? 0.01 : 0.22, ease: REEL_EASE }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/**
 * Lighter directional sub-tab transition for inner tabs (Tools Matrix, Storyboard Lab, Reddit, Pipelines).
 */
export function SubTabTransition({
  tabKey,
  children
}: {
  tabKey: string;
  children: ReactNode;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={tabKey}
        initial={{ opacity: 0, y: prefersReduced ? 0 : 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: prefersReduced ? 0 : -6 }}
        transition={{ duration: prefersReduced ? 0.01 : 0.18, ease: REEL_EASE }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/**
 * Ultra-subtle concentric arc linework motif echoing the grooved 'e' curves of the brand logo.
 * Pure decorative background geometry at low opacity — zero text interference.
 */
export function ConcentricGrooveBackdrop() {
  return (
    <svg
      viewBox="0 0 420 260"
      className="absolute -end-10 -bottom-10 w-[340px] h-[220px] pointer-events-none select-none opacity-25"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="groove-arc-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#46D3F6" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#6E8EF8" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      {[54, 70, 86, 102, 118, 134].map((r) => (
        <circle
          key={r}
          cx="290"
          cy="155"
          r={r}
          fill="none"
          stroke="url(#groove-arc-grad)"
          strokeWidth="1"
          strokeDasharray="240 90"
        />
      ))}
    </svg>
  );
}
