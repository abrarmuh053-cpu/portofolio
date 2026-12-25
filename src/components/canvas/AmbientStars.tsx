"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type * as THREE from "three";
import { useTheme } from "@/context/ThemeContext";

function StarField({ isLight }: { isLight: boolean }) {
  const ref = useRef<THREE.Points | null>(null);

  const positions = useMemo(() => {
    const count = 420;
    const arr = new Float32Array(count * 3);
    let seed = 4219;
    const next = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (next() - 0.5) * 18;
      arr[i * 3 + 1] = (next() - 0.5) * 12;
      arr[i * 3 + 2] = (next() - 0.5) * 10 - 2;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.015;
    ref.current.rotation.x = state.pointer.y * 0.04;
    ref.current.rotation.z = state.pointer.x * 0.03;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={isLight ? "#18181b" : "#ffffff"}
        size={0.035}
        transparent
        opacity={isLight ? 0.22 : 0.35}
        sizeAttenuation
      />
    </points>
  );
}

export default function AmbientStars() {
  const { theme } = useTheme();
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 opacity-75">
      <Canvas camera={{ position: [0, 0, 5], fov: 55 }} dpr={[1, 1.5]} gl={{ alpha: true }}>
        <StarField isLight={theme === "light"} />
      </Canvas>
    </div>
  );
}
