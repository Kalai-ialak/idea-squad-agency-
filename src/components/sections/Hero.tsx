"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { HeroVisual } from "@/components/three/HeroVisual";
import { KitchenParallax } from "@/components/three/KitchenParallax";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -70]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.2]);

  return (
    <section
      id="home"
      ref={ref}
      aria-labelledby="hero-title"
      className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden"
    >
      <KitchenParallax />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-4 px-5 pb-16 pt-32 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:pb-10 lg:pt-28">
        <motion.div style={{ y: textY, opacity: fade }}>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-6 text-[11px] font-semibold uppercase leading-relaxed tracking-[0.22em] text-accent sm:text-xs"
          >
            Idea Squad Agency · Creative thinking. Real execution.
          </motion.p>

          <h1
            id="hero-title"
            className="font-display text-[clamp(2.4rem,6vw,4.9rem)] font-extrabold leading-[0.98]"
          >
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              Big Ideas.
            </motion.span>
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              Bold <span className="text-accent">Execution.</span>
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-mute sm:text-xl"
          >
            From digital campaigns to real-world experiences, we turn ambitious ideas into
            marketing that moves businesses forward.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <ButtonLink href="#contact" className="w-full sm:w-auto">
              Let’s Build Something
            </ButtonLink>
            <ButtonLink href="#services" variant="outline" className="w-full sm:w-auto">
              Explore Our Menu
            </ButtonLink>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-10 text-xs font-semibold uppercase tracking-[0.3em] text-mute"
          >
            Digital · Branding · Advertising · Experiences
          </motion.p>
        </motion.div>

        <motion.div
          style={{ y: visualY }}
          className="relative h-[340px] sm:h-[420px] lg:h-[640px]"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
