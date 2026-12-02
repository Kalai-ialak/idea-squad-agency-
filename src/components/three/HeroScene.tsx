"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer, RoundedBox, Sparkles, Text } from "@react-three/drei";
import { useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";

type SceneProps = { animate: boolean; pointer: boolean };

/** Deterministic pseudo-random so the network is identical on every render. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function Bowl() {
  const geometry = useMemo(() => {
    const profile: [number, number][] = [
      [0.0, 0.0],
      [0.55, 0.0],
      [0.95, 0.12],
      [1.3, 0.42],
      [1.5, 0.85],
      [1.56, 1.0],
      [1.48, 1.02],
      [1.4, 0.9],
      [1.18, 0.52],
      [0.88, 0.24],
      [0.5, 0.1],
      [0.0, 0.08],
    ];
    return new THREE.LatheGeometry(
      profile.map(([x, y]) => new THREE.Vector2(x, y)),
      72,
    );
  }, []);

  return (
    <group>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color="#33107a"
          metalness={0.65}
          roughness={0.3}
          envMapIntensity={1.1}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, 1.01, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.52, 0.035, 16, 96]} />
        <meshStandardMaterial color="#ffa500" emissive="#ff8a00" emissiveIntensity={0.9} metalness={0.5} roughness={0.25} />
      </mesh>
      {/* glowing broth */}
      <mesh position={[0, 0.64, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.22, 64]} />
        <meshBasicMaterial color="#ffa733" />
      </mesh>
      <pointLight position={[0, 1.2, 0]} color="#ffa500" intensity={8} distance={7} />
    </group>
  );
}

function IdeaBulb({ animate }: { animate: boolean }) {
  const network = useRef<THREE.Group>(null);
  const nodes = useRef<THREE.Group>(null);

  const { points, lines } = useMemo(() => {
    const rand = seeded(42);
    const pts: THREE.Vector3[] = [];
    while (pts.length < 26) {
      const v = new THREE.Vector3((rand() - 0.5) * 1.3, (rand() - 0.5) * 1.45, (rand() - 0.5) * 1.3);
      // keep inside the bulb silhouette
      if ((v.x * v.x) / 0.42 + (v.y * v.y) / 0.55 + (v.z * v.z) / 0.42 < 1) pts.push(v);
    }
    const seg: number[] = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 0.55) seg.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(seg, 3));
    return { points: pts, lines: geo };
  }, []);

  useFrame((state, dt) => {
    if (!animate) return;
    if (network.current) network.current.rotation.y += dt * 0.25;
    if (nodes.current) {
      const t = state.clock.elapsedTime;
      nodes.current.children.forEach((child, i) => {
        const s = 1 + Math.sin(t * 1.4 + i) * 0.28;
        child.scale.setScalar(s);
      });
    }
  });

  return (
    <group position={[0, 2.85, 0]}>
      {/* glass */}
      <mesh scale={[1, 1.1, 1]}>
        <sphereGeometry args={[0.95, 48, 48]} />
        <meshPhysicalMaterial
          color="#d5c4ff"
          transparent
          opacity={0.16}
          roughness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.1}
          envMapIntensity={1.3}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* neck + screw bands (mirrors the bulb in the logo) */}
      <mesh position={[0, -1.1, 0]}>
        <cylinderGeometry args={[0.46, 0.34, 0.34, 40]} />
        <meshStandardMaterial color="#ffa500" metalness={0.8} roughness={0.28} />
      </mesh>
      {[-1.32, -1.46].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.33, 0.045, 12, 40]} />
          <meshStandardMaterial color="#ffb733" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}
      <mesh position={[0, -1.6, 0]}>
        <sphereGeometry args={[0.2, 24, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
        <meshStandardMaterial color="#ffa500" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* network of creative nodes */}
      <group ref={network} position={[0, 0.05, 0]}>
        <lineSegments geometry={lines}>
          <lineBasicMaterial color="#ffc266" transparent opacity={0.6} />
        </lineSegments>
        <group ref={nodes}>
          {points.map((p, i) => (
            <mesh key={i} position={p}>
              <sphereGeometry args={[0.045, 12, 12]} />
              <meshBasicMaterial color={i % 4 === 0 ? "#ffa500" : "#a78bfa"} />
            </mesh>
          ))}
        </group>
      </group>

      <pointLight color="#ffa500" intensity={9} distance={7} />
    </group>
  );
}

function Chip({ label, position }: { label: string; position: [number, number, number] }) {
  return (
    <group position={position}>
      <RoundedBox args={[0.72, 0.72, 0.12]} radius={0.14} smoothness={4}>
        <meshStandardMaterial
          color="#211044"
          emissive="#7c3aed"
          emissiveIntensity={0.3}
          metalness={0.4}
          roughness={0.3}
        />
      </RoundedBox>
      <Text
        position={[0, 0, 0.08]}
        fontSize={label === "WWW" ? 0.15 : 0.2}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>
    </group>
  );
}

function SocialOrbit({ animate }: { animate: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (animate && ref.current) ref.current.rotation.y += dt * 0.28;
  });
  const r = 3.1;
  return (
    <group ref={ref} position={[0, 1.6, 0]}>
      <Chip label="IG" position={[r, 0.2, 0]} />
      <Chip label="f" position={[0, 0.9, r]} />
      <Chip label="YT" position={[-r, 0.1, 0]} />
      <Chip label="WWW" position={[0, 0.7, -r]} />
    </group>
  );
}

function Rig({ animate, pointer, children }: SceneProps & { children: ReactNode }) {
  const group = useRef<THREE.Group>(null);
  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const tx = pointer && animate ? state.pointer.x * 0.4 : 0;
    const ty = pointer && animate ? -state.pointer.y * 0.16 : 0;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, tx, 3, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, ty, 3, dt);
  });
  return <group ref={group}>{children}</group>;
}

function Passthrough({ children }: { children?: ReactNode }) {
  return <>{children}</>;
}

export default function HeroScene({ animate, pointer }: SceneProps) {
  const Floating = animate ? Float : Passthrough;

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 2.3, 9.6], fov: 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={animate ? "always" : "demand"}
      aria-label="3D lightbulb rising from a cooking bowl"
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[-4, 3, 3]} color="#7c3aed" intensity={30} distance={14} />
      <pointLight position={[4, 1, 3]} color="#ffa500" intensity={18} distance={12} />

      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2.2} color="#7c3aed" position={[-5, 3, -2]} scale={[6, 3, 1]} />
        <Lightformer form="rect" intensity={2.6} color="#ffa500" position={[5, 2, 2]} scale={[4, 3, 1]} />
        <Lightformer form="ring" intensity={1.2} color="#ffffff" position={[0, 6, 0]} scale={4} rotation-x={Math.PI / 2} />
      </Environment>

      <Rig animate={animate} pointer={pointer}>
        <group position={[0, -1.7, 0]}>
          <Bowl />
          <Floating>
            <IdeaBulb animate={animate} />
          </Floating>
          <SocialOrbit animate={animate} />
          <Sparkles count={26} scale={[2.6, 2.4, 2.6]} position={[0, 2.1, 0]} size={3.2} speed={0.5} color="#ffd9a0" opacity={0.55} />
        </group>
      </Rig>

      <Sparkles count={46} scale={[10, 7, 6]} size={2} speed={0.25} color="#b99aff" opacity={0.7} />
      <ContactShadows position={[0, -1.72, 0]} opacity={0.55} scale={9} blur={2.8} far={4} color="#000000" />
    </Canvas>
  );
}
