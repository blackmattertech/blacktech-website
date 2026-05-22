import MutedLoopVideo from "./MutedLoopVideo";
import { useSiteLoadReady } from "../context/SiteLoadContext";

const VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_055729_72d66327-b59e-4ae9-bb70-de6ccb5ecdb0.mp4";

const CTA_LINES = [
  "At BlackMatter, we specialize in custom software development, operational systems, and scalable web platforms.",
  "Our approach combines clean architecture, real-time data systems, and automation-first thinking to help teams operate with precision.",
  "We don't just build products - we build systems that support long-term growth.",
] as const;

export default function SpaceCTASection() {
  const siteReady = useSiteLoadReady();

  return (
    <section
      id="space-cta"
      className="relative bg-black text-white"
      aria-labelledby="space-cta-heading"
    >
      <div className="relative w-full">
        <MutedLoopVideo
          src={VIDEO}
          className="block h-auto min-h-[360px] w-full object-cover sm:min-h-[420px] lg:min-h-[480px]"
          playInView
          enabled={siteReady}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-black/75" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/45" />

        <div className="absolute inset-0 z-10 flex min-h-[min(70vh,640px)] items-center">
          <div className="mx-auto w-full max-w-6xl px-6 py-20 md:px-8 md:py-28">
            <div className="grid grid-cols-1 items-center">
              <div className="relative text-center lg:pr-4 lg:text-right xl:pr-8">
                <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-white/55" id="space-cta-heading">
                  BlackMatter Technologies
                </p>
                <h2 className="font-grotesk text-2xl uppercase leading-none tracking-tight sm:text-4xl md:text-5xl lg:text-6xl xl:text-[clamp(3rem,5.5vw,4.5rem)]">
                  Engineered for clarity. Built for scale.
                </h2>
                <div className="mt-8 font-grotesk text-base leading-snug tracking-tight text-white/95 sm:text-lg md:text-xl lg:mt-10 lg:text-2xl xl:text-3xl">
                  {CTA_LINES.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </div>
                <p className="mt-6 text-sm leading-relaxed text-neon/95 sm:text-base">
                  Tell us your workflow — we&apos;ll design the system around it.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
