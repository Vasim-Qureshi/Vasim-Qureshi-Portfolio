const STACK = [
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "Tailwind CSS",
  "TypeScript",
  "JWT",
  "Cloudinary",
  "Git",
  "Vercel",
  "Postman",
  "Framer Motion",
  "OpenAI API",
];

export function TechStack() {
  const loop = [...STACK, ...STACK];
  return (
    <section
      aria-label="Tech stack"
      className="border-y border-ink-700 bg-ink-950/40 py-10"
    >
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-900 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-900 to-transparent" />
        <div className="flex w-max animate-marquee gap-12">
          {loop.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="font-mono-tight text-sm tracking-wide text-mist-600"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
