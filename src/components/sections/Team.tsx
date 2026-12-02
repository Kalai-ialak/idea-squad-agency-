import { ChefHat } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Button";

const chefs = [
  {
    number: "01",
    name: "The Strategy Chef",
    specialty: "Insight & direction",
    introduction:
      "Gets to know your goals and audience, then brings the right ingredients together for a clear plan.",
  },
  {
    number: "02",
    name: "The Creative Chef",
    specialty: "Ideas & storytelling",
    introduction:
      "Turns the brief into memorable stories and visuals that give your brand its own flavour.",
  },
  {
    number: "03",
    name: "The Growth Chef",
    specialty: "Campaigns & performance",
    introduction:
      "Puts each idea to work across the right channels and keeps an eye on what moves the needle.",
  },
  {
    number: "04",
    name: "The Production Chef",
    specialty: "Making it happen",
    introduction:
      "Brings the moving parts together, from first draft to final delivery, so good ideas make it out into the world.",
  },
];

export function Team() {
  return (
    <section id="team" aria-labelledby="team-title" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute -right-32 top-12 h-80 w-80 rounded-full bg-violet/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Meet the team"
            title={<span id="team-title">A good idea takes a whole kitchen.</span>}
          >
            Meet the chefs behind the work. Each brings a different speciality to the table, and
            together we take your ideas from the first spark to the final serve.
          </SectionHeading>
        </Reveal>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {chefs.map((chef, index) => (
            <li key={chef.number}>
              <Reveal delay={index * 0.08} className="h-full">
                <article className="group h-full rounded-3xl border border-line bg-white/[0.025] p-6 transition-colors duration-300 hover:border-accent/40 hover:bg-white/[0.045] sm:p-7">
                  <div className="mb-10 flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                      <ChefHat size={23} strokeWidth={1.7} aria-hidden />
                    </span>
                    <span className="font-display text-sm font-semibold text-mute">{chef.number}</span>
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                    {chef.specialty}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-tight">
                    {chef.name}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-mute">{chef.introduction}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
