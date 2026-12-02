"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { portfolio, portfolioFilters, type PortfolioProject } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Button";

const tone = {
  purple: ["#4b0aa8", "#7c3aed", "#ffa500"],
  orange: ["#7a3b00", "#ffa500", "#7c3aed"],
  mixed: ["#4b0aa8", "#ffa500", "#7c3aed"],
} as const;

const stableSvgCoordinate = (value: number) => Number(value.toFixed(3));

function CoverArt({ art, accent }: Pick<PortfolioProject, "art" | "accent">) {
  const [a, b, c] = tone[accent];
  const id = `g-${art}-${accent}`;
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor="#0d0b14" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${id})`} />
      {art === "orbit" && (
        <g fill="none" stroke={b} strokeOpacity="0.7">
          <circle cx="200" cy="150" r="40" fill={b} fillOpacity="0.9" />
          <ellipse cx="200" cy="150" rx="120" ry="44" transform="rotate(-20 200 150)" />
          <ellipse cx="200" cy="150" rx="150" ry="60" transform="rotate(25 200 150)" strokeOpacity="0.35" />
          <circle cx="302" cy="120" r="9" fill={c} stroke="none" />
        </g>
      )}
      {art === "grid" && (
        <g fill="none" stroke="#fff" strokeOpacity="0.28">
          {Array.from({ length: 9 }).map((_, i) => (
            <path key={i} d={`M${i * 50} 0V300M0 ${i * 38}H400`} />
          ))}
          <rect x="90" y="70" width="140" height="90" rx="8" fill={b} fillOpacity="0.85" stroke="none" />
          <rect x="190" y="130" width="120" height="90" rx="8" fill={c} fillOpacity="0.8" stroke="none" />
        </g>
      )}
      {art === "wave" && (
        <g fill="none" strokeWidth="3">
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M0 ${150 + i * 18} C100 ${60 + i * 12} 200 ${260 - i * 10} 400 ${130 + i * 16}`}
              stroke={i % 2 ? b : c}
              strokeOpacity={0.35 + i * 0.12}
            />
          ))}
        </g>
      )}
      {art === "burst" && (
        <g stroke={b} strokeWidth="3" strokeLinecap="round">
          {Array.from({ length: 18 }).map((_, i) => {
            const t = (i / 18) * Math.PI * 2;
            return (
              <line
                key={i}
                x1={stableSvgCoordinate(200 + Math.cos(t) * 40)}
                y1={stableSvgCoordinate(150 + Math.sin(t) * 40)}
                x2={stableSvgCoordinate(200 + Math.cos(t) * (100 + (i % 3) * 22))}
                y2={stableSvgCoordinate(150 + Math.sin(t) * (100 + (i % 3) * 22))}
                strokeOpacity={0.9 - (i % 3) * 0.25}
              />
            );
          })}
          <circle cx="200" cy="150" r="28" fill={c} stroke="none" />
        </g>
      )}
      {art === "stack" && (
        <g>
          <rect x="70" y="60" width="170" height="104" rx="6" fill={b} fillOpacity="0.9" />
          <rect x="130" y="110" width="170" height="104" rx="6" fill={c} fillOpacity="0.85" />
          <rect x="190" y="160" width="140" height="84" rx="6" fill="#fff" fillOpacity="0.14" />
        </g>
      )}
      {art === "rings" && (
        <g fill="none" stroke={b} strokeWidth="3">
          {[30, 56, 82, 108].map((r, i) => (
            <circle key={r} cx="200" cy="150" r={r} strokeOpacity={1 - i * 0.2} stroke={i % 2 ? c : b} />
          ))}
        </g>
      )}
    </svg>
  );
}

export function Work() {
  const [filter, setFilter] = useState<(typeof portfolioFilters)[number]>("All");
  const items = filter === "All" ? portfolio : portfolio.filter((p) => p.category === filter);

  return (
    <section id="work" aria-labelledby="work-title" className="bg-bg2 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Selected work"
              title={<span id="work-title">Ideas, shown in action.</span>}
            >
              A preview of the kind of work we create. These are concept projects for demonstration;
              approved client work will replace them.
            </SectionHeading>
          </Reveal>

          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
            {portfolioFilters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`min-h-10 rounded-full border px-5 text-sm font-medium transition-colors ${
                  filter === f
                    ? "button-primary border-transparent"
                    : "border-line text-mute hover:border-accent hover:text-ink"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <motion.ul layout className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {items.map((p) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="group"
              >
                <article className="overflow-hidden rounded-3xl border border-line bg-bg transition-colors duration-300 group-hover:border-white/25">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
                      <CoverArt art={p.art} accent={p.accent} />
                    </div>
                    <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-bg/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-ink backdrop-blur">
                      {p.category}
                    </span>
                    {p.concept && (
                      <span className="absolute right-4 top-4 rounded-full bg-accent px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-black">
                        Concept
                      </span>
                    )}
                    <span className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-white text-black opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight size={18} aria-hidden />
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-semibold">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-mute">{p.summary}</p>
                  </div>
                </article>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <p className="mt-8 text-sm text-mute" aria-live="polite">
          Showing {items.length} concept project{items.length === 1 ? "" : "s"}.
        </p>
      </div>
    </section>
  );
}
