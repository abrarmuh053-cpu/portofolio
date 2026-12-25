"use client";

import React, { useEffect, useRef, useState } from "react";
import { Upload, RotateCcw } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { HERO_COPY } from "@/data/portfolio";

interface Particle {
  x: number;
  y: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  lum: number;
  sizeDark: number;
  shadeDark: number;
  alphaDark: number;
  sizeLight: number;
  shadeLight: number;
  alphaLight: number;
  phase: number;
  speed: number;
}

export default function ParticlePortrait() {
  const { lang } = useLanguage();
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [imageSrc, setImageSrc] = useState("/portrait.png");
  const [isCustom, setIsCustom] = useState(false);
  const [ready, setReady] = useState(false);

  const pointerRef = useRef<{
    x: number;
    y: number;
    vel: number;
    active: boolean;
  }>({
    x: -9999,
    y: -9999,
    vel: 0,
    active: false,
  });

  const shockwavesRef = useRef<
    Array<{ x: number; y: number; radius: number; maxRadius: number; strength: number }>
  >([]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let cancelled = false;
    let particles: Particle[] = [];
    let frameCount = 0;

    // Restored exact desktop size (520) & stipple pitch (3px) matching the beloved dark mode look
    const size =
      window.innerWidth < 640 ? 340 : window.innerWidth < 1024 ? 440 : 520;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const step = size >= 500 ? 3 : 4;
    const isLarge = size >= 500;

    const buildParticlesFromImage = (img: HTMLImageElement) => {
      const off = document.createElement("canvas");
      off.width = size;
      off.height = size;
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;

      octx.clearRect(0, 0, size, size);

      const aspect = img.naturalWidth / img.naturalHeight;
      let sw = img.naturalWidth;
      let sh = img.naturalHeight;
      let sx = 0;
      let sy = 0;
      if (aspect > 1) {
        sw = sh;
        sx = (img.naturalWidth - sw) / 2;
      } else {
        sh = sw;
        sy = (img.naturalHeight - sh) * 0.2;
      }

      octx.drawImage(img, sx, sy, sw, sh, 0, 0, size, size);
      const data = octx.getImageData(0, 0, size, size).data;

      // Detect transparent RGBA cutout so dark hair/shirt pixels are NEVER dropped
      let hasAlpha = false;
      for (let i = 3; i < data.length; i += 64) {
        if (data[i] < 240) {
          hasAlpha = true;
          break;
        }
      }

      const next: Particle[] = [];
      const cx = size / 2;
      const cy = size / 2;

      for (let y = 0; y < size; y += step) {
        for (let x = 0; x < size; x += step) {
          const idx = (y * size + x) * 4;
          const aByte = data[idx + 3];

          if (hasAlpha && aByte < 18) continue;

          const lum =
            (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) /
            255;

          if (!hasAlpha && lum < 0.05) continue;

          const maskAlpha = hasAlpha ? aByte / 255 : 1;
          const smoothAlpha = Math.pow(maskAlpha, 1.15);

          // Dark mode: exact beloved luminous silver-white stipple portrait
          const glow = Math.pow(lum, 0.82);
          const sizeDark = (isLarge ? 1.0 : 1.1) + glow * (isLarge ? 1.75 : 1.95);
          const shadeDark = Math.min(255, Math.floor(172 + glow * 83));
          const alphaDark = Math.min(1, smoothAlpha * (0.16 + glow * 0.88));

          // Light mode: crisp hole-free graphite stipple matching the same pitch
          const tone = 1 - lum * 0.78;
          const sizeLight = (isLarge ? 0.95 : 1.05) + tone * (isLarge ? 1.45 : 1.6);
          const shadeLight = Math.floor(16 + lum * 42);
          const alphaLight = Math.min(1, smoothAlpha * (0.12 + tone * 0.84));

          const burstR = Math.random() * 20;
          const burstA = Math.random() * Math.PI * 2;
          const ox = x + (Math.random() - 0.5) * 0.75;
          const oy = y + (Math.random() - 0.5) * 0.75;

          next.push({
            x: cx + Math.cos(burstA) * burstR,
            y: cy + Math.sin(burstA) * burstR,
            ox,
            oy,
            vx: Math.cos(burstA) * (1.2 + Math.random() * 2.4),
            vy: Math.sin(burstA) * (1.2 + Math.random() * 2.4),
            lum,
            sizeDark,
            shadeDark,
            alphaDark,
            sizeLight,
            shadeLight,
            alphaLight,
            phase: Math.random() * Math.PI * 2,
            speed: 0.36 + Math.random() * 0.7,
          });
        }
      }

      particles = next;
      frameCount = 0;
      setReady(true);
    };

    const buildFallbackPortrait = () => {
      const next: Particle[] = [];
      const cx = size / 2;
      const cy = size * 0.46;
      for (let i = 0; i < 2200; i++) {
        const t = Math.random() * Math.PI * 2;
        const rad = Math.sqrt(Math.random()) * size * 0.25;
        const lum = 0.4 + Math.random() * 0.5;
        next.push({
          x: cx + (Math.random() - 0.5) * 18,
          y: cy + (Math.random() - 0.5) * 18,
          ox: cx + Math.cos(t) * rad * 0.82,
          oy: cy + Math.sin(t) * rad * 1.06,
          vx: 0,
          vy: 0,
          lum,
          sizeDark: 1.5,
          shadeDark: Math.min(255, Math.floor(172 + lum * 83)),
          alphaDark: 0.7,
          sizeLight: 1.4,
          shadeLight: 28,
          alphaLight: 0.6,
          phase: Math.random() * Math.PI * 2,
          speed: 0.5 + Math.random() * 0.8,
        });
      }
      particles = next;
      frameCount = 0;
      setReady(true);
    };

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (!cancelled) buildParticlesFromImage(img);
    };
    img.onerror = () => {
      if (!cancelled) buildFallbackPortrait();
    };
    img.src = imageSrc;

    const grayStrings: string[] = Array.from({ length: 256 }, (_, i) => `rgb(${i},${i},${i})`);

    let tick = 0;
    const animate = () => {
      if (cancelled) return;
      tick += 0.022;
      frameCount++;

      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, size, size);

      const isLight = themeRef.current === "light";
      const pointer = pointerRef.current;
      pointer.vel *= 0.88;

      const isGathering = frameCount < 8;
      const radius = 78;
      const radiusSq = radius * radius;
      const spring = frameCount < 90 ? 0.092 : 0.078;
      const friction = 0.81;

      if (pointer.active && pointer.vel > 0.6) {
        const glowAlpha = Math.min(isLight ? 0.14 : 0.22, pointer.vel * 0.011);
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          4,
          pointer.x,
          pointer.y,
          96
        );
        const rgb = isLight ? "9,9,11" : "255,255,255";
        grad.addColorStop(0, `rgba(${rgb},${glowAlpha})`);
        grad.addColorStop(0.55, `rgba(${rgb},${glowAlpha * 0.25})`);
        grad.addColorStop(1, `rgba(${rgb},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 96, 0, Math.PI * 2);
        ctx.fill();
      }

      const waves = shockwavesRef.current;
      for (let w = waves.length - 1; w >= 0; w--) {
        waves[w].radius += 11;
        if (waves[w].radius > waves[w].maxRadius) {
          waves.splice(w, 1);
        }
      }

      const halfSize = size * 0.5;
      const parX = pointer.active ? (pointer.x - halfSize) / halfSize : 0;
      const parY = pointer.active ? (pointer.y - halfSize) / halfSize : 0;
      const hasWaves = waves.length > 0;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!isGathering) {
          const driftX = Math.sin(tick * p.speed + p.phase) * 0.52;
          const driftY = Math.cos(tick * p.speed * 0.82 + p.phase) * 0.52;
          const depthShift = p.lum * 4.5;
          const tx = p.ox + driftX + parX * depthShift;
          const ty = p.oy + driftY + parY * depthShift;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < radiusSq && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const t = 1 - dist / radius;
              const force = t * t * 24 + (dist < radius * 0.45 ? 10 : 0);
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }

          if (hasWaves) {
            for (let w = 0; w < waves.length; w++) {
              const wave = waves[w];
              const dx = p.x - wave.x;
              const dy = p.y - wave.y;
              const dist = Math.hypot(dx, dy);
              const band = Math.abs(dist - wave.radius);
              if (band < 22 && dist > 1) {
                const falloff = (1 - wave.radius / wave.maxRadius) * (1 - band / 22);
                const imp = falloff * wave.strength;
                p.vx += (dx / dist) * imp;
                p.vy += (dy / dist) * imp;
              }
            }
          }

          p.vx += (tx - p.x) * spring;
          p.vy += (ty - p.y) * spring;
          p.vx *= friction;
          p.vy *= friction;
          p.x += p.vx;
          p.y += p.vy;
        }

        if (isLight) {
          ctx.globalAlpha = p.alphaLight;
          ctx.fillStyle = grayStrings[p.shadeLight];
          const half = p.sizeLight * 0.5;
          ctx.fillRect(p.x - half, p.y - half, p.sizeLight, p.sizeLight);
        } else {
          ctx.globalAlpha = p.alphaDark;
          ctx.fillStyle = grayStrings[p.shadeDark];
          const half = p.sizeDark * 0.5;
          ctx.fillRect(p.x - half, p.y - half, p.sizeDark, p.sizeDark);
        }
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [imageSrc]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = e.clientX - rect.left;
    const ny = e.clientY - rect.top;
    const prev = pointerRef.current;
    const vel = prev.active ? Math.hypot(nx - prev.x, ny - prev.y) : 0;
    pointerRef.current = {
      x: nx,
      y: ny,
      vel: Math.min(28, vel),
      active: true,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    shockwavesRef.current.push({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      radius: 0,
      maxRadius: rect.width * 0.72,
      strength: 18,
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImageSrc(reader.result);
        setIsCustom(true);
      }
    };
    reader.readAsDataURL(file);
  };

  const resetPortrait = () => {
    setImageSrc("/portrait.png");
    setIsCustom(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="group relative flex flex-col items-center justify-center">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,var(--hero-halo)_0%,transparent_66%)] blur-2xl"
      />

      <canvas
        ref={canvasRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleClick}
        aria-label="Interactive monochrome particle portrait"
        data-cursor="pointer"
        className={`relative z-10 touch-none transition-opacity duration-500 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className="relative z-20 mt-2 flex items-center gap-2 opacity-65 transition-opacity duration-300 group-hover:opacity-100">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
          {HERO_COPY.interactionHint[lang]}
        </span>
      </div>

      <div className="relative z-20 mt-3 flex items-center gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus-within:opacity-100">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
          aria-label="Upload portrait photo"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)] backdrop-blur-md transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
        >
          <Upload className="h-3 w-3" />
          {HERO_COPY.ctaSecondary[lang]}
        </button>
        {isCustom && (
          <button
            type="button"
            onClick={resetPortrait}
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-mid)] bg-[var(--bg-badge)] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            title="Reset default portrait"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        )}
      </div>
    </div>
  );
}
