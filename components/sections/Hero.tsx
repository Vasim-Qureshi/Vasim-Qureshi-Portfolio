"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, CircleDot } from "lucide-react";
import Link from "next/link";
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

  const fullText = CODE_LINES.map((line) => line.text).join("\n");

  useEffect(() => {
    if (visibleChars >= fullText.length) return;

    const speed = fullText[visibleChars] === "\n" ? 40 : 18;

    const timer = setTimeout(() => {
      setVisibleChars((value) => value + 1);
    }, speed);

    return () => clearTimeout(timer);
  }, [visibleChars, fullText]);

  const typed = fullText.slice(0, visibleChars);
  const typedLines = typed.split("\n");

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-ink-600 bg-ink-800/70 shadow-2xl shadow-black/40 backdrop-blur-xl">
      {/* Editor Header */}
      <div className="flex min-w-0 items-center gap-2 border-b border-ink-600 bg-ink-700/60 px-3 py-3 sm:px-4">
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#ff5f57] sm:h-3 sm:w-3" />
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#febc2e] sm:h-3 sm:w-3" />
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#28c840] sm:h-3 sm:w-3" />

        <span className="ml-1 min-w-0 truncate font-mono-tight text-[10px] text-mist-600 sm:ml-3 sm:text-xs">
          portfolio/app/page.tsx
        </span>
      </div>

      {/* Code Area */}
      <div className="w-full overflow-x-auto p-3 sm:p-5">
        <div className="min-w-max font-mono text-[11px] leading-5 sm:text-[13px] sm:leading-6">
          {CODE_LINES.map((line, i) => {
            const content = typedLines[i] ?? "";
            const isCurrent = i === typedLines.length - 1;

            return (
              <div
                key={line.n}
                className="flex min-h-5 sm:min-h-6"
              >
                {/* Line Number */}
                <span className="mr-3 w-4 shrink-0 select-none text-right text-mist-800 sm:mr-4">
                  {line.n}
                </span>

                {/* Code */}
                <span className="whitespace-pre text-mist-200">
                  {content}

                  {isCurrent && visibleChars < fullText.length && (
                    <span className="animate-blink text-brass-400">
                      ▍
                    </span>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-24"
    >
      {/* Ambient Grid Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-40" />

      {/* Brass Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/4 -z-10 h-[24rem] w-[24rem] rounded-full bg-brass-500/20 blur-[100px] animate-float-slow sm:h-[32rem] sm:w-[32rem] sm:blur-[120px]"
      />

      {/* Signal Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 right-1/4 -z-10 h-[22rem] w-[22rem] rounded-full bg-signal-500/10 blur-[100px] animate-float-slower sm:h-[28rem] sm:w-[28rem] sm:blur-[120px]"
      />

      {/* Bottom Gradient */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-transparent to-ink-900" />

      {/* Main Container */}
      <div className="container-px mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
        {/* =========================
            LEFT CONTENT
        ========================== */}
        <div className="min-w-0">
          {/* Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-ink-600 bg-ink-800/60 px-3 py-1.5 font-mono-tight text-[10px] text-mist-400 sm:mb-6 sm:text-xs"
          >
            <CircleDot
              size={12}
              className="shrink-0 text-signal-400"
            />

            <span className="truncate sm:whitespace-normal">
              available for freelance &amp; full-time roles
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-4xl font-medium leading-[1.08] text-mist-100 text-balance sm:text-5xl md:text-6xl lg:text-6xl"
          >
            {SITE.tagline.split(", ").map((part, i) => (
              <span key={i} className="block">
                {i === 1 ? (
                  <span className="text-brass-400">
                    {part}
                  </span>
                ) : (
                  part
                )}
              </span>
            ))}
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-5 max-w-lg text-sm leading-relaxed text-mist-400 sm:mt-6 sm:text-lg"
          >
            MERN Stack, React &amp; Next.js developer building fast,
            scalable, AI-powered web applications. I&apos;m{" "}
            <span className="text-mist-200">{SITE.name}</span> — a
            self-taught Full Stack Developer from {SITE.location},
            shipping production-ready code without a CS degree to
            back it up. Just real, working software.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 flex flex-col items-stretch gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            {/* Hire Me */}
            <Link
              href="/hire"
              className="w-full sm:w-auto"
            >
              <Button
                variant="primary"
                className="w-full sm:w-auto"
              >
                Hire Me
                <ArrowDown
                  size={15}
                  className="-rotate-90"
                />
              </Button>
            </Link>

            {/* Resume */}
            <Link
              href="/resume-vasim-qureshi.pdf"
              download
              className="w-full sm:w-auto"
            >
              <Button
                variant="secondary"
                className="w-full sm:w-auto"
              >
                <Download size={15} />
                Download Resume
              </Button>
            </Link>

            {/* Projects */}
            <Link
              href="#projects"
              className="py-1 text-center font-mono-tight text-sm text-mist-400 underline decoration-ink-600 underline-offset-4 transition-colors hover:text-brass-300 hover:decoration-brass-400 sm:py-0"
            >
              View Projects →
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-ink-700 pt-5 font-mono-tight text-[10px] text-mist-600 sm:mt-14 sm:gap-x-8 sm:pt-6 sm:text-xs"
          >
            <span>14+ live projects</span>

            <span className="hidden h-1 w-1 rounded-full bg-ink-600 sm:block" />

            <span>MERN &amp; Next.js</span>

            <span className="hidden h-1 w-1 rounded-full bg-ink-600 sm:block" />

            <span>AI-assisted workflow</span>
          </motion.div>
        </div>

        {/* =========================
            RIGHT CODE EDITOR
        ========================== */}
        <motion.div
          initial={{
            opacity: 0,
            y: 24,
            rotate: -1,
          }}
          animate={{
            opacity: 1,
            y: 0,
            rotate: 0,
          }}
          transition={{
            duration: 0.7,
            delay: 0.15,
          }}
          className="relative min-w-0 w-full"
        >
          <TypedEditor />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 1,
          duration: 0.6,
        }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-mist-600 sm:flex"
      >
        <span className="font-mono-tight text-[11px]">
          scroll
        </span>

        <motion.span
          animate={{
            y: [0, 6, 0],
          }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
          }}
        >
          <ArrowDown size={14} />
        </motion.span>
      </motion.a>
    </section>
  );
}