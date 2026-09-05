"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { projects } from "@/lib/data/projects";

export function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-ink-700 bg-ink-950/40 py-28 sm:py-36"
    >
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          // eyebrow="// 04_projects"
          title="Full Stack Web Development Projects & Portfolio"
          description="Live, deployed MERN Stack and Next.js projects — from schema design to production. Every link below is a working web application."
          className="mb-16"
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 2) * 0.1 }}
            >
              <GlassCard glow className="h-full overflow-hidden">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-ink-600 bg-ink-700">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-ink-600 bg-ink-900/70 px-3 py-1 font-mono-tight text-xs text-brass-300 backdrop-blur">
                    {project.category}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="font-display text-xl text-mist-100">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist-400">
                    {project.description}
                  </p>

                  <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5">
                    {project.features.slice(0, 6).map((f) => (
                      <li
                        key={f}
                        className="font-mono-tight text-xs text-mist-600"
                      >
                        · {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <Badge key={t}>{t}</Badge>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center gap-4 border-t border-ink-700 pt-5">
                    {project.github && (
                      <a
                        href={project.github}
                        className="inline-flex items-center gap-1.5 font-mono-tight text-sm text-mist-400 transition-colors hover:text-mist-100"
                      >
                        <Github size={15} /> Code
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono-tight text-sm text-brass-400 transition-colors hover:text-brass-300"
                      >
                        <ExternalLink size={15} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        <a
          href="#contact"
          className="mt-8 inline-block font-mono-tight text-sm text-mist-400 underline decoration-ink-600 underline-offset-4 transition-colors hover:text-brass-300 hover:decoration-brass-400"
        >
          Hire a Full Stack Developer in Jaipur →
        </a>
      </div>
    </section>
  );
}
