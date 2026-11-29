import Reveal from "./Reveal";

export default function SectionHeading({ kicker, title, subtitle, light = false, center = false }) {
  return (
    <Reveal
      className={`${center ? "mx-auto text-center" : ""} max-w-2xl`}
    >
      {kicker && (
        <p
          className={`mb-3 text-xs font-semibold uppercase tracking-[0.22em] ${
            light ? "text-bronze" : "text-bronze-dark"
          }`}
        >
          {kicker}
        </p>
      )}
      <h2
        className={`heading-font text-3xl leading-tight sm:text-4xl lg:text-[2.75rem] ${
          light ? "text-cream" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            light ? "text-cream/70" : "text-ink/70"
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
