import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { AlertCircle, Check, Copy, Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { CONTACT_ENDPOINT, PROFILE } from "../data/portfolioData";
import SectionHeader from "./SectionHeader";

type FormStatus =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success"; message: string }
  | { type: "error"; message: string; showMailtoFallback?: boolean };

export default function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [status, setStatus] = useState<FormStatus>({ type: "idle" });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.phone);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(false);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim() || "Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setStatus({ type: "error", message: "Please enter your full name (at least 2 characters)." });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus({ type: "error", message: "Please enter a valid email address." });
      return;
    }

    if (trimmedMessage.length < 10) {
      setStatus({
        type: "error",
        message: "Please write a message of at least 10 characters.",
      });
      return;
    }

    if (!CONTACT_ENDPOINT) {
      setStatus({
        type: "error",
        message: `No automated email backend is configured for this static deployment. Use your email client below to send directly to ${PROFILE.email}.`,
        showMailtoFallback: true,
      });
      return;
    }

    setStatus({ type: "submitting" });
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus({
        type: "success",
        message: "Your message was sent successfully. Thank you for reaching out.",
      });
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus({
        type: "error",
        message:
          "Unable to deliver message through the configured endpoint. You can send it directly via your email app.",
        showMailtoFallback: true,
      });
    }
  };

  return (
    <section id="contact" className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader eyebrow="Direct Communication" title="Let's Connect" />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Direct Channels */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-5"
        >
          <div className="h-full rounded-xl border border-[#39FF14]/25 bg-[#101820]/72 p-6 backdrop-blur-md sm:p-7">
            <p className="font-mono text-xs text-[#00FF88]">Channels</p>
            <h3 className="mt-2 font-display text-lg font-bold text-white">Reach Out Directly</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
              Open to software engineering internships, AI and cybersecurity research collaborations,
              and hackathon teams.
            </p>

            <div className="mt-6 space-y-3">
              {/* Email + Copy */}
              <div className="flex items-center justify-between gap-2 rounded-lg border border-[#39FF14]/25 bg-[#050505]/80 px-4 py-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 items-center gap-3 font-mono text-xs text-white transition-colors hover:text-[#39FF14] sm:text-sm"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#39FF14]" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#A1A1AA] transition-colors hover:bg-[#101820] hover:text-[#39FF14]"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#39FF14]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Phone + Copy */}
              <div className="flex items-center justify-between gap-2 rounded-lg border border-[#39FF14]/25 bg-[#050505]/80 px-4 py-3">
                <a
                  href={`tel:${PROFILE.phone}`}
                  className="flex min-w-0 items-center gap-3 font-mono text-xs text-white transition-colors hover:text-[#00FF88] sm:text-sm"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#00FF88]" />
                  <span className="truncate tabular-nums">{PROFILE.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="Copy phone number"
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#A1A1AA] transition-colors hover:bg-[#101820] hover:text-[#00FF88]"
                >
                  {copiedPhone ? (
                    <Check className="h-4 w-4 text-[#39FF14]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] items-center gap-3 rounded-lg border border-[#39FF14]/25 bg-[#050505]/80 px-4 py-3 font-mono text-xs text-white transition-all hover:border-[#39FF14] hover:text-[#39FF14] hover:shadow-[0_0_16px_rgba(57,255,20,0.3)] sm:text-sm"
              >
                <Linkedin className="h-4 w-4 shrink-0 text-[#00E5FF]" />
                <span>LinkedIn · Sarathi C M</span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] items-center gap-3 rounded-lg border border-[#39FF14]/25 bg-[#050505]/80 px-4 py-3 font-mono text-xs text-white transition-all hover:border-[#39FF14] hover:text-[#39FF14] hover:shadow-[0_0_16px_rgba(57,255,20,0.3)] sm:text-sm"
              >
                <Github className="h-4 w-4 shrink-0 text-[#00FF88]" />
                <span>GitHub · mahisarathi008-ai</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          noValidate
          initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="rounded-xl border border-[#39FF14]/25 bg-[#101820]/72 p-6 backdrop-blur-md sm:p-8 lg:col-span-7"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-1.5 block font-mono text-xs text-[#39FF14]">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="min-h-[44px] w-full rounded-lg border border-[#556B2F] bg-[#050505] px-4 py-2.5 font-mono text-sm text-white placeholder-[#B3B3B3]/45 transition-shadow focus:border-[#39FF14] focus:shadow-[0_0_12px_rgba(57,255,20,0.3)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block font-mono text-xs text-[#39FF14]"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="min-h-[44px] w-full rounded-lg border border-[#556B2F] bg-[#050505] px-4 py-2.5 font-mono text-sm text-white placeholder-[#B3B3B3]/45 transition-shadow focus:border-[#39FF14] focus:shadow-[0_0_12px_rgba(57,255,20,0.3)] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="contact-message"
              className="mb-1.5 block font-mono text-xs text-[#39FF14]"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message here..."
              className="w-full rounded-lg border border-[#556B2F] bg-[#050505] px-4 py-3 font-mono text-sm text-white placeholder-[#B3B3B3]/45 transition-shadow focus:border-[#39FF14] focus:shadow-[0_0_12px_rgba(57,255,20,0.3)] focus:outline-none"
            />
          </div>

          {/* Honest Feedback Banner */}
          {status.type === "success" && (
            <div
              role="status"
              className="mt-4 flex items-start gap-2.5 rounded-lg border border-[#39FF14]/60 bg-[#39FF14]/10 p-3.5 font-mono text-xs text-[#39FF14]"
            >
              <Check className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{status.message}</span>
            </div>
          )}

          {status.type === "error" && (
            <div
              role="alert"
              className="mt-4 space-y-2.5 rounded-lg border border-amber-500/60 bg-amber-500/10 p-3.5 font-mono text-xs text-amber-200"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>{status.message}</span>
              </div>
              {status.showMailtoFallback && (
                <div>
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 rounded-md border border-[#39FF14] bg-[#050505] px-3 py-1.5 font-mono text-xs font-semibold text-[#39FF14] hover:bg-[#39FF14] hover:text-black"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Send via Email App
                  </a>
                </div>
              )}
            </div>
          )}

          <div className="mt-6">
            <button
              type="submit"
              disabled={status.type === "submitting"}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#39FF14] px-6 py-2.5 font-mono text-sm font-bold text-black transition-all hover:scale-[1.03] hover:shadow-[0_0_20px_#39FF14] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {status.type === "submitting" ? "Sending..." : "Send Message"}
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
