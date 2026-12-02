import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Button";

const pillars = [
  {
    title: "Strategy first",
    text: "Every project starts with your goals and your audience, so the creative work has a clear job to do.",
  },
  {
    title: "Creative that works",
    text: "We design ideas that are memorable and practical, built for the channels where they will actually run.",
  },
  {
    title: "Execution included",
    text: "Planning, production and launch stay under one roof, so ideas reach the real world without hand-off gaps.",
  },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <Reveal>
          <SectionHeading
            eyebrow="About Idea Squad"
            title={
              <span id="about-title">
                We Don’t Just Think It. <span className="text-accent">We Make It Happen.</span>
              </span>
            }
          >
            Idea Squad is a full-service marketing agency for businesses that want more than
            recommendations. We combine strategic thinking, creative production and hands-on
            campaign execution, across online and offline channels, so your marketing stays
            consistent from first idea to final delivery.
          </SectionHeading>
        </Reveal>

        <ol className="divide-y divide-line border-y border-line">
          {pillars.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 0.1}>
                <div className="flex gap-6 py-8">
                  <span className="font-display text-sm font-semibold text-accent">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
                    <p className="mt-2 leading-relaxed text-mute">{p.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
