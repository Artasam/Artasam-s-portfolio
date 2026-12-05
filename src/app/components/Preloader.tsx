import { useEffect, useRef, useState } from 'react';

// Exact Artasam neural "A" logo matching Logo.tsx & uploaded reference
function NeuralLogoMark({
  className = 'w-full h-full',
  variant = 'mint',
  includeCrossbarAndNodes = true,
}: {
  className?: string;
  variant?: 'mint' | 'white';
  includeCrossbarAndNodes?: boolean;
}) {
  const strokeMain = variant === 'mint' ? '#9be3d6' : '#ffffff';
  const strokeBar = variant === 'mint' ? '#20bfa8' : '#9be3d6';

  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {/* Main "A" geometric outline */}
      <path
        d="M50 15 L85 85 H70 L50 40 L30 85 H15 L50 15Z"
        fill="none"
        stroke={strokeMain}
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      {includeCrossbarAndNodes && (
        <>
          <path
            d="M35 70 H65"
            stroke={strokeBar}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M50 15 L50 40"
            stroke={strokeMain}
            strokeOpacity="0.65"
            strokeWidth="1.8"
            strokeDasharray="2 4"
          />
          <circle cx="50" cy="15" r="3.6" fill="#ffffff" />
          <circle cx="15" cy="85" r="3.6" fill="#ffffff" />
          <circle cx="85" cy="85" r="3.6" fill="#ffffff" />
          <circle cx="50" cy="40" r="3.6" fill="#ffffff" />
        </>
      )}
    </svg>
  );
}

// Exact same coordinates as viewBox="0 0 100 100" centered around (50, 50)
const PORTAL_VERTICES: ReadonlyArray<[number, number]> = [
  [0, -35], // (50, 15)
  [35, 35], // (85, 85)
  [20, 35], // (70, 85)
  [0, -10], // (50, 40)
  [-20, 35], // (30, 85)
  [-35, 35], // (15, 85)
];

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeZoomExpo(t: number): number {
  return t === 0 ? 0 : Math.pow(2, 9.5 * t - 9.5);
}

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const backdropRef = useRef<HTMLDivElement>(null);
  const tintRef = useRef<HTMLDivElement>(null);
  const dialRef = useRef<HTMLDivElement>(null);
  const sweepCircleRef = useRef<SVGCircleElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const outlineWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const t = setTimeout(() => setVisible(false), 250);
      return () => clearTimeout(t);
    }

    const CIRC = 2 * Math.PI * 76.5;
    if (sweepCircleRef.current) {
      sweepCircleRef.current.style.strokeDasharray = `${CIRC}`;
      sweepCircleRef.current.style.strokeDashoffset = `${CIRC}`;
    }

    const SWEEP_END = 900;
    const DIAL_FADE_END = 1120;
    const ZOOM_START = 1020;
    const TOTAL = 2250;

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const backdrop = backdropRef.current;
      const tint = tintRef.current;
      const dial = dialRef.current;
      const sweep = sweepCircleRef.current;
      const logo = logoWrapRef.current;
      const outline = outlineWrapRef.current;

      if (!backdrop) return;

      const baseScale = window.innerWidth >= 640 ? 0.72 : 0.6;

      // 1. Dotted donut radial sweep (0 -> 900ms)
      if (sweep) {
        const p = Math.min(1, Math.max(0, elapsed / SWEEP_END));
        sweep.style.strokeDashoffset = `${CIRC * (1 - easeInOutCubic(p))}`;
      }

      // 2. Dial & wordmark fade (fade in 0..140ms, fade out 850..1120ms)
      if (dial) {
        if (elapsed < 140) {
          dial.style.opacity = `${elapsed / 140}`;
        } else if (elapsed < 850) {
          dial.style.opacity = '1';
        } else if (elapsed <= DIAL_FADE_END) {
          dial.style.opacity = `${Math.max(0, 1 - (elapsed - 850) / (DIAL_FADE_END - 850))}`;
        } else {
          dial.style.opacity = '0';
        }
      }

      // 3. Exact 1:1 Lockstep Zoom-Through (1020ms -> 2250ms)
      if (elapsed < ZOOM_START) {
        backdrop.style.clipPath = 'none';
        backdrop.style.opacity = '1';
        if (tint) tint.style.opacity = '1';
        if (logo) {
          logo.style.transform = `translate3d(0, 0, 0) scale(${baseScale / 2})`;
          logo.style.opacity = '1';
        }
        if (outline) {
          outline.style.transform = `translate3d(0, 0, 0) scale(${baseScale / 2})`;
          outline.style.opacity = '0';
        }
      } else {
        const zp = Math.min(1, (elapsed - ZOOM_START) / (TOTAL - ZOOM_START));
        const zoomScale = baseScale + easeZoomExpo(zp) * 125;
        const pivotY = -22 * Math.min(1, zp * 2.2);
        const shiftY = -pivotY * zoomScale;

        // Smoothly lift teal veil inside the cutout so portal opens naturally as it zooms
        if (tint) {
          tint.style.opacity = `${Math.max(0, 1 - zp * 2.4)}`;
        }

        // Exact 1:1 transform on neural logo (200px SVG = 2x viewBox, so scale = zoomScale / 2)
        const lockedTransform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(${(zoomScale / 2).toFixed(4)})`;

        if (logo) {
          logo.style.transform = lockedTransform;
          // Crossbar + nodes fade gracefully once zoomed past ~3.5x so Hero shows cleanly
          logo.style.opacity = `${Math.max(0, 1 - zp * 2.8)}`;
        }

        if (outline) {
          outline.style.transform = lockedTransform;
          // Fade crisp edge out by zp=0.55 so stroke never thickens/blurs at high zoom on mobile
          outline.style.opacity = `${Math.max(0, 0.9 * (1 - zp / 0.55))}`;
        }

        // Hardware-accelerated evenodd polygon hole locked to the exact same coordinates
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        const points = PORTAL_VERTICES.map(([vx, vy]) => {
          const px = cx + vx * zoomScale;
          const py = cy + (vy - pivotY) * zoomScale;
          return `${px.toFixed(1)}px ${py.toFixed(1)}px`;
        });

        backdrop.style.clipPath = `polygon(evenodd, 0px 0px, 100% 0px, 100% 100%, 0px 100%, 0px 0px, ${points.join(', ')}, ${points[0]})`;

        if (zp > 0.84) {
          backdrop.style.opacity = `${Math.max(0, 1 - (zp - 0.84) / 0.16)}`;
        }
      }

      if (elapsed < TOTAL) {
        rafId = requestAnimationFrame(tick);
      } else {
        setVisible(false);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Loading Artasam Portfolio"
      className="fixed inset-0 z-[100] pointer-events-none select-none overflow-hidden"
    >
      {/* Solid deep-teal veil inside portal that fades as logo opens */}
      <div
        ref={tintRef}
        className="absolute inset-0 will-change-opacity"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, #1c5052 0%, #134143 52%, #0d3234 100%)',
        }}
      />

      {/* Hardware-accelerated outer backdrop punched open by exact "A" polygon */}
      <div
        ref={backdropRef}
        className="absolute inset-0 will-change-[clip-path,opacity]"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, #1c5052 0%, #134143 52%, #0d3234 100%)',
        }}
      />

      {/* Dotted Donut Ring Sweep + Wordmark Lockup */}
      <div
        ref={dialRef}
        style={{ opacity: 0 }}
        className="absolute inset-0 flex items-center justify-center will-change-opacity"
      >
        <div className="relative w-52 h-52 sm:w-64 sm:h-64 flex items-center justify-center">
          <svg viewBox="0 0 220 220" className="w-full h-full">
            <circle
              ref={sweepCircleRef}
              cx="110"
              cy="110"
              r="76.5"
              fill="none"
              stroke="rgba(189, 211, 211, 0.28)"
              strokeWidth="51"
              transform="rotate(-90 110 110)"
            />
            <circle
              cx="110"
              cy="110"
              r="102"
              fill="none"
              stroke="rgba(189, 211, 211, 0.72)"
              strokeWidth="1.2"
              strokeDasharray="1.4 3.2"
            />
            <circle
              cx="110"
              cy="110"
              r="51"
              fill="none"
              stroke="rgba(189, 211, 211, 0.72)"
              strokeWidth="1.2"
              strokeDasharray="1.4 3.2"
            />
          </svg>

          {/* Brand Lockup */}
          <div className="absolute top-full mt-5 left-1/2 -translate-x-1/2 whitespace-nowrap flex items-center gap-3">
            <NeuralLogoMark className="w-8 h-8 shrink-0" variant="white" />
            <div className="text-left leading-none">
              <div className="font-display font-bold text-[22px] sm:text-[25px] tracking-[0.04em] uppercase text-white">
                Artasam
              </div>
              <div className="font-mono text-[10px] tracking-[0.34em] uppercase text-[#bdd3d3] mt-1">
                Built For Scale
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 1:1 Lockstep Neural "A" Logo (200x200 base = 2x viewBox for crisp scaling) */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          ref={logoWrapRef}
          className="w-[200px] h-[200px] shrink-0 will-change-transform"
        >
          <NeuralLogoMark variant="mint" includeCrossbarAndNodes />
        </div>
      </div>

      {/* 1:1 Lockstep Outer "A" Portal Edge Highlight */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          ref={outlineWrapRef}
          style={{ opacity: 0 }}
          className="w-[200px] h-[200px] shrink-0 will-change-transform"
        >
          <NeuralLogoMark variant="mint" includeCrossbarAndNodes={false} />
        </div>
      </div>
    </div>
  );
}
