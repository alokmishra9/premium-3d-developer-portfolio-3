import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Globe,
  MonitorSmartphone,
  MousePointerClick,
  PenTool,
  Rocket,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { SERVICES } from "../data/content";

const ICONS = [Globe, MonitorSmartphone, MousePointerClick, PenTool, Rocket, Bot];
const ACCENTS = ["#8B5CF6", "#00D4FF", "#C7F36B", "#8B5CF6", "#00D4FF", "#C7F36B"];

export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="relative overflow-hidden py-28 lg:py-36" aria-label="Services">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 select-none font-display text-[20vw] font-extrabold leading-none text-white/[0.025]"
      >
        CRAFT
      </span>
      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <SectionHeading
          eyebrow="Services"
          title={
            <>
              What I can build <span className="text-gradient">for you.</span>
            </>
          }
          description="Freelance-ready services for founders, teams and brands who want more than a template — digital products with a pulse."
        />

        <div className="mt-16 lg:mt-20" role="list">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[i];
            const accent = ACCENTS[i];
            const isActive = active === i;
            return (
              <div key={service.index} role="listitem" className="border-t border-line last:border-b">
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-expanded={isActive}
                  className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 py-6 text-left sm:gap-8 sm:py-7"
                >
                  <span className="font-mono text-sm" style={{ color: isActive ? accent : "#9295A1" }}>
                    /{service.index}
                  </span>
                  <span
                    className={`font-display text-2xl font-bold tracking-tight transition-all duration-500 sm:text-4xl lg:text-[2.6rem] ${
                      isActive ? "translate-x-2 text-ink sm:translate-x-3" : "text-ink/45"
                    }`}
                  >
                    {service.title}
                  </span>
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-500 sm:h-13 sm:w-13"
                    style={{
                      borderColor: isActive ? accent : "rgba(245,245,247,0.12)",
                      color: isActive ? "#08090D" : "#9295A1",
                      background: isActive ? accent : "transparent",
                      transform: isActive ? "rotate(-8deg) scale(1.05)" : "none",
                    }}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-4 pb-8 pl-10 pr-2 sm:pl-[4.5rem] lg:grid-cols-12">
                        <p className="max-w-xl text-[15px] leading-relaxed text-muted lg:col-span-7">
                          {service.body}
                        </p>
                        <ul className="flex flex-wrap content-start gap-2 lg:col-span-5" aria-label={`${service.title} includes`}>
                          {service.deliverables.map((d) => (
                            <li
                              key={d}
                              className="rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-ink/85"
                            >
                              {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-wrap items-center justify-between gap-5 rounded-3xl border border-line bg-panel/60 px-7 py-6"
        >
          <p className="font-head text-lg font-medium text-ink">
            Have a project in mind? <span className="text-muted">Let&apos;s shape it into something remarkable.</span>
          </p>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 font-head text-sm font-semibold text-cyan"
          >
            Start a conversation
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
