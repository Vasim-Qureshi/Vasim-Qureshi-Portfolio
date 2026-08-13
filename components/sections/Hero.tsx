"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, CircleDot } from "lucide-react";
import { SITE } from "@/constants/site";
import { Button } from "@/components/ui/Button";

const CODE_LINES = [
  { n: 1, text: "import { build } from '@/lib/craft'" },
  { n: 2, text: "" },
  { n: 3, text: "export default function VasimQureshi() {" },
  { n: 4, text: "  const stack = ['Next.js', 'React', 'Node']" },
  { n: 5, text: "  const focus = 'AI-assisted, self-taught'" },
  { n: 6, text: "" },
  { n: 7, text: "  return build({ stack, focus, shipped: true })" },
  { n: 8, text: "}" },
];

function TypedEditor() {
  const [visibleChars, setVisibleChars] = useState(0);
  const fullText = CODE_LINES.map((l) => l.text).join("\n");

  useEffect(() => {
    if (visibleChars >= fullText.length) return;
    const speed = fullText[visibleChars] === "\n" ? 40 : 18;
    const t = setTimeout(() => setVisibleChars((v) => v + 1), speed);
    return () => clearTimeout(t);
  }, [visibleChars, fullText]);

  const typed = fullText.slice(0, visibleChars);
  const typedLines = typed.split("\n");

  return (
    <div className="rounded-2xl border border-ink-600 bg-ink-800/70 backdrop-blur-xl shadow-2xl shadow-black/40 overflow-hidden">
      <div className="flex items-center gap-2 border-b border-ink-600 bg-ink-700/60 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono-tight text-xs text-mist-600">
          portfolio/app/page.tsx
        </span>
      </div>
      <div className="p-5 font-mono text-[13px] leading-6 sm:text-sm">
        {CODE_LINES.map((line, i) => {
          const content = typedLines[i] ?? "";
          const isCurrent = i === typedLines.length - 1;
          return (
            <div key={line.n} className="flex">
              <span className="mr-4 w-4 select-none text-right text-mist-800">
                {line.n}
              </span>
              <span className="whitespace-pre text-mist-200">
                {content}
                {isCurrent && visibleChars < fullText.length && (
                  <span className="animate-blink text-brass-400">▍</span>
                )}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      {/* Ambient gradient mesh background (Three.js alternative) */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-40" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/4 -z-10 h-[32rem] w-[32rem] rounded-full bg-brass-500/20 blur-[120px] animate-float-slow"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 right-1/4 -z-10 h-[28rem] w-[28rem] rounded-full bg-signal-500/10 blur-[120px] animate-float-slower"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-transparent to-ink-900" />

      <div className="container-px mx-auto grid w-full max-w-7xl gap-16 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink-600 bg-ink-800/60 px-3 py-1.5 font-mono-tight text-xs text-mist-400"
          >
            <CircleDot size={12} className="text-signal-400" />
            available for freelance &amp; full-time roles
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-4xl font-medium leading-[1.08] text-mist-100 text-balance sm:text-5xl md:text-6xl"
          >
            {SITE.tagline.split(", ").map((part, i) => (
              <span key={i} className="block">
                {i === 1 ? <span className="text-brass-400">{part}</span> : part}
              </span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-6 max-w-lg text-base leading-relaxed text-mist-400 sm:text-lg"
          >
            I&apos;m <span className="text-mist-200">{SITE.name}</span> — a self-taught
            Full Stack Developer from {SITE.location}, shipping production MERN
            and Next.js applications without a CS degree to back it up. Just
            real, working code.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a href="#contact">
              <Button variant="primary">
                Hire Me <ArrowDown size={15} className="-rotate-90" />
              </Button>
            </a>
            <a href="/resume-vasim-qureshi.pdf" download>
              <Button variant="secondary">
                <Download size={15} /> Download Resume
              </Button>
            </a>
            <a
              href="#projects"
              className="font-mono-tight text-sm text-mist-400 underline decoration-ink-600 underline-offset-4 transition-colors hover:text-brass-300 hover:decoration-brass-400"
            >
              View Projects →
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-ink-700 pt-6 font-mono-tight text-xs text-mist-600"
          >
            <span>05+ shipped projects</span>
            <span className="hidden h-1 w-1 rounded-full bg-ink-600 sm:block" />
            <span>MERN &amp; Next.js</span>
            <span className="hidden h-1 w-1 rounded-full bg-ink-600 sm:block" />
            <span>AI-assisted workflow</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24, rotate: -1 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <TypedEditor />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-mist-600 sm:flex"
      >
        <span className="font-mono-tight text-[11px]">scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          <ArrowDown size={14} />
        </motion.span>
      </motion.a>
    </section>
  );
}
