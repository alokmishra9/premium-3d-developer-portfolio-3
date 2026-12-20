import { useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Inbox,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import Magnetic from "./Magnetic";
import { GithubIcon, LinkedinIcon } from "./icons";
import { SOCIALS } from "../data/content";
import { CONTACT_EMAIL, FORMSUBMIT_ENDPOINT } from "../config";

interface FormState {
  name: string;
  email: string;
  type: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type Status = "idle" | "sending" | "sent" | "error";

const PROJECT_TYPES = [
  "Website Development",
  "Frontend / UI Development",
  "Website Redesign",
  "Landing Page",
  "AI-Powered Web App",
  "Internship / Job Opportunity",
  "Something Else",
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INBOX_ENABLED = Boolean(FORMSUBMIT_ENDPOINT);

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", type: PROJECT_TYPES[0], message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submittedName, setSubmittedName] = useState("");
  const [copied, setCopied] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) next.name = "Please enter your full name (at least 2 characters).";
    if (!EMAIL_RE.test(form.email.trim())) next.email = "Please enter a valid email address.";
    if (form.message.trim().length < 20)
      next.message = `Tell me a little more about your project (${form.message.trim().length}/20 characters minimum).`;
    return next;
  };

  const buildMailto = () => {
    const subject = encodeURIComponent(`New Project Inquiry — ${form.type} | from ${form.name}`);
    const body = encodeURIComponent(
      `Hi Alok,\n\n${form.message}\n\n—\nName: ${form.name}\nEmail: ${form.email}\nProject type: ${form.type}\n\nSent from your portfolio contact form.`
    );
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      summaryRef.current?.focus();
      return;
    }

    setSubmittedName(form.name.trim().split(" ")[0]);

    // Fallback (no inbox configured): hand the composed message to the mail app.
    if (!INBOX_ENABLED) {
      window.location.href = buildMailto();
      setStatus("sent");
      return;
    }

    // Primary path: deliver straight to the inbox via FormSubmit.
    setStatus("sending");
    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          projectType: form.type,
          message: form.message.trim(),
          _subject: `New Project Inquiry — ${form.type} | from ${form.name.trim()}`,
          _template: "table",
          _captcha: "false",
          _honey: "",
        }),
      });
      if (!res.ok) throw new Error(`FormSubmit responded ${res.status}`);
      setStatus("sent");
      setForm({ name: "", email: "", type: PROJECT_TYPES[0], message: "" });
      setErrors({});
    } catch {
      setStatus("error");
    }
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(
        `Project type: ${form.type}\nFrom: ${form.name} (${form.email})\n\n${form.message}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-2xl border bg-white/[0.03] px-5 py-3.5 text-[15px] text-ink placeholder:text-muted/60 transition-colors duration-300 focus:bg-white/[0.05] focus:outline-none ${
      hasError ? "border-red-400/70 focus:border-red-400" : "border-line focus:border-cyan/70"
    }`;

  return (
    <section id="contact" className="relative overflow-hidden py-28 lg:py-36" aria-label="Contact Alok Mishra">
      {/* animated 3D-style backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/12 blur-[140px]" />
        <div className="absolute inset-0 flex items-center justify-center [perspective:900px]">
          <div className="h-[30rem] w-[30rem] animate-spin-slow rounded-full border border-dashed border-cyan/15 [transform:rotateX(68deg)] sm:h-[38rem] sm:w-[38rem]" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center [perspective:900px]">
          <div className="h-[20rem] w-[20rem] animate-orbit-rev rounded-full border border-violet/20 [transform:rotateX(68deg)] sm:h-[26rem] sm:w-[26rem]" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(245,245,247,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(245,245,247,0.025)_1px,transparent_1px)] bg-[size:76px_76px] [mask-image:radial-gradient(ellipse_60%_55%_at_50%_50%,black,transparent)]" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="flex items-center justify-center gap-3 text-center font-mono text-xs uppercase tracking-[0.35em] text-cyan"
        >
          <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-violet to-cyan" />
          Contact
          <span aria-hidden="true" className="h-px w-10 bg-gradient-to-l from-violet to-cyan" />
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-4xl text-center font-display text-[11.5vw] font-extrabold leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-7xl"
        >
          HAVE AN IDEA?
          <br />
          LET&apos;S BUILD <span className="text-gradient">SOMETHING GREAT.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.18 }}
          className="mx-auto mt-6 max-w-xl text-center text-muted"
        >
          Tell me about your project, role or wild idea. I read every message personally and reply
          with honest next steps — no templates, no pressure.
        </motion.p>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-10 lg:grid-cols-12">
          {/* direct channels */}
          <motion.aside
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4 lg:col-span-5"
          >
            <a
              href={SOCIALS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-3xl border border-line bg-panel/70 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/50"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan/10 text-cyan">
                <LinkedinIcon className="h-5 w-5" />
              </span>
              <span className="flex-1">
                <span className="block font-head font-semibold text-ink">LinkedIn</span>
                <span className="block text-sm text-muted">Fastest response — let&apos;s connect</span>
              </span>
              <ArrowUpRight className="h-5 w-5 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan" aria-hidden="true" />
            </a>
            <a
              href={SOCIALS.github}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 rounded-3xl border border-line bg-panel/70 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet/60"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet/10 text-violet">
                <GithubIcon className="h-5 w-5" />
              </span>
              <span className="flex-1">
                <span className="block font-head font-semibold text-ink">GitHub</span>
                <span className="block text-sm text-muted">Explore my code and experiments</span>
              </span>
              <ArrowUpRight className="h-5 w-5 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet" aria-hidden="true" />
            </a>
            <div className="flex items-center gap-4 rounded-3xl border border-line bg-panel/70 p-5">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime/10 text-lime">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-head font-semibold text-ink">India</span>
                <span className="block text-sm text-muted">Remote-friendly · collaborating worldwide</span>
              </span>
            </div>
            <div className="rounded-3xl border border-lime/25 bg-lime/[0.05] p-5">
              <p className="flex items-center gap-2.5 text-sm font-medium text-ink">
                <span className="h-2 w-2 animate-pulse-dot rounded-full bg-lime" aria-hidden="true" />
                Currently open to freelance projects, internships and full-time roles.
              </p>
            </div>
          </motion.aside>

          {/* form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={onSubmit}
              noValidate
              className="rounded-[1.8rem] border border-line bg-panel/80 p-6 backdrop-blur sm:p-8"
              aria-label="Project inquiry form"
            >
              <div
                ref={summaryRef}
                tabIndex={-1}
                role="alert"
                className={Object.keys(errors).length ? "mb-5 rounded-2xl border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-200 focus:outline-none" : "sr-only"}
              >
                {Object.keys(errors).length > 0 && (
                  <>
                    <p className="font-semibold">Please fix the following:</p>
                    <ul className="mt-1 list-inside list-disc">
                      {Object.values(errors).map((err) => (
                        <li key={err}>{err}</li>
                      ))}
                    </ul>
                  </>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="cf-name" className="mb-2 block text-sm font-medium text-ink">
                    Your name <span className="text-lime" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="cf-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Jane Cooper"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputClass(!!errors.name)}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "cf-name-err" : undefined}
                  />
                  {errors.name && <p id="cf-name-err" className="mt-2 text-[13px] text-red-300">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="cf-email" className="mb-2 block text-sm font-medium text-ink">
                    Email address <span className="text-lime" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="cf-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="jane@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputClass(!!errors.email)}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "cf-email-err" : undefined}
                  />
                  {errors.email && <p id="cf-email-err" className="mt-2 text-[13px] text-red-300">{errors.email}</p>}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="cf-type" className="mb-2 block text-sm font-medium text-ink">
                  What are we building?
                </label>
                <select
                  id="cf-type"
                  name="type"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className={`${inputClass(false)} appearance-none [&>option]:bg-panel`}
                >
                  {PROJECT_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div className="mt-5">
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="cf-message" className="block text-sm font-medium text-ink">
                    Project details <span className="text-lime" aria-hidden="true">*</span>
                  </label>
                  <span className="font-mono text-[11px] text-muted" aria-hidden="true">
                    {form.message.trim().length}/20 min
                  </span>
                </div>
                <textarea
                  id="cf-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your idea, timeline and goals…"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`${inputClass(!!errors.message)} resize-none`}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "cf-message-err" : undefined}
                />
                {errors.message && <p id="cf-message-err" className="mt-2 text-[13px] text-red-300">{errors.message}</p>}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Magnetic strength={0.2}>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex items-center gap-2.5 rounded-full bg-ink px-8 py-4 text-sm font-semibold text-void transition-colors duration-300 hover:bg-lime disabled:cursor-wait disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      <>
                        Sending…
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </Magnetic>
                <p className="flex items-center gap-2 text-[13px] text-muted">
                  {INBOX_ENABLED ? (
                    <>
                      <Inbox className="h-4 w-4 text-lime" aria-hidden="true" />
                      Delivered straight to my inbox — I reply personally.
                    </>
                  ) : (
                    <>
                      <Mail className="h-4 w-4 text-cyan" aria-hidden="true" />
                      Opens your mail app with everything pre-filled.
                    </>
                  )}
                </p>
              </div>

              <AnimatePresence>
                {status === "sent" && (
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-6 rounded-2xl border border-lime/35 bg-lime/[0.07] p-5"
                    role="status"
                  >
                    <p className="flex items-center gap-2 font-head font-semibold text-ink">
                      <CheckCircle2 className="h-5 w-5 text-lime" aria-hidden="true" />
                      {INBOX_ENABLED
                        ? `Message sent — thank you, ${submittedName || "friend"}!`
                        : `Your message is ready to send${submittedName ? `, ${submittedName}` : ""}.`}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {INBOX_ENABLED
                        ? "It just landed in my inbox. I'll get back to you as soon as I can — usually within a day or two."
                        : "Your mail app should have opened with the message composed — just press send there. No mail app? Copy the message or reach me instantly on LinkedIn."}
                    </p>
                    {!INBOX_ENABLED && (
                      <div className="mt-4 flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={copyMessage}
                          className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:border-lime/60 hover:text-lime"
                        >
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          {copied ? "Copied!" : "Copy message"}
                        </button>
                        <a
                          href={SOCIALS.linkedin}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:border-cyan/60 hover:text-cyan"
                        >
                          <LinkedinIcon className="h-3.5 w-3.5" />
                          Message on LinkedIn
                        </a>
                      </div>
                    )}
                  </motion.div>
                )}

                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-6 rounded-2xl border border-red-400/35 bg-red-400/[0.07] p-5"
                    role="alert"
                  >
                    <p className="flex items-center gap-2 font-head font-semibold text-ink">
                      <AlertCircle className="h-5 w-5 text-red-300" aria-hidden="true" />
                      Something went wrong while sending.
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      Your message is safe — nothing was lost. Try again, copy it, or reach me
                      directly on LinkedIn.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-void transition-colors hover:bg-lime"
                      >
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                        Try again
                      </button>
                      <button
                        type="button"
                        onClick={copyMessage}
                        className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:border-lime/60 hover:text-lime"
                      >
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        {copied ? "Copied!" : "Copy message"}
                      </button>
                      <a
                        href={SOCIALS.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:border-cyan/60 hover:text-cyan"
                      >
                        <LinkedinIcon className="h-3.5 w-3.5" />
                        Message on LinkedIn
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
