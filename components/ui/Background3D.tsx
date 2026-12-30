"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

// Jalur pita: x = pecahan setengah lebar layar, y = satuan dunia. Di hero pita ada di sisi kanan, jauh dari teks.
const PATH: [number, number][] = [
  [0.3, 17], [0.72, 9], [0.94, 1], [0.6, -6], [-0.1, -11], [-0.8, -16], [-0.95, -24],
  [-0.65, -31], [0.1, -36], [0.85, -41], [0.95, -48], [0.4, -54], [-0.4, -60],
];
const TRAVEL = 40; // jarak naik pita dari awal sampai akhir halaman
const HALF_HEIGHT = 30 * Math.tan(THREE.MathUtils.degToRad(22.5)); // setengah tinggi area pandang di z = 0

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vToCamera;
  varying vec4 vClip;
  varying float vPathY;
  void main() {
    vUv = uv;
    vPathY = position.y;
    vNormalView = normalMatrix * normal;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vToCamera = -mv.xyz;
    vClip = projectionMatrix * mv;
    gl_Position = vClip;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uHead;
  uniform float uTime;
  uniform float uIntensity;
  uniform float uHalo;
  uniform float uOpen;
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vToCamera;
  varying vec4 vClip;
  varying float vPathY;
  void main() {
    float facing = abs(dot(normalize(vNormalView), normalize(vToCamera)));
    float rim = pow(1.0 - facing, 2.0);
    float drawn = smoothstep(uHead, uHead + 2.0, vPathY);
    float tip = exp(-abs(vPathY - uHead - 1.5) * 0.5);
    float pulse = pow(0.5 + 0.5 * sin(vUv.x * 36.0 - uTime * 0.9), 14.0);
    // Kolom tengah diredupkan supaya pita tidak bersaing dengan teks
    float side = mix(0.2, 1.0, smoothstep(0.4, 0.85, abs(vClip.x / vClip.w)));
    // Di hero, area bawah layar bebas teks: pita tetap terang sampai keluar layar
    side = mix(side, 1.0, uOpen * smoothstep(-0.4, -0.65, vClip.y / vClip.w));
    float shape = mix(0.3 + rim * 0.7, pow(facing, 3.0) * 0.2, uHalo);
    vec3 color = mix(vec3(0.55, 0.25, 0.95), vec3(0.95, 0.88, 1.0), clamp(rim * 0.5 + tip * 0.6 + pulse * 0.6, 0.0, 1.0) * (1.0 - uHalo * 0.7));
    float alpha = shape * (1.0 + tip * 0.8 + pulse * 0.6) * drawn * side * uIntensity;
    gl_FragColor = vec4(color, alpha);
  }
`;

// offset menggeser untaian, sehingga satu jalur cukup untuk pita utama dan filamen pendampingnya
const STRANDS = [
  { radius: 0.2, offset: 0, halo: 0 },
  { radius: 1.5, offset: 0, halo: 1 },
  { radius: 0.05, offset: 1.1, halo: 0 },
  { radius: 0.035, offset: -1.5, halo: 0 },
];

function LightRibbon({ reduceMotion }: { reduceMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const invalidate = useThree((s) => s.invalidate);
  // Dibulatkan: address bar HP mengubah tinggi layar saat scroll dan tidak boleh membangun ulang geometri
  const aspect = useThree((s) => Math.round((s.size.width / s.size.height) * 4) / 4);
  const small = useThree((s) => s.size.width < 768);
  const motion = useRef({ progress: 0, head: 14, time: 0, intensity: 0, open: 0 });

  const strands = useMemo(() => {
    const halfWidth = HALF_HEIGHT * Math.max(aspect, 0.5);
    return STRANDS.map(({ radius, offset, halo }) => {
      const curve = new THREE.CatmullRomCurve3(
        PATH.map(([x, y], i) => new THREE.Vector3(x * halfWidth + offset * Math.sin(i * 1.7), y + offset * 0.6, Math.cos(i * 1.3) * 2 + offset))
      );
      const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uHead: { value: 14 }, uTime: { value: 0 }, uIntensity: { value: 0 }, uHalo: { value: halo }, uOpen: { value: 0 } },
      });
      return { geometry: new THREE.TubeGeometry(curve, small ? 180 : 360, radius, small ? 8 : 14), material };
    });
  }, [aspect, small]);

  useEffect(() => {
    invalidate();
    return () => strands.forEach((s) => { s.geometry.dispose(); s.material.dispose(); });
  }, [strands, invalidate]);

  useEffect(() => {
    if (reduceMotion) return;
    const onScroll = () => invalidate();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduceMotion, invalidate]);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;
    const m = motion.current;

    if (reduceMotion) {
      Object.assign(m, { progress: 0, head: -100, intensity: 0.4 });
    } else {
      const dt = Math.min(delta, 0.05); // setelah jeda, delta bisa sangat besar
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      const pastHero = Math.min(window.scrollY / (window.innerHeight * 0.8), 1);
      const intensity = THREE.MathUtils.lerp(small ? 0.55 : 1, small ? 0.22 : 0.5, pastHero);
      const head = -progress * TRAVEL - 15 - progress * 2; // selalu di bawah tepi layar
      const open = small ? 0 : 1 - pastHero; // di HP teks hero selebar layar, jadi tetap diredupkan

      m.progress = THREE.MathUtils.damp(m.progress, progress, 5, dt);
      m.head = THREE.MathUtils.damp(m.head, head, 2.2, dt);
      m.intensity = THREE.MathUtils.damp(m.intensity, intensity, 3, dt);
      m.open = THREE.MathUtils.damp(m.open, open, 3, dt);
      m.time += dt;

      // Di HP render berhenti saat diam agar baterai dan GPU tidak terbebani; di desktop kilau tetap berjalan
      const moving = Math.abs(m.head - head) > 0.02 || Math.abs(m.progress - progress) > 0.0005;
      if (!small || moving) invalidate();
    }

    group.position.y = m.progress * TRAVEL;
    for (const child of group.children) {
      const { uniforms } = (child as THREE.Mesh).material as THREE.ShaderMaterial;
      uniforms.uHead.value = m.head;
      uniforms.uTime.value = m.time;
      uniforms.uIntensity.value = m.intensity;
      uniforms.uOpen.value = m.open;
    }
  });

  return (
    <group ref={groupRef}>
      {strands.map((s, i) => (
        <mesh key={i} geometry={s.geometry} material={s.material} frustumCulled={false} />
      ))}
    </group>
  );
}

export default function Background3D() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      {/* dpr dibatasi: layar HP DPR 3 tanpa batas = 9x piksel per frame */}
      <Canvas camera={{ position: [0, 0, 30], fov: 45 }} dpr={[1, 1.5]} frameloop="demand">
        <LightRibbon reduceMotion={reduceMotion} />
      </Canvas>
    </div>
  );
}
