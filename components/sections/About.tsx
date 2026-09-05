"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { SITE } from "@/constants/site";

const FOCUS_AREAS = [
  "MERN Stack",
  "Next.js",
  "AI-Assisted Development",
  "REST APIs",
  "Authentication",
  "Performance Optimization",
  "Prompt Engineering",
  "Deployment & SEO",
];

const STATS = [
  { label: "Projects shipped", value: "14+" },
  { label: "Years building", value: "2+" },
  { label: "Stack", value: "MERN" },
  { label: "Formal degree", value: "None" },
];

export function About() {
  return (
    <section id="about" className="container-px mx-auto max-w-7xl py-28 sm:py-36">
      <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <SectionHeading
          // eyebrow="// 01_about"
          title="About Vasim Qureshi — Full Stack Web Developer in Jaipur"
          description={`No degree, no company badge — just shipped software. I'm ${SITE.name}, a self-taught Full Stack Developer in Jaipur, Rajasthan building real, production-ready web applications with the MERN stack and Next.js.`}
        />

        <div className="space-y-8">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="text-mist-400 leading-relaxed"
          >
            My portfolio reflects hands-on experience across SaaS platforms, business websites, dashboards, internal tools, and custom web applications — primarily built with the MERN stack and Next.js.
            I’m a self-taught full-stack developer focused on building real-world, production-ready applications from the ground up.
            I work across the entire development lifecycle, from planning and architecture to UI development, backend APIs, database integration, authentication, deployment, optimization, and maintenance.
            I also use modern AI development tools such as Claude and ChatGPT as part of my engineering workflow. They help me research, iterate, debug, and move faster — but I remain responsible for understanding, reviewing, testing, and maintaining everything that ships.
            I may not have a traditional computer science degree or years of corporate experience, but I’ve built my skills through continuous learning, hands-on development, problem-solving, and actually shipping projects.
            <div>“I believe skills are demonstrated by what you build, how you solve problems, and what you can ship — not just by what’s written on a resume.”</div>
          </motion.p>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
              >
                <GlassCard className="p-4">
                  <p className="font-display text-2xl text-brass-400">
                    {stat.value}
                  </p>
                  <p className="mt-1 font-mono-tight text-xs text-mist-600">
                    {stat.label}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          <div>
            <p className="mb-3 font-mono-tight text-xs text-mist-600">
              {"// core focus areas"}
            </p>
            <div className="flex flex-wrap gap-2">
              {FOCUS_AREAS.map((area, i) => (
                <motion.span
                  key={area}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.35, delay: i * 0.03 }}
                  className="rounded-full border border-ink-600 bg-ink-800/50 px-3.5 py-1.5 text-sm text-mist-200"
                >
                  {area}
                </motion.span>
              ))}
            </div>
          </div>

          <a
            href="#services"
            className="inline-block font-mono-tight text-sm text-mist-400 underline decoration-ink-600 underline-offset-4 transition-colors hover:text-brass-300 hover:decoration-brass-400"
          >
            See Website Development Services →
          </a>
        </div>
      </div>
    </section>
  );
}
