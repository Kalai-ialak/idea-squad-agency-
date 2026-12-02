import { Mail, MapPin, Phone } from "lucide-react";
import { hasContact, navLinks, siteConfig } from "@/lib/config";
import { services } from "@/data/services";
import { Logo } from "@/components/ui/Logo";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/ui/BrandIcons";
import { Globe } from "lucide-react";

const socials = [
  { key: "instagram", label: "Instagram", Icon: InstagramIcon },
  { key: "facebook", label: "Facebook", Icon: FacebookIcon },
  { key: "youtube", label: "YouTube", Icon: YoutubeIcon },
  { key: "website", label: "Website", Icon: Globe },
] as const;

export function Footer() {
  const links = socials.filter((s) => siteConfig.social[s.key]);

  return (
    <footer className="relative border-t border-line bg-bg2">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo height={44} />
          <p className="mt-5 font-display text-xl font-semibold text-accent">
            {siteConfig.tagline}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-mute">
            One partner for online marketing, offline advertising, branding, creative
            production and campaign execution.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {links.length > 0 ? (
              links.map(({ key, label, Icon }) => (
                <a
                  key={key}
                  href={siteConfig.social[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Idea Squad on ${label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-mute transition hover:border-accent hover:text-accent"
                >
                  <Icon width={18} height={18} />
                </a>
              ))
            ) : (
              <p className="text-xs text-mute/70">Social profiles coming soon.</p>
            )}
          </div>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink">
            order
          </h3>
          <ul className="space-y-3 text-sm text-mute">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={l.href} className="transition hover:text-accent">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink">
            Menu
          </h3>
          <ul className="space-y-3 text-sm text-mute">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <a href="#services" className="transition hover:text-accent">
                  {s.name}
                </a>
              </li>
            ))}
            <li>
              <a href="#services" className="text-accent">
                All 12 dishes →
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink">
            Contact
          </h3>
          <ul className="space-y-3 text-sm text-mute">
            <li className="flex items-start gap-3">
              <Mail size={16} className="mt-0.5 text-accent" aria-hidden />
              {hasContact.email ? (
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-accent">
                  {siteConfig.contact.email}
                </a>
              ) : (
                <span>Email — to be added</span>
              )}
            </li>
            <li className="flex items-start gap-3">
              <Phone size={16} className="mt-0.5 text-accent" aria-hidden />
              {hasContact.phone ? (
                <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-accent">
                  {siteConfig.contact.phone}
                </a>
              ) : (
                <span>Phone — to be added</span>
              )}
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-0.5 text-accent" aria-hidden />
              <span>{hasContact.address ? siteConfig.contact.address : "Address — to be added"}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-mute sm:px-8">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
