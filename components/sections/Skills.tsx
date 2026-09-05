"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { skillGroups } from "@/lib/data/content";

export function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-ink-700 bg-ink-950/40 py-28 sm:py-36"
    >
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          // eyebrow="// 02_skills"
          title="Full Stack Development Skills & Technologies"
          description="A practical, production-tested MERN Stack and Next.js toolkit — chosen for shipping speed and reliability, not resume padding."
          align="left"
          className="mb-16"
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: gi * 0.08 }}
            >
              <GlassCard glow className="p-6">
                <h3 className="font-display text-lg text-mist-100">
                  {group.category}
                </h3>
                <div className="mt-5 space-y-4">
                  {group.items.map((item, i) => (
                    <div key={item.name}>
                      <div className="mb-1.5 flex items-center justify-between font-mono-tight text-xs text-mist-400">
                        <span>{item.name}</span>
                        <span>{item.level}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink-700">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.level}%` }}
                          viewport={{ once: true, margin: "-60px" }}
                          transition={{ duration: 0.8, delay: i * 0.06, ease: "easeOut" }}
                          className="h-full rounded-full bg-gradient-to-r from-brass-500 to-brass-300"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
