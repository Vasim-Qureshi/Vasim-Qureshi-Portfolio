import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-ink-600 bg-ink-800/60 px-2.5 py-1 text-xs font-mono-tight text-mist-400",
        className
      )}
    >
      {children}
    </span>
  );
}
