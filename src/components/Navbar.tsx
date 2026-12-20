import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import Magnetic from "./Magnetic";
import { NAV_LINKS } from "../data/content";
import { startScroll, stopScroll } from "../lib/scroll";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) stopScroll();
    else startScroll();
    return () => {
      document.body.style.overflow = "";
      startScroll();
    };
  }, [open ]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[90] h-[2px] origin-left bg-gradient-to-r from-violet via-cyan to-lime"
        style={{ scaleX: progress }}
      />
      <header
        className={`fixed inset-x-0 top-0 z-[80] transition-all duration-500 ${
          scrolled ? "glass py-3 shadow-[0_12px_40px_rgba(0,0,0,0.45)]" : "bg-transparent py-5"
        }`}
      >
        <nav
          className="mx-auto flex max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14"
          aria-label="Primary"
        >
          <a href="#home" className="group flex items-center gap-3" aria-label="Alok Mishra — home">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet to-cyan font-display text-lg font-bold text-white shadow-[0_8px_24px_rgba(139,92,246,0.45)] transition-transform duration-300 group-hover:rotate-[-8deg]">
              A
            </span>
            <span className="font-head text-[15px] font-semibold tracking-wide text-ink">
              ALOK MISHRA
              <span className="block font-mono text-[9px] font-normal uppercase tracking-[0.3em] text-muted">
                Creative Developer
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="u-sweep text-sm font-medium text-muted transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="/resume.pdf"
              download="Alok-Mishra-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-300 hover:border-cyan/60 hover:text-cyan"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Resume
            </a>
            <Magnetic strength={0.25}>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-void transition-colors duration-300 hover:bg-lime"
              >
                Hire Me
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Magnetic>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="glass flex h-11 w-11 items-center justify-center rounded-full text-ink lg:hidden"
            aria-label="Open navigation menu"
            aria-expanded={open}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </nav>
      </header>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[100] flex flex-col bg-void/95 backdrop-blur-2xl lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <span className="font-head text-sm font-semibold tracking-wide text-ink">MENU</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="glass flex h-11 w-11 items-center justify-center rounded-full text-ink"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <ul className="flex flex-1 flex-col justify-center gap-2 px-8">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -28 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-4 py-2"
                  >
                    <span className="font-mono text-xs text-cyan">0{i + 1}</span>
                    <span className="gh-gradient font-display text-4xl font-bold text-ink transition-all duration-300 group-hover:translate-x-1">
                      {link.label}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="px-8 pb-10"
            >
              <a
                href="/resume.pdf"
                download="Alok-Mishra-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-ink"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
