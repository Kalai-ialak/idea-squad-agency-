import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CookingIntro } from "@/components/intro/CookingIntro";
import { About } from "@/components/sections/About";
import { BrandStatement } from "@/components/sections/BrandStatement";
import { ContactForm } from "@/components/sections/ContactForm";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { Team } from "@/components/sections/Team";
import { Work } from "@/components/sections/Work";

export const dynamic = "force-dynamic";

export default function Home() {
  // Form runs in demonstration mode until DATABASE_URL or CONTACT_WEBHOOK_URL is configured.
  const demoMode = !process.env.DATABASE_URL?.trim() && !process.env.CONTACT_WEBHOOK_URL?.trim();

  return (
    <>
      <noscript>
        <style>{`.intro-root{display:none!important}`}</style>
      </noscript>
      <CookingIntro />
      <Navbar />
      <main id="main">
        <Hero />
        <BrandStatement />
        <About />
        <Team />
        <Services />
        <Process />
        <Work />
        <Industries />
        <FinalCTA />
        <ContactForm demoMode={demoMode} />
      </main>
      <Footer />
    </>
  );
}
