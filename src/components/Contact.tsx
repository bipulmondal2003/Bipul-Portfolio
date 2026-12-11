"use client";

import { Check, Copy, Mail, Send } from "lucide-react";
import { useRef, useState } from "react";
import { site } from "@/data/site";
import { validateContact, type ContactErrors } from "@/lib/contact";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { SectionHeading } from "./SectionHeading";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

const fieldClass =
  "w-full rounded-xl border bg-bg/50 px-4 py-3 text-fg placeholder:text-muted/70 outline-none transition focus:border-path focus:ring-2 focus:ring-path/30";

export function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorText, setErrorText] = useState("");
  const [copied, setCopied] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const update = (key: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y">
      <div className="container-x">
        <SectionHeading
          id="contact-title"
          title="Get in touch"
          note="For roles, internships or project work, send a message or write to me directly."
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div className="space-y-4">
            <div className="glass rounded-2xl p-5">
              <p className="text-sm text-muted">Email</p>
              <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
                <a href={`mailto:${site.email}`} className="link break-all text-lg">
                  {site.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="btn-ghost !px-3.5 !py-2"
                  aria-label={copied ? "Email address copied" : "Copy email address"}
                >
                  {copied ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass group flex items-center gap-4 rounded-2xl p-5 transition hover:border-path/60"
            >
              <LinkedinIcon size={22} className="text-path" />
              <span>
                <span className="block text-sm text-muted">LinkedIn</span>
                <span className="group-hover:text-path">linkedin.com/in/bipul-mondal</span>
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>

            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass group flex items-center gap-4 rounded-2xl p-5 transition hover:border-path/60"
            >
              <GithubIcon size={22} className="text-path" />
              <span>
                <span className="block text-sm text-muted">GitHub</span>
                <span className="group-hover:text-path">github.com/{site.githubUser}</span>
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>

          <form
            ref={formRef}
            onSubmit={onSubmit}
            noValidate
            aria-label="Contact form"
            className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8"
          >
            <div className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm">
                  Your name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={update("name")}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={describe("name")}
                  className={`${fieldClass} ${errors.name ? "border-red-500/80" : "border-line"}`}
                  placeholder="Ada Lovelace"
                />
                {errors.name && (
                  <p id="name-error" className="mt-1.5 text-sm text-red-500 dark:text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm">
                  Your email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={update("email")}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={describe("email")}
                  className={`${fieldClass} ${errors.email ? "border-red-500/80" : "border-line"}`}
                  placeholder="you@company.com"
                />
                {errors.email && (
                  <p id="email-error" className="mt-1.5 text-sm text-red-500 dark:text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={update("message")}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={describe("message")}
                  className={`${fieldClass} resize-y ${errors.message ? "border-red-500/80" : "border-line"}`}
                  placeholder="Tell me about the role or project."
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-sm text-red-500 dark:text-red-400">
                    {errors.message}
                  </p>
                )}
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

              <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
                {status === "sending" ? (
                  "Sending..."
                ) : (
                  <>
                    <Send size={16} aria-hidden /> Send message
                  </>
                )}
              </button>

              <div aria-live="polite" className="min-h-6 text-sm">
                {status === "sent" && (
                  <p className="flex items-center gap-2 text-path">
                    <Check size={16} aria-hidden /> Message sent. I&apos;ll reply to the email you gave.
                  </p>
                )}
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
                {status === "error" && <p className="text-red-500 dark:text-red-400">{errorText}</p>}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
