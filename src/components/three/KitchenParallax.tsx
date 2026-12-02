"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useEffect, type ReactNode } from "react";

/**
 * A layered, purely-SVG kitchen. Every layer sits at a different depth and
 * shifts against the pointer, producing a 3D parallax "room" effect without
 * needing a photograph. Swap the layers for real kitchen photography later
 * (see the note in the README) by replacing the SVGs with <Image> layers.
 */

const WALL = "#13111b";
const LINE = "rgba(255,255,255,0.07)";

function Layer({
  depth,
  mx,
  my,
  children,
  blur = 0,
}: {
  depth: number;
  mx: ReturnType<typeof useSpring>;
  my: ReturnType<typeof useSpring>;
  children: ReactNode;
  blur?: number;
}) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth * 0.7);
  return (
    <motion.div
      aria-hidden
      className="absolute -inset-[6%]"
      style={{ x, y, filter: blur ? `blur(${blur}px)` : undefined, willChange: "transform" }}
    >
      {children}
    </motion.div>
  );
}

const svgProps = {
  className: "h-full w-full",
  viewBox: "0 0 1600 900",
  preserveAspectRatio: "xMidYMid slice",
} as const;

function BackWall() {
  return (
    <svg {...svgProps}>
      <defs>
        <pattern id="tiles" width="80" height="80" patternUnits="userSpaceOnUse">
          <path d="M80 0H0V80" fill="none" stroke={LINE} strokeWidth="1.500" />
        </pattern>
        <linearGradient id="wallFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a1030" />
          <stop offset="1" stopColor={WALL} />
        </linearGradient>
        <radialGradient id="windowGlow" cx="50%" cy="50%" r="60%">
          <stop offset="0" stopColor="#ffa500" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffa500" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#wallFade)" />
      <rect width="1600" height="900" fill="url(#tiles)" />
      {/* window with warm light */}
      <ellipse cx="330" cy="330" rx="330" ry="300" fill="url(#windowGlow)" />
      <rect x="210" y="150" width="240" height="320" rx="8" fill="#2a1a55" stroke="rgba(255,255,255,0.18)" strokeWidth="4" />
      <rect x="226" y="166" width="208" height="288" rx="4" fill="#ffb347" opacity="0.28" />
      <path d="M330 166V454M226 310H434" stroke="rgba(255,255,255,0.2)" strokeWidth="4" />
      {/* open shelf with jars */}
      <rect x="1040" y="250" width="420" height="10" rx="3" fill="#3b2a66" />
      <rect x="1040" y="430" width="420" height="10" rx="3" fill="#3b2a66" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={1070 + i * 98} y={170} width="64" height="80" rx="10" fill="#7c3aed" opacity={0.35 + i * 0.08} />
          <rect x={1078 + i * 98} y={158} width="48" height="14" rx="4" fill="#ffa500" opacity="0.8" />
        </g>
      ))}
      {[0, 1, 2].map((i) => (
        <rect key={i} x={1080 + i * 130} y={372} width="96" height="58" rx="10" fill="#4b0aa8" opacity="0.6" />
      ))}
    </svg>
  );
}

function MidRail() {
  return (
    <svg {...svgProps}>
      <defs>
        <radialGradient id="bulbGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffb84d" stopOpacity="0.8" />
          <stop offset="1" stopColor="#ffa500" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* pendant lamps: bulbs echo the Idea Squad mark */}
      {[
        { x: 640, len: 120 },
        { x: 820, len: 190 },
        { x: 1000, len: 140 },
      ].map(({ x, len }) => (
        <g key={x}>
          <line x1={x} y1="0" x2={x} y2={len} stroke="rgba(255,255,255,0.28)" strokeWidth="2" />
          <path d={`M${x - 38} ${len + 42} Q${x} ${len - 10} ${x + 38} ${len + 42}Z`} fill="#2c1a5e" stroke="rgba(255,255,255,0.15)" />
          <circle cx={x} cy={len + 62} r="70" fill="url(#bulbGlow)" />
          <circle cx={x} cy={len + 50} r="13" fill="#ffd27a" />
        </g>
      ))}
      {/* utensil rail */}
      <line x1="1160" y1="120" x2="1560" y2="120" stroke="rgba(255,255,255,0.3)" strokeWidth="5" strokeLinecap="round" />
      {/* ladle */}
      <g stroke="#cfc7e8" strokeWidth="6" strokeLinecap="round" fill="none">
        <path d="M1220 120V300" />
        <path d="M1202 300a18 18 0 0 0 36 0z" fill="#cfc7e8" />
      </g>
      {/* whisk */}
      <g stroke="#cfc7e8" strokeWidth="3" fill="none" strokeLinecap="round">
        <path d="M1330 120V240" strokeWidth="6" />
        <path d="M1330 240c-34 10-34 80 0 90M1330 240c34 10 34 80 0 90M1330 240c-14 14-14 76 0 90M1330 240c14 14 14 76 0 90" />
      </g>
      {/* spatula */}
      <g fill="#ffa500" stroke="none">
        <rect x="1440" y="120" width="8" height="140" rx="4" />
        <rect x="1424" y="258" width="40" height="64" rx="8" opacity="0.9" />
      </g>
    </svg>
  );
}

function Counter() {
  return (
    <svg {...svgProps}>
      <defs>
        <linearGradient id="counterTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a1a55" />
          <stop offset="1" stopColor="#120b26" />
        </linearGradient>
        <radialGradient id="potGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffa500" stopOpacity="0.4" />
          <stop offset="1" stopColor="#ffa500" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect y="690" width="1600" height="210" fill="url(#counterTop)" />
      <rect y="684" width="1600" height="8" fill="#4b0aa8" opacity="0.7" />
      <ellipse cx="1180" cy="660" rx="260" ry="60" fill="url(#potGlow)" />
      {/* stock pot */}
      <g>
        <rect x="1060" y="540" width="240" height="144" rx="14" fill="#3a2478" stroke="rgba(255,255,255,0.18)" strokeWidth="3" />
        <rect x="1050" y="528" width="260" height="22" rx="10" fill="#5b36b8" />
        <rect x="1020" y="590" width="40" height="12" rx="6" fill="#5b36b8" />
        <rect x="1300" y="590" width="40" height="12" rx="6" fill="#5b36b8" />
        <rect x="1160" y="506" width="40" height="22" rx="8" fill="#ffa500" />
      </g>
      {/* cutting board + vegetables */}
      <g>
        <rect x="360" y="640" width="360" height="40" rx="10" fill="#8a5a2b" />
        <circle cx="440" cy="620" r="30" fill="#ffa500" />
        <circle cx="520" cy="628" r="24" fill="#f97316" />
        <ellipse cx="610" cy="626" rx="46" ry="22" fill="#7c3aed" opacity="0.85" />
      </g>
      {/* mixing bowl */}
      <g>
        <path d="M800 600h180c0 60-40 84-90 84s-90-24-90-84z" fill="#4b0aa8" stroke="rgba(255,255,255,0.2)" strokeWidth="3" />
        <ellipse cx="890" cy="600" rx="90" ry="14" fill="#ffa500" opacity="0.8" />
      </g>
    </svg>
  );
}

function Foreground() {
  return (
    <svg {...svgProps}>
      {/* out-of-focus herbs + spoon edge for depth */}
      <g fill="#34d399" opacity="0.28">
        <ellipse cx="90" cy="820" rx="70" ry="22" transform="rotate(-30 90 820)" />
        <ellipse cx="160" cy="780" rx="60" ry="18" transform="rotate(20 160 780)" />
        <ellipse cx="50" cy="740" rx="56" ry="16" transform="rotate(-60 50 740)" />
      </g>
      <g fill="#ffa500" opacity="0.22">
        <ellipse cx="1520" cy="840" rx="110" ry="30" transform="rotate(-14 1520 840)" />
        <circle cx="1570" cy="800" r="44" />
      </g>
    </svg>
  );
}

export function KitchenParallax() {
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 70, damping: 20, mass: 0.6 });
  const my = useSpring(rawY, { stiffness: 70, damping: 20, mass: 0.6 });
  const rotateY = useTransform(mx, (v) => v * 0.04);
  const rotateX = useTransform(my, (v) => v * -0.04);

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * -2);
      rawY.set((e.clientY / window.innerHeight - 0.5) * -2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, rawX, rawY]);

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden" style={{ perspective: 1400 }}>
      <motion.div
        className="absolute inset-0"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d", willChange: "transform" }}
      >
        <Layer depth={14} mx={mx} my={my}>
          <BackWall />
        </Layer>
        <Layer depth={30} mx={mx} my={my}>
          <MidRail />
        </Layer>
        <Layer depth={52} mx={mx} my={my}>
          <Counter />
        </Layer>
        <Layer depth={96} mx={mx} my={my} blur={5}>
          <Foreground />
        </Layer>
      </motion.div>

      {/* steam wisps over the pot */}
      <div className="absolute bottom-[34%] right-[22%] hidden gap-5 lg:flex">
        {[0, 1, 2].map((s) => (
          <span
            key={s}
            className="block h-14 w-3 rounded-full bg-white/20 blur-md"
            style={{ animation: reduce ? undefined : `steam 3s ease-out ${s * 0.8}s infinite` }}
          />
        ))}
      </div>

      {/* readability veil: keeps headline contrast strong */}
      <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-bg/20" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />
    </div>
  );
}
