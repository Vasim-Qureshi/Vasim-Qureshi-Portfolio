"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";

type Status = "idle" | "sending" | "sent" | "error";

const PROJECT_TYPES = [
  { value: "new-website", label: "New website" },
  { value: "web-app", label: "Web application" },
  { value: "e-commerce", label: "E-commerce store" },
  { value: "saas-platform", label: "SaaS platform" },
  { value: "landing-page", label: "Landing page" },
  { value: "redesign", label: "Redesign / revamp" },
  { value: "maintenance", label: "Maintenance / support" },
  { value: "other", label: "Other" },
];

const BUDGETS = [
  { value: "under-25k", label: "Under ₹25,000" },
  { value: "25k-75k", label: "₹25,000 – ₹75,000" },
  { value: "75k-1.5l", label: "₹75,000 – ₹1.5L" },
  { value: "1.5l-5l", label: "₹1.5L – ₹5L" },
  { value: "5l-plus", label: "₹5L+" },
  { value: "not-sure", label: "Not sure yet" },
];

const TIMELINES = [
  { value: "asap", label: "ASAP" },
  { value: "1-2-weeks", label: "1–2 weeks" },
  { value: "1-month", label: "Within a month" },
  { value: "1-3-months", label: "1–3 months" },
  { value: "flexible", label: "Flexible" },
];

const ENGAGEMENTS = [
  { value: "one-time", label: "One-time project" },
  { value: "part-time", label: "Part-time" },
  { value: "full-time", label: "Full-time" },
  { value: "retainer", label: "Monthly retainer" },
];

export function HireMe() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError(null);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/hire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
      setError("Network error. Please check your connection and try again.");
    }
  }

  return (
    <section id="hire-me" className="container-px mx-auto max-w-4xl py-28 sm:py-36">
      <SectionHeading
        title="Let's talk about your project"
        description="Share a few details about what you need built — the more context, the faster I can put together a plan."
        className="mb-10"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
      >
        <GlassCard className="p-6 sm:p-8">
          {status === "sent" ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <CheckCircle2 size={44} className="text-signal-400" />
              <p className="mt-4 font-display text-lg text-mist-100">Request received</p>
              <p className="mt-1 max-w-sm text-sm text-mist-400">
                Thanks for the details — I&apos;ll review your project and reply within 24–48
                hours.
              </p>
              <Button
                variant="secondary"
                className="mt-6"
                onClick={() => setStatus("idle")}
              >
                Submit another request
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Honeypot — hidden from real users, catches bots */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" name="name" type="text" required />
                <Field label="Email" name="email" type="email" required />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Phone (optional)" name="phone" type="tel" />
                <Field label="Company (optional)" name="company" type="text" />
              </div>

              <Field label="Your role / title (optional)" name="role" type="text" />

              <div className="grid gap-5 sm:grid-cols-2">
                <SelectField
                  label="Project type"
                  name="projectType"
                  options={PROJECT_TYPES}
                  required
                />
                <SelectField label="Budget range" name="budget" options={BUDGETS} required />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <SelectField label="Timeline" name="timeline" options={TIMELINES} required />
                <SelectField
                  label="Engagement type"
                  name="engagementType"
                  options={ENGAGEMENTS}
                  required
                />
              </div>

              <Field
                label="Reference links (optional)"
                name="referenceLinks"
                type="text"
                placeholder="Sites or apps you like, existing brand assets, etc."
              />

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block font-mono-tight text-xs text-mist-600"
                >
                  Project details
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  className="w-full resize-none rounded-xl border border-ink-600 bg-ink-900/60 px-4 py-3 text-sm text-mist-100 outline-none transition-colors placeholder:text-mist-800 focus:border-brass-400/60"
                  placeholder="What are you building? What problem does it solve, and who's it for?"
                />
              </div>

              {status === "error" && error && (
                <p className="flex items-center gap-2 rounded-lg border border-red-900/40 bg-red-950/30 px-3 py-2 text-xs text-red-300">
                  <AlertCircle size={14} className="shrink-0" /> {error}
                </p>
              )}

              <Button
                type="submit"
                variant="primary"
                disabled={status === "sending"}
                className="w-full sm:w-auto"
              >
                {status === "sending" ? "Sending..." : "Send Request"} <Send size={15} />
              </Button>
            </form>
          )}
        </GlassCard>
      </motion.div>
    </section>
  );
}

function Field({
  label,
  name,
  type,
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block font-mono-tight text-xs text-mist-600">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-ink-600 bg-ink-900/60 px-4 py-3 text-sm text-mist-100 outline-none transition-colors placeholder:text-mist-800 focus:border-brass-400/60"
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  options,
  required,
}: {
  label: string;
  name: string;
  options: { value: string; label: string }[];
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block font-mono-tight text-xs text-mist-600">
        {label}
      </label>
      <select
        id={name}
        name={name}
        required={required}
        defaultValue=""
        className="w-full appearance-none rounded-xl border border-ink-600 bg-ink-900/60 px-4 py-3 text-sm text-mist-100 outline-none transition-colors focus:border-brass-400/60"
      >
        <option value="" disabled>
          Select...
        </option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-ink-900 text-mist-100">
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
