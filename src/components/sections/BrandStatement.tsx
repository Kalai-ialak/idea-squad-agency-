"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Globe, Image as ImageIcon, MessageSquare, Newspaper, PanelTop, Search, Signpost, Tent } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Button";

function Tile({ icon, label, tone }: { icon: ReactNode; label: string; tone: "digital" | "physical" }) {
  return (
    <div
      className={`flex h-36 w-44 shrink-0 flex-col justify-between rounded-2xl border p-4 sm:h-44 sm:w-56 ${
        tone === "digital"
          ? "border-violet/30 bg-gradient-to-br from-violet/15 to-transparent"
          : "border-accent/30 bg-gradient-to-br from-accent/10 to-transparent"
      }`}
    >
      <span className={tone === "digital" ? "text-violet" : "text-accent"}>{icon}</span>
      <span className="text-sm font-medium text-ink">{label}</span>
    </div>
  );
}

export function BrandStatement() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, -160]);

  return (
    <section aria-labelledby="statement-title" className="relative border-y border-line bg-bg2 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="One partner"
            title={
              <span id="statement-title">
                One Squad. <span className="text-accent">Every Marketing Move.</span>
              </span>
            }
          >
            Great marketing is more than a single campaign. It is a connected experience across every
            place your audience discovers, experiences and remembers your brand.
          </SectionHeading>
        </Reveal>
      </div>

      <div ref={ref} className="relative mt-16 overflow-hidden" aria-hidden>
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-bg2 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-bg2 to-transparent" />
        <motion.div style={{ x }} className="flex w-max items-center gap-4 px-8">
          <Tile tone="digital" label="Websites" icon={<PanelTop size={26} />} />
          <Tile tone="digital" label="Search" icon={<Search size={26} />} />
          <Tile tone="digital" label="Social" icon={<MessageSquare size={26} />} />
          <Tile tone="digital" label="Online presence" icon={<Globe size={26} />} />
          <div className="flex w-40 items-center gap-1 sm:w-64">
            <span className="h-px flex-1 bg-gradient-to-r from-violet to-accent" />
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-accent" />
            <span className="h-px flex-1 bg-gradient-to-r from-accent to-accent/20" />
          </div>
          <Tile tone="physical" label="Billboards" icon={<Signpost size={26} />} />
          <Tile tone="physical" label="Print" icon={<Newspaper size={26} />} />
          <Tile tone="physical" label="Events" icon={<Tent size={26} />} />
          <Tile tone="physical" label="Branded materials" icon={<ImageIcon size={26} />} />
        </motion.div>
      </div>
    </section>
  );
}
