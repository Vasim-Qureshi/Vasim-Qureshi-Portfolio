"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/constants/site";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError(null);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/contact", {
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
    <section id="contact" className="container-px mx-auto max-w-7xl py-28 sm:py-36">
      <div className="grid gap-16 lg:grid-cols-[0.8fr_1fr]">
        <div>
          <SectionHeading
            // eyebrow="// 07_contact"
            title="Hire a Full Stack Developer in Jaipur"
            description="Looking to hire a Full Stack Developer in Jaipur for your next website or web application? Share the details — I read every message myself."
            className="mb-10"
          />

          <div className="space-y-4">
            <a
              href={`mailto:${SITE.email}`}
              className="flex items-center gap-3 font-mono-tight text-sm text-mist-400 transition-colors hover:text-brass-300"
            >
              <Mail size={16} /> {SITE.email}
            </a>
            <p className="flex items-center gap-3 font-mono-tight text-sm text-mist-400">
              <MapPin size={16} /> {SITE.location}
            </p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <GlassCard className="p-6 sm:p-8">
            {status === "sent" ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 size={40} className="text-signal-400" />
                <p className="mt-4 font-display text-lg text-mist-100">
                  Message sent
                </p>
                <p className="mt-1 text-sm text-mist-400">
                  Thanks for reaching out — I&apos;ll reply within a day or two.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Honeypot — hidden from real users, catches bots */}
                <input
                  type="text"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Name" name="name" type="text" required />
                  <Field label="Email" name="email" type="email" required />
                </div>
                <Field label="Subject" name="subject" type="text" />
                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block font-mono-tight text-xs text-mist-600"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full resize-none rounded-xl border border-ink-600 bg-ink-900/60 px-4 py-3 text-sm text-mist-100 outline-none transition-colors placeholder:text-mist-800 focus:border-brass-400/60"
                    placeholder="Tell me about your project..."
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
                  {status === "sending" ? "Sending..." : "Send Message"}{" "}
                  <Send size={15} />
                </Button>
              </form>
            )}
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type,
  required,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block font-mono-tight text-xs text-mist-600"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-xl border border-ink-600 bg-ink-900/60 px-4 py-3 text-sm text-mist-100 outline-none transition-colors placeholder:text-mist-800 focus:border-brass-400/60"
      />
    </div>
  );
}
