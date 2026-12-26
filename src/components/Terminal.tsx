
"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Copy,
  Check,
  Mail,
  Code2,
  ExternalLink,
  Send,
  Download,
  MapPin,
  Sparkles,
} from "lucide-react";

const EMAIL = "faiz.mohammad9994@gmail.com";

export default function Terminal() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatus("Unable to copy email. Please copy it manually.");
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSending) return;

    setIsSending(true);
    setStatus("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message.");
      }

      setStatus(
        "Message sent successfully! I'll get back to you soon."
      );

      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative mx-auto w-full max-w-[1440px] overflow-hidden border-t border-border bg-background px-6 py-20 lg:px-10 lg:py-28"
    >
      {/* Background Decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-accent/[0.035] blur-3xl"
      />

      <div className="relative z-10">
        {/* Section Header */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
          <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            04 // Get In Touch
          </p>

          <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
            Roorkee, India · IST
          </p>
        </div>

        {/* Main Heading */}
        <div className="mb-16">
          <h2 className="font-display text-[clamp(2.5rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-foreground">
            HAVE A PROJECT
            <br />
            IN MIND?
            <br />
            <span className="text-accent">LET&apos;S BUILD IT.</span>
          </h2>

          <div className="mt-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <p className="max-w-lg text-sm leading-relaxed text-muted sm:text-base">
              I&apos;m always interested in connecting with people who build
              meaningful things. Have an opportunity, an idea, or just want
              to talk tech? My inbox is open.
            </p>

            <div className="flex items-center gap-2 font-mono text-xs text-foreground">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-40" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              OPEN TO OPPORTUNITIES
            </div>
          </div>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: Contact Information */}
          <div className="flex flex-col justify-between lg:col-span-5">
            {/* Email */}
            <div>
              <p className="mb-5 font-mono text-xs uppercase tracking-widest text-muted">
                01 // DIRECT CONTACT
              </p>

              <div className="group border-y border-border py-6">
                <div className="mb-3 flex items-center justify-between">
                  <Mail size={19} className="text-accent" />

                  <span className="font-mono text-[10px] text-muted">
                    EMAIL ME DIRECTLY
                  </span>
                </div>

                <a
                  href={`mailto:${EMAIL}`}
                  className="break-all font-display text-xl font-semibold tracking-tight text-foreground transition-colors hover:text-accent sm:text-2xl"
                >
                  {EMAIL}
                  <ArrowUpRight
                    size={19}
                    className="ml-2 inline-block transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
                >
                  {copied ? (
                    <>
                      <Check size={13} />
                      Email copied!
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      Copy email address
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-12">
              <p className="mb-5 font-mono text-xs uppercase tracking-widest text-muted">
                02 // FIND ME ONLINE
              </p>

              <div className="space-y-0">
                <a
                  href="https://github.com/Faiz9994"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-b border-border py-4"
                >
                  <div className="flex items-center gap-3">
                    <Code2 size={18} />
                    <span className="text-sm font-medium text-foreground">
                      GitHub
                    </span>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="text-muted transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                  />
                </a>

                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-b border-border py-4"
                >
                  <div className="flex items-center gap-3">
                    <ExternalLink size={18} />
                    <span className="text-sm font-medium text-foreground">
                      LinkedIn
                    </span>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="text-muted transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                  />
                </a>

                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border-b border-border py-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-base font-bold">𝕏</span>
                    <span className="text-sm font-medium text-foreground">
                      Twitter / X
                    </span>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="text-muted transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                  />
                </a>
              </div>
            </div>

            {/* Location and Resume */}
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
              <div className="flex items-center gap-2 text-muted">
                <MapPin size={15} className="text-accent" />
                <span className="font-mono text-xs">
                  Roorkee, India
                </span>
              </div>

              <a
                href="/Mohammad_Faiz_Resume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full border border-foreground px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-foreground hover:text-surface"
              >
                <Download size={14} />
                Download Resume
              </a>
            </div>
          </div>

          {/* RIGHT: Contact Form */}
          <div className="relative overflow-hidden bg-foreground p-6 text-surface sm:p-9 lg:col-span-7 lg:p-10">
            {/* Decorative Circles */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-surface/[0.07]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 rounded-full border border-surface/[0.07]"
            />

            <div className="relative z-10">
              {/* Form Heading */}
              <div className="mb-9 flex items-start justify-between gap-4">
                <div>
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    03 // DROP A MESSAGE
                  </p>

                  <h3 className="font-display text-3xl font-semibold tracking-tight text-surface sm:text-4xl">
                    What&apos;s on your mind?
                  </h3>

                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-surface/60">
                    Tell me a little about what you&apos;re working on.
                    I&apos;d love to hear from you.
                  </p>
                </div>

                <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-surface/15 sm:flex">
                  <Sparkles size={19} className="text-accent" />
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-surface/60"
                  >
                    YOUR NAME
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={100}
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full border-b border-surface/25 bg-transparent px-0 py-3 text-sm text-surface placeholder:text-surface/30 focus:border-accent focus:outline-none"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-surface/60"
                  >
                    EMAIL ADDRESS
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={254}
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full border-b border-surface/25 bg-transparent px-0 py-3 text-sm text-surface placeholder:text-surface/30 focus:border-accent focus:outline-none"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-surface/60"
                  >
                    YOUR MESSAGE
                  </label>

                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    maxLength={3000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Hey Faiz, I'd like to discuss..."
                    className="w-full resize-none border-b border-surface/25 bg-transparent px-0 py-3 text-sm leading-relaxed text-surface placeholder:text-surface/30 focus:border-accent focus:outline-none"
                  />

                  <p className="mt-2 text-right font-mono text-[10px] text-surface/40">
                    {message.length}/3000
                  </p>
                </div>

                {/* Submit Button */}
                <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="group inline-flex items-center justify-center gap-3 self-start bg-accent px-7 py-3.5 text-sm font-semibold text-surface transition-all duration-300 hover:bg-surface hover:text-foreground disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSending ? "SENDING..." : "SEND MESSAGE"}

                    <Send
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>

                  <p className="text-xs text-surface/45">
                    Usually respond as soon as possible.
                  </p>
                </div>

                {/* Feedback */}
                {status && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="border-t border-surface/15 pt-4 text-xs leading-relaxed text-surface/70"
                  >
                    {status}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
            © 2026 FAIZ.DEV — DESIGNED & BUILT BY MOHAMMAD FAIZ
          </p>

          <a
            href="#home"
            className="group inline-flex items-center gap-2 self-start font-mono text-[10px] uppercase tracking-widest text-foreground transition-colors hover:text-accent sm:self-auto"
          >
            BACK TO TOP

            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
