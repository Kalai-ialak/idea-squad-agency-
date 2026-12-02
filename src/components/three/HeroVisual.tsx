"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";
import { Component, useSyncExternalStore, type ReactNode } from "react";

/** Static, accessible fallback: a bowl with a bulb rising from it. */
export function StaticBulb() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <svg viewBox="0 0 360 400" className="h-full max-h-[420px] w-auto" role="img" aria-label="Lightbulb rising from a cooking bowl">
        <defs>
          <radialGradient id="sbGlow" cx="50%" cy="38%" r="50%">
            <stop offset="0" stopColor="#ffa500" stopOpacity="0.45" />
            <stop offset="1" stopColor="#ffa500" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sbBowl" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6d28d9" />
            <stop offset="1" stopColor="#1b0a3d" />
          </linearGradient>
        </defs>
        <circle cx="180" cy="170" r="170" fill="url(#sbGlow)" />
        <path d="M180 40c-52 0-92 38-92 86 0 30 16 50 32 66 9 9 14 20 14 31v12h92v-12c0-11 5-22 14-31 16-16 32-36 32-66 0-48-40-86-92-86z" fill="none" stroke="#a78bfa" strokeOpacity="0.7" strokeWidth="3" />
        <g stroke="#ffc266" strokeOpacity="0.6" strokeWidth="1.500">
          <path d="M140 100l36 24 34-30M176 124l-20 50M176 124l40 40M156 174l60-10M140 100l-12 50 28 24" fill="none" />
        </g>
        {[[140, 100], [176, 124], [210, 94], [156, 174], [216, 164], [128, 150]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="5" fill={i % 3 === 0 ? "#ffa500" : "#a78bfa"} />
        ))}
        <rect x="146" y="226" width="68" height="18" rx="6" fill="#ffa500" />
        <rect x="152" y="248" width="56" height="10" rx="5" fill="#ffb733" />
        <path d="M60 300c0 50 50 84 120 84s120-34 120-84H60z" fill="url(#sbBowl)" />
        <ellipse cx="180" cy="300" rx="120" ry="24" fill="#ffa500" opacity="0.9" />
        <ellipse cx="180" cy="300" rx="120" ry="24" fill="none" stroke="#ffd27a" strokeWidth="3" />
      </svg>
    </div>
  );
}

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => <StaticBulb />,
});

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <StaticBulb /> : this.props.children;
  }
}

function detectCapabilities() {
  const wide = window.matchMedia("(min-width: 1024px)").matches;
  const fine = window.matchMedia("(pointer: fine)").matches;
  let webgl = false;
  try {
    const c = document.createElement("canvas");
    webgl = Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    webgl = false;
  }
  return `${wide && webgl ? "3d" : "static"}|${fine ? "fine" : "touch"}`;
}

const subscribe = () => () => {};

export function HeroVisual() {
  const reduce = useReducedMotion();
  // Server snapshot is "static|touch" → no hydration mismatch; client upgrades.
  const caps = useSyncExternalStore(subscribe, detectCapabilities, () => "static|touch");
  const [mode, pointerKind] = caps.split("|");

  if (mode !== "3d") return <StaticBulb />;

  return (
    <SceneBoundary>
      <HeroScene animate={!reduce} pointer={pointerKind === "fine"} />
    </SceneBoundary>
  );
}
