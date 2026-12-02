import Link from "next/link";
import { ChefHat } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 55%, rgba(124,58,237,0.25), transparent 70%)",
        }}
      />
      <div className="relative">
        <Link href="/" aria-label="Idea Squad — home" className="mb-10 inline-block">
          <Logo height={40} />
        </Link>
        <ChefHat size={44} className="mx-auto mb-6 text-accent" aria-hidden />
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">Error 404</p>
        <h1 className="font-display mt-4 text-5xl font-bold sm:text-6xl">This idea burnt off the stove.</h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-mute">
          The page you’re looking for doesn’t exist or has moved. Let’s get you back to the kitchen.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center rounded-full bg-accent px-7 text-sm font-semibold text-black transition hover:bg-[#ffb733]"
          >
            Back to home
          </Link>
          <Link
            href="/#contact"
            className="inline-flex min-h-12 items-center rounded-full border border-white/20 px-7 text-sm font-semibold transition hover:border-accent hover:text-accent"
          >
            Contact us
          </Link>
        </div>
      </div>
    </main>
  );
}
