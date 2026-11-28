"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

const SECTION_Y_POSITIONS: Record<string, number> = {
  about: 14,
  projects: 8,
  education: 2,
  experience: -4,
  skills: -10,
  contact: -16,
};

function AnimatedTorus({ activeSection }: { activeSection: string }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    const targetY = SECTION_Y_POSITIONS[activeSection] || 14;
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, delta * 3.5);
    meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, state.mouse.x * 2, delta * 2.5);
  });

  return (
    <mesh ref={meshRef} scale={1.6} rotation={[1.2, 0.5, 0]}>
      <torusKnotGeometry args={[9, 1.2, 256, 64]} />
      <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.15} />
    </mesh>
  );
}

export default function Background3D({ activeSection }: { activeSection: string }) {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 30], fov: 45 }}>
        <AnimatedTorus activeSection={activeSection} />
      </Canvas>
    </div>
  );
}