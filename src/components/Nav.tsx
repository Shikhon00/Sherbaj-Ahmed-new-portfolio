"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, profile } from "@/data/content";
import { useActiveSection } from "@/hooks/useActiveSection";

export function Nav() {
  const ids = navLinks.map((t) => t.id);
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [open]);

  const handleClick = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-shadow ${
        scrolled ? "bg-dark/95 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.3)]" : "bg-dark/70"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-10 xl:px-16 py-4">
        <button
          onClick={() => handleClick("home")}
          className="flex items-center gap-2 text-[0.9375rem] font-bold text-white"
        >
          <i className="fa-solid fa-code text-primary drop-shadow-[0_0_6px_rgba(0,217,245,0.8)]" />
          {profile.name}
        </button>

        <div className="hidden md:flex items-center gap-5">
          <nav className="flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleClick(link.id)}
                className={`relative pb-1 text-[0.8125rem] font-medium tracking-wide transition-colors ${
                  active === link.id ? "text-primary text-glow" : "text-body hover:text-primary"
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] bg-primary shadow-[0_0_8px_rgba(0,217,245,0.9)] transition-transform origin-left ${
                    active === link.id ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            ))}
          </nav>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-md border border-primary/50 px-4 py-2 text-[0.8125rem] font-semibold text-primary transition hover:bg-primary hover:text-dark hover:shadow-[0_0_18px_rgba(0,217,245,0.5)]"
          >
            <i className="fa-solid fa-file-arrow-down" /> Resume
          </a>
        </div>

        <button
          className="md:hidden relative z-[75] flex h-11 w-11 items-center justify-center rounded-md border border-borderc bg-dark-alt/60 text-xl text-white transition hover:border-primary/50"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
        >
          <i className={open ? "fa-solid fa-xmark" : "fa-solid fa-bars"} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="md:hidden fixed inset-x-0 top-[4.25rem] bottom-0 z-[70] overflow-y-auto border-t border-borderc bg-dark-deep/98 backdrop-blur-xl"
          >
            <div className="flex flex-col px-4 py-4">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  onClick={() => handleClick(link.id)}
                  className={`flex items-center justify-between rounded-lg px-4 py-4 text-base font-medium transition-colors ${
                    active === link.id
                      ? "bg-primary/10 text-primary"
                      : "text-body hover:bg-card/60 hover:text-white"
                  }`}
                >
                  {link.label}
                  {active === link.id && (
                    <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_rgba(0,217,245,0.9)]" />
                  )}
                </motion.button>
              ))}
              <motion.a
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: navLinks.length * 0.05 }}
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="mt-4 flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-3.5 text-sm font-semibold text-dark transition hover:bg-primary-soft"
              >
                <i className="fa-solid fa-file-arrow-down" /> Download Resume
              </motion.a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
