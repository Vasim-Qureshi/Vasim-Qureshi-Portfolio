import { Github, Linkedin, Twitter } from "lucide-react";
import { SITE, NAV_LINKS } from "@/constants/site";

export function Footer() {
  return (
    <footer className="border-t border-ink-700">
      <div className="container-px mx-auto max-w-7xl py-12">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <a
              href="#top"
              className="font-display text-lg text-mist-100 tracking-tight"
            >
              Vasim<span className="text-brass-400">Qureshi</span>
            </a>
            <p className="mt-2 max-w-xs text-sm text-mist-600">
              {SITE.tagline}
            </p>
            <p className="mt-1 max-w-xs font-mono-tight text-xs text-mist-800">
              {SITE.roleLocation} · {SITE.location}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono-tight text-xs text-mist-600 hover:text-mist-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={SITE.social.github}
              aria-label="GitHub"
              className="text-mist-600 hover:text-brass-300"
            >
              <Github size={18} />
            </a>
            <a
              href={SITE.social.linkedin}
              aria-label="LinkedIn"
              className="text-mist-600 hover:text-brass-300"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={SITE.social.twitter}
              aria-label="Twitter"
              className="text-mist-600 hover:text-brass-300"
            >
              <Twitter size={18} />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-ink-700 pt-6 font-mono-tight text-xs text-mist-800 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p>Built with Next.js, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
