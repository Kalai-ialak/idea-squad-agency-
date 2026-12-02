"use client";

import { AlertCircle, CheckCircle2, Info, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { budgetRanges, services } from "@/data/services";
import { hasContact, siteConfig } from "@/lib/config";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/Button";

const ENQUIRE_EVENT = "idea-squad:enquire";

type Values = {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  details: string;
};
type Errors = Partial<Record<keyof Values, string>>;
type Status = "idle" | "submitting" | "success" | "demo" | "error";

const empty: Values = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  budget: "",
  details: "",
};

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Enter a valid email address.";
  if (v.phone.trim() && !/^[+\d][\d\s()-]{6,17}$/.test(v.phone.trim()))
    e.phone = "Enter a valid phone number, or leave it blank.";
  if (!v.service) e.service = "Choose the dish you need.";
  if (v.details.trim().length < 10) e.details = "Tell us a little more (at least 10 characters).";
  return e;
}

const field =
  "w-full rounded-xl border border-white/15 bg-bg px-4 py-3.5 text-base text-ink placeholder:text-mute/60 transition-colors focus:border-accent focus:outline-none aria-[invalid=true]:border-red-400";

function Field({
  id,
  label,
  error,
  required,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink">
        {label}
        {required && (
          <span className="text-accent" aria-hidden>
            {" "}
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm text-red-300">
          <AlertCircle size={14} aria-hidden />
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm({ demoMode }: { demoMode: boolean }) {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onEnquire = (e: Event) => {
      const name = (e as CustomEvent<string>).detail;
      setValues((v) => ({ ...v, service: name }));
      setErrors((er) => ({ ...er, service: undefined }));
    };
    window.addEventListener(ENQUIRE_EVENT, onEnquire);
    return () => window.removeEventListener(ENQUIRE_EVENT, onEnquire);
  }, []);

  useEffect(() => {
    if (status !== "idle" && status !== "submitting") statusRef.current?.focus();
  }, [status]);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const a11y = (k: keyof Values) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    if (status === "submitting") return;
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(first)?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        setStatus("success");
        setValues(empty);
      } else if (res.status === 501) {
        setStatus("demo");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 sm:pb-32">
      <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title={<span id="contact-title">Start the conversation.</span>}
          >
            Share a few details about your project and the dishes you need. We will review your
            enquiry and respond with the right next step.
          </SectionHeading>

          <ul className="mt-10 space-y-5 text-mute">
            <li className="flex items-start gap-4">
              <Mail size={20} className="mt-0.5 text-accent" aria-hidden />
              {hasContact.email ? (
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-accent">
                  {siteConfig.contact.email}
                </a>
              ) : (
                <span>Email address — to be added</span>
              )}
            </li>
            <li className="flex items-start gap-4">
              <Phone size={20} className="mt-0.5 text-accent" aria-hidden />
              {hasContact.phone ? (
                <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-accent">
                  {siteConfig.contact.phone}
                </a>
              ) : (
                <span>Phone number — to be added</span>
              )}
            </li>
            <li className="flex items-start gap-4">
              <MapPin size={20} className="mt-0.5 text-accent" aria-hidden />
              <span>{hasContact.address ? siteConfig.contact.address : "Office address — to be added"}</span>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            onSubmit={onSubmit}
            noValidate
            aria-describedby="form-note"
            className="rounded-3xl border border-line bg-bg2 p-6 sm:p-10"
          >
            {demoMode && (
              <p
                id="form-note"
                className="mb-8 flex items-start gap-3 rounded-xl border border-accent/30 bg-accent/10 p-4 text-sm text-ink"
              >
                <Info size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden />
                <span>
                  <strong className="font-semibold">Demonstration mode.</strong> The enquiry inbox has not
                  been connected yet, so submissions are validated but not delivered.
                </span>
              </p>
            )}

            <div className="grid gap-6 sm:grid-cols-2">
              <Field id="name" label="Full name" required error={errors.name}>
                <input id="name" name="name" autoComplete="name" className={field} value={values.name} onChange={set("name")} {...a11y("name")} />
              </Field>
              <Field id="company" label="Company name" error={errors.company}>
                <input id="company" name="company" autoComplete="organization" className={field} value={values.company} onChange={set("company")} />
              </Field>
              <Field id="email" label="Email address" required error={errors.email}>
                <input id="email" name="email" type="email" autoComplete="email" className={field} value={values.email} onChange={set("email")} {...a11y("email")} />
              </Field>
              <Field id="phone" label="Phone number" error={errors.phone}>
                <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} value={values.phone} onChange={set("phone")} {...a11y("phone")} />
              </Field>
              <Field id="service" label="Dish required" required error={errors.service}>
                <select id="service" name="service" className={field} value={values.service} onChange={set("service")} {...a11y("service")}>
                  <option value="">Select a dish</option>
                  {services.map((s) => (
                    <option key={s.slug} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="budget" label="Estimated budget" error={errors.budget}>
                <select id="budget" name="budget" className={field} value={values.budget} onChange={set("budget")}>
                  <option value="">Select a range</option>
                  {budgetRanges.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field id="details" label="Project details" required error={errors.details}>
                  <textarea id="details" name="details" rows={5} className={`${field} resize-y`} value={values.details} onChange={set("details")} {...a11y("details")} />
                </Field>
              </div>
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="button-primary mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-8 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 size={18} className="animate-spin" aria-hidden /> Sending…
                </>
              ) : (
                <>
                  <Send size={18} aria-hidden /> Send enquiry
                </>
              )}
            </button>

            <div ref={statusRef} tabIndex={-1} aria-live="polite" className="mt-6 outline-none">
              {status === "success" && (
                <p className="flex items-start gap-3 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-300" aria-hidden />
                  Thank you — your enquiry was sent. We will get back to you soon.
                </p>
              )}
              {status === "demo" && (
                <p className="flex items-start gap-3 rounded-xl border border-accent/30 bg-accent/10 p-4 text-sm">
                  <Info size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden />
                  Your details passed validation, but the enquiry inbox is not connected yet, so nothing was
                  sent. Please contact us directly once contact details are published.
                </p>
              )}
              {status === "error" && (
                <p className="flex items-start gap-3 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm">
                  <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-300" aria-hidden />
                  Something went wrong and your enquiry was not sent. Please try again in a moment.
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
