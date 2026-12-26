"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type * as THREE from "three";
import { useTheme } from "@/context/ThemeContext";

function StarLayer({
  count,
  radius,
  size,
  opacity,
  speed,
  isLight,
}: {
  count: number;
  radius: number;
  size: number;
  opacity: number;
  speed: number;
  isLight: boolean;
}) {
  const ref = useRef<THREE.Points | null>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    let seed = Math.floor(count * 13 + radius * 97);
    const next = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (next() - 0.5) * radius * 2;
      arr[i * 3 + 1] = (next() - 0.5) * radius * 1.3;
      arr[i * 3 + 2] = (next() - 0.5) * 10 - 2;
    }
    return arr;
  }, [count, radius]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * speed;
    ref.current.rotation.x += (state.pointer.y * 0.055 - ref.current.rotation.x) * 0.04;
    ref.current.rotation.z += (state.pointer.x * 0.035 - ref.current.rotation.z) * 0.04;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={isLight ? "#18181b" : "#ffffff"}
        size={size}
        transparent
        opacity={opacity}
        sizeAttenuation
      />
    </points>
  );
}

export default function AmbientStars() {
  const { theme } = useTheme();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const obs = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.02 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const isLight = theme === "light";

  return (
    <div
      ref={wrapperRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 opacity-75"
    >
      <Canvas
        frameloop={inView && !reduced ? "always" : "demand"}
        camera={{ position: [0, 0, 5], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true }}
      >
        <StarLayer
          count={260}
          radius={9}
          size={0.032}
          opacity={isLight ? 0.2 : 0.34}
          speed={0.012}
          isLight={isLight}
        />
        <StarLayer
          count={180}
          radius={11}
          size={0.048}
          opacity={isLight ? 0.14 : 0.22}
          speed={-0.018}
          isLight={isLight}
        />
      </Canvas>
    </div>
  );
}
