"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { testimonials } from "@/lib/data/content";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="container-px mx-auto max-w-7xl py-28 sm:py-36"
    >
      <SectionHeading
        // eyebrow="// 06_testimonials"
        title="Client Reviews for Website & Web Application Development"
        align="center"
        className="mb-16"
      />

      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <GlassCard className="h-full p-6">
              <Quote size={20} className="text-brass-400/70" />
              <p className="mt-4 text-sm leading-relaxed text-mist-200">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-6 border-t border-ink-700 pt-4">
                <p className="font-display text-sm text-mist-100">{t.name}</p>
                <p className="font-mono-tight text-xs text-mist-600">
                  {t.role}
                </p>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
