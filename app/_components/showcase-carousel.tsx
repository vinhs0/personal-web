"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import type { Project } from "@/app/_lib/portfolio-content";

const AUTOPLAY_MS = 4500;
const DRAG_DEG_PER_PX = 0.28;
const DRAG_THRESHOLD_PX = 6;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function wrap(value: number, count: number) {
  return ((value % count) + count) % count;
}

/** Signed angle in (-180, 180]. */
function normalize(deg: number) {
  const d = ((deg % 360) + 360) % 360;
  return d > 180 ? d - 360 : d;
}

function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(REDUCED_MOTION);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
}

/**
 * A 3D ring of project images, like a product showcase. Drag or swipe to
 * spin it, click a side image to bring it forward, or use the arrows, the
 * dots and the arrow keys. It turns on its own until the visitor hovers,
 * focuses or pauses it, and never on its own under reduced motion.
 */
export function ShowcaseCarousel({ slides }: { slides: Project[] }) {
  const count = slides.length;
  const step = 360 / count;

  const stageRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; startX: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  // Unbounded, so going from the last slide to the first keeps turning the
  // same way instead of spinning back around.
  const [position, setPosition] = useState(0);
  const [dragDeg, setDragDeg] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [size, setSize] = useState({ card: 300, radius: 360 });
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduceMotion = useReducedMotion();

  const active = wrap(position, count);
  const current = slides[active];
  const autoplay = playing && !reduceMotion;
  const turning = autoplay && !hovered && !focused && !dragging;

  // Size the cards and the ring from the stage width.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      const card =
        width < 640
          ? Math.round(width * 0.52)
          : Math.round(Math.min(320, Math.max(200, width * 0.27)));
      const radius = Math.round(card / 2 / Math.tan(Math.PI / count) + card * 0.55);
      setSize({ card, radius });
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, [count]);

  useEffect(() => {
    if (!turning) return;
    const timer = window.setInterval(() => setPosition((p) => p + 1), AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [turning]);

  const next = () => setPosition((p) => p + 1);
  const prev = () => setPosition((p) => p - 1);
  const goTo = (index: number) => {
    const half = Math.floor(count / 2);
    const delta = wrap(index - active + half, count) - half;
    setPosition((p) => p + delta);
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    drag.current = { id: event.pointerId, startX: event.clientX, moved: false };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    const dx = event.clientX - state.startX;
    if (!state.moved) {
      if (Math.abs(dx) < DRAG_THRESHOLD_PX) return;
      state.moved = true;
      setDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    setDragDeg(dx * DRAG_DEG_PER_PX);
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    drag.current = null;
    if (!state.moved) return;
    const dx = event.clientX - state.startX;
    setPosition((p) => p - Math.round((dx * DRAG_DEG_PER_PX) / step));
    setDragDeg(0);
    setDragging(false);
    // The click that ends a drag should not also select a card.
    suppressClick.current = true;
    window.setTimeout(() => {
      suppressClick.current = false;
    }, 0);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      prev();
    }
  };

  const ringAngle = -position * step + dragDeg;
  const cardHeight = Math.round(size.card * 1.25);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured projects"
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      className="relative"
    >
      {/* The ring is for pointer users; the controls below cover keyboards and screen readers. */}
      <div
        ref={stageRef}
        aria-hidden="true"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="relative cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing"
        style={{ height: cardHeight + 120, perspective: "1600px" }}
      >
        {/* Glow and floor under the ring */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow-2),transparent)] blur-2xl" />
        <div className="pointer-events-none absolute bottom-6 left-1/2 h-16 w-[70%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(closest-side,var(--glow-1),transparent)]" />

        <div
          className="carousel-ring absolute left-1/2 top-1/2"
          data-dragging={dragging}
          style={{
            width: size.card,
            height: cardHeight,
            marginLeft: -size.card / 2,
            marginTop: -cardHeight / 2 - 16,
            transform: `translateZ(${-size.radius}px) rotateY(${ringAngle}deg)`,
          }}
        >
          {slides.map((slide, i) => {
            const facing = Math.abs(normalize(i * step + ringAngle)) / 180; // 0 front … 1 back
            const isFront = i === active && !dragging;
            return (
              <button
                key={slide.slug}
                type="button"
                tabIndex={-1}
                onClick={() => {
                  if (!suppressClick.current && i !== active) goTo(i);
                }}
                className="carousel-card absolute inset-0 block cursor-pointer rounded-[28px] text-left"
                style={{
                  transform: `rotateY(${i * step}deg) translateZ(${size.radius}px)`,
                  // Side cards stay solid; only the ones turning away fade out.
                  opacity: facing < 0.4 ? 1 : Math.max(0, 1 - (facing - 0.4) * 1.6),
                  filter: `brightness(${1 - facing * 0.45}) saturate(${1 - facing * 0.4})`,
                }}
              >
                <span
                  className={`relative block h-full w-full overflow-hidden rounded-[28px] border border-line bg-raised transition-shadow duration-500 ${
                    isFront
                      ? "gem-ring shadow-[0_30px_80px_-20px_color-mix(in_srgb,var(--gem-2)_55%,transparent)]"
                      : "shadow-[0_24px_50px_-24px_var(--shadow)]"
                  }`}
                  style={{
                    WebkitBoxReflect:
                      "below 14px linear-gradient(transparent 78%, rgba(255,255,255,0.16))",
                  }}
                >
                  <Image
                    src={slide.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 52vw, 320px"
                    loading="eager"
                    draggable={false}
                    className="object-cover"
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Caption for the slide in front */}
      <div
        aria-live={turning ? "off" : "polite"}
        className="relative mx-auto -mt-4 max-w-2xl px-6 text-center"
      >
        <div key={current.slug} className="rise">
          <p className="text-sm font-medium text-muted">
            <span
              style={{
                color: `color-mix(in srgb, ${current.accent} var(--accent-text-mix), var(--foreground))`,
              }}
            >
              {current.category}
            </span>
            <span aria-hidden="true"> · </span>
            {current.year}
            <span className="sr-only">
              {" "}
              — project {active + 1} of {count}
            </span>
          </p>
          <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {current.title}
          </h2>
          <p className="mx-auto mt-3 line-clamp-2 max-w-xl text-sm leading-7 text-muted sm:text-base">
            {current.summary}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous project"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-foreground transition hover:border-brand/50 hover:bg-hover"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <ul className="flex items-center gap-1" aria-label="Choose a project">
          {slides.map((slide, i) => (
            <li key={slide.slug}>
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show ${slide.title}`}
                aria-current={i === active ? "true" : undefined}
                className="group flex h-11 cursor-pointer items-center px-1"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-500 ${
                    i === active ? "gem-fill w-7" : "w-2 bg-fill group-hover:bg-muted"
                  }`}
                />
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={next}
          aria-label="Next project"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-foreground transition hover:border-brand/50 hover:bg-hover"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>

        {reduceMotion ? null : (
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            aria-label={playing ? "Pause auto-rotation" : "Play auto-rotation"}
            className="ml-2 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-foreground transition hover:border-brand/50 hover:bg-hover"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              {playing ? (
                <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
              ) : (
                <path d="M8 5.5v13l10.5-6.5z" />
              )}
            </svg>
          </button>
        )}
      </div>

      <div className="mt-6 flex justify-center">
        <Link
          href="/projects"
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-brand-strong transition hover:text-foreground"
        >
          View all projects <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
