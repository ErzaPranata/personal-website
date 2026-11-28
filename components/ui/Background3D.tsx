"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import * as THREE from "three";

const SECTION_Y_POSITIONS: Record<string, number> = {
  about: 14,
  projects: 8,
  education: 2,
  experience: -4,
  skills: -10,
  contact: -16,
};

// Warna torus bergeser halus mengikuti section aktif
const SECTION_COLORS: Record<string, string> = {
  about: "#a855f7",
  projects: "#c026d3",
  education: "#8b5cf6",
  experience: "#d946ef",
  skills: "#7c3aed",
  contact: "#a855f7",
};

const { damp } = THREE.MathUtils;

function AnimatedTorus({ activeSection, reduceMotion }: { activeSection: string; reduceMotion: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshBasicMaterial>(null);
  const invalidate = useThree((s) => s.invalidate);
  // Geometri lebih ringan di layar kecil (dibaca sekali saat mount; komponen tanpa SSR)
  const [tubular, radial] = window.innerWidth < 768 ? [128, 24] : [256, 64];

  // Nilai animasi disimpan di ref agar scroll/pointer tidak memicu re-render React
  const pointer = useRef({ x: 0, y: 0 });
  const motion = useRef({ progress: 0, lastProgress: 0, spin: 0, px: 0, py: 0 });
  const targetColor = useRef(new THREE.Color(SECTION_COLORS.about));

  useEffect(() => {
    targetColor.current.set(SECTION_COLORS[activeSection] ?? SECTION_COLORS.about);
    // Mode reduced motion pakai frameloop "demand": render ulang hanya saat section berganti
    if (reduceMotion) invalidate();
  }, [activeSection, reduceMotion, invalidate]);

  useEffect(() => {
    if (reduceMotion) return;
    // Canvas ada di wrapper pointer-events-none, jadi pointer dibaca dari window (mouse dan sentuhan)
    const onPointerMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [reduceMotion]);

  useFrame((state, delta) => {
    const mesh = meshRef.current;
    const material = materialRef.current;
    if (!mesh || !material) return;

    const targetY = SECTION_Y_POSITIONS[activeSection] ?? 14;
    if (reduceMotion) {
      mesh.position.set(0, targetY, 0);
      material.color.copy(targetColor.current);
      return;
    }

    const m = motion.current;
    // delta bisa 0 di frame pertama: 0/0 = NaN akan merusak scale/rotasi selamanya
    if (delta <= 0) return;
    const dt = Math.min(delta, 0.1); // cegah lompatan setelah tab kembali aktif

    // Scroll-scrub: rotasi terikat progres scroll, dihaluskan agar terasa "berat" dan mulus
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const rawProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    m.progress = damp(m.progress, rawProgress, 4, dt);

    // Kecepatan scroll menambah putaran sesaat, lalu meluruh
    const velocity = (m.progress - m.lastProgress) / dt;
    m.lastProgress = m.progress;
    m.spin = damp(m.spin, Math.min(Math.abs(velocity) * 6, 3), 3, dt);

    m.px = damp(m.px, pointer.current.x, 2.5, dt);
    m.py = damp(m.py, pointer.current.y, 2.5, dt);

    const t = state.clock.elapsedTime;
    mesh.rotation.x = 1.2 + m.progress * Math.PI * 1.5 + m.py * 0.3;
    mesh.rotation.y = 0.5 + m.progress * Math.PI * 2 + m.px * 0.4;
    mesh.rotation.z += dt * (0.05 + m.spin * 0.5);

    mesh.position.y = damp(mesh.position.y, targetY, 3.5, dt);
    mesh.position.x = damp(mesh.position.x, m.px * 2, 2.5, dt);

    // Sedikit "bernapas" + membesar saat scroll cepat
    const scale = 1.6 + Math.sin(t * 0.6) * 0.03 + m.spin * 0.04;
    mesh.scale.setScalar(scale);

    material.color.lerp(targetColor.current, 1 - Math.exp(-3 * dt));
    material.opacity = 0.15 + m.spin * 0.03;
  });

  return (
    <mesh ref={meshRef} scale={1.6} rotation={[1.2, 0.5, 0]}>
      <torusKnotGeometry args={[9, 1.2, tubular, radial]} />
      <meshBasicMaterial ref={materialRef} color={SECTION_COLORS.about} wireframe transparent opacity={0.15} />
    </mesh>
  );
}

export default function Background3D({ activeSection }: { activeSection: string }) {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      {/* dpr dibatasi: layar HP DPR 3 tanpa batas = 9x piksel per frame */}
      <Canvas
        camera={{ position: [0, 0, 30], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ powerPreference: "high-performance" }}
        frameloop={reduceMotion ? "demand" : "always"}
      >
        <AnimatedTorus activeSection={activeSection} reduceMotion={reduceMotion} />
      </Canvas>
    </div>
  );
}
