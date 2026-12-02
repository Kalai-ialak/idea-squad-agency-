"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Globe } from "lucide-react";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/ui/BrandIcons";

const SEEN_KEY = "idea-squad-intro-seen";

const subscribeNoop = () => () => {};
function readSeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}
const TOTAL_MS = 5200;

const chips = [
  { label: "Instagram", Icon: InstagramIcon, x: -168, hue: "#7c3aed" },
  { label: "Facebook", Icon: FacebookIcon, x: -56, hue: "#4b0aa8" },
  { label: "YouTube", Icon: YoutubeIcon, x: 56, hue: "#ffa500" },
  { label: "Website", Icon: Globe, x: 168, hue: "#7c3aed" },
];

const captions = ["Something’s cooking…", "Mixing in every channel…", "Ideas in Action — served."];

function Bowl({ stirring }: { stirring: boolean }) {
  return (
    <svg viewBox="0 0 420 300" className="h-auto w-full" role="img" aria-label="A cooking bowl">
      <defs>
        <linearGradient id="bowlBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6d28d9" />
          <stop offset="0.55" stopColor="#3b0f8c" />
          <stop offset="1" stopColor="#1b0a3d" />
        </linearGradient>
        <radialGradient id="broth" cx="50%" cy="40%" r="65%">
          <stop offset="0" stopColor="#ffd27a" />
          <stop offset="0.6" stopColor="#ffa500" />
          <stop offset="1" stopColor="#c2410c" />
        </radialGradient>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffa500" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffa500" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="210" cy="140" rx="200" ry="70" fill="url(#glow)" />

      {/* back of bowl */}
      <ellipse cx="210" cy="118" rx="150" ry="34" fill="#150a33" />
      {/* broth */}
      <ellipse cx="210" cy="122" rx="138" ry="28" fill="url(#broth)" />
      <g opacity="0.55" fill="#fff6e0">
        <circle cx="170" cy="120" r="3" />
        <circle cx="228" cy="126" r="2.400" />
        <circle cx="256" cy="118" r="3.200" />
        <circle cx="196" cy="130" r="2" />
      </g>

      {/* spoon */}
      <motion.g
        animate={stirring ? { rotate: [-16, 16, -16] } : { rotate: 0 }}
        transition={{ duration: 1.1, repeat: stirring ? Infinity : 0, ease: "easeInOut" }}
        style={{ originX: "50%", originY: "100%" }}
      >
        <rect x="262" y="26" width="9" height="108" rx="4.500" fill="#e9c58a" transform="rotate(8 266 130)" />
        <ellipse cx="274" cy="132" rx="15" ry="9" fill="#d9a85f" transform="rotate(8 274 132)" />
      </motion.g>

      {/* front of bowl */}
      <path
        d="M52 112 C52 118 56 124 64 134 C86 212 140 262 210 262 C280 262 334 212 356 134 C364 124 368 118 368 112 C340 142 280 156 210 156 C140 156 80 142 52 112 Z"
        fill="url(#bowlBody)"
      />
      <path
        d="M52 112 C80 142 140 156 210 156 C280 156 340 142 368 112"
        fill="none"
        stroke="#ffa500"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <ellipse cx="210" cy="112" rx="158" ry="40" fill="none" stroke="#ffa500" strokeWidth="5" opacity="0.9" />
      <path d="M84 176 C104 222 150 246 196 252" fill="none" stroke="#fff" strokeOpacity="0.14" strokeWidth="6" strokeLinecap="round" />

      {/* base */}
      <ellipse cx="210" cy="266" rx="62" ry="9" fill="#1b0a3d" />
      <ellipse cx="210" cy="276" rx="110" ry="9" fill="#000" opacity="0.4" />
    </svg>
  );
}

export function CookingIntro() {
  const reduce = useReducedMotion();
  const [dismissed, setDismissed] = useState(false);
  const [phase, setPhase] = useState(0);
  // Server snapshot is "not seen" so the overlay is in the first paint; the
  // client snapshot hides it right away if it already played this session.
  const seen = useSyncExternalStore(subscribeNoop, readSeen, () => false);
  const visible = !dismissed && !seen;

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* storage may be blocked */
    }
    setDismissed(true);
  }, []);

  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const total = reduce ? 1600 : TOTAL_MS;
    const timers = [
      setTimeout(() => setPhase(1), reduce ? 0 : 1500),
      setTimeout(() => setPhase(2), reduce ? 0 : 3500),
      setTimeout(finish, total),
    ];
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [visible, reduce, finish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          role="dialog"
          aria-label="Welcome animation"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: "blur(8px)" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="intro-root fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-bg"
        >
          {/* kitchen backdrop: tiled wall + warm light */}
          <div
            aria-hidden
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
              maskImage: "radial-gradient(ellipse at 50% 45%, #000 20%, transparent 75%)",
              WebkitMaskImage: "radial-gradient(ellipse at 50% 45%, #000 20%, transparent 75%)",
            }}
          />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 45% at 50% 62%, rgba(255,165,0,0.22), transparent 70%), radial-gradient(ellipse 50% 40% at 50% 0%, rgba(124,58,237,0.28), transparent 70%)",
            }}
          />

          {/* hanging pendant lamp */}
          <div aria-hidden className="absolute left-1/2 top-0 -translate-x-1/2">
            <div className="mx-auto h-16 w-px bg-white/20 sm:h-24" />
            <div className="h-5 w-12 rounded-t-full bg-gradient-to-b from-accent/90 to-accent/40" />
            <div className="mx-auto -mt-0.5 h-3 w-3 rounded-full bg-[#ffd27a] shadow-[0_0_40px_14px_rgba(255,165,0,0.5)]" />
          </div>

          <div className="relative flex h-[min(78vh,520px)] w-[min(94vw,560px)] flex-col items-center justify-end">
            {/* icons popping out of the bowl */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 top-0">
              {chips.map((c, i) => {
                const scale = typeof window !== "undefined" && window.innerWidth < 480 ? 0.62 : 1;
                const fx = c.x * scale;
                return (
                  <motion.div
                    key={c.label}
                    className="absolute left-1/2 flex flex-col items-center gap-2"
                    style={{ top: "30%", marginLeft: -28 }}
                    initial={{ x: 0, y: 190, scale: 0, opacity: 0, rotate: 0 }}
                    animate={
                      phase >= 1
                        ? {
                            x: [0, fx * 0.55, fx],
                            y: [190, -70, 0],
                            scale: [0, 1.2, 1],
                            opacity: [0, 1, 1],
                            rotate: [0, i % 2 ? 24 : -24, 0],
                          }
                        : {}
                    }
                    transition={{
                      duration: reduce ? 0.01 : 1.15,
                      delay: reduce ? 0 : i * 0.22,
                      ease: [0.22, 1, 0.36, 1],
                      times: [0, 0.55, 1],
                    }}
                  >
                    <span
                      className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-bg2 text-white shadow-lg"
                      style={{
                        boxShadow: `0 12px 36px -10px ${c.hue}, inset 0 0 0 1px rgba(255,255,255,0.04)`,
                        background: `linear-gradient(145deg, ${c.hue}55, #13111b 70%)`,
                      }}
                    >
                      <c.Icon width={26} height={26} />
                    </span>
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: phase >= 1 ? 1 : 0 }}
                      transition={{ delay: reduce ? 0 : 1.1 + i * 0.22 }}
                      className="text-[11px] font-medium uppercase tracking-[0.14em] text-mute"
                    >
                      {c.label}
                    </motion.span>
                  </motion.div>
                );
              })}
            </div>

            {/* steam */}
            <div aria-hidden className="absolute bottom-[36%] left-1/2 flex -translate-x-1/2 gap-6">
              {[0, 1, 2].map((s) => (
                <span
                  key={s}
                  className="block h-12 w-3 rounded-full bg-white/25 blur-md"
                  style={{
                    animation: reduce ? undefined : `steam 2.4s ease-out ${s * 0.6}s infinite`,
                  }}
                />
              ))}
            </div>

            {/* bowl */}
            <motion.div
              initial={reduce ? false : { scale: 0.6, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-[min(78vw,380px)]"
              style={{ animation: reduce || phase === 0 ? undefined : "sizzle 0.25s linear infinite" }}
            >
              <Bowl stirring={!reduce && phase < 2} />
            </motion.div>
          </div>

          {/* caption */}
          <div className="relative mt-2 h-16 text-center" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.p
                key={phase}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className={`font-display text-2xl font-semibold sm:text-3xl ${
                  phase === 2 ? "text-accent" : "text-ink"
                }`}
              >
                {captions[phase]}
              </motion.p>
            </AnimatePresence>
            <p className="mt-1 text-xs uppercase tracking-[0.3em] text-mute">Idea Squad Agency</p>
          </div>

          <button
            type="button"
            onClick={finish}
            className="absolute bottom-6 right-6 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-mute transition hover:border-accent hover:text-accent sm:bottom-8 sm:right-8"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
