import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Expand, X } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Magnetic from "./Magnetic";
import { GithubIcon } from "./icons";
import { PROJECTS, type Project } from "../data/content";
import { startScroll, stopScroll } from "../lib/scroll";

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------- project card ------------------------------ */

function ProjectCard({
  project,
  flip,
  onCaseStudy,
}: {
  project: Project;
  flip: boolean;
  onCaseStudy: (p: Project) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [tilt, setTilt] = useState("rotateX(0deg) rotateY(0deg)");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { yPercent: -7 },
        {
          yPercent: 7,
          ease: "none",
          scrollTrigger: { trigger: cardRef.current, start: "top bottom", end: "bottom top", scrub: 0.7 },
        }
      );
    }, cardRef);
    return () => ctx.revert();
  }, []);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt(`rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 9).toFixed(2)}deg)`);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className={`grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12 ${flip ? "" : ""}`}
      aria-label={`${project.name} — ${project.tagline}`}
    >
      {/* visual */}
      <div className={`tilt-wrap lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <div
          ref={cardRef}
          onMouseMove={onMove}
          onMouseLeave={() => setTilt("rotateX(0deg) rotateY(0deg)")}
          className="tilt-card group relative"
          style={{ transform: tilt, transition: "transform 0.35s cubic-bezier(0.22,1,0.36,1)" }}
        >
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2rem] opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-60"
            style={{ background: `linear-gradient(120deg, ${project.accent}33, transparent 60%)` }}
          />
          <div className="relative overflow-hidden rounded-[1.6rem] border border-line shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
            <div className="aspect-[16/10] overflow-hidden">
              <img
                ref={imgRef}
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                className="h-[115%] w-full scale-[1.06] object-cover transition-transform duration-700 group-hover:scale-[1.12]"
              />
            </div>
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-void/60 via-transparent to-transparent" />
            <span
              className="glass absolute left-5 top-5 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-widest text-ink"
            >
              Project {project.index}
            </span>
            <button
              type="button"
              onClick={() => onCaseStudy(project)}
              className="glass absolute bottom-5 right-5 flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-medium text-ink opacity-0 transition-all duration-500 hover:!bg-ink hover:text-void group-hover:opacity-100 max-lg:opacity-100"
              aria-label={`Open ${project.name} case study`}
            >
              <Expand className="h-4 w-4" aria-hidden="true" />
              Case Study
            </button>
          </div>
        </div>
      </div>

      {/* copy */}
      <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <p className="font-mono text-xs uppercase tracking-[0.3em]" style={{ color: project.accent }}>
          {project.tagline}
        </p>
        <h3 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          {project.name}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-muted">{project.description}</p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
          {project.tech.map((t) => (
            <li key={t} className="rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-ink/80">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Magnetic strength={0.25}>
            <button
              type="button"
              onClick={() => onCaseStudy(project)}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-void transition-colors duration-300 hover:bg-lime"
            >
              View Case Study
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </Magnetic>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-ink transition-colors duration-300 hover:border-white/40 hover:bg-white/5"
            aria-label={`View ${project.name} on GitHub (opens Alok Mishra's GitHub profile)`}
          >
            <GithubIcon className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </div>
    </motion.article>
  );
}

/* ------------------------------ case study modal ---------------------------- */

function CaseStudyModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    stopScroll();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      startScroll();
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[110] flex items-end justify-center bg-void/80 backdrop-blur-md sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} case study`}
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 60, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-t-[1.8rem] border border-line bg-panel shadow-2xl sm:rounded-[1.8rem]"
      >
        <div className="relative">
          <img src={project.image} alt={project.imageAlt} className="aspect-[16/8] w-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-panel via-panel/20 to-transparent" />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="glass absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full text-ink transition-transform hover:rotate-90"
            aria-label="Close case study"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="absolute bottom-5 left-6 right-6 sm:left-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em]" style={{ color: project.accent }}>
              Case Study {project.index} — {project.tagline}
            </p>
            <h3 className="mt-1.5 font-display text-3xl font-bold text-ink sm:text-5xl">{project.name}</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted">Overview</h4>
            <p className="mt-3 leading-relaxed text-ink/85">{project.overview}</p>
            <h4 className="mt-8 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">Key Features</h4>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-ink/85">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: project.accent }} aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <aside className="md:col-span-4">
            <div className="rounded-2xl border border-line bg-white/[0.03] p-5">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted">My Role</h4>
              <p className="mt-2 text-sm font-medium text-ink">{project.role}</p>
              <h4 className="mt-5 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">Tech Stack</h4>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <li key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-[10.5px] text-ink/80">
                    {t}
                  </li>
                ))}
              </ul>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-void transition-colors hover:bg-lime"
              >
                <GithubIcon className="h-4 w-4" />
                View on GitHub
              </a>
            </div>
          </aside>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* --------------------------------- section --------------------------------- */

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <section id="work" className="relative overflow-hidden py-28 lg:py-36" aria-label="Featured projects">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 left-0 select-none font-display text-[22vw] font-extrabold leading-none text-white/[0.025]"
      >
        WORK
      </span>
      <div aria-hidden="true" className="pointer-events-none absolute right-[-10%] top-[40%] h-[24rem] w-[24rem] rounded-full bg-violet/10 blur-[120px]" />
      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Featured Work"
            title={
              <>
                Selected projects,
                <br />
                <span className="text-gradient">real stories.</span>
              </>
            }
          />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-sm text-[15px] leading-relaxed text-muted"
          >
            Four products, four different worlds — food, health, people and commerce. Each one designed,
            engineered and refined end to end.
          </motion.p>
        </div>

        <div className="mt-20 space-y-24 lg:mt-28 lg:space-y-36">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} flip={i % 2 === 1} onCaseStudy={setSelected} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <CaseStudyModal project={selected} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}
