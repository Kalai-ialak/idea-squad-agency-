"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Button";

export const ENQUIRE_EVENT = "idea-squad:enquire";

export function Services() {
  const enquire = (name: string) => {
    window.dispatchEvent(new CustomEvent(ENQUIRE_EVENT, { detail: name }));
  };

  return (
    <section id="services" aria-labelledby="services-title" className="relative bg-bg2 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Our menu"
            title={<span id="services-title">Twelve dishes. One connected team.</span>}
          >
            Choose a dish or bring us the full brief. Each one is delivered by the same squad,
            so your message stays consistent everywhere.
          </SectionHeading>
        </Reveal>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((s, i) => (
            <motion.li
              key={s.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 4) * 0.07 }}
              className="spin-border group relative bg-bg"
            >
              <div className="flex h-full flex-col p-7">
                <span className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-white/[0.03] text-violet transition-colors duration-300 group-hover:border-accent/50 group-hover:text-accent">
                  <s.icon size={22} strokeWidth={1.7} aria-hidden />
                </span>
                <h3 className="font-display text-xl font-semibold leading-snug">{s.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-mute">{s.description}</p>
                <a
                  href="#contact"
                  onClick={() => enquire(s.name)}
                  aria-label={`Enquire about the ${s.name} dish`}
                  className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors group-hover:text-accent"
                >
                  Enquire
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </a>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
