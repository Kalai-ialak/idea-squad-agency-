import { MessageCircle } from "lucide-react";
import { hasContact, whatsappHref } from "@/lib/config";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function FinalCTA() {
  return (
    <section aria-labelledby="cta-title" className="px-5 pb-24 sm:px-8 sm:pb-32">
      <div className="grain relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-line bg-bg2">
        {/* restrained 3D glow accent: three tilted rings */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 top-1/2 hidden h-[460px] w-[460px] -translate-y-1/2 md:block"
          style={{ perspective: 900 }}
        >
          <div className="absolute inset-12 rounded-full bg-[radial-gradient(circle,rgba(255,165,0,0.35),transparent_65%)] blur-2xl" />
          {[
            { s: 1, c: "rgba(124,58,237,0.7)", a: "ring-a" },
            { s: 0.76, c: "rgba(255,165,0,0.7)", a: "ring-b" },
            { s: 0.52, c: "rgba(124,58,237,0.5)", a: "ring-a" },
          ].map((r, i) => (
            <div
              key={i}
              className="absolute inset-0 m-auto rounded-full border"
              style={{
                width: `${r.s * 100}%`,
                height: `${r.s * 100}%`,
                borderColor: r.c,
                boxShadow: `0 0 30px ${r.c}, inset 0 0 30px ${r.c}`,
                animation: `${r.a} ${18 + i * 6}s linear infinite`,
                transformStyle: "preserve-3d",
              }}
            />
          ))}
        </div>

        <div className="relative z-10 px-6 py-16 sm:px-12 sm:py-24 lg:px-16">
          <Reveal>
            <h2
              id="cta-title"
              className="font-display max-w-3xl text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl"
            >
              Got an Idea? <span className="text-accent">Let’s Put It Into Action.</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute">
              Tell us what you’re building. Let’s create the right marketing plan to move it forward.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#contact" className="w-full sm:w-auto">
                Start a Project
              </ButtonLink>
              <ButtonLink
                href={whatsappHref}
                variant="outline"
                arrow={false}
                className="w-full sm:w-auto"
                {...(hasContact.whatsapp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <MessageCircle size={18} aria-hidden />
                Chat on WhatsApp
              </ButtonLink>
            </div>
            {!hasContact.whatsapp && (
              <p className="mt-4 text-xs text-mute/80">
                WhatsApp number not configured yet — this button will take you to the enquiry form.
              </p>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
