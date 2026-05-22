import type { CSSProperties } from "react";
import FlowArt, { FlowSection } from "./ui/story-scroll";

const PRINCIPLES = [
  {
    title: ["We Care About", "What Actually", "Matters"],
    body: [
      "We show up when it counts — at moments where decisions feel heavy and the stakes are real.",
      "Not just to deliver work, but to bring clarity, direction, and confidence when it's needed the most.",
    ],
  },
  {
    title: ["We Believe Work", "Should Mean", "Something"],
    body: [
      "Anyone can make something look good.",
      "We care about what it does — how it performs, how it feels to use, and how it impacts your business every single day.",
    ],
  },
  {
    title: ["We Build With You,", "Not For You"],
    body: [
      "We don't see ourselves as vendors.",
      "We work alongside you — understanding your journey, your challenges, and your ambition — building systems that grow with you over time.",
    ],
  },
  {
    title: ["We Bring Order", "To Chaos"],
    body: [
      "Most businesses don't fail because of lack of effort — they struggle because of lack of clarity.",
      "We create structure, systems, and simplicity so your team can focus, move faster, and operate with confidence.",
    ],
  },
] as const;

type PanelTheme = {
  style: CSSProperties;
  label: string;
  hr: string;
  body: string;
  bodyMuted: string;
  headline: string;
  accent: string;
};

const THEME_BLACK: PanelTheme = {
  style: { backgroundColor: "#000000", color: "#ffffff" },
  label: "text-white/45",
  hr: "my-[2vw] border-none border-t border-white/15 opacity-100",
  body: "text-white/75",
  bodyMuted: "text-white/55",
  headline: "text-white",
  accent: "text-neon",
};

const THEME_NEON: PanelTheme = {
  style: { backgroundColor: "#6FFF00", color: "#0a1103" },
  label: "text-black/55",
  hr: "my-[2vw] border-none border-t border-black/20 opacity-100",
  body: "text-black/80",
  bodyMuted: "text-black/65",
  headline: "text-black",
  accent: "text-black",
};

function PrincipleHeadline({
  lines,
  theme,
}: {
  lines: readonly string[];
  theme: PanelTheme;
}) {
  return (
    <h3
      className={
        "font-grotesk text-[clamp(2.25rem,9vw,6.5rem)] font-bold uppercase leading-[0.9] tracking-tight " +
        theme.headline
      }
    >
      {lines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </h3>
  );
}

/** Scroll-pinned “How we work” story — alternating black / brand green panels. */
export default function PrinciplesSection() {
  return (
    <section
      id="principles"
      className="border-t border-white/[0.08] bg-black text-white"
    >
      <FlowArt aria-label="How we work — four principles">
        <FlowSection
          aria-label="How we work introduction"
          style={THEME_BLACK.style}
          className="font-body"
        >
          <p
            className={
              "text-xs font-medium uppercase tracking-[0.28em] " +
              THEME_BLACK.label
            }
          >
            How we work
          </p>
          <hr className={THEME_BLACK.hr} />
          <div>
            <h2 className="font-grotesk text-[clamp(2.5rem,10vw,7rem)] font-bold uppercase leading-[0.9] tracking-tight">
              <span className={THEME_BLACK.accent}>Four Principles</span>
              <span className={"block " + THEME_BLACK.headline}>
                That Shape
              </span>
              <span className={"block " + THEME_BLACK.headline}>
                Everything We Do
              </span>
            </h2>
          </div>
          <hr className={THEME_BLACK.hr} />
          <p
            className={
              "max-w-[52ch] text-[clamp(1rem,2.2vw,1.35rem)] font-normal leading-relaxed " +
              THEME_BLACK.body
            }
          >
            Clarity, partnership, and systems — held together by{" "}
            <span className="font-medium text-white">standards we actually live by</span>
            , not slides. Our{" "}
            <span className={"font-semibold " + THEME_BLACK.accent}>
              Principles
            </span>{" "}
            keep us honest when projects get complex.
          </p>
          <p
            className={
              "mt-auto text-xs uppercase tracking-[0.2em] " + THEME_BLACK.label
            }
          >
            Scroll to explore each principle
          </p>
        </FlowSection>

        {PRINCIPLES.map((item, index) => {
          const theme = index % 2 === 0 ? THEME_NEON : THEME_BLACK;
          return (
            <FlowSection
              key={item.title.join("-")}
              aria-label={item.title.join(" ")}
              style={theme.style}
              className="font-body"
            >
              <p
                className={
                  "text-xs font-bold uppercase tracking-[0.2em] " + theme.label
                }
              >
                {String(index + 1).padStart(2, "0")} — Principle
              </p>
              <hr className={theme.hr} />
              <div>
                <PrincipleHeadline lines={item.title} theme={theme} />
              </div>
              <hr className={theme.hr} />
              <div
                className={
                  "max-w-[52ch] space-y-4 text-[clamp(0.95rem,1.8vw,1.2rem)] font-normal leading-relaxed " +
                  theme.body
                }
              >
                {item.body.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </FlowSection>
          );
        })}
      </FlowArt>
    </section>
  );
}
