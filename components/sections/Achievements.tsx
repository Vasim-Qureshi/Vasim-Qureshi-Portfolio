"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  SearchCheck,
  LayoutGrid,
  Plug,
  Server,
  GitBranch,
  Sparkles,
  TrendingUp,
  ChevronDown,
  LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { achievementGroups } from "@/lib/data/achievements";

const ICONS: Record<string, LucideIcon> = {
  Code2,
  SearchCheck,
  LayoutGrid,
  Plug,
  Server,
  GitBranch,
  Sparkles,
  TrendingUp,
};

export function Achievements() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="achievements"
      className="border-t border-ink-700 bg-ink-950/40 py-28 sm:py-36"
    >
      <div className="container-px mx-auto max-w-5xl">
        <SectionHeading
          // eyebrow="// 03_achievements"
          title="Key Achievements"
          description="Practical range built across real projects — architecture, integrations, DevOps, and product thinking."
          className="mb-14"
        />

        <div className="space-y-3">
          {achievementGroups.map((group, i) => {
            const Icon = ICONS[group.icon] ?? Code2;
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
              >
                <GlassCard className="overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ink-600 bg-ink-700/60 text-brass-400">
                      <Icon size={18} />
                    </span>
                    <span className="flex-1 font-display text-base text-mist-100 sm:text-lg">
                      {group.title}
                    </span>
                    <span className="font-mono-tight text-xs text-mist-600">
                      {group.points.length} point{group.points.length > 1 ? "s" : ""}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="text-mist-600"
                    >
                      <ChevronDown size={16} />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <ul className="space-y-3 border-t border-ink-700 px-5 py-5 sm:px-6">
                          {group.points.map((point) => (
                            <li
                              key={point}
                              className="flex gap-3 text-sm leading-relaxed text-mist-400"
                            >
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brass-400" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
