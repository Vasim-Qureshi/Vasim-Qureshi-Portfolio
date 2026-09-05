"use client";

import { motion } from "framer-motion";
import { Globe, LayoutDashboard, Sparkles, Gauge, LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { services } from "@/lib/data/content";

const ICONS: Record<string, LucideIcon> = {
  Globe,
  LayoutDashboard,
  Sparkles,
  Gauge,
};

export function Services() {
  return (
    <section id="services" className="container-px mx-auto max-w-7xl py-28 sm:py-36">
      <SectionHeading
        // eyebrow="// 03_services"
        title="Website & Web Application Development Services in Jaipur"
        description="Scoped, production-ready website and web application development services for businesses in Jaipur and beyond — from a single landing page to a full internal platform."
        className="mb-16"
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, i) => {
          const Icon = ICONS[service.icon] ?? Globe;
          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <GlassCard glow className="h-full p-6">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-ink-600 bg-ink-700/60 text-brass-400">
                  <Icon size={20} />
                </div>
                <h3 className="font-display text-lg text-mist-100">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-400">
                  {service.description}
                </p>
                <ul className="mt-4 space-y-1.5 border-t border-ink-700 pt-4">
                  {service.deliverables.map((d) => (
                    <li
                      key={d}
                      className="font-mono-tight text-xs text-mist-600"
                    >
                      · {d}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>

      <a
        href="#projects"
        className="mt-8 inline-block font-mono-tight text-sm text-mist-400 underline decoration-ink-600 underline-offset-4 transition-colors hover:text-brass-300 hover:decoration-brass-400"
      >
        Explore Full Stack Web Development Projects →
      </a>
    </section>
  );
}
