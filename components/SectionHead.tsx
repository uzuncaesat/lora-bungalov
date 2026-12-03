import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionHeadProps = {
  numeral: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
};

export default function SectionHead({
  numeral,
  eyebrow,
  title,
  lead,
  align = "left",
}: SectionHeadProps) {
  const centered = align === "center";

  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-3xl"}>
      <Reveal>
        <p
          className={`flex items-center gap-4 text-[11px] font-semibold uppercase tracking-eyebrow text-amber ${
            centered ? "justify-center" : ""
          }`}
        >
          <span className="font-display text-sm font-light italic tracking-normal text-sand">
            {numeral}
          </span>
          <span aria-hidden="true" className="h-px w-10 bg-amber/40" />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-6 font-display text-4xl font-light leading-[1.08] tracking-tight text-cream md:text-5xl lg:text-6xl">
          {title}
        </h2>
      </Reveal>
      {lead ? (
        <Reveal delay={0.2}>
          <p className="mt-6 text-base leading-relaxed text-sand md:text-lg">
            {lead}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
