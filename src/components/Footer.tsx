import { ArrowUp } from "lucide-react";
import Magnetic from "./Magnetic";
import { GithubIcon, LinkedinIcon } from "./icons";
import { NAV_LINKS, SOCIALS } from "../data/content";
import { scrollToTarget } from "../lib/scroll";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line bg-panel/40" aria-label="Footer">
      <div className="relative mx-auto max-w-[1440px] px-6 pb-10 pt-16 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-12 lg:flex-row">
          <div className="max-w-md">
            <a href="#home" className="flex items-center gap-3" aria-label="Back to top — Alok Mishra">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet to-cyan font-display text-lg font-bold text-white">
                A
              </span>
              <span className="font-head text-base font-semibold tracking-wide text-ink">
                ALOK MISHRA
                <span className="block font-mono text-[9px] font-normal uppercase tracking-[0.3em] text-muted">
                  Creative Developer
                </span>
              </span>
            </a>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Building digital experiences that feel alive — from India to the world.
              Frontend craft, Java engineering and a growing obsession with intelligent interfaces.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={SOCIALS.github}
                target="_blank"
                rel="noreferrer"
                aria-label="Alok Mishra on GitHub"
                className="glass flex h-10 w-10 items-center justify-center rounded-full text-muted transition-all duration-300 hover:-translate-y-1 hover:text-ink"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={SOCIALS.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Alok Mishra on LinkedIn"
                className="glass flex h-10 w-10 items-center justify-center rounded-full text-muted transition-all duration-300 hover:-translate-y-1 hover:text-ink"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted">Navigate</h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="u-sweep text-sm text-ink/80 transition-colors hover:text-ink">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted">Expertise</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink/80">
              <li>Creative Development</li>
              <li>Frontend Engineering</li>
              <li>Java & Spring Boot</li>
              <li>ASP.NET Core</li>
              <li>AI Integration</li>
            </ul>
          </div>

          <div className="flex flex-col items-start gap-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted">Back to top</h3>
            <Magnetic>
              <button
                type="button"
                onClick={() => scrollToTarget(0)}
                className="group flex h-14 w-14 items-center justify-center rounded-full border border-line bg-white/[0.03] text-ink transition-colors duration-300 hover:border-lime/60 hover:bg-lime hover:text-void"
                aria-label="Back to top"
              >
                <ArrowUp className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
              </button>
            </Magnetic>
            <a href="#contact" className="u-sweep text-sm font-medium text-cyan">
              Start a project →
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-7 sm:flex-row">
          <p className="text-[13px] text-muted">
            © {year} Alok Mishra. Crafted with React, Three.js & an unreasonable attention to detail.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
            Designed & built by Alok Mishra · India
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none select-none text-center font-display text-[18.5vw] font-extrabold leading-[0.78] text-white/[0.03]"
      >
        ALOK
      </div>
    </footer>
  );
}
