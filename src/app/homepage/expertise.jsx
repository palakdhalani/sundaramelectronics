import LogoStrip from "./logo-strip";

export default function Expertise({ content, logos }) {
  return (
    <section
      id="expertise"
      aria-label="Our Expertise Includes"
      className="w-full overflow-hidden bg-white py-16 text-[#1C1C1C] sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-6 text-center">
        {/* Centered Pill Eyebrow */}
        {content.eyebrow && (
          <span className="inline-block rounded-full bg-[#7B2D25]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7B2D25]">
            {content.eyebrow}
          </span>
        )}

        {/* Centered Heading */}
        <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#1C1C1C] sm:text-5xl">
          {content.heading}
        </h2>

        {/* Centered Subtitle */}
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
          {content.body}
        </p>
      </div>

      <LogoStrip items={logos} />
    </section>
  );
}
