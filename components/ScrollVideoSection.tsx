'use client';

import { useEffect, useRef, useState } from 'react';

const TOTAL_FRAMES = 151;
// 550vh → 450vh of scroll travel ≈ 30px/frame on a 844px phone (nice and slow)
const SCROLL_HEIGHT = '550vh';

interface Scene {
  id: string;
  enter: number;    // progress when fade-in starts
  inFull: number;   // progress when fully visible
  outStart: number; // progress when fade-out starts
  exit: number;     // progress when fully gone
  eyebrow?: string;
  heading: string;
  sub?: string;
}

// Four text moments across the scroll animation
const SCENES: Scene[] = [
  {
    id: 'intro',
    enter: 0,
    inFull: 0.04,
    outStart: 0.16,
    exit: 0.23,
    heading: 'TEXTILE NAME',
    sub: 'A legacy of woven artistry',
  },
  {
    id: 'heritage',
    enter: 0.25,
    inFull: 0.31,
    outStart: 0.43,
    exit: 0.50,
    eyebrow: 'EST. 1952',
    heading: 'Woven with\nHeritage',
    sub: 'Three generations of saree craftsmanship',
  },
  {
    id: 'craft',
    enter: 0.52,
    inFull: 0.58,
    outStart: 0.68,
    exit: 0.75,
    eyebrow: 'HANDCRAFTED',
    heading: 'Each Thread\nTells a Story',
    sub: 'Sourced from the finest looms of Varanasi',
  },
  {
    id: 'collection',
    enter: 0.77,
    inFull: 0.83,
    outStart: 0.93,
    exit: 1.0,
    eyebrow: 'NEW COLLECTION',
    heading: 'Draped in\nElegance',
    sub: 'For the woman who carries tradition forward',
  },
];

// ─── Pure helpers (called inside RAF — defined at module level) ──────────────

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

function getOpacity(s: Scene, p: number): number {
  if (p < s.enter || p > s.exit) return 0;
  if (p <= s.inFull)
    return clamp((p - s.enter) / (s.inFull - s.enter), 0, 1);
  if (p >= s.outStart)
    return clamp(1 - (p - s.outStart) / (s.exit - s.outStart), 0, 1);
  return 1;
}

function getY(s: Scene, p: number): number {
  // enter: drift up from +28px; exit: drift away to -28px
  if (p < s.enter) return 28;
  if (p > s.exit) return -28;
  if (p <= s.inFull) {
    const t = clamp((p - s.enter) / (s.inFull - s.enter), 0, 1);
    return 28 * (1 - t);
  }
  if (p >= s.outStart) {
    const t = clamp((p - s.outStart) / (s.exit - s.outStart), 0, 1);
    return -28 * t;
  }
  return 0;
}

function frameSrc(i: number) {
  return `/scroll_images/ezgif-frame-${String(i + 1).padStart(3, '0')}.webp`;
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function ScrollVideoSection() {
  const containerRef    = useRef<HTMLDivElement>(null);
  const canvasRef       = useRef<HTMLCanvasElement>(null);
  const imagesRef       = useRef<(HTMLImageElement | null)[]>(Array(TOTAL_FRAMES).fill(null));
  const sceneEls        = useRef<(HTMLDivElement | null)[]>([]);
  const progressBarRef  = useRef<HTMLDivElement>(null);
  const rafRef          = useRef<number | null>(null);
  const lastFrameRef    = useRef(-1);
  const [firstLoaded, setFirstLoaded]  = useState(false);

  useEffect(() => {
    // ── draw one frame onto canvas ──
    function drawFrame(index: number) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const img = imagesRef.current[index];
      if (!img?.complete || !img.naturalWidth) return;
      if (canvas.width  !== img.naturalWidth)  canvas.width  = img.naturalWidth;
      if (canvas.height !== img.naturalHeight) canvas.height = img.naturalHeight;
      ctx.drawImage(img, 0, 0);
    }

    // ── preload all 151 frames in parallel ──
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = frameSrc(i);
      img.onload = () => {
        imagesRef.current[i] = img;
        if (i === 0) {
          drawFrame(0);
          setFirstLoaded(true);
        }
      };
    }

    // ── scroll handler (throttled to 1 RAF per paint tick) ──
    function handleScroll() {
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        const container = containerRef.current;
        if (!container) return;

        const rect      = container.getBoundingClientRect();
        const scrollable = container.offsetHeight - window.innerHeight;
        const progress  = clamp(-rect.top / scrollable, 0, 1);
        const frameIdx  = Math.min(TOTAL_FRAMES - 1, Math.floor(progress * TOTAL_FRAMES));

        // canvas
        if (frameIdx !== lastFrameRef.current) {
          lastFrameRef.current = frameIdx;
          drawFrame(frameIdx);
        }

        // text scenes — direct DOM, no React re-render
        SCENES.forEach((scene, i) => {
          const el = sceneEls.current[i];
          if (!el) return;
          el.style.opacity   = String(getOpacity(scene, progress));
          el.style.transform = `translateY(${getY(scene, progress)}px)`;
        });

        // progress bar
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${progress})`;
        }
      });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    drawFrame(0); // draw cached frame 0 immediately if available

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      style={{ height: SCROLL_HEIGHT }}
      className="relative"
      aria-label="Brand story"
    >
      {/* ── sticky full-screen viewport ── */}
      <div className="sticky top-0 h-screen flex items-center justify-center bg-luxury-dark overflow-hidden">

        {/* portrait canvas — fills screen height, auto-width */}
        <canvas
          ref={canvasRef}
          style={{ maxHeight: '100vh', width: 'auto', maxWidth: '100%' }}
          aria-hidden="true"
        />

        {/* legibility overlay */}
        <div className="absolute inset-0 bg-black/25 pointer-events-none" />

        {/* top/bottom edge fades */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-luxury-dark/85 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-luxury-dark/85 to-transparent pointer-events-none" />

        {/* ── text scenes layer ── */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {SCENES.map((scene, i) => (
            <div
              key={scene.id}
              ref={(el) => { sceneEls.current[i] = el; }}
              className="absolute inset-x-0 flex flex-col items-center text-center px-8"
              style={{
                // initial paint values — scene 0 starts visible, others start below
                opacity:   i === 0 ? 1 : 0,
                transform: i === 0 ? 'translateY(0px)' : 'translateY(28px)',
                willChange: 'opacity, transform',
              }}
            >
              {/* eyebrow */}
              {scene.eyebrow && (
                <span className="block text-gold-400 font-sans text-[10px] tracking-[0.45em] uppercase mb-5">
                  {scene.eyebrow}
                </span>
              )}

              {/* heading */}
              <h2
                className="font-serif text-cream-50 leading-tight whitespace-pre-line drop-shadow-lg"
                style={{ fontSize: 'clamp(2rem, 8vw, 3.5rem)' }}
              >
                {scene.heading}
              </h2>

              {/* gold ornament */}
              <div className="my-4 flex items-center gap-3">
                <div className="h-px w-10 bg-gold-400/70" />
                <div className="w-[5px] h-[5px] bg-gold-400/70 rotate-45 flex-shrink-0" />
                <div className="h-px w-10 bg-gold-400/70" />
              </div>

              {/* sub-text */}
              {scene.sub && (
                <p
                  className="font-sans text-cream-200/75 leading-relaxed drop-shadow-sm"
                  style={{ fontSize: 'clamp(0.78rem, 3.5vw, 0.92rem)', maxWidth: '26ch' }}
                >
                  {scene.sub}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* ── gold scroll-progress bar ── */}
        <div className="absolute bottom-0 inset-x-0 h-[2px] bg-luxury-border/40">
          <div
            ref={progressBarRef}
            className="h-full bg-gold-400 origin-left"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>

        {/* ── loading spinner (until frame 0 paints) ── */}
        {!firstLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-luxury-dark z-10">
            <div className="w-10 h-10 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>
    </section>
  );
}
