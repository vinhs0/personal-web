"use client";

import { useState } from "react";

/**
 * A card that flips in 3D to reveal its back. It's a real button, so it
 * works with a click, a tap, or the keyboard. Both faces share one grid
 * cell, so the card is as tall as its taller face.
 */
export function FlipCard({
  front,
  back,
}: {
  front: React.ReactNode;
  back: React.ReactNode;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={flipped}
      onClick={() => setFlipped((value) => !value)}
      className="perspective group block h-full w-full cursor-pointer rounded-3xl text-left"
    >
      <span
        data-flipped={flipped}
        className="flip-inner preserve-3d grid h-full"
      >
        <span className="backface-hidden rounded-3xl border border-line bg-raised p-6 transition-colors [grid-area:1/1] group-hover:border-brand/40">
          {front}
        </span>
        <span className="flip-back backface-hidden rounded-3xl border border-brand/40 bg-[linear-gradient(160deg,rgba(34,197,94,0.16),rgba(56,189,248,0.08))] p-6 [grid-area:1/1]">
          {back}
        </span>
      </span>
    </button>
  );
}
