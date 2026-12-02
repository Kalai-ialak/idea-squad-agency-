"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { processSteps } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Button";

export function Process() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const progress = (active / (processSteps.length - 1)) * 100;

  return (
    <section aria-labelledby="process-title" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <Reveal>
        <SectionHeading
          eyebrow="Our process"
          title={<span id="process-title">From first question to final result.</span>}
        >
          Five clear stages keep every project focused, transparent and moving. Select a stage to
          follow the path.
        </SectionHeading>
      </Reveal>

      <div className="relative mt-16">
        {/* connecting line (desktop) */}
        <div aria-hidden className="absolute left-0 right-0 top-[22px] hidden h-px bg-line lg:block">
          <motion.div
            className="h-px bg-gradient-to-r from-violet to-accent"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        {/* connecting line (mobile) */}
        <div aria-hidden className="absolute bottom-6 left-[21px] top-6 w-px bg-line lg:hidden" />

        <ol className="grid gap-4 lg:grid-cols-5 lg:gap-6">
          {processSteps.map((s, i) => {
            const isActive = i === active;
            const reached = i <= active;
            return (
              <li key={s.n} className="relative">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  aria-current={isActive ? "step" : undefined}
                  className="group flex w-full gap-5 text-left lg:block"
                >
                  <span
                    className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border font-display text-sm font-semibold transition-colors duration-300 ${
                      reached ? "border-accent bg-bg text-accent" : "border-line bg-bg text-mute"
                    }`}
                  >
                    {isActive && !reduce && (
                      <motion.span
                        aria-hidden
                        className="absolute inset-0 rounded-full border border-accent"
                        animate={{ scale: [1, 1.5], opacity: [0.7, 0] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                      />
                    )}
                    {s.n}
                  </span>
                  <span
                    className={`block flex-1 rounded-2xl border p-5 transition-all duration-300 lg:mt-8 lg:min-h-[190px] ${
                      isActive
                        ? "border-accent/40 bg-white/[0.04]"
                        : "border-line bg-transparent group-hover:border-white/20"
                    }`}
                  >
                    <span className="block font-display text-xl font-semibold">{s.title}</span>
                    <span className="mt-2 block text-sm leading-relaxed text-mute">{s.text}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
