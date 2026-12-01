"use client";

import { useEffect, useRef, useState } from "react";
import type * as THREE from "three";

/**
 * Interactive WebGL hero: a metallic knot inside a wireframe shell, an
 * orbiting particle ring, and a starfield. It leans toward the cursor,
 * can be dragged (or spun with arrow keys), and a light follows the pointer.
 */
export function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let disposed = false;
    let cleanup = () => {};

    // Load three.js only on the client, after hydration.
    import("three").then((three) => {
      if (disposed) return;

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new three.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
      } catch {
        return; // No WebGL: the CSS glow behind the canvas remains.
      }

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.className = "block h-full w-full";
      mount.appendChild(renderer.domElement);

      const scene = new three.Scene();
      const camera = new three.PerspectiveCamera(40, 1, 0.1, 100);
      camera.position.set(0, 0, 8.5);

      const group = new three.Group();
      scene.add(group);

      // Core knot
      const coreGeo = new three.TorusKnotGeometry(1, 0.32, 220, 32, 2, 3);
      const coreMat = new three.MeshStandardMaterial({
        color: 0x1e293b,
        metalness: 0.7,
        roughness: 0.28,
        emissive: 0x14532d,
        emissiveIntensity: 0.35,
      });
      const core = new three.Mesh(coreGeo, coreMat);
      group.add(core);

      // Wireframe shell with glowing vertices
      const shellGeo = new three.IcosahedronGeometry(2.1, 1);
      const edgesGeo = new three.EdgesGeometry(shellGeo);
      const edgesMat = new three.LineBasicMaterial({
        color: 0x22c55e,
        transparent: true,
        opacity: 0.32,
      });
      const shell = new three.LineSegments(edgesGeo, edgesMat);
      const vertexMat = new three.PointsMaterial({
        color: 0x4ade80,
        size: 0.07,
        transparent: true,
        opacity: 0.9,
      });
      shell.add(new three.Points(shellGeo, vertexMat));
      group.add(shell);

      // Orbiting ring of particles
      const ringCount = 120;
      const ringPositions = new Float32Array(ringCount * 3);
      for (let i = 0; i < ringCount; i++) {
        const angle = (i / ringCount) * Math.PI * 2;
        const radius = 2.85 + (Math.random() - 0.5) * 0.25;
        ringPositions[i * 3] = Math.cos(angle) * radius;
        ringPositions[i * 3 + 1] = Math.sin(angle) * radius;
        ringPositions[i * 3 + 2] = (Math.random() - 0.5) * 0.15;
      }
      const ringGeo = new three.BufferGeometry();
      ringGeo.setAttribute("position", new three.BufferAttribute(ringPositions, 3));
      const ringMat = new three.PointsMaterial({
        color: 0x38bdf8,
        size: 0.05,
        transparent: true,
        opacity: 0.85,
      });
      const ring = new three.Points(ringGeo, ringMat);
      ring.rotation.x = 1.15;
      ring.rotation.y = 0.35;
      group.add(ring);

      // Starfield (outside the interactive group so it drifts independently)
      const starCount = 700;
      const starPositions = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount; i++) {
        const r = 6 + Math.random() * 10;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        starPositions[i * 3 + 2] = r * Math.cos(phi) - 6;
      }
      const starGeo = new three.BufferGeometry();
      starGeo.setAttribute("position", new three.BufferAttribute(starPositions, 3));
      const starMat = new three.PointsMaterial({
        color: 0x94a3b8,
        size: 0.035,
        transparent: true,
        opacity: 0.6,
      });
      const stars = new three.Points(starGeo, starMat);
      scene.add(stars);

      // Lights
      scene.add(new three.AmbientLight(0xffffff, 0.35));
      const keyLight = new three.DirectionalLight(0xffffff, 1.6);
      keyLight.position.set(3, 4, 5);
      scene.add(keyLight);
      const pointerLight = new three.PointLight(0x22c55e, 40);
      pointerLight.position.set(2, 2, 3);
      scene.add(pointerLight);
      const rimLight = new three.PointLight(0x38bdf8, 30);
      rimLight.position.set(-4, -2, 2);
      scene.add(rimLight);

      // ---- Theme ----
      // Pale colours vanish on a light page, so swap in deeper ones.
      const applyTheme = () => {
        const light = document.documentElement.dataset.theme === "light";
        edgesMat.color.set(light ? 0x15803d : 0x22c55e);
        edgesMat.opacity = light ? 0.45 : 0.32;
        vertexMat.color.set(light ? 0x166534 : 0x4ade80);
        ringMat.color.set(light ? 0x0369a1 : 0x38bdf8);
        starMat.color.set(light ? 0x64748b : 0x94a3b8);
      };
      applyTheme();
      const themeObserver = new MutationObserver(applyTheme);
      themeObserver.observe(document.documentElement, {
        attributeFilter: ["data-theme"],
      });

      // ---- Interaction state ----
      const pointer = { x: 0, y: 0, inside: false };
      let tiltX = 0;
      let tiltY = 0;
      let spinX = 0;
      let spinY = 0;
      let velX = 0;
      let velY = 0;
      let dragging = false;
      let lastX = 0;
      let lastY = 0;
      let scale = 1;

      const updatePointer = (event: PointerEvent) => {
        const rect = mount.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        const y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
        pointer.x = Math.max(-1.5, Math.min(1.5, x));
        pointer.y = Math.max(-1.5, Math.min(1.5, y));
        pointer.inside = Math.hypot(x, y) < 0.55;
        mount.style.cursor = dragging ? "grabbing" : pointer.inside ? "grab" : "";
      };

      const onWindowPointerMove = (event: PointerEvent) => {
        updatePointer(event);
        if (!dragging) return;
        const dx = event.clientX - lastX;
        const dy = event.clientY - lastY;
        lastX = event.clientX;
        lastY = event.clientY;
        velY = dx * 0.006;
        velX = dy * 0.006;
        spinY += velY;
        spinX = Math.max(-1.2, Math.min(1.2, spinX + velX));
      };

      const onPointerDown = (event: PointerEvent) => {
        dragging = true;
        lastX = event.clientX;
        lastY = event.clientY;
        mount.setPointerCapture(event.pointerId);
        mount.style.cursor = "grabbing";
      };

      const onPointerUp = (event: PointerEvent) => {
        dragging = false;
        if (mount.hasPointerCapture(event.pointerId)) {
          mount.releasePointerCapture(event.pointerId);
        }
        mount.style.cursor = pointer.inside ? "grab" : "";
      };

      const onKeyDown = (event: KeyboardEvent) => {
        const nudge = 0.06;
        if (event.key === "ArrowLeft") velY -= nudge;
        else if (event.key === "ArrowRight") velY += nudge;
        else if (event.key === "ArrowUp") velX -= nudge;
        else if (event.key === "ArrowDown") velX += nudge;
        else return;
        event.preventDefault();
      };

      window.addEventListener("pointermove", onWindowPointerMove);
      mount.addEventListener("pointerdown", onPointerDown);
      mount.addEventListener("pointerup", onPointerUp);
      mount.addEventListener("pointercancel", onPointerUp);
      mount.addEventListener("keydown", onKeyDown);

      // ---- Sizing ----
      const resize = () => {
        const { clientWidth: w, clientHeight: h } = mount;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(mount);

      // ---- Render loop ----
      let last = performance.now();
      let elapsed = 0;
      const autoSpeed = reduceMotion ? 0 : 1;

      const render = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        elapsed += dt * autoSpeed;

        if (!dragging) {
          spinY += velY + dt * 0.18 * autoSpeed;
          spinX = Math.max(-1.2, Math.min(1.2, spinX + velX));
          velX *= 0.94;
          velY *= 0.94;
          spinX *= 0.985; // ease back toward upright
        }

        const clampedX = Math.max(-1, Math.min(1, pointer.x));
        const clampedY = Math.max(-1, Math.min(1, pointer.y));
        tiltX += (-clampedY * 0.3 - tiltX) * 0.06;
        tiltY += (clampedX * 0.45 - tiltY) * 0.06;
        group.rotation.x = spinX + tiltX;
        group.rotation.y = spinY + tiltY;

        const targetScale = pointer.inside || dragging ? 1.08 : 1;
        scale += (targetScale - scale) * 0.08;
        group.scale.setScalar(scale);

        core.rotation.z = elapsed * 0.35;
        shell.rotation.y = -elapsed * 0.12;
        ring.rotation.z = elapsed * 0.25;
        stars.rotation.y = elapsed * 0.015;

        pointerLight.position.x += (clampedX * 4 - pointerLight.position.x) * 0.08;
        pointerLight.position.y += (clampedY * 3 - pointerLight.position.y) * 0.08;

        renderer.render(scene, camera);
      };

      // Only render while on screen.
      const visibilityObserver = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          last = performance.now();
          renderer.setAnimationLoop(render);
        } else {
          renderer.setAnimationLoop(null);
        }
      });
      visibilityObserver.observe(mount);

      setReady(true);

      cleanup = () => {
        renderer.setAnimationLoop(null);
        visibilityObserver.disconnect();
        themeObserver.disconnect();
        resizeObserver.disconnect();
        window.removeEventListener("pointermove", onWindowPointerMove);
        mount.removeEventListener("pointerdown", onPointerDown);
        mount.removeEventListener("pointerup", onPointerUp);
        mount.removeEventListener("pointercancel", onPointerUp);
        mount.removeEventListener("keydown", onKeyDown);
        for (const geometry of [coreGeo, shellGeo, edgesGeo, ringGeo, starGeo]) {
          geometry.dispose();
        }
        for (const material of [coreMat, edgesMat, vertexMat, ringMat, starMat]) {
          material.dispose();
        }
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div className="relative aspect-square w-full">
      {/* Glow that shows before WebGL loads (and if it can't) */}
      <div
        aria-hidden="true"
        className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(34,197,94,0.14),rgba(56,189,248,0.06)_45%,transparent_70%)] blur-2xl"
      />
      <div
        ref={mountRef}
        tabIndex={0}
        role="img"
        aria-label="Interactive 3D shape. Drag, or use the arrow keys, to spin it."
        className={`absolute inset-0 touch-pan-y rounded-full transition-opacity duration-700 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
