import { industries } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Button";

export function Industries() {
  return (
    <section aria-labelledby="industries-title" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <Reveal>
        <SectionHeading
          eyebrow="Industries"
          title={<span id="industries-title">Built for businesses that want to grow.</span>}
        >
          Our integrated approach adapts to different sectors. These are the industries we are set up
          to serve.
        </SectionHeading>
      </Reveal>

      <ul className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
        {industries.map((ind, i) => (
          <li key={ind.name} className="group bg-bg">
            <Reveal delay={(i % 4) * 0.06} y={14}>
              <div className="flex h-full min-h-44 flex-col justify-between p-6 transition-colors duration-300 group-hover:bg-white/[0.03] sm:p-8">
                <ind.icon
                  size={28}
                  strokeWidth={1.5}
                  className="text-violet transition-colors duration-300 group-hover:text-accent"
                  aria-hidden
                />
                <span className="font-display text-lg font-semibold leading-snug">{ind.name}</span>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
