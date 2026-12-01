"use client";

import { useRef } from "react";

/**
 * Wraps content in a card that tilts in 3D toward the mouse, with a soft
 * glare that follows the cursor. Touch and reduced-motion users get a
 * static card. Children marked with the `lift` class float above the card.
 */
export function TiltCard({
  children,
  className = "",
  max = 9,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const card = ref.current;
    if (!card || event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    card.style.setProperty("--ry", `${(px - 0.5) * max * 2}deg`);
    card.style.setProperty("--rx", `${(0.5 - py) * max * 2}deg`);
    card.style.setProperty("--mx", `${px * 100}%`);
    card.style.setProperty("--my", `${py * 100}%`);
    card.dataset.active = "true";
  };

  const handleLeave = () => {
    const card = ref.current;
    if (!card) return;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
    card.dataset.active = "false";
  };

  return (
    <div className="perspective h-full">
      <div
        ref={ref}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className={`tilt relative h-full ${className}`}
      >
        {children}
        <div
          aria-hidden="true"
          className="tilt-glare pointer-events-none absolute inset-0 rounded-[inherit]"
        />
      </div>
    </div>
  );
}
