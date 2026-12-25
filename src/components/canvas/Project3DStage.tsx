"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import type * as THREE from "three";
import { useTheme } from "@/context/ThemeContext";
import type { Scene3DVariant } from "@/data/portfolio";

function Sculpture({ variant, isLight }: { variant: Scene3DVariant; isLight: boolean }) {
  const groupRef = useRef<THREE.Group | null>(null);
  const solidColor = isLight ? "#d4d4d8" : "#18181b";
  const wireColor = isLight ? "#18181b" : "#e4e4e7";
  const ringColor = isLight ? "#09090b" : "#ffffff";

  const ringAngles = useMemo<[number, number, number][]>(
    () => [
      [0.45, 0.2, 0],
      [-0.65, 0.4, 0.5],
      [1.1, -0.3, 0.2],
    ],
    []
  );

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.28;
    groupRef.current.rotation.x += delta * 0.08;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.45}>
      <group ref={groupRef}>
        {variant === "icosahedron" && (
          <>
            <mesh>
              <icosahedronGeometry args={[1.15, 0]} />
              <meshStandardMaterial
                color={solidColor}
                metalness={isLight ? 0.4 : 0.85}
                roughness={isLight ? 0.35 : 0.2}
                flatShading
              />
            </mesh>
            <mesh scale={1.18}>
              <icosahedronGeometry args={[1.15, 1]} />
              <meshBasicMaterial color={wireColor} wireframe transparent opacity={0.28} />
            </mesh>
            <mesh rotation={ringAngles[0]}>
              <torusGeometry args={[1.85, 0.012, 16, 100]} />
              <meshBasicMaterial color={ringColor} transparent opacity={0.55} />
            </mesh>
          </>
        )}

        {variant === "torusKnot" && (
          <>
            <mesh>
              <torusKnotGeometry args={[0.92, 0.24, 140, 20]} />
              <meshStandardMaterial
                color={isLight ? "#e4e4e7" : "#27272a"}
                metalness={isLight ? 0.55 : 0.92}
                roughness={isLight ? 0.28 : 0.18}
              />
            </mesh>
            <mesh scale={1.03}>
              <torusKnotGeometry args={[0.92, 0.24, 120, 16]} />
              <meshBasicMaterial color={ringColor} wireframe transparent opacity={0.14} />
            </mesh>
          </>
        )}

        {variant === "orbitalSpheres" && (
          <>
            <mesh>
              <sphereGeometry args={[0.72, 32, 32]} />
              <meshStandardMaterial
                color={solidColor}
                metalness={isLight ? 0.45 : 0.9}
                roughness={isLight ? 0.3 : 0.15}
              />
            </mesh>
            {ringAngles.map((rot, idx) => (
              <group key={idx} rotation={rot}>
                <mesh>
                  <torusGeometry args={[1.25 + idx * 0.34, 0.01, 12, 96]} />
                  <meshBasicMaterial color={wireColor} transparent opacity={0.38 - idx * 0.07} />
                </mesh>
                <mesh position={[1.25 + idx * 0.34, 0, 0]}>
                  <sphereGeometry args={[0.1 - idx * 0.018, 20, 20]} />
                  <meshStandardMaterial
                    color={ringColor}
                    emissive={ringColor}
                    emissiveIntensity={isLight ? 0.05 : 0.4}
                  />
                </mesh>
              </group>
            ))}
          </>
        )}

        {variant === "octahedronGrid" && (
          <>
            <mesh>
              <octahedronGeometry args={[1.05, 0]} />
              <meshStandardMaterial
                color={solidColor}
                metalness={isLight ? 0.45 : 0.88}
                roughness={isLight ? 0.32 : 0.22}
                flatShading
              />
            </mesh>
            <mesh scale={1.38}>
              <boxGeometry args={[1.55, 1.55, 1.55]} />
              <meshBasicMaterial color={wireColor} wireframe transparent opacity={0.24} />
            </mesh>
            <mesh rotation={ringAngles[1]}>
              <torusGeometry args={[1.95, 0.014, 12, 80]} />
              <meshBasicMaterial color={ringColor} transparent opacity={0.45} />
            </mesh>
          </>
        )}
      </group>
    </Float>
  );
}

export default function Project3DStage({ variant }: { variant: Scene3DVariant }) {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[var(--border-mid)] bg-[var(--bg-page)] transition-colors duration-300">
      <Canvas
        camera={{ position: [0, 0, 4.6], fov: 42 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={isLight ? 0.95 : 0.45} />
        <directionalLight position={[5, 5, 5]} intensity={isLight ? 1.8 : 2.4} color="#ffffff" />
        <directionalLight position={[-4, -3, -2]} intensity={0.9} color={isLight ? "#71717a" : "#a1a1aa"} />
        <pointLight position={[0, 2, 3]} intensity={1.1} color="#f4f4f5" />
        <Sculpture variant={variant} isLight={isLight} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.9} />
      </Canvas>
    </div>
  );
}
