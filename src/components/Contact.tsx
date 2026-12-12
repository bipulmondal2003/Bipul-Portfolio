"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Loader2, Mail, Send } from "lucide-react";
import { useRef, useState } from "react";
import { site } from "@/data/site";
import { validateContact, type ContactErrors } from "@/lib/contact";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { Magnetic } from "./motion/Magnetic";
import { Reveal } from "./motion/Reveal";
import { SplitText } from "./motion/SplitText";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";
type Values = { name: string; email: string; message: string };

const fieldClass =
  "peer w-full rounded-2xl border bg-bg/40 px-4 pb-2.5 pt-6 text-fg outline-none transition placeholder:text-transparent focus:border-path focus:bg-bg/60 focus:ring-4 focus:ring-path/15";
const labelClass =
  "pointer-events-none absolute left-4 top-4 origin-left text-muted transition-all duration-200 peer-focus:top-2 peer-focus:scale-75 peer-focus:text-path peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:scale-75";
const underline =
  "pointer-events-none absolute inset-x-4 bottom-0 h-[2px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-glow via-path to-pin transition-transform duration-500 peer-focus:scale-x-100";

function SuccessMark() {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 52 52"
      className="h-16 w-16"
      initial={reduce ? false : { scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      aria-hidden="true"
    >
      <circle cx="26" cy="26" r="24" fill="none" stroke="rgb(var(--path))" strokeWidth="2.5" opacity="0.35" />
      <motion.path
        d="M15 27 L23 35 L38 18"
        fill="none"
        stroke="rgb(var(--path))"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
      />
    </motion.svg>
  );
}

export function Contact() {
  const [values, setValues] = useState<Values>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorText, setErrorText] = useState("");
  const [copied, setCopied] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const update = (key: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const openMailClient = () => {
    const subject = encodeURIComponent(`Portfolio message from ${values.name.trim()}`);
    const body = encodeURIComponent(`${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  const focusFirstError = (errs: ContactErrors) => {
    const first = (["name", "email", "message"] as const).find((k) => errs[k]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      focusFirstError(found);
      return;
    }

    setStatus("sending");
    setErrorText("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot }),
      });
      if (res.ok) {
        setStatus("sent");
        setValues({ name: "", email: "", message: "" });
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { error?: string; fields?: ContactErrors };
      if (res.status === 422 && data.fields) {
        setErrors(data.fields);
        setStatus("idle");
        focusFirstError(data.fields);
        return;
      }
      if (res.status === 429) {
        setStatus("error");
        setErrorText("You've sent several messages in a row. Please wait a few minutes and try again.");
        return;
      }
      // Email delivery isn't set up (or failed): hand the message to the visitor's email app instead.
      openMailClient();
      setStatus("mailto");
    } catch {
      openMailClient();
      setStatus("mailto");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const describe = (key: keyof ContactErrors) => (errors[key] ? `${key}-error` : undefined);
  const errorClass = "mt-1.5 text-sm text-red-600 dark:text-red-400";
  const borderFor = (key: keyof ContactErrors) => (errors[key] ? "border-red-500/80" : "border-line");

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative section-y">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-path/20 via-pin/15 to-glow/20 blur-[120px]"
      />
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <SplitText
              id="contact-title"
              text="Have a role or project in mind?"
              className="heading text-[clamp(2.75rem,7vw,5rem)]"
            />
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
                Send a message here, or write to me directly. I&apos;m happy to talk about roles, internships and project work.
              </p>

              <div className="mt-10 space-y-3">
                <div className="glass rounded-2xl p-5">
                  <p className="text-sm text-muted">Email</p>
                  <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
                    <a href={`mailto:${site.email}`} className="link break-all text-lg">
                      {site.email}
                    </a>
                    <Magnetic>
                      <button
                        type="button"
                        onClick={copyEmail}
                        className="btn-ghost !px-3.5 !py-2"
                        aria-label={copied ? "Email address copied" : "Copy email address"}
                      >
                        {copied ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
                        {copied ? "Copied" : "Copy"}
                      </button>
                    </Magnetic>
                  </div>
                </div>

                {[
                  { href: site.linkedin, label: "LinkedIn", text: "linkedin.com/in/bipul-mondal", icon: <LinkedinIcon size={22} /> },
                  { href: site.github, label: "GitHub", text: `github.com/${site.githubUser}`, icon: <GithubIcon size={22} /> },
                ].map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass group flex items-center gap-4 rounded-2xl p-5 transition hover:border-path/60"
                  >
                    <span className="text-path">{l.icon}</span>
                    <span className="flex-1">
                      <span className="block text-sm text-muted">{l.label}</span>
                      <span className="transition group-hover:text-path">{l.text}</span>
                    </span>
                    <ArrowUpRight
                      size={18}
                      aria-hidden
                      className="text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-path"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <form
              ref={formRef}
              onSubmit={onSubmit}
              noValidate
              aria-label="Contact form"
              className="glass gborder relative overflow-hidden rounded-3xl p-6 sm:p-8"
            >
              <AnimatePresence mode="wait" initial={false}>
                {status === "sent" ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[26rem] flex-col items-center justify-center text-center"
                    role="status"
                  >
                    <SuccessMark />
                    <h3 className="heading mt-6 text-3xl">Message sent</h3>
                    <p className="mt-3 max-w-xs text-muted">Thanks for reaching out. I&apos;ll reply to the email you gave.</p>
                    <button type="button" onClick={() => setStatus("idle")} className="btn-ghost mt-8">
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5">
                    <div className="relative">
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder=" "
                        value={values.name}
                        onChange={update("name")}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={describe("name")}
                        className={`${fieldClass} ${borderFor("name")}`}
                      />
                      <label htmlFor="name" className={labelClass}>
                        Your name
                      </label>
                      <span className={underline} />
                      {errors.name && (
                        <p id="name-error" className={errorClass}>
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="relative">
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder=" "
                        value={values.email}
                        onChange={update("email")}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={describe("email")}
                        className={`${fieldClass} ${borderFor("email")}`}
                      />
                      <label htmlFor="email" className={labelClass}>
                        Your email
                      </label>
                      <span className={underline} />
                      {errors.email && (
                        <p id="email-error" className={errorClass}>
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div className="relative">
                      <textarea
                        id="message"
                        name="message"
                        rows={6}
                        placeholder=" "
                        value={values.message}
                        onChange={update("message")}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={describe("message")}
                        className={`${fieldClass} resize-y ${borderFor("message")}`}
                      />
                      <label htmlFor="message" className={labelClass}>
                        Message
                      </label>
                      <span className={underline} />
                      <div className="mt-1.5 flex justify-between gap-4">
                        {errors.message ? (
                          <p id="message-error" className={errorClass}>
                            {errors.message}
                          </p>
                        ) : (
                          <span />
                        )}
                        <span className="text-xs text-muted" aria-hidden="true">
                          {values.message.length}/2000
                        </span>
                      </div>
                    </div>

                    {/* Honeypot: hidden from people, tempting to bots. */}
                    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                      <label htmlFor="website">Leave this field empty</label>
                      <input
                        id="website"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

                    <Magnetic className="inline-block w-full sm:w-auto">
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="btn-primary w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto"
                      >
                        {status === "sending" ? (
                          <>
                            <Loader2 size={16} aria-hidden className="animate-spin" /> Sending
                          </>
                        ) : (
                          <>
                            <Send size={16} aria-hidden /> Send message
                          </>
                        )}
                      </button>
                    </Magnetic>

                    <div aria-live="polite" className="min-h-6 text-sm">
                      {status === "mailto" && (
                        <p className="flex items-start gap-2 text-muted">
                          <Mail size={16} aria-hidden className="mt-0.5 shrink-0" />
                          <span>
                            Your email app should open with the message filled in. If it didn&apos;t, write to{" "}
                            <a href={`mailto:${site.email}`} className="link">
                              {site.email}
                            </a>
                            .
                          </span>
                        </p>
                      )}
                      {status === "error" && <p className="text-red-600 dark:text-red-400">{errorText}</p>}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
