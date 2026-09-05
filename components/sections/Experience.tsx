"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { experience, certificates } from "@/lib/data/content";

export function Experience() {
  return (
    <section id="experience" className="container-px mx-auto max-w-7xl py-28 sm:py-36">
      <div className="grid gap-16 lg:grid-cols-[1fr_0.6fr]">
        <div>
          <SectionHeading
            // eyebrow="// 05_experience"
            title="Freelance & Independent Full Stack Developer Experience"
            description="Independent, freelance full stack development work — from planning and architecture to deployment and support, for clients in Jaipur and remotely across India."
            className="mb-12"
          />

          <div className="relative border-l border-ink-600 pl-8">
            {experience.map((item, i) => (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative pb-4"
              >
                <span className="absolute -left-[calc(2rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full bg-brass-400 ring-4 ring-ink-900" />
                <p className="font-mono-tight text-xs text-brass-400">
                  {item.period}
                </p>
                <h3 className="mt-1 font-display text-xl text-mist-100">
                  {item.role}
                </h3>
                <p className="font-mono-tight text-sm text-mist-600">
                  {item.org}
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mist-400">
                  {item.summary}
                </p>
                <ul className="mt-4 space-y-2">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2 text-sm text-mist-400"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-mist-600" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-6 font-mono-tight text-xs text-mist-600">
            {"// certificates"}
          </p>
          <div className="space-y-4">
            {certificates.map((cert, i) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <GlassCard glow className="p-5">
                  <p className="font-display text-base text-mist-100">
                    {cert.title}
                  </p>
                  <p className="mt-1 font-mono-tight text-xs text-mist-600">
                    {cert.issuer}
                  </p>
                  <p className="mt-1 font-mono-tight text-xs text-mist-600">
                    {cert.year}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
            <GlassCard className="p-5">
              <p className="font-display text-base text-mist-100">
                Secondary Education
              </p>
              <p className="mt-1 font-mono-tight text-xs text-mist-600">
                Foundation · Shree Jain Swatamber Terapanthi Senior Secondary School, Jaipur, Rajasthan.
              </p>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
