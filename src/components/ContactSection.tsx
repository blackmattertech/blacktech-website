import { FormEvent, useId, useState } from "react";
import { Github, Mail } from "lucide-react";
import { ImmersiveReveal } from "./motion/ImmersiveReveal";

const CONTACT_EMAIL_PRIMARY = "info@blackmattertech.com";
const CONTACT_EMAIL_SECONDARY = "verma@blackmattertech.com";
const GITHUB_ORG = "https://github.com/blackmattertech";

const REGISTERED_ADDRESS =
  "27/2, 2nd Floor, 1st Main Road, Palace Guttahalli, Bangalore, Karnataka- 560003";

const OFFICE_ADDRESS =
  "26/27, 2nd Main Road, BDA Layout, RMV 2nd Stage, 4th Phase, Lottegollahalli, Bengaluru, karnataka- 560094";

const PHONE_DISPLAY = ["748-361-8278", "748-351-8278"] as const;
const PHONE_TEL = ["tel:+917483618278", "tel:+917483518278"] as const;

/** Official Google Maps embed (BlackMatter Technologies Pvt. Ltd.). */
const GOOGLE_MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.662632620149!2d77.576375!3d12.993416799999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4f9c3d655a5165c9%3A0x5ac3496a0ad6e915!2sBlackMatter%20Technologies%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1777825182074!5m2!1sen!2sin";

const FAQ_ITEMS = [
  {
    q: "What kind of projects do you take on?",
    a: "We work on systems that drive operations — custom CRMs, ERPs, internal tools, automations, and scalable web platforms. If your business has complexity, we help structure and simplify it.",
  },
  {
    q: "How do we get started?",
    a: "You share your requirements or problem statement. We break it down, map the system, and propose a clear execution plan — no unnecessary complexity, just what works.",
  },
  {
    q: "Do you work with startups or established businesses?",
    a: "Both. We work with early-stage teams building their first systems and growing companies looking to streamline and scale operations.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. We collaborate with teams globally and are comfortable working across time zones with structured communication.",
  },
  {
    q: "What should we include in the first brief?",
    a: "Share your current workflow, key problems, and what you want to improve. Even rough ideas are enough — we help translate them into a structured system.",
  },
  {
    q: "How do you price projects?",
    a: "Pricing depends on scope and complexity. Most projects are fixed-cost based on clear deliverables, with flexibility for iterative builds when needed.",
  },
  {
    q: "How long does a typical project take?",
    a: "Smaller systems can take 2–4 weeks, while more complex platforms may take 6–12 weeks. We prioritize fast, usable iterations over long development cycles.",
  },
  {
    q: "Do you provide ongoing support?",
    a: "Yes. We offer post-launch support, improvements, and scaling as your operations grow.",
  },
  {
    q: "What makes BlackMatter different?",
    a: "We don't just build software — we build systems your team actually uses. Our focus is on clarity, efficiency, and real operational impact.",
  },
  {
    q: "Can you improve or rebuild our existing system?",
    a: "Absolutely. We often work with existing tools — refining, restructuring, or rebuilding them for better performance and usability.",
  },
] as const;

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "";

function ContactLocationFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const headingId = useId();

  return (
    <div className="border-t border-white/[0.07] bg-black py-16 font-body text-white md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-white/45">
          BlackMatter Technologies
        </p>
        <h2
          id={headingId}
          className="max-w-4xl text-balance text-2xl font-semibold uppercase tracking-[0.12em] text-white sm:text-3xl sm:tracking-[0.14em] md:text-4xl md:tracking-[0.16em]"
        >
          <span className="text-neon">Got questions?</span>{" "}
          <span className="text-white">We&apos;ve got answers</span>
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">
          Office location, registered address, and quick answers about how we
          work with new enquiries.
        </p>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: map grows to match FAQ column height; cards stay at bottom */}
          <div className="flex h-full min-h-0 flex-col gap-6 self-stretch lg:col-span-5">
            <div className="relative min-h-[220px] flex-1 overflow-hidden rounded-2xl border border-white/20 bg-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md">
              <iframe
                title="BlackMatter Technologies on Google Maps"
                src={GOOGLE_MAP_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
                allowFullScreen
              />
            </div>

            <div className="shrink-0 space-y-4">
              <article className="rounded-2xl border border-white/20 bg-white/[0.04] p-4 sm:p-5">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/45">
                  Addresses
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  <span className="text-white/55">Registered Address:</span>{" "}
                  {REGISTERED_ADDRESS}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  <span className="text-white/55">Office:</span> {OFFICE_ADDRESS}
                </p>
              </article>

              <article className="rounded-2xl border border-white/20 bg-white/[0.04] p-4 sm:p-5">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/45">
                  Contact
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  <span className="text-white/55">Mobile / WhatsApp:</span>{" "}
                  <a href={PHONE_TEL[0]} className="underline decoration-white/25 underline-offset-2">
                    +91-{PHONE_DISPLAY[0]}
                  </a>
                  {", "}
                  <a href={PHONE_TEL[1]} className="underline decoration-white/25 underline-offset-2">
                    +91-{PHONE_DISPLAY[1]}
                  </a>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  <span className="text-white/55">Mail:</span>{" "}
                  <a href={`mailto:${CONTACT_EMAIL_PRIMARY}`} className="underline decoration-white/25 underline-offset-2">
                    {CONTACT_EMAIL_PRIMARY}
                  </a>
                  {", "}
                  <a href={`mailto:${CONTACT_EMAIL_SECONDARY}`} className="underline decoration-white/25 underline-offset-2">
                    {CONTACT_EMAIL_SECONDARY}
                  </a>
                </p>
              </article>
            </div>
          </div>

          {/* Right: FAQ — column stretches to same row height as left */}
          <div className="flex h-full min-h-0 flex-col self-stretch lg:col-span-7">
            <div
              className="flex min-h-0 flex-1 flex-col gap-3 lg:mt-0"
              role="region"
              aria-labelledby={headingId}
            >
              {FAQ_ITEMS.map((item, i) => {
                const isOpen = openIndex === i;
                return (
                  <article
                    key={item.q}
                    className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-4 px-4 py-4 text-left sm:px-5 sm:py-5"
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                    >
                      <span className="min-w-0 pr-2 pt-0.5">
                        <span className="block text-sm font-semibold text-white sm:text-base">
                          {item.q}
                        </span>
                      </span>
                      <span
                        className={
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/15 text-lg font-medium leading-none transition-colors sm:h-10 sm:w-10 " +
                          (isOpen
                            ? "bg-neon text-black"
                            : "bg-white/10 text-white")
                        }
                        aria-hidden
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t border-white/10 px-4 pb-4 sm:px-5 sm:pb-5">
                        <p className="pt-3 text-sm leading-relaxed text-white/65">
                          {item.a}
                        </p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ContactSection() {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const company = String(fd.get("company") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, message }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        ok?: boolean;
      };
      if (!res.ok) {
        setErrorMessage(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
      form.reset();
    } catch {
      setErrorMessage(
        "Network error. Check that the contact API is running, then try again."
      );
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="scroll-mt-24">
      <div className="border-t border-white/[0.07] bg-black py-20 text-white md:py-28">
        <div className="mx-auto max-w-6xl px-6 md:px-8">
          <ImmersiveReveal>
            <p className="text-sm uppercase tracking-widest text-white/40">
              Contact
            </p>
            <h2
              className="mt-4 max-w-2xl text-4xl tracking-tight text-white md:text-5xl lg:text-6xl"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Tell us what you&apos;re{" "}
              <span className="italic text-white/55">building</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/50 md:text-base">
              BlackMatter Technologies builds intelligent, scalable digital
              systems for complex operations. Share a short brief—we&apos;ll
              follow up by email.
            </p>
          </ImmersiveReveal>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <ImmersiveReveal
              delay={0.06}
              className="flex flex-col gap-6 lg:col-span-4"
            >
              <a
                href={`mailto:${CONTACT_EMAIL_PRIMARY}`}
                className="liquid-glass flex items-center gap-3 rounded-2xl px-5 py-4 text-white transition-colors hover:bg-white/10"
              >
                <Mail className="h-5 w-5 shrink-0 text-white/70" aria-hidden />
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/45">
                    Email
                  </p>
                  <p className="mt-1 text-sm font-medium">
                    {CONTACT_EMAIL_PRIMARY}
                  </p>
                </div>
              </a>
              <a
                href={GITHUB_ORG}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass flex items-center gap-3 rounded-2xl px-5 py-4 text-white transition-colors hover:bg-white/10"
              >
                <Github className="h-5 w-5 shrink-0 text-white/70" aria-hidden />
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/45">
                    GitHub
                  </p>
                  <p className="mt-1 text-sm font-medium">@blackmattertech</p>
                </div>
              </a>
            </ImmersiveReveal>

            <ImmersiveReveal delay={0.1} className="lg:col-span-8">
              <form
                onSubmit={handleSubmit}
                className="liquid-glass rounded-3xl p-6 md:p-8"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-xs uppercase tracking-widest text-white/45">
                      Name
                    </span>
                    <input
                      name="name"
                      type="text"
                      required
                      disabled={status === "loading"}
                      autoComplete="name"
                      className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none ring-0 placeholder:text-white/35 focus:border-white/25 disabled:opacity-50"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs uppercase tracking-widest text-white/45">
                      Work email
                    </span>
                    <input
                      name="email"
                      type="email"
                      required
                      disabled={status === "loading"}
                      autoComplete="email"
                      className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none ring-0 placeholder:text-white/35 focus:border-white/25 disabled:opacity-50"
                      placeholder="you@company.com"
                    />
                  </label>
                </div>
                <label className="mt-5 block">
                  <span className="text-xs uppercase tracking-widest text-white/45">
                    Company (optional)
                  </span>
                  <input
                    name="company"
                    type="text"
                    disabled={status === "loading"}
                    autoComplete="organization"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none ring-0 placeholder:text-white/35 focus:border-white/25 disabled:opacity-50"
                    placeholder="Organization"
                  />
                </label>
                <label className="mt-5 block">
                  <span className="text-xs uppercase tracking-widest text-white/45">
                    How can we help?
                  </span>
                  <textarea
                    name="message"
                    required
                    disabled={status === "loading"}
                    rows={5}
                    className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none ring-0 placeholder:text-white/35 focus:border-white/25 disabled:opacity-50"
                    placeholder="Goals, timeline, stack, and anything else we should know."
                  />
                </label>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="rounded-full bg-white px-8 py-3 text-sm font-medium text-black transition-opacity hover:opacity-90 disabled:opacity-60"
                  >
                    {status === "loading" ? "Sending…" : "Send message"}
                  </button>
                  <p className="text-xs text-white/40">
                    We&apos;ll email you a confirmation and reply within 24 hours.
                  </p>
                </div>
                {status === "success" && (
                  <p className="mt-4 text-sm text-white/80" role="status">
                    Thanks — check your inbox for a confirmation. Our team will
                    respond within <span className="text-white">24 hours</span>.
                  </p>
                )}
                {status === "error" && errorMessage && (
                  <p className="mt-4 text-sm text-red-300/90" role="alert">
                    {errorMessage}
                  </p>
                )}
              </form>
            </ImmersiveReveal>
          </div>
        </div>
      </div>

      <ContactLocationFaq />
    </section>
  );
}
