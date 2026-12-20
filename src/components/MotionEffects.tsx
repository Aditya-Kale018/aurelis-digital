import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { LazyThreeLogo } from './LazyThreeLogo';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Subtle 3D perspective tilt on hover for cards and image frames.
 * Disabled automatically on touch devices or when prefers-reduced-motion is set.
 */
export function Tilt3D({
  children,
  className = '',
  maxTilt = 3.5,
}: {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(900px) rotateX(0deg) rotateY(0deg)');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    setEnabled(fine && !prefersReducedMotion());
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const py = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    const rx = (-py * maxTilt * 2).toFixed(2);
    const ry = (px * maxTilt * 2).toFixed(2);
    setTransform(`perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`);
  };

  const handleMouseLeave = () => {
    if (!enabled) return;
    setTransform('perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)');
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        enabled
          ? {
              transform,
              transition: 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1)',
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className={className}
    >
      {children}
    </div>
  );
}

/**
 * Scroll-triggered heading wrapper with subtle 3D perspective entrance.
 */
export function PerspectiveHeading({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transform: visible
          ? 'perspective(900px) rotateX(0deg) translateY(0px)'
          : 'perspective(900px) rotateX(8deg) translateY(14px)',
        opacity: visible ? 1 : 0.05,
        transition: 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease',
      }}
      className={className}
    >
      {children}
    </div>
  );
}

/**
 * Solid-color scrolling studio ticker strip (zero gradients).
 */
export function EditorialMarquee({
  items,
}: {
  items: string[];
}) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(prefersReducedMotion());
  }, []);

  const repeated = [...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="no-print overflow-hidden border-y-2 border-[#0B0B1A] bg-purple py-3.5 text-white"
    >
      <div
        className={`flex w-max items-center gap-8 whitespace-nowrap ${
          reduced ? '' : 'animate-[aurelis-marquee_28s_linear_infinite]'
        }`}
      >
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-8">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-white">
              {label}
            </span>
            <span className="h-2 w-2 rounded-full bg-[#FAF9F6]" />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Desktop-only bold purple cursor element that expands over interactive items.
 */
export function CustomCursor() {
  const [active, setActive] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (!fine || prefersReducedMotion()) return;
    setActive(true);

    const onMove = (e: MouseEvent | globalThis.MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, [role="tab"], input, select, textarea, summary'),
      );
      setHovering(interactive);
    };

    const onLeave = () => setPos({ x: -100, y: -100 });

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!active || pos.x < 0) return null;

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed left-0 top-0 z-[100] hidden md:block"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${
          hovering ? 1.8 : 1
        })`,
        transition: 'transform 140ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <div
        className={`rounded-full border-2 transition-colors duration-150 ${
          hovering
            ? 'h-6 w-6 border-purple bg-purple/15'
            : 'h-4 w-4 border-purple bg-purple'
        }`}
      />
    </div>
  );
}

const INTRO_KEY = 'aurelis_intro_seen_v2';

const INTRO_PHASES = [
  'Websites',
  'Design Systems',
  'AI Workflows',
] as const;

/**
 * First-visit-per-session high-contrast 3D studio intro.
 * Uses flat solid color blocks (dark navy #0D0E1F, brand purple #623DF2,
 * warm off-white #FAF9F6) with zero gradients. Skippable anytime or via Esc,
 * and bypassed completely if prefers-reduced-motion is enabled.
 */
export function Intro3DOverlay() {
  const [show, setShow] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [phaseIdx, setPhaseIdx] = useState(0);

  const dismiss = () => {
    setExiting((prev) => {
      if (prev) return prev;
      window.setTimeout(() => setShow(false), 380);
      return true;
    });
  };

  useEffect(() => {
    if (prefersReducedMotion()) return;
    try {
      if (sessionStorage.getItem(INTRO_KEY)) return;
      sessionStorage.setItem(INTRO_KEY, '1');
      setShow(true);
    } catch {
      // sessionStorage unavailable; skip intro cleanly
    }
  }, []);

  useEffect(() => {
    if (!show) return;

    const start = performance.now();
    const duration = 1750;
    let rafId = 0;

    const tick = (now: number) => {
      const ratio = Math.min(1, (now - start) / duration);
      setProgress(Math.round(ratio * 100));
      setPhaseIdx(Math.min(INTRO_PHASES.length - 1, Math.floor(ratio * INTRO_PHASES.length)));
      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        dismiss();
      }
    };
    rafId = requestAnimationFrame(tick);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [show]);

  if (!show) return null;

  return (
    <div
      role="status"
      aria-label="Loading Aurelis Digital"
      className={`no-print fixed inset-0 z-[90] flex flex-col overflow-hidden transition-transform duration-300 ease-out ${
        exiting ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      {/* Top accent rail */}
      <div className="h-1.5 w-full shrink-0 bg-[#0B0B1A]">
        <div
          className="h-full bg-[#C4B5FD] transition-all duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Main split contrast stage */}
      <div className="grid flex-1 grid-cols-1 lg:grid-cols-12">
        {/* Dark Navy editorial brand panel */}
        <div className="relative flex flex-col justify-between bg-[#0D0E1F] p-8 text-[#FAF9F6] sm:p-12 lg:col-span-7 lg:p-16">
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C4B5FD]/40 bg-[#181830] px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#C4B5FD]">
              <span className="h-2 w-2 rounded-full bg-purple" />
              Pune · India
            </span>
            <span className="font-mono text-xs font-medium tracking-[0.22em] text-[#C2C8D8]">
              EST. STUDIO
            </span>
          </div>

          <div className="my-8 lg:my-0">
            <p className="editorial-kicker text-[#C4B5FD]">
              Digital Product &amp; AI Studio
            </p>
            <h2 className="mt-4 font-display text-5xl font-bold leading-[0.95] tracking-[-0.03em] text-white sm:text-7xl lg:text-8xl">
              AURELIS
              <span className="mt-1 block text-purple">DIGITAL</span>
            </h2>
            <p className="editorial-body mt-6 max-w-md text-[#C2C8D8]">
              Architectural precision in digital form. Built for unmistakable clarity and lasting trust.
            </p>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-6 border-t border-[#FAF9F6]/15 pt-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C2C8D8]">
                Active Capability
              </p>
              <p className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                {INTRO_PHASES[phaseIdx]}
              </p>
            </div>
            <div className="text-right">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C2C8D8]">
                Initializing
              </p>
              <p className="mt-1 font-mono text-4xl font-bold leading-none text-[#C4B5FD] sm:text-5xl">
                {String(progress).padStart(2, '0')}%
              </p>
            </div>
          </div>
        </div>

        {/* Vivid Brand Purple 3D showcase panel */}
        <div className="relative flex flex-col items-center justify-center border-t-2 border-[#0B0B1A] bg-purple p-8 sm:p-12 lg:col-span-5 lg:border-l-2 lg:border-t-0">
          {/* Geometric flat corner ticks */}
          <span
            aria-hidden="true"
            className="absolute left-6 top-6 h-5 w-5 border-l-2 border-t-2 border-white/70"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-6 right-6 h-5 w-5 border-b-2 border-r-2 border-white/70"
          />

          <div className="flex h-56 w-56 items-center justify-center rounded-[14px] border-2 border-[#0B0B1A] bg-[#0B0B1A]/15 p-4 shadow-[8px_8px_0px_#0B0B1A] sm:h-64 sm:w-64">
            <LazyThreeLogo mode="intro" onPurple className="h-full w-full" />
          </div>

          <p className="mt-6 rounded-full border border-white/35 bg-[#0B0B1A] px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white">
            Websites · Systems · AI
          </p>
        </div>
      </div>

      {/* Crisp warm off-white bottom control bar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-t-2 border-[#0B0B1A] bg-[#FAF9F6] px-6 py-4 text-[#0B0B1A] sm:px-12">
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-purple" />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#0B0B1A]">
            Loading studio experience
          </span>
        </div>

        <button
          type="button"
          onClick={dismiss}
          className="inline-flex min-h-[40px] items-center justify-center rounded-[6px] border-2 border-[#0B0B1A] bg-[#0B0B1A] px-5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:border-purple hover:bg-purple focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple focus-visible:ring-offset-2"
        >
          Skip intro →
        </button>
      </div>
    </div>
  );
}
