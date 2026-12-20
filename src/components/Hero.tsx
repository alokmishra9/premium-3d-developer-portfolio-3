import { lazy, Suspense, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import Magnetic from "./Magnetic";
import { SOCIALS } from "../data/content";

const HeroScene = lazy(() => import("./three/HeroScene"));

function SceneFallback() {
  return (
    <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
      <div className="h-64 w-64 animate-float-y rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(0,212,255,0.5),rgba(139,92,246,0.55)_55%,transparent_72%)] blur-2xl" />
    </div>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    const onScroll = () => {
      const h = sectionRef.current?.offsetHeight ?? window.innerHeight;
      scrollRef.current = Math.min(1, Math.max(0, window.scrollY / h));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.fromTo(
        "[data-hero-line]",
        { yPercent: 110, rotate: 3 },
        { yPercent: 0, rotate: 0, duration: 1.15, stagger: 0.12, delay: 0.15 }
      )
        .fromTo(
          "[data-hero-fade]",
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.09 },
          "-=0.65"
        )
        .fromTo(
          "[data-hero-scene]",
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 1.6, ease: "power3.out" },
          "-=0.9"
        );
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="grain relative flex min-h-svh flex-col overflow-hidden"
      aria-label="Introduction"
    >
      {/* ambient atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-[-20%] h-[34rem] w-[34rem] rounded-full bg-violet/18 blur-[130px]" />
        <div className="absolute right-[-10%] top-[30%] h-[28rem] w-[28rem] rounded-full bg-cyan/12 blur-[130px]" />
        <div className="absolute bottom-[-30%] left-[35%] h-[24rem] w-[24rem] rounded-full bg-lime/8 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(245,245,247,0.028)_1px,transparent_1px),linear-gradient(90deg,rgba(245,245,247,0.028)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,black,transparent)]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-10 px-6 pb-28 pt-32 sm:px-10 lg:grid-cols-12 lg:gap-4 lg:px-14 lg:pb-20 lg:pt-24">
        {/* ------------ left: copy ------------ */}
        <div className="lg:col-span-6 xl:col-span-6">
          <div data-hero-fade className="mb-7 flex flex-wrap items-center gap-3">
            <span className="glass inline-flex items-center gap-2.5 rounded-full py-2 pl-3 pr-4 text-[13px] font-medium text-ink">
              <span className="h-2 w-2 animate-pulse-dot rounded-full bg-lime" aria-hidden="true" />
              Available for new projects
            </span>
            <span className="inline-flex items-center gap-1.5 text-[13px] text-muted">
              <MapPin className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
              India · Working worldwide
            </span>
          </div>

          <p data-hero-fade className="mb-5 font-mono text-[13px] uppercase tracking-[0.35em] text-cyan">
            Hello, I&apos;m Alok Mishra
          </p>

          <h1 className="font-display text-[13.5vw] font-extrabold leading-[0.98] tracking-tight text-ink sm:text-6xl lg:text-[4.4rem] xl:text-[5.2rem]">
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block origin-left">I BUILD</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block origin-left">
                DIGITAL <span className="text-stroke">EXPERIENCES</span>
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span data-hero-line className="block origin-left">
                THAT FEEL <span className="text-gradient">ALIVE.</span>
              </span>
            </span>
          </h1>

          <p data-hero-fade className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            I&apos;m a <span className="font-medium text-ink">Creative Developer</span> crafting immersive
            interfaces and intelligent applications — blending frontend engineering, Java backends,
            modern UI/UX and AI to turn ambitious ideas into products people remember.
          </p>

          <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href="#work"
                className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-void transition-colors duration-300 hover:bg-lime"
              >
                Explore My Work
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-ink backdrop-blur transition-colors duration-300 hover:border-violet/60 hover:bg-violet/10"
              >
                Let&apos;s Connect
                <ArrowUpRight className="h-4 w-4 text-cyan transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </Magnetic>
          </div>

          <div data-hero-fade className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <div className="flex items-center gap-3">
              <a
                href={SOCIALS.github}
                target="_blank"
                rel="noreferrer"
                aria-label="Alok Mishra on GitHub"
                className="glass flex h-11 w-11 items-center justify-center rounded-full text-muted transition-all duration-300 hover:-translate-y-1 hover:text-ink"
              >
                <GithubIcon className="h-[18px] w-[18px]" />
              </a>
              <a
                href={SOCIALS.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Alok Mishra on LinkedIn"
                className="glass flex h-11 w-11 items-center justify-center rounded-full text-muted transition-all duration-300 hover:-translate-y-1 hover:text-ink"
              >
                <LinkedinIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
              <Sparkles className="h-3.5 w-3.5 text-violet" aria-hidden="true" />
              Creative Dev · Frontend · Java · AI
            </p>
          </div>
        </div>

        {/* ------------ right: 3D stage ------------ */}
        <div className="relative lg:col-span-6" data-hero-scene>
          <div className="relative mx-auto aspect-square w-full max-w-[340px] sm:max-w-[480px] lg:max-w-[620px]">
            <div
              aria-hidden="true"
              className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.22),rgba(0,212,255,0.08)_55%,transparent_70%)] blur-2xl"
            />
            <Suspense fallback={<SceneFallback />}>
              <HeroScene scrollRef={scrollRef} reducedMotion={reducedMotion} />
            </Suspense>

            {/* floating spec chips */}
            <div aria-hidden="true" className="glass absolute left-0 top-[16%] hidden animate-float-y rounded-2xl px-4 py-3 sm:block">
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted">Now crafting</p>
              <p className="mt-0.5 text-sm font-semibold text-ink">Immersive WebGL UI</p>
            </div>
            <div
              aria-hidden="true"
              className="glass absolute bottom-[14%] right-0 hidden animate-float-y rounded-2xl px-4 py-3 [animation-delay:1.4s] sm:block"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted">Core stack</p>
              <p className="mt-0.5 text-sm font-semibold text-ink">React × Java × AI</p>
            </div>
          </div>
        </div>
      </div>

      {/* scroll indicator */}
      <div className="relative z-10 flex justify-center pb-8" data-hero-fade>
        <a
          href="#about"
          className="group flex flex-col items-center gap-3 text-muted transition-colors hover:text-ink"
          aria-label="Scroll down to About section"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.35em]">Scroll to explore</span>
          <span className="flex h-10 w-6 items-start justify-center rounded-full border border-line p-1.5">
            <span className="h-2 w-1 animate-scroll-hint rounded-full bg-lime" />
          </span>
        </a>
      </div>
    </section>
  );
}
