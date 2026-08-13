"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type SafeDivProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart" | "onAnimationEnd" | "onAnimationIteration"
>;

export function GlassCard({
  children,
  className,
  glow = false,
  ...rest
}: SafeDivProps & { glow?: boolean }) {
  return (
    <motion.div
      whileHover={glow ? { y: -4 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={cn(
        "group relative rounded-2xl border border-ink-600 bg-ink-800/50 backdrop-blur-xl",
        glow &&
          "hover:border-brass-400/50 hover:shadow-[0_0_40px_-12px_rgba(232,163,61,0.35)] transition-shadow duration-300",
        className
      )}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
