"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/constants/site";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    // Wire this up to your API route or form provider (e.g. Resend, Formspree).
    setTimeout(() => setStatus("sent"), 900);
  }

  return (
    <section id="contact" className="container-px mx-auto max-w-7xl py-28 sm:py-36">
      <div className="grid gap-16 lg:grid-cols-[0.8fr_1fr]">
        <div>
          <SectionHeading
            // eyebrow="// 07_contact"
            title="Let's build something that ships"
            description="Have a project, a role, or just a question about the stack? I read every message myself."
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
