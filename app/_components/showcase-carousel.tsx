"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";

import { fill } from "@/app/_lib/i18n/config";
import type { Dictionary } from "@/app/_lib/i18n/dictionary";
import type { ShowcaseSlide } from "@/app/_lib/portfolio-content";

const AUTOPLAY_MS = 5000;
const DRAG_THRESHOLD_PX = 6;
/** Slot geometry, as shares of the card width: sideways shift and depth */
const SPREAD = 0.94;
const DEPTH = 0.28;
/** How far a side card turns away, in degrees */
const TILT = 28;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function wrap(value: number, count: number) {
  return ((value % count) + count) % count;
}

/** Slots between a slide and the active one, taking the short way round. */
function slotOffset(index: number, active: number, count: number) {
  let offset = index - active;
  if (Math.abs(offset) > count / 2) offset -= Math.sign(offset) * count;
  return offset;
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
 * A 3D spotlight of image cards: the active card stands in front, the others
 * turn away to the sides. Drag or swipe to rotate them, click a side card to
 * bring it forward, or use the arrows, the dots and the arrow keys. It turns
 * on its own until the visitor hovers, focuses or pauses it, and never on its
 * own under reduced motion.
 */
export function ShowcaseCarousel({
  slides,
  labels,
  dir = "ltr",
}: {
  slides: ShowcaseSlide[];
  labels: Omit<Dictionary["showcase"], "profile" | "projects">;
  dir?: "ltr" | "rtl";
}) {
  // In right-to-left languages "next" lies to the left, so the deck and
  // the gestures are mirrored.
  const flow = dir === "rtl" ? -1 : 1;
  const count = slides.length;

  const deckRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);
  const drag = useRef<{
    id: number;
    startX: number;
    dx: number;
    spread: number; // px between slots, measured when the drag starts
    moved: boolean;
  } | null>(null);
  const suppressClick = useRef(false);

  const [current, setActive] = useState(0);
  const [dragSlots, setDragSlots] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduceMotion = useReducedMotion();

  // Stay in range even if the slide list shrinks.
  const active = count > 0 ? wrap(current, count) : 0;
  const turning = playing && !reduceMotion && !hovered && !focused && !dragging;

  // If focus was inside a slide that just turned away (it is now inert),
  // carry it to the button on the slide in front instead of losing it.
  useLayoutEffect(() => {
    const holder = slideRefs.current.findIndex((el) => el?.contains(document.activeElement));
    if (holder !== -1 && holder !== active) {
      slideRefs.current[active]?.querySelector<HTMLElement>("a, button")?.focus({ preventScroll: true });
    }
  }, [active]);

  useEffect(() => {
    if (!turning) return;
    const timer = window.setInterval(
      () => setActive((a) => wrap(a + 1, count)),
      AUTOPLAY_MS,
    );
    return () => window.clearInterval(timer);
  }, [turning, count]);

  const goTo = (index: number) => setActive(wrap(index, count));
  const next = () => goTo(active + 1);
  const prev = () => goTo(active - 1);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    // One pointer at a time: a second finger must not take over a drag.
    if (event.button !== 0 || drag.current) return;
    const cardWidth = deckRef.current?.offsetWidth ?? 300;
    drag.current = {
      id: event.pointerId,
      startX: event.clientX,
      dx: 0,
      spread: cardWidth * SPREAD,
      moved: false,
    };
  };

  /** Ends the drag; a swipe far enough commits, a cancelled one springs back. */
  const finishDrag = (commit: boolean) => {
    const state = drag.current;
    drag.current = null;
    if (!state?.moved) return;
    if (commit && Math.abs(state.dx) > Math.min(state.spread * 0.2, 80)) {
      const steps = Math.max(1, Math.round(Math.abs(state.dx) / state.spread));
      // Dragging left brings the next slide in from the right.
      goTo(active - flow * Math.sign(state.dx) * Math.min(steps, count - 1));
    }
    setDragSlots(0);
    setDragging(false);
    // The click that ends a drag should not also follow a link or pick a card.
    suppressClick.current = true;
    window.setTimeout(() => {
      suppressClick.current = false;
    }, 0);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    // The button was released somewhere we never heard about.
    if (event.buttons === 0) {
      finishDrag(false);
      return;
    }
    state.dx = event.clientX - state.startX;
    if (!state.moved) {
      if (Math.abs(state.dx) < DRAG_THRESHOLD_PX) return;
      state.moved = true;
      setDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    setDragSlots(state.dx / state.spread);
  };

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    state.dx = event.clientX - state.startX;
    finishDrag(true);
  };

  const onPointerCancel = (event: React.PointerEvent<HTMLDivElement>) => {
    if (drag.current?.id === event.pointerId) finishDrag(false);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === (flow === 1 ? "ArrowRight" : "ArrowLeft")) {
      event.preventDefault();
      next();
    } else if (event.key === (flow === 1 ? "ArrowLeft" : "ArrowRight")) {
      event.preventDefault();
      prev();
    }
  };

  if (count === 0) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label={labels.label}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      className="showcase relative"
    >
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        onClickCapture={(event) => {
          if (suppressClick.current) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
        className="showcase-stage relative cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing"
      >
        {/* Glow and floor under the cards */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[75%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow-2),transparent)] blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 left-1/2 h-16 w-[70%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(closest-side,var(--glow-1),transparent)]"
        />

        <div ref={deckRef} className="showcase-deck absolute left-1/2 top-1/2 [transform-style:preserve-3d]">
          {slides.map((slide, i) => {
            const offset = flow * slotOffset(i, active, count) + dragSlots;
            const distance = Math.abs(offset);
            const side = Math.max(-1, Math.min(1, offset));
            const isActive = i === active;
            return (
              <div
                key={slide.key}
                ref={(node) => {
                  slideRefs.current[i] = node;
                }}
                role="group"
                aria-roledescription="slide"
                aria-label={fill(labels.slideLabel, { n: i + 1, count, name: slide.eyebrow })}
                aria-hidden={!isActive}
                onClick={() => {
                  if (!isActive) goTo(i);
                }}
                data-dragging={dragging}
                className={`carousel-card absolute inset-0 ${isActive ? "" : "cursor-pointer"}`}
                style={{
                  transform: `translateX(calc(var(--card) * ${offset * SPREAD})) translateZ(calc(var(--card) * ${-distance * DEPTH})) rotateY(${-side * TILT}deg)`,
                  opacity: distance <= 1 ? 1 : Math.max(0, 2 - distance),
                  filter: `brightness(${1 - Math.min(distance, 1) * 0.45})`,
                  zIndex: 10 - Math.round(distance * 2),
                }}
              >
                <div
                  inert={!isActive}
                  className={`relative h-full w-full overflow-hidden rounded-[28px] border border-line bg-raised transition-shadow duration-500 ${
                    isActive
                      ? "gem-ring shadow-[0_30px_80px_-20px_color-mix(in_srgb,var(--gem-2)_55%,transparent)]"
                      : "shadow-[0_24px_50px_-24px_var(--shadow)]"
                  }`}
                  style={{
                    WebkitBoxReflect:
                      "below 14px linear-gradient(transparent 80%, rgba(255,255,255,0.14))",
                  }}
                >
                  <Image
                    src={slide.image}
                    alt={slide.imageAlt}
                    fill
                    preload={i === 0}
                    sizes="(max-width: 640px) 86vw, min(1240px, 88vw)"
                    draggable={false}
                    className="object-cover"
                    style={{ objectPosition: slide.focus ?? "50% 50%" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent sm:bg-gradient-to-r sm:from-black/85 sm:rtl:bg-gradient-to-l sm:via-black/45 sm:to-transparent" />

                  <div
                    className={`absolute inset-x-0 bottom-0 p-5 text-white transition-opacity duration-500 sm:max-w-lg sm:p-10 lg:p-14 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <p className="inline-flex items-center gap-2 text-sm font-medium text-white/85">
                      <span aria-hidden="true" className="sparkle" />
                      {slide.eyebrow}
                    </p>
                    <h2 className="mt-1.5 text-2xl font-semibold tracking-tight sm:mt-3 sm:text-4xl lg:text-5xl">
                      {slide.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-white/80 sm:mt-4 sm:line-clamp-none sm:text-base sm:leading-7">
                      {slide.copy}
                    </p>
                    <Link
                      href={slide.cta.href}
                      draggable={false}
                      className="gem-fill mt-4 sm:mt-7 inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold shadow-[0_10px_30px_-8px_color-mix(in_srgb,var(--gem-2)_70%,transparent)] transition hover:brightness-110"
                    >
                      {slide.cta.label} <span aria-hidden="true" className="flip-rtl">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <p aria-live={turning ? "off" : "polite"} className="sr-only">
        {fill(labels.status, { n: active + 1, count, name: slides[active].eyebrow })}
      </p>

      {/* Controls */}
      <div className="mt-2 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={prev}
          aria-label={labels.previous}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-foreground transition hover:border-brand/50 hover:bg-hover"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flip-rtl">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <ul className="flex items-center gap-1" aria-label={labels.chooseSlide}>
          {slides.map((slide, i) => (
            <li key={slide.key}>
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-label={fill(labels.show, { name: slide.eyebrow })}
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
          aria-label={labels.next}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-foreground transition hover:border-brand/50 hover:bg-hover"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flip-rtl">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>

        {reduceMotion ? null : (
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            aria-label={playing ? labels.pause : labels.play}
            className="ms-2 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-foreground transition hover:border-brand/50 hover:bg-hover"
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
    </section>
  );
}
