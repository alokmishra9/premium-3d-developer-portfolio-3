import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MousePointer2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { ORBIT_SKILLS, SKILL_CATEGORIES, type Skill } from "../data/content";

interface ActiveSkill extends Skill {
  category: string;
  accent: string;
}

const ALL_SKILLS: ActiveSkill[] = SKILL_CATEGORIES.flatMap((cat) =>
  cat.skills.map((s) => ({ ...s, category: cat.label, accent: cat.accent }))
);

const findSkill = (name: string): ActiveSkill =>
  ALL_SKILLS.find((s) => s.name === name) ?? {
    name,
    desc: "Part of my everyday engineering toolkit.",
    category: "Core Stack",
    accent: "#8B5CF6",
  };

/** Positions 12 skills across 3 orbit rings using polar coordinates. */
function useOrbitPositions() {
  return useMemo(() => {
    const rings = [27, 39, 49];
    return ORBIT_SKILLS.map((name, i) => {
      const ring = Math.floor(i / 4);
      const slot = i % 4;
      const angle = (slot / 4) * Math.PI * 2 + ring * 0.65 - Math.PI / 2;
      const r = rings[ring];
      return {
        name,
        left: 50 + r * Math.cos(angle),
        top: 50 + r * Math.sin(angle),
        delay: (i % 5) * 0.7,
      };
    });
  }, []);
}

export default function TechStack() {
  const positions = useOrbitPositions();
  const [category, setCategory] = useState<string>("all");
  const [active, setActive] = useState<ActiveSkill>(findSkill("React"));

  const visible =
    category === "all"
      ? ALL_SKILLS
      : ALL_SKILLS.filter((s) => s.category === SKILL_CATEGORIES.find((c) => c.id === category)?.label);

  return (
    <section id="stack" className="relative overflow-hidden py-28 lg:py-36" aria-label="Technology stack">
      <div aria-hidden="true" className="pointer-events-none absolute left-[-12%] top-[30%] h-[26rem] w-[26rem] rounded-full bg-cyan/10 blur-[120px]" />
      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <SectionHeading
          eyebrow="Tech Stack"
          title={
            <>
              A constellation of <span className="text-gradient">capabilities.</span>
            </>
          }
          description="No percentage bars, no theatre — just the tools I reach for daily, from pixel to database to AI. Hover or tap any technology to see how I use it."
        />

        <div className="mt-16 grid grid-cols-1 items-start gap-14 lg:mt-20 lg:grid-cols-2 lg:gap-8">
          {/* ---------- orbital constellation ---------- */}
          <div className="relative mx-auto aspect-square w-full max-w-[560px]" role="list" aria-label="Skill orbit">
            {/* rings */}
            <div aria-hidden="true" className="absolute inset-[1%] animate-spin-slow rounded-full border border-dashed border-white/10" />
            <div aria-hidden="true" className="absolute inset-[12%] animate-orbit-rev rounded-full border border-white/[0.07]" />
            <div aria-hidden="true" className="absolute inset-[23%] animate-orbit rounded-full border border-dashed border-white/10" />
            <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.14),transparent_65%)]" />

            {/* core */}
            <div className="absolute left-1/2 top-1/2 z-10 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-violet/40 bg-panel shadow-[0_0_60px_rgba(139,92,246,0.35)] sm:h-28 sm:w-28">
              <span className="font-display text-xl font-bold text-ink sm:text-2xl">
                A<span className="text-cyan">.</span>M
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-muted">Full-Stack</span>
            </div>

            {positions.map((p) => {
              const skill = findSkill(p.name);
              const isActive = active.name === p.name;
              return (
                <button
                  key={p.name}
                  type="button"
                  onMouseEnter={() => setActive(skill)}
                  onFocus={() => setActive(skill)}
                  onClick={() => setActive(skill)}
                  aria-label={`${p.name} — ${skill.category}`}
                  className="group absolute z-10 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${p.left}%`, top: `${p.top}%` }}
                >
                  <span
                    className={`block animate-float-y whitespace-nowrap rounded-full border px-3 py-1.5 font-mono text-[11px] backdrop-blur-md transition-all duration-300 sm:text-xs ${
                      isActive
                        ? "scale-110 border-transparent text-void shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
                        : "border-line bg-panel/80 text-ink group-hover:border-white/30"
                    }`}
                    style={{
                      animationDelay: `${p.delay}s`,
                      background: isActive ? skill.accent : undefined,
                    }}
                  >
                    {p.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* ---------- explorer ---------- */}
          <div>
            {/* active skill detail */}
            <div className="relative min-h-[132px] overflow-hidden rounded-3xl border border-line bg-panel/70 p-6 sm:p-7" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                >
                  <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.3em]" style={{ color: active.accent }}>
                    <MousePointer2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {active.category}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">{active.name}</h3>
                  <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted">{active.desc}</p>
                </motion.div>
              </AnimatePresence>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full blur-3xl transition-colors duration-500"
                style={{ background: `${active.accent}30` }}
              />
            </div>

            {/* category filter */}
            <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
              <button
                type="button"
                role="tab"
                aria-selected={category === "all"}
                onClick={() => setCategory("all")}
                className={`rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-300 ${
                  category === "all" ? "bg-ink text-void" : "border border-line text-muted hover:border-white/30 hover:text-ink"
                }`}
              >
                All
              </button>
              {SKILL_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={category === cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-300 ${
                    category === cat.id ? "text-void" : "border border-line text-muted hover:border-white/30 hover:text-ink"
                  }`}
                  style={category === cat.id ? { background: cat.accent } : undefined}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* skill chips */}
            <motion.ul layout className="mt-6 flex flex-wrap gap-2.5" aria-label="Skills">
              <AnimatePresence mode="popLayout">
                {visible.map((skill) => (
                  <motion.li
                    layout
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ duration: 0.3 }}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setActive(skill)}
                      onFocus={() => setActive(skill)}
                      onClick={() => setActive(skill)}
                      className={`rounded-2xl border px-4 py-2.5 font-head text-sm font-medium transition-all duration-300 ${
                        active.name === skill.name
                          ? "border-transparent text-void"
                          : "border-line bg-white/[0.03] text-ink hover:-translate-y-0.5 hover:border-white/30"
                      }`}
                      style={active.name === skill.name ? { background: skill.accent } : undefined}
                      aria-pressed={active.name === skill.name}
                    >
                      {skill.name}
                    </button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>

            <p className="mt-7 font-mono text-xs leading-relaxed text-muted">
              <span className="text-lime">{"//"}</span> currently exploring deeper AI integration patterns and
              advanced WebGL interfaces.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
