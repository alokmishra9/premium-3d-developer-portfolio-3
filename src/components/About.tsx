import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useScroll, useSpring } from "framer-motion";
import { GraduationCap, MapPin, Quote } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { TIMELINE } from "../data/content";
import workspaceImg from "../assets/workspace.jpg";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT =
  "I don't just build websites. I build experiences, solve problems, and continuously explore what's possible with technology.";

export default function About() {
  const rootRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 55%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // word-by-word statement illumination
      gsap.fromTo(
        ".st-word",
        { opacity: 0.13 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: "none",
          scrollTrigger: {
            trigger: statementRef.current,
            start: "top 82%",
            end: "bottom 45%",
            scrub: 0.6,
          },
        }
      );
      // workspace parallax
      gsap.fromTo(
        imgRef.current,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: imgRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} id="about" className="relative overflow-hidden py-28 lg:py-36" aria-label="About Alok Mishra">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-15%] top-[10%] h-[26rem] w-[26rem] rounded-full bg-violet/10 blur-[120px]"
      />
      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <SectionHeading
          eyebrow="About Me"
          title={
            <>
              Beyond the <span className="text-gradient">Code.</span>
            </>
          }
          description="Every developer has a stack. Mine has a story — a journey from classroom fundamentals to full-stack systems and AI-powered experiences."
        />

        <div className="mt-16 grid grid-cols-1 gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          {/* ------- left: statement + visual (sticky) ------- */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p
                ref={statementRef}
                className="font-head text-2xl font-medium leading-snug text-ink sm:text-[1.75rem]"
              >
                {STATEMENT.split(" ").map((word, i) => (
                  <span key={i} className="st-word">
                    {word}{" "}
                  </span>
                ))}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] text-ink">
                  <GraduationCap className="h-4 w-4 text-violet" aria-hidden="true" />
                  BCA · Axis Institute of Higher Education, CSJMU
                </span>
                <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] text-ink">
                  <MapPin className="h-4 w-4 text-cyan" aria-hidden="true" />
                  Based in India
                </span>
              </div>

              {/* workspace visual */}
              <div className="group relative mt-10 overflow-hidden rounded-3xl border border-line">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    ref={imgRef}
                    src={workspaceImg}
                    alt="Alok Mishra's developer workspace at night with an ultrawide monitor showing code and violet ambient lighting"
                    className="h-[116%] w-full scale-105 object-cover"
                    loading="lazy"
                  />
                </div>
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-void/85 via-transparent to-transparent" />
                <figure className="absolute inset-x-0 bottom-0 p-6">
                  <Quote className="mb-2 h-5 w-5 text-lime" aria-hidden="true" />
                  <blockquote className="font-head text-base font-medium leading-snug text-ink sm:text-lg">
                    &ldquo;Interfaces should not just work — they should feel inevitable, alive, and human.&rdquo;
                  </blockquote>
                  <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-widest text-muted">
                    My design philosophy
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>

          {/* ------- right: interactive journey timeline ------- */}
          <div className="lg:col-span-7" ref={timelineRef}>
            <div className="relative pl-10 sm:pl-14">
              {/* track + animated progress */}
              <div aria-hidden="true" className="absolute bottom-2 left-[9px] top-2 w-px bg-white/10 sm:left-[13px]" />
              <motion.div
                aria-hidden="true"
                style={{ scaleY: lineScale }}
                className="absolute bottom-2 left-[9px] top-2 w-px origin-top bg-gradient-to-b from-violet via-cyan to-lime sm:left-[13px]"
              />
              <ol className="space-y-6">
                {TIMELINE.map((item, i) => (
                  <motion.li
                    key={item.phase}
                    initial={{ opacity: 0, y: 34 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                    className="group relative"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-10 top-8 flex h-5 w-5 translate-x-[-1px] items-center justify-center sm:-left-14 sm:h-7 sm:w-7 ${
                        i % 3 === 0 ? "text-violet" : i % 3 === 1 ? "text-cyan" : "text-lime"
                      }`}
                    >
                      <span className="h-2.5 w-2.5 rounded-full bg-current shadow-[0_0_14px_currentColor] transition-transform duration-300 group-hover:scale-150" />
                    </span>
                    <article className="rounded-3xl border border-line bg-panel/70 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-violet/40 hover:bg-panel-2 sm:p-7">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-head text-lg font-semibold leading-snug text-ink sm:text-xl">
                          {item.title}
                        </h3>
                        <span aria-hidden="true" className="font-display text-2xl font-bold text-white/10 transition-colors duration-500 group-hover:text-violet/40">
                          {item.phase}
                        </span>
                      </div>
                      <p className="mt-3 text-[15px] leading-relaxed text-muted">{item.body}</p>
                      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Related skills">
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-muted"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
