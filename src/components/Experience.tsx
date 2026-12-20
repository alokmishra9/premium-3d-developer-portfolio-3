import { motion } from "framer-motion";
import { ArrowUpRight, Award, Briefcase, Download, FolderGit2, Infinity as InfinityIcon } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Magnetic from "./Magnetic";
import { EXPERIENCE, SOCIALS } from "../data/content";

const ICONS = [Briefcase, Award, FolderGit2, InfinityIcon];
const ACCENTS = ["#00D4FF", "#C7F36B", "#8B5CF6", "#00D4FF"];

export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden py-28 lg:py-36" aria-label="Experience and achievements">
      <div aria-hidden="true" className="pointer-events-none absolute left-[-10%] top-[20%] h-[22rem] w-[22rem] rounded-full bg-cyan/10 blur-[120px]" />
      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <SectionHeading
          eyebrow="Experience & Achievements"
          title={
            <>
              Proof of the <span className="text-gradient">journey.</span>
            </>
          }
          description="Industry exposure, certified learning and shipped products — the milestones that turned curiosity into capability."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-20 xl:grid-cols-4">
          {EXPERIENCE.map((item, i) => {
            const Icon = ICONS[i];
            const accent = ACCENTS[i];
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-3xl border border-line bg-panel/70 p-7 transition-all duration-500 hover:-translate-y-2 hover:border-white/20"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100"
                  style={{ background: `${accent}38` }}
                />
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-white/[0.04]"
                  style={{ color: accent }}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.3em]" style={{ color: accent }}>
                  {item.kind}
                </p>
                <h3 className="mt-2.5 font-head text-xl font-semibold leading-snug text-ink">{item.title}</h3>
                <p className="mt-1 text-sm font-medium text-ink/60">{item.org}</p>
                <p className="mt-3.5 text-sm leading-relaxed text-muted">{item.body}</p>
                <span aria-hidden="true" className="absolute bottom-6 right-7 font-display text-4xl font-bold text-white/[0.06] transition-colors duration-500 group-hover:text-white/10">
                  0{i + 1}
                </span>
              </motion.article>
            );
          })}
        </div>

        {/* resume banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="grain relative mt-14 overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-panel-2 via-panel to-void p-8 sm:p-12"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-violet/20 blur-[90px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-cyan/15 blur-[90px]" />
          <div className="relative z-[2] flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.35em] text-lime">Recruiter-friendly</p>
              <h3 className="mt-3 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
                Want the full story in one page?
              </h3>
              <p className="mt-3 text-muted">
                My resume covers education, experience, projects and the complete technical toolkit —
                ready to download, print and share.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Magnetic>
                <a
                  href="/resume.pdf"
                  download="Alok-Mishra-Resume.pdf"
                  className="inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-void transition-colors duration-300 hover:bg-lime"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
              </Magnetic>
              <a
                href={SOCIALS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:border-cyan/60 hover:text-cyan"
              >
                Connect on LinkedIn
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
