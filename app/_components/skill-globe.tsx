"use client";

import { useEffect, useRef } from "react";

/**
 * A rotating 3D sphere of skill tags. Drag to spin it. Labels always face
 * the viewer; depth is shown with scale and fade. Decorative — the same
 * skills are listed as plain text elsewhere on the page.
 */
export function SkillGlobe({ items }: { items: string[] }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const tagRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Spread points evenly over a unit sphere (Fibonacci lattice).
    const count = items.length;
    const points = items.map((_, i) => {
      const y = 1 - (i / Math.max(1, count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = Math.PI * (3 - Math.sqrt(5)) * i;
      return { x: Math.cos(theta) * radius, y, z: Math.sin(theta) * radius };
    });

    let angleX = 0.3;
    let angleY = 0;
    let velX = 0;
    let velY = reduceMotion ? 0 : 0.004;
    const idleVelY = velY;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let frame = 0;
    let running = false;

    const draw = () => {
      const size = stage.clientWidth;
      const R = size * 0.4;
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);

      points.forEach((p, i) => {
        const tag = tagRefs.current[i];
        if (!tag) return;
        // Rotate around Y, then X.
        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const depth = (z2 + 1) / 2; // 0 = back, 1 = front
        const scale = 0.6 + depth * 0.55;
        tag.style.transform = `translate(-50%, -50%) translate3d(${x1 * R}px, ${y2 * R}px, 0) scale(${scale})`;
        tag.style.opacity = `${0.25 + depth * 0.75}`;
        tag.style.zIndex = `${Math.round(depth * 100)}`;
        tag.style.filter = depth < 0.35 ? "blur(1px)" : "none";
      });
    };

    const tick = () => {
      if (!dragging) {
        angleY += velY;
        angleX += velX;
        velY += (idleVelY - velY) * 0.02;
        velX *= 0.95;
      }
      draw();
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const onDown = (event: PointerEvent) => {
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      stage.setPointerCapture(event.pointerId);
    };
    const onMove = (event: PointerEvent) => {
      if (!dragging) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      velY = dx * 0.005;
      velX = -dy * 0.005;
      angleY += velY;
      angleX += velX;
    };
    const onUp = () => {
      dragging = false;
    };

    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);

    const observer = new IntersectionObserver(([entry]) =>
      entry.isIntersecting ? start() : stop(),
    );
    observer.observe(stage);
    draw();

    return () => {
      stop();
      observer.disconnect();
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
    };
  }, [items]);

  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-md cursor-grab touch-pan-y select-none active:cursor-grabbing"
    >
      <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgba(34,197,94,0.18),transparent_70%)] blur-2xl" />
      <div className="absolute inset-[10%] rounded-full border border-line" />
      <div className="absolute inset-[10%] rounded-full border border-brand/20 [transform:rotateX(72deg)]" />
      {items.map((item, i) => (
        <span
          key={item}
          ref={(node) => {
            tagRefs.current[i] = node;
          }}
          className="absolute left-1/2 top-1/2 whitespace-nowrap rounded-full border border-line bg-raised/80 px-3 py-1.5 font-mono text-xs font-medium text-foreground will-change-transform"
        >
          {item}
        </span>
      ))}
    </div>
  );
}
