"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { Menu, X } from "lucide-react";

import { NAV_LINKS } from "@/constants/site";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const { scrollY } = useScroll();

  // Detect page scroll
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    if (open) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close menu with Escape
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    if (open) {
      window.addEventListener("keydown", handleEscape);
    }

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  // Close mobile menu when switching to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  /**
   * Handle same-page anchor navigation.
   *
   * Example:
   * #about
   * #skills
   * #projects
   * #contact
   */
  const handleAnchorClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    // Only handle same-page hash links
    if (!href.startsWith("#")) {
      return;
    }

    event.preventDefault();

    const targetId = href.substring(1);

    // Special case: #top
    if (targetId === "top" || targetId === "") {
      setOpen(false);

      // Wait until mobile menu starts closing
      setTimeout(() => {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });

        window.history.pushState(null, "", href);
      }, 50);

      return;
    }

    const target = document.getElementById(targetId);

    if (!target) {
      console.warn(`Anchor target not found: #${targetId}`);
      return;
    }

    // Close mobile menu first
    setOpen(false);

    /**
     * Wait for:
     * 1. React state update
     * 2. body overflow reset
     * 3. mobile menu closing
     */
    setTimeout(() => {
      const header = document.querySelector("header");

      const headerHeight = header
        ? header.getBoundingClientRect().height
        : 64;

      const targetPosition =
        target.getBoundingClientRect().top +
        window.scrollY -
        headerHeight -
        8;

      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: "smooth",
      });

      // Update URL without triggering browser's native hash jump
      window.history.pushState(null, "", href);
    }, 100);
  };

  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 w-full",
        "transition-all duration-300 ease-out",
        scrolled
          ? "border-b border-ink-600 bg-ink-900/90 shadow-lg backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      {/* Header Container */}
      <div
        className={cn(
          "mx-auto flex w-full items-center justify-between",
          "h-14 px-4",
          "sm:h-16 sm:px-5",
          "md:px-6",
          "lg:px-8",
          "xl:max-w-7xl xl:px-8",
          "2xl:max-w-[1400px]"
        )}
      >
        {/* Logo */}
        <a
          href="#top"
          onClick={(event) => handleAnchorClick(event, "#top")}
          className={cn(
            "shrink-0",
            "font-display font-medium tracking-tight",
            "text-base text-mist-100",
            "sm:text-lg",
            "md:text-xl"
          )}
        >
          Vasim<span className="text-brass-400">Qureshi</span>
        </a>

        {/* Desktop Navigation */}
        <nav
          className={cn(
            "hidden md:flex",
            "items-center",
            "gap-5",
            "lg:gap-7",
            "xl:gap-8"
          )}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) =>
                handleAnchorClick(event, link.href)
              }
              className={cn(
                "whitespace-nowrap",
                "font-mono-tight text-sm",
                "text-mist-400",
                "transition-colors duration-200",
                "hover:text-mist-100"
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-2.5 md:flex lg:gap-3">
          <ThemeToggle />

          <a
            href="#contact"
            onClick={(event) =>
              handleAnchorClick(event, "#contact")
            }
          >
            <Button
              variant="primary"
              className={cn(
                "whitespace-nowrap",
                "px-4 py-2 text-sm",
                "lg:px-5 lg:py-2.5"
              )}
            >
              Hire Me
            </Button>
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 sm:gap-3 md:hidden">
          <ThemeToggle />

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className={cn(
              "flex shrink-0 items-center justify-center",
              "h-9 w-9",
              "sm:h-10 sm:w-10",
              "rounded-full",
              "border border-ink-600",
              "text-mist-200",
              "transition-all duration-200",
              "hover:bg-ink-800 hover:text-mist-100",
              "active:scale-95"
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span
                  key="close"
                  initial={{
                    rotate: -90,
                    opacity: 0,
                  }}
                  animate={{
                    rotate: 0,
                    opacity: 1,
                  }}
                  exit={{
                    rotate: 90,
                    opacity: 0,
                  }}
                >
                  <X size={19} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{
                    rotate: 90,
                    opacity: 0,
                  }}
                  animate={{
                    rotate: 0,
                    opacity: 1,
                  }}
                  exit={{
                    rotate: -90,
                    opacity: 0,
                  }}
                >
                  <Menu size={19} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMenu}
              className={cn(
                "fixed inset-0",
                "top-14 sm:top-16",
                "-z-10",
                "bg-black/50",
                "backdrop-blur-sm",
                "md:hidden"
              )}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{
                opacity: 0,
                height: 0,
              }}
              animate={{
                opacity: 1,
                height: "auto",
              }}
              exit={{
                opacity: 0,
                height: 0,
              }}
              transition={{
                duration: 0.25,
                ease: "easeOut",
              }}
              className={cn(
                "overflow-hidden",
                "border-b border-ink-600",
                "bg-ink-900/95",
                "backdrop-blur-xl",
                "md:hidden"
              )}
            >
              <div
                className={cn(
                  "mx-auto w-full",
                  "px-4 py-4",
                  "sm:px-5 sm:py-5",
                  "md:px-6",
                  "lg:px-8",
                  "xl:max-w-7xl"
                )}
              >
                {/* Navigation Links */}
                <nav className="flex flex-col gap-1">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(event) =>
                        handleAnchorClick(event, link.href)
                      }
                      className={cn(
                        "rounded-lg",
                        "px-3 py-3",
                        "sm:px-4 sm:py-3.5",
                        "font-mono-tight text-sm",
                        "text-mist-400",
                        "transition-colors duration-200",
                        "hover:bg-ink-800",
                        "hover:text-mist-100",
                        "active:bg-ink-800"
                      )}
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>

                {/* Mobile CTA */}
                <a
                  href="#contact"
                  onClick={(event) =>
                    handleAnchorClick(event, "#contact")
                  }
                  className="mt-3 block sm:mt-4"
                >
                  <Button
                    variant="primary"
                    className={cn(
                      "w-full",
                      "py-3",
                      "text-sm sm:text-base"
                    )}
                  >
                    Hire Me
                  </Button>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}